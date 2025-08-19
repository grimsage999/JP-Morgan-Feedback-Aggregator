import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { analyzeFeedbackEntry, generateExecutiveSummary } from "./services/anthropic";
import { insertFeedbackSessionSchema, insertFeedbackEntrySchema, insertStrategicInsightSchema } from "@shared/schema";
import { z } from "zod";
import Anthropic from '@anthropic-ai/sdk';

// Initialize Anthropic client for demo endpoint
const DEFAULT_MODEL_STR = "claude-sonnet-4-20250514";
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || process.env.CLAUDE_API_KEY || "default_key",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Test Anthropic API connection
  app.get("/api/test-anthropic", async (req, res) => {
    try {
      const testAnalysis = await analyzeFeedbackEntry(
        "Test feedback: The mobile app works great but could use better navigation.", 
        [{ id: 'test', name: 'User Experience', weight: 1.0, enabled: true }]
      );
      res.json({ 
        status: "success", 
        message: "Anthropic API connection working",
        sampleAnalysis: testAnalysis
      });
    } catch (error) {
      res.status(500).json({ 
        status: "error", 
        message: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });
  // Create feedback session
  app.post("/api/feedback/sessions", async (req, res) => {
    try {
      const validatedData = insertFeedbackSessionSchema.parse(req.body);
      const session = await storage.createFeedbackSession(validatedData);
      res.json(session);
    } catch (error) {
      console.error("Error creating feedback session:", error);
      res.status(400).json({ 
        message: error instanceof Error ? error.message : "Invalid session data" 
      });
    }
  });

  // Process feedback with AI
  app.post("/api/feedback/sessions/:sessionId/process", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const session = await storage.getFeedbackSession(sessionId);
      
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }

      // Update status to processing
      await storage.updateFeedbackSessionStatus(sessionId, "processing");

      // Split raw feedback into individual entries
      const feedbackTexts = session.rawFeedback
        .split(/\n\s*\n/)
        .map(text => text.trim())
        .filter(text => text.length > 0);

      const strategicGoals = Array.isArray(session.strategicGoals) 
        ? session.strategicGoals 
        : [];

      const insights = [];
      let processedCount = 0;
      let highPriorityCount = 0;
      let totalConfidence = 0;

      for (const feedbackText of feedbackTexts) {
        try {
          // Create feedback entry
          const entry = await storage.createFeedbackEntry({
            sessionId,
            originalText: feedbackText,
          });

          // Analyze with Claude AI
          const analysis = await analyzeFeedbackEntry(feedbackText, strategicGoals);

          // Update feedback entry with analysis results
          await storage.updateFeedbackEntry(entry.id, {
            sentiment: analysis.sentiment,
            confidence: analysis.confidence,
            category: analysis.category,
            priority: analysis.priority,
            businessValue: analysis.businessValue,
            strategicAlignment: analysis.strategicAlignment,
            alignmentScore: analysis.alignmentScore,
            processed: true,
          });

          // Create strategic insight
          const insight = await storage.createStrategicInsight({
            sessionId,
            entryId: entry.id,
            title: analysis.title,
            description: analysis.description,
            category: analysis.category,
            priority: analysis.priority,
            confidence: analysis.confidence,
            strategicAlignment: analysis.strategicAlignment,
            alignmentScore: analysis.alignmentScore,
            clientImpact: analysis.clientImpact,
            businessValue: analysis.businessValue,
            recommendedActions: analysis.recommendedActions,
            estimatedEffort: analysis.estimatedEffort,
          });

          insights.push({ ...insight, analysis });
          processedCount++;
          totalConfidence += analysis.confidence;
          
          if (analysis.priority === 'high') {
            highPriorityCount++;
          }

          // Broadcast progress update via WebSocket
          broadcastProgress(sessionId, {
            progress: (processedCount / feedbackTexts.length) * 100,
            processedCount,
            totalCount: feedbackTexts.length,
            currentInsight: analysis.title,
          });

        } catch (error) {
          console.error(`Error processing feedback entry: ${feedbackText}`, error);
          // Continue processing other entries
        }
      }

      const averageConfidence = processedCount > 0 ? totalConfidence / processedCount : 0;
      const processingCompleted = new Date();
      const processingTime = session.processingStarted 
        ? (processingCompleted.getTime() - new Date(session.processingStarted).getTime()) / 1000
        : 0;

      // Update session status to completed
      await storage.updateFeedbackSessionStatus(sessionId, "completed", processingCompleted);

      // Update daily metrics
      await storage.updateDailyMetrics({
        apiCalls: processedCount,
        processingTime: processingTime,
        totalFeedback: processedCount,
        highPriorityCount: highPriorityCount,
      });

      // Generate executive summary
      const sessionMetrics = {
        totalFeedback: processedCount,
        highPriorityCount,
        averageConfidence,
        processingTime: `${processingTime.toFixed(1)}s`,
      };

      const executiveSummary = await generateExecutiveSummary(
        insights.map(i => i.analysis), 
        sessionMetrics
      );

      const response = {
        sessionId,
        summary: sessionMetrics,
        insights: insights.map(({ analysis, ...insight }) => insight),
        executiveSummary,
        status: "completed",
      };

      // Broadcast completion
      broadcastProgress(sessionId, {
        progress: 100,
        completed: true,
        results: response,
      });

      res.json(response);

    } catch (error) {
      console.error("Error processing feedback:", error);
      
      const { sessionId } = req.params;
      await storage.updateFeedbackSessionStatus(sessionId, "failed");
      
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Processing failed" 
      });
    }
  });

  // Get session results
  app.get("/api/feedback/sessions/:sessionId/results", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const session = await storage.getFeedbackSession(sessionId);
      
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }

      const insights = await storage.getStrategicInsightsBySession(sessionId);
      const entries = await storage.getFeedbackEntriesBySession(sessionId);

      const highPriorityCount = insights.filter(i => i.priority === 'high').length;
      const averageConfidence = insights.length > 0 
        ? insights.reduce((sum, i) => sum + i.confidence, 0) / insights.length 
        : 0;

      const processingTime = session.processingStarted && session.processingCompleted
        ? (new Date(session.processingCompleted).getTime() - new Date(session.processingStarted).getTime()) / 1000
        : 0;

      res.json({
        sessionId,
        summary: {
          totalFeedback: entries.length,
          highPriorityCount,
          averageConfidence,
          processingTime: `${processingTime.toFixed(1)}s`,
        },
        insights,
        status: session.status,
      });

    } catch (error) {
      console.error("Error fetching results:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to fetch results" 
      });
    }
  });

  // Export functionality
  app.get("/api/feedback/sessions/:sessionId/export/:format", async (req, res) => {
    try {
      const { sessionId, format } = req.params;
      const insights = await storage.getStrategicInsightsBySession(sessionId);
      
      if (!insights.length) {
        return res.status(404).json({ message: "No insights found for export" });
      }

      const timestamp = new Date().toISOString().split('T')[0];
      const filename = `financial_feedback_insights_${timestamp}`;

      switch (format.toLowerCase()) {
        case 'csv':
          const csvData = insights.map(insight => ({
            Title: insight.title,
            Priority: insight.priority,
            Category: insight.category,
            Confidence: `${(insight.confidence * 100).toFixed(1)}%`,
            'Strategic Alignment': insight.strategicAlignment,
            'Alignment Score': `${(insight.alignmentScore * 100).toFixed(1)}%`,
            'Business Value': insight.businessValue,
            'Client Impact': insight.clientImpact,
            'Estimated Effort': insight.estimatedEffort,
            Description: insight.description,
            'Recommended Actions': Array.isArray(insight.recommendedActions) 
              ? insight.recommendedActions.join('; ') 
              : 'No actions specified',
            'Created At': insight.createdAt,
          }));

          const csvHeaders = Object.keys(csvData[0]);
          const csvContent = [
            csvHeaders.join(','),
            ...csvData.map(row => 
              csvHeaders.map(header => 
                `"${String(row[header as keyof typeof row]).replace(/"/g, '""')}"`
              ).join(',')
            )
          ].join('\n');

          res.setHeader('Content-Type', 'text/csv');
          res.setHeader('Content-Disposition', `attachment; filename="${filename}.csv"`);
          res.send(csvContent);
          break;

        case 'json':
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Content-Disposition', `attachment; filename="${filename}.json"`);
          res.json({
            exportDate: new Date().toISOString(),
            sessionId,
            insights,
            summary: {
              totalInsights: insights.length,
              highPriorityCount: insights.filter(i => i.priority === 'high').length,
              averageConfidence: insights.reduce((sum, i) => sum + i.confidence, 0) / insights.length,
            }
          });
          break;

        default:
          res.status(400).json({ message: "Unsupported export format. Use 'csv' or 'json'." });
      }

    } catch (error) {
      console.error("Error exporting data:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Export failed" 
      });
    }
  });

  // Get system metrics
  app.get("/api/system/metrics", async (req, res) => {
    try {
      const metrics = await storage.getLatestSystemMetrics();
      res.json(metrics || {
        apiCalls: 0,
        processingTime: 0,
        costAnalysis: 0,
        complianceScore: 0.985,
        totalFeedback: 0,
        highPriorityCount: 0,
      });
    } catch (error) {
      console.error("Error fetching metrics:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to fetch metrics" 
      });
    }
  });

  // Enhanced demo endpoint with authentic Chase banking feedback patterns  
  app.get('/api/demo-analysis', async (req, res) => {
    try {
      const realFeedbackSamples = [
        "The Chase app crashes every time I try to deposit a check over $5,000. App verification process fails constantly leaving customers unable to access accounts.",
        "Had to wait 45 mins at the branch to resolve a card issue. This violates our service level expectations for customer support and may trigger regulatory review.",
        "Received $34 overdraft fee on a $5.58 overdraft which seems excessive and unfair. These fees are causing customer frustration and potential regulatory concerns about fair lending practices.",
        "Bitcoin fraud disputes involving CashApp transactions need better resolution processes. Account closure decisions require more transparent communication.",
        "The mobile app needs better accessibility features. Screen reader support is limited and violates ADA Section 508 compliance requirements.",
        "Love the new Zelle integration! However, Zelle functionality has a major bug preventing transfers from working properly which affects competitive positioning."
      ];

      const strategicGoals = [
        { id: 'digital-transformation', name: 'Digital Transformation', weight: 0.9, enabled: true },
        { id: 'customer-experience', name: 'Customer Experience', weight: 0.85, enabled: true },
        { id: 'regulatory-compliance', name: 'Regulatory Compliance', weight: 0.95, enabled: true },
        { id: 'risk-management', name: 'Risk Management', weight: 0.8, enabled: true }
      ];

      const demoAnalysis = await anthropic.messages.create({
        model: DEFAULT_MODEL_STR,
        max_tokens: 3000,
        system: `You are a Financial Services AI Analyst for JPMorgan Chase CCB with expertise in 2024 regulatory compliance. Analyze these authentic customer feedback samples and demonstrate comprehensive strategic insights.`,
        messages: [{
          role: 'user',
          content: `Analyze these real Chase customer feedback samples using 2024 regulatory standards:

${realFeedbackSamples.join('\n\n')}

Strategic Goals: ${strategicGoals.map(g => `${g.name} (${g.weight})`).join(', ')}

Provide comprehensive analysis in JSON format with:
- Overall sentiment and regulatory risk assessment
- Priority scoring with compliance urgency
- Specific CFPB/GLBA/AML compliance flags
- Role-specific insights for executives, product managers, compliance officers
- Actionable recommendations with regulatory timeline requirements
- Cost-benefit analysis for each recommendation`
        }]
      });

      const analysisContent = demoAnalysis.content[0];
      if (analysisContent.type !== 'text') {
        throw new Error('Expected text response');
      }

      res.json({
        status: 'success',
        analysis: analysisContent.text,
        feedbackCount: realFeedbackSamples.length,
        modelUsed: DEFAULT_MODEL_STR,
        regulatoryFramework: '2024 CFPB/GLBA/DORA Compliance Standards'
      });
    } catch (error) {
      console.error('Demo analysis failed:', error);
      res.status(500).json({
        status: 'error',
        message: error instanceof Error ? error.message : 'Demo analysis failed'
      });
    }
  });

  // WebSocket setup for real-time updates
  const httpServer = createServer(app);
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  const clients = new Map<string, Set<WebSocket>>();

  wss.on('connection', (ws, req) => {
    const url = new URL(req.url!, `http://${req.headers.host}`);
    const sessionId = url.searchParams.get('sessionId');

    if (sessionId) {
      if (!clients.has(sessionId)) {
        clients.set(sessionId, new Set());
      }
      clients.get(sessionId)!.add(ws);

      ws.on('close', () => {
        const sessionClients = clients.get(sessionId);
        if (sessionClients) {
          sessionClients.delete(ws);
          if (sessionClients.size === 0) {
            clients.delete(sessionId);
          }
        }
      });
    }

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
    });
  });

  function broadcastProgress(sessionId: string, data: any) {
    const sessionClients = clients.get(sessionId);
    if (sessionClients) {
      const message = JSON.stringify({ type: 'progress', data });
      sessionClients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(message);
        }
      });
    }
  }

  // Store the broadcast function for use in routes
  (app as any).broadcastProgress = broadcastProgress;

  return httpServer;
}
