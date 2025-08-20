import { createClient } from '@sanity/client'

// Sanity client configuration for JPMorgan Chase AI Feedback Platform
export const sanityClient = createClient({
  projectId: process.env.SANITY_PROJECT_ID || '',
  dataset: process.env.SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN || '',
  useCdn: false, // Use live data for financial applications
  perspective: 'published'
})

// Type definitions for our Sanity documents
export interface FeedbackEntry {
  _id: string
  _type: 'feedbackEntry'
  title: string
  content: string
  source: string
  sentiment: 'positive' | 'neutral' | 'negative'
  priority: 'critical' | 'high' | 'medium' | 'low'
  categories: string[]
  complianceFlags: string[]
  strategicInsights: {
    digitalTransformation: number
    customerExperience: number
    operationalEfficiency: number
    riskManagement: number
  }
  processedAt: string
  customerSegment: string
}

export interface StrategicReport {
  _id: string
  _type: 'strategicReport'
  title: string
  reportType: string
  timeRange: {
    startDate: string
    endDate: string
  }
  keyMetrics: {
    totalFeedback: number
    sentimentBreakdown: {
      positive: number
      neutral: number
      negative: number
    }
    priorityDistribution: {
      critical: number
      high: number
      medium: number
      low: number
    }
  }
  strategicRecommendations: Array<{
    category: string
    recommendation: string
    impactScore: number
    implementationTimeframe: string
  }>
  complianceAlerts: Array<{
    alertType: string
    description: string
    severity: string
  }>
  generatedAt: string
}

// Groq queries for common use cases
export const queries = {
  // Get all feedback entries with filters
  getAllFeedback: `*[_type == "feedbackEntry"] | order(processedAt desc)`,
  
  // Get feedback by source
  getFeedbackBySource: (source: string) => 
    `*[_type == "feedbackEntry" && source == "${source}"] | order(processedAt desc)`,
  
  // Get feedback by sentiment
  getFeedbackBySentiment: (sentiment: string) => 
    `*[_type == "feedbackEntry" && sentiment == "${sentiment}"] | order(processedAt desc)`,
  
  // Get high-priority feedback
  getHighPriorityFeedback: 
    `*[_type == "feedbackEntry" && priority in ["critical", "high"]] | order(processedAt desc)`,
  
  // Get feedback with compliance flags
  getComplianceFlaggedFeedback: 
    `*[_type == "feedbackEntry" && count(complianceFlags) > 0] | order(processedAt desc)`,
  
  // Get recent strategic reports
  getRecentReports: 
    `*[_type == "strategicReport"] | order(generatedAt desc)[0...10]`,
  
  // Get feedback analytics for dashboard
  getFeedbackAnalytics: `
    {
      "totalEntries": count(*[_type == "feedbackEntry"]),
      "sentimentBreakdown": {
        "positive": count(*[_type == "feedbackEntry" && sentiment == "positive"]),
        "neutral": count(*[_type == "feedbackEntry" && sentiment == "neutral"]),
        "negative": count(*[_type == "feedbackEntry" && sentiment == "negative"])
      },
      "priorityBreakdown": {
        "critical": count(*[_type == "feedbackEntry" && priority == "critical"]),
        "high": count(*[_type == "feedbackEntry" && priority == "high"]),
        "medium": count(*[_type == "feedbackEntry" && priority == "medium"]),
        "low": count(*[_type == "feedbackEntry" && priority == "low"])
      },
      "sourceBreakdown": {
        "mobile_app": count(*[_type == "feedbackEntry" && source == "mobile_app"]),
        "online_banking": count(*[_type == "feedbackEntry" && source == "online_banking"]),
        "branch": count(*[_type == "feedbackEntry" && source == "branch"]),
        "atm": count(*[_type == "feedbackEntry" && source == "atm"]),
        "call_center": count(*[_type == "feedbackEntry" && source == "call_center"])
      },
      "complianceAlerts": count(*[_type == "feedbackEntry" && count(complianceFlags) > 0])
    }
  `
}

// Sanity service functions
export class SanityService {
  
  // Create a new feedback entry
  async createFeedbackEntry(feedbackData: Omit<FeedbackEntry, '_id' | '_type'>): Promise<FeedbackEntry> {
    try {
      const result = await sanityClient.create({
        _type: 'feedbackEntry',
        ...feedbackData
      })
      return result as FeedbackEntry
    } catch (error) {
      console.error('Error creating feedback entry:', error)
      throw error
    }
  }

  // Get feedback entries with optional filters
  async getFeedbackEntries(filters?: {
    source?: string
    sentiment?: string
    priority?: string
    limit?: number
  }): Promise<FeedbackEntry[]> {
    try {
      let query = '*[_type == "feedbackEntry"'
      
      if (filters?.source) query += ` && source == "${filters.source}"`
      if (filters?.sentiment) query += ` && sentiment == "${filters.sentiment}"`
      if (filters?.priority) query += ` && priority == "${filters.priority}"`
      
      query += '] | order(processedAt desc)'
      
      if (filters?.limit) query += `[0...${filters.limit}]`
      
      const result = await sanityClient.fetch(query)
      return result
    } catch (error) {
      console.error('Error fetching feedback entries:', error)
      throw error
    }
  }

  // Get analytics data for dashboard
  async getFeedbackAnalytics() {
    try {
      const result = await sanityClient.fetch(queries.getFeedbackAnalytics)
      return result
    } catch (error) {
      console.error('Error fetching analytics:', error)
      throw error
    }
  }

  // Create a strategic report
  async createStrategicReport(reportData: Omit<StrategicReport, '_id' | '_type'>): Promise<StrategicReport> {
    try {
      const result = await sanityClient.create({
        _type: 'strategicReport',
        ...reportData
      })
      return result as StrategicReport
    } catch (error) {
      console.error('Error creating strategic report:', error)
      throw error
    }
  }

  // Get strategic reports
  async getStrategicReports(limit: number = 10): Promise<StrategicReport[]> {
    try {
      const query = `*[_type == "strategicReport"] | order(generatedAt desc)[0...${limit}]`
      const result = await sanityClient.fetch(query)
      return result
    } catch (error) {
      console.error('Error fetching strategic reports:', error)
      throw error
    }
  }

  // Search feedback with text query
  async searchFeedback(searchTerm: string, limit: number = 20): Promise<FeedbackEntry[]> {
    try {
      const query = `*[_type == "feedbackEntry" && (title match "${searchTerm}*" || content match "${searchTerm}*")] | order(processedAt desc)[0...${limit}]`
      const result = await sanityClient.fetch(query)
      return result
    } catch (error) {
      console.error('Error searching feedback:', error)
      throw error
    }
  }

  // Get compliance flagged feedback
  async getComplianceFlaggedFeedback(): Promise<FeedbackEntry[]> {
    try {
      const result = await sanityClient.fetch(queries.getComplianceFlaggedFeedback)
      return result
    } catch (error) {
      console.error('Error fetching compliance flagged feedback:', error)
      throw error
    }
  }
}

// Export singleton instance
export const sanityService = new SanityService()