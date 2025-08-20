import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FeedbackInput } from "@/components/feedback-input";
import { ProcessingTab } from "@/components/processing-tab";
import { ResultsTab } from "@/components/results-tab";
import { DemoPanel } from "@/components/demo-panel";

import { PresentationSummary } from "@/components/presentation-summary";
import { IntelligentInsights } from "@/components/intelligent-insights";
import { CompetitiveIntelligence } from "@/components/competitive-intelligence";
import { LiveMonitoring } from "@/components/live-monitoring";
import { useWebSocket, type ProgressData } from "@/lib/websocket";
import { useToast } from "@/hooks/use-toast";
import { BrainCircuit, Upload, Zap, TrendingUp, Settings, Brain, Target, Activity, Sparkles } from "lucide-react";
import { CustomLogo } from "@/components/custom-logo";
import { PremiumCard, MetricDisplay, StatusIndicator } from "@/components/enhanced-cards";
import { ThemeToggle } from "@/components/theme-toggle";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { StrategicInsight } from "@shared/schema";

interface StrategicGoal {
  id: string;
  name: string;
  weight: number;
  enabled: boolean;
}

interface ResultsSummary {
  totalFeedback: number;
  highPriorityCount: number;
  averageConfidence: number;
  processingTime: string;
}

// Import StrategicInsight from schema instead of defining locally

interface ProcessingResults {
  sessionId: string;
  summary: ResultsSummary;
  insights: any[]; // Use any for now to avoid type conflicts
  status: string;
}

export default function FeedbackSystem() {
  const [activeTab, setActiveTab] = useState<'input' | 'processing' | 'results' | 'intelligence' | 'competitive' | 'monitoring'>('input');
  const [selectedRole, setSelectedRole] = useState('product-manager');
  const [feedbackText, setFeedbackText] = useState('');
  const [strategicGoals, setStrategicGoals] = useState<StrategicGoal[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [processingTime, setProcessingTime] = useState('0.0s');
  const [feedbackCount, setFeedbackCount] = useState(0);
  const [currentInsight, setCurrentInsight] = useState<string>();
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<ProcessingResults | null>(null);

  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { lastMessage } = useWebSocket(currentSessionId);

  // Handle WebSocket messages
  useEffect(() => {
    if (lastMessage && lastMessage.type === 'progress') {
      const progressData: ProgressData = lastMessage.data;
      
      setProcessingProgress(progressData.progress);
      setCurrentInsight(progressData.currentInsight);
      
      if (progressData.completed && progressData.results) {
        setResults(progressData.results);
        setActiveTab('results');
        toast({
          title: "Processing Complete",
          description: `Successfully analyzed ${progressData.results.summary.totalFeedback} feedback entries`,
        });
      }
    }
  }, [lastMessage, toast]);

  // Create feedback session mutation
  const createSessionMutation = useMutation({
    mutationFn: async (data: { rawFeedback: string; strategicGoals: StrategicGoal[] }) => {
      const response = await apiRequest('POST', '/api/feedback/sessions', {
        rawFeedback: data.rawFeedback,
        strategicGoals: data.strategicGoals,
        status: 'pending',
      });
      return response.json();
    },
    onSuccess: (session) => {
      setCurrentSessionId(session.id);
      setFeedbackCount(feedbackText.split(/\n\s*\n/).filter(t => t.trim()).length);
      processSessionMutation.mutate(session.id);
    },
    onError: (error) => {
      setError(error instanceof Error ? error.message : 'Failed to create session');
      setActiveTab('input');
    },
  });

  // Process session mutation
  const processSessionMutation = useMutation({
    mutationFn: async (sessionId: string) => {
      const response = await apiRequest('POST', `/api/feedback/sessions/${sessionId}/process`);
      return response.json();
    },
    onSuccess: (results) => {
      setResults(results);
      setActiveTab('results');
    },
    onError: (error) => {
      setError(error instanceof Error ? error.message : 'Processing failed');
      setActiveTab('input');
    },
  });

  // Get session results query
  const { refetch: refetchResults, isRefetching } = useQuery({
    queryKey: ['/api/feedback/sessions', currentSessionId, 'results'],
    enabled: false,
  });

  const handleProcessFeedback = () => {
    if (!feedbackText.trim()) {
      setError('Please enter feedback text');
      return;
    }

    setError(null);
    setActiveTab('processing');
    setProcessingProgress(0);
    
    const startTime = Date.now();
    const timer = setInterval(() => {
      setProcessingTime(`${((Date.now() - startTime) / 1000).toFixed(1)}s`);
    }, 100);

    createSessionMutation.mutate({
      rawFeedback: feedbackText,
      strategicGoals: strategicGoals.filter(g => g.enabled),
    });

    // Clear timer when processing completes
    setTimeout(() => clearInterval(timer), 30000);
  };

  const handleCancelProcessing = () => {
    setActiveTab('input');
    setError('Processing cancelled by user');
    setCurrentSessionId(null);
  };

  const handleRefresh = async () => {
    if (currentSessionId) {
      try {
        const response = await apiRequest('GET', `/api/feedback/sessions/${currentSessionId}/results`);
        const data = await response.json();
        setResults(data);
      } catch (error) {
        console.error('Failed to refresh results:', error);
        setError('Failed to refresh results');
      }
    }
  };

  // Demo data loader
  const handleLoadDemo = (demoType: string) => {
    const demoData = {
      'chase-mobile': `Chase App Review: "The mobile check deposit feature crashes every time I try to deposit checks over $5,000. This has happened 8 times in the past month and forces me to visit a branch."

Chase App Review: "Authentication process keeps failing even with correct biometric data. Unable to access my account for 3 days. Customer service said it's a known technical issue."

Chase App Review: "Love the new Zelle integration but it has a major bug - transfers over $1,000 get stuck in pending status for days."

Chase App Review: "The app's accessibility features are terrible. Screen reader support doesn't work properly, violating ADA compliance."

Chase Support Ticket: "Overdraft fee of $34 on a $3.50 overdraft seems excessive and unfair. This policy is causing customer frustration."`,

      'branch-experience': `Branch Feedback: "Waited 45 minutes at Downtown Chase branch just to resolve a simple card issue. This violates promised 15-minute service levels."

ATM Feedback: "ATM at 5th Avenue location has been out of service for 2 weeks. No alternative nearby, causing major inconvenience."

Branch Survey: "Teller was very helpful but the wait times are consistently over 30 minutes during lunch hours."

Customer Experience: "The new branch layout is confusing and there's insufficient staff during peak hours."

Service Quality: "Personal banker was knowledgeable but appointment scheduling system is broken - had to reschedule 3 times."`,

      'regulatory-compliance': `Compliance Concern: "Fee disclosure on my statement is unclear. Hidden charges appear without proper notification, potentially violating CFPB guidelines."

Fair Lending Issue: "Mortgage application denied with no clear explanation. Suspect discriminatory practices based on zip code."

Privacy Concern: "Received marketing calls after opting out. This violates GLBA privacy requirements and CAN-SPAM regulations."

AML Alert: "Large cash deposits flagged incorrectly, causing account freeze for 2 weeks without proper customer communication."

DORA Compliance: "Online banking outage lasted 6 hours with no backup systems, potentially violating Digital Operational Resilience Act requirements."`
    };

    setFeedbackText(demoData[demoType as keyof typeof demoData] || '');
    setStrategicGoals([
      { id: 'digital-transformation', name: 'Digital Transformation', weight: 0.9, enabled: true },
      { id: 'customer-experience', name: 'Customer Experience', weight: 0.85, enabled: true },
      { id: 'regulatory-compliance', name: 'Regulatory Compliance', weight: 0.95, enabled: true },
      { id: 'risk-management', name: 'Risk Management', weight: 0.8, enabled: true }
    ]);
    
    toast({
      title: "Demo Data Loaded",
      description: `${demoType === 'chase-mobile' ? 'Chase Mobile App' : demoType === 'branch-experience' ? 'Branch & ATM' : 'Regulatory & Compliance'} scenario ready for analysis`,
    });
  };

  const TabButton = ({ 
    id, 
    icon: Icon, 
    label, 
    isActive 
  }: { 
    id: 'input' | 'processing' | 'results' | 'intelligence' | 'competitive' | 'monitoring'; 
    icon: any; 
    label: string; 
    isActive: boolean; 
  }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`px-6 py-4 text-sm font-semibold rounded-t-lg transition-all duration-300 transform ${
        isActive 
          ? 'tab-active scale-105' 
          : 'text-slate-text hover:text-blue-accent hover:bg-blue-50 interactive-card'
      }`}
    >
      <div className="flex items-center space-x-2">
        <Icon className="w-4 h-4" />
        <span>{label}</span>
      </div>
    </button>
  );

  return (
    <div className="min-h-screen content-section">
      {/* Header Section */}
      <header className="banking-header shadow-premium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            {/* Enhanced Logo and Title */}
            <div className="flex items-center space-x-5">
              <CustomLogo className="w-auto h-12" />
              <div className="border-l border-gray-300 pl-5">
                <h1 className="text-title text-navy-deep font-serif font-bold letter-spacing-wide text-shadow">
                  <span className="gradient-text">JPMorgan Chase</span>{" "}
                  <span className="text-charcoal">Consumer Banking</span>
                </h1>
                <div className="flex items-center mt-2">
                  <Sparkles className="w-4 h-4 text-blue-accent mr-2" />
                  <p className="text-gray-warm font-medium tracking-wide text-body">
                    AI-Powered Customer Intelligence Platform
                  </p>
                </div>
              </div>
            </div>
            
            {/* Controls */}
            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <ThemeToggle />
              
              {/* Settings Button */}
              <Button 
                variant="ghost" 
                size="sm"
                className="p-2 text-gray-warm hover:text-blue-accent"
              >
                <Settings className="w-5 h-5" />
              </Button>
              
              {/* Role Selector */}
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger className="w-48 bg-white border-gray-300 text-charcoal font-medium">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="executive">Executive</SelectItem>
                  <SelectItem value="product-manager">Product Manager</SelectItem>
                  <SelectItem value="compliance">Compliance Officer</SelectItem>
                  <SelectItem value="analyst">Business Analyst</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced Tab Navigation */}
      <nav className="bg-white border-b-2 border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-2 overflow-x-auto">
            <TabButton 
              id="input" 
              icon={Upload} 
              label="Input Feedback" 
              isActive={activeTab === 'input'} 
            />
            <TabButton 
              id="processing" 
              icon={Zap} 
              label="AI Processing" 
              isActive={activeTab === 'processing'} 
            />
            <TabButton 
              id="results" 
              icon={TrendingUp} 
              label="Strategic Insights" 
              isActive={activeTab === 'results'} 
            />
            <TabButton 
              id="intelligence" 
              icon={Brain} 
              label="AI Intelligence" 
              isActive={activeTab === 'intelligence'} 
            />
            <TabButton 
              id="competitive" 
              icon={Target} 
              label="Competitive Intel" 
              isActive={activeTab === 'competitive'} 
            />
            <TabButton 
              id="monitoring" 
              icon={Activity} 
              label="Live Monitor" 
              isActive={activeTab === 'monitoring'} 
            />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'input' && (
          <div className="space-y-6">
            <PresentationSummary />
            <DemoPanel 
              onLoadDemo={handleLoadDemo}
              isLoading={createSessionMutation.isPending || processSessionMutation.isPending}
            />
            <FeedbackInput
              feedbackText={feedbackText}
              onFeedbackChange={setFeedbackText}
              strategicGoals={strategicGoals}
              onStrategicGoalsChange={setStrategicGoals}
              onProcess={handleProcessFeedback}
              isProcessing={createSessionMutation.isPending || processSessionMutation.isPending}
              error={error}
            />
          </div>
        )}

        {activeTab === 'processing' && (
          <ProcessingTab
            progress={processingProgress}
            processingTime={processingTime}
            feedbackCount={feedbackCount}
            currentInsight={currentInsight}
            onCancel={handleCancelProcessing}
          />
        )}

        {activeTab === 'results' && results && (
          <ResultsTab
            sessionId={results.sessionId}
            summary={results.summary}
            insights={results.insights}
            onRefresh={handleRefresh}
            isRefreshing={isRefetching}
          />
        )}

        {activeTab === 'intelligence' && (
          <IntelligentInsights insights={results?.insights} />
        )}

        {activeTab === 'competitive' && (
          <CompetitiveIntelligence />
        )}

        {activeTab === 'monitoring' && (
          <LiveMonitoring />
        )}
      </main>
      
      
    </div>
  );
}
