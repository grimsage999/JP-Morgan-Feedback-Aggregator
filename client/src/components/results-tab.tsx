import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExportDropdown } from "@/components/ui/export-dropdown";
import { 
  FileText, AlertTriangle, TrendingUp, Clock, 
  AlertCircle, CheckCircle, Shield, Filter, RefreshCw 
} from "lucide-react";
import { RoleAnalytics } from "./role-analytics";

interface ResultsSummary {
  totalFeedback: number;
  highPriorityCount: number;
  averageConfidence: number;
  processingTime: string;
}

interface StrategicInsight {
  id: string;
  title: string;
  description: string;
  category: 'Product Issues' | 'Service Quality' | 'Feature Request' | 'Unclear Fee Disclosure' | 'Privacy Concern' | 'Regulatory Compliance' | 'Strategic Input';
  priority: 'high' | 'medium' | 'low';
  priorityScore: number;
  priorityBreakdown: {
    clientImpact: number;
    strategicAlignment: number;
    marketOpportunity: number;
    competitiveUrgency: number;
    regulatoryBoost: number;
  };
  confidence: number;
  strategicAlignment: string;
  alignmentScore: number;
  clientImpact: string;
  businessValue: 'high' | 'medium' | 'low';
  estimatedEffort: 'high' | 'medium' | 'low';
  recommendedActions: string[];
  complianceFlag: boolean;
  regulatoryTrend?: string;
  roleSpecificInsights: {
    complianceOfficer: string;
    executive: string;
    productManager: string;
    businessAnalyst: string;
  };
  topicModeling: string[];
  intent: 'Bug Report' | 'Feature Request' | 'Strategic Input' | 'Compliance Issue';
  sentiment: 'positive' | 'negative' | 'neutral';
  createdAt: string;
}

interface ResultsTabProps {
  sessionId: string;
  summary: ResultsSummary;
  insights: StrategicInsight[];
  onRefresh: () => void;
  isRefreshing?: boolean;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Product Issues':
      return <AlertCircle className="w-5 h-5 text-red-600" />;
    case 'Feature Request':
      return <TrendingUp className="w-5 h-5 text-blue-600" />;
    case 'Regulatory Compliance':
    case 'Unclear Fee Disclosure':
    case 'Privacy Concern':
      return <Shield className="w-5 h-5 text-yellow-600" />;
    case 'Service Quality':
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    case 'Strategic Input':
      return <FileText className="w-5 h-5 text-purple-600" />;
    default:
      return <FileText className="w-5 h-5 text-gray-600" />;
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'low':
      return 'bg-green-100 text-green-800 border-green-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Product Issues':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'Feature Request':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'Regulatory Compliance':
    case 'Unclear Fee Disclosure':
    case 'Privacy Concern':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'Service Quality':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'Strategic Input':
      return 'bg-purple-100 text-purple-800 border-purple-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

export function ResultsTab({ 
  sessionId, 
  summary, 
  insights, 
  onRefresh, 
  isRefreshing = false 
}: ResultsTabProps) {
  // Calculate sentiment distribution based on actual sentiment field
  const sentimentData = {
    negative: Math.round((insights.filter(i => i.sentiment === 'negative').length / insights.length) * 100) || 0,
    positive: Math.round((insights.filter(i => i.sentiment === 'positive').length / insights.length) * 100) || 0,
    neutral: Math.round((insights.filter(i => i.sentiment === 'neutral').length / insights.length) * 100) || 0,
  };

  // Calculate category distribution with updated category names
  const categoryData = {
    bugs: Math.round((insights.filter(i => i.category === 'Product Issues').length / insights.length) * 100) || 0,
    features: Math.round((insights.filter(i => i.category === 'Feature Request').length / insights.length) * 100) || 0,
    strategic: Math.round((insights.filter(i => i.category === 'Strategic Input').length / insights.length) * 100) || 0,
  };

  return (
    <div className="animate-fade-in space-y-8">
      {/* Executive Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-blue-50 border-blue-200 card-elevation">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-meta text-blue-600 font-medium">Total Feedback</p>
                <p className="text-2xl font-bold text-blue-900">{summary.totalFeedback}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-red-50 border-red-200 card-elevation">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-meta text-red-600 font-medium">High Priority</p>
                <p className="text-2xl font-bold text-red-900">{summary.highPriorityCount}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-green-50 border-green-200 card-elevation">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-meta text-green-600 font-medium">Avg Confidence</p>
                <p className="text-2xl font-bold text-green-900">
                  {(summary.averageConfidence * 100).toFixed(1)}%
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-purple-50 border-purple-200 card-elevation">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-meta text-purple-600 font-medium">Processing Time</p>
                <p className="text-2xl font-bold text-purple-900">{summary.processingTime}</p>
              </div>
              <Clock className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Actions Bar */}
      <div className="flex justify-between items-center">
        <h2 className="text-section text-navy-deep font-serif font-semibold">
          Strategic Insights Analysis
        </h2>
        
        <div className="flex items-center space-x-3">
          <ExportDropdown sessionId={sessionId} />
          
          <Button variant="outline" className="bg-gray-100 text-charcoal hover:bg-gray-200">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          
          <Button 
            variant="outline" 
            onClick={onRefresh}
            disabled={isRefreshing}
            className="bg-gray-100 text-charcoal hover:bg-gray-200"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </Button>
        </div>
      </div>
      
      {/* Filter and Sort Controls */}
      <div className="flex flex-wrap items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Sort by:</label>
          <select className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
            <option value="priority">Priority Score</option>
            <option value="confidence">Confidence</option>
            <option value="category">Category</option>
            <option value="date">Date Created</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Filter:</label>
          <select className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
            <option value="all">All Insights</option>
            <option value="high">High Priority Only</option>
            <option value="compliance">Compliance Issues</option>
            <option value="Product Issues">Product Issues</option>
            <option value="Feature Request">Feature Requests</option>
          </select>
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <span className="text-sm text-gray-600">
            {insights.length} insights found
          </span>
        </div>
      </div>

      {/* Improved Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {insights.map(insight => (
          <Card key={insight.id} className="h-fit shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 bg-white">
            <CardContent className="p-0">
              {/* Card Header with Fixed Confidence Score */}
              <div className="p-4 pb-3 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <div className="p-2.5 bg-white rounded-lg shadow-sm border shrink-0">
                      {getCategoryIcon(insight.category)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-gray-900 text-base leading-tight mb-1" title={insight.title}>
                        {insight.title.length > 50 ? `${insight.title.substring(0, 47)}...` : insight.title}
                      </h3>
                    </div>
                  </div>
                  <div className="shrink-0 ml-3">
                    <div className="inline-flex items-center px-2.5 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full border border-green-200">
                      {(insight.confidence * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className={`text-xs font-medium px-2 py-1 ${getPriorityColor(insight.priority)}`}>
                    {insight.priority.toUpperCase()}
                  </Badge>
                  <Badge className={`text-xs font-medium px-2 py-1 ${getCategoryColor(insight.category)}`}>
                    {insight.category.replace(/([A-Z])/g, ' $1').trim().toUpperCase()}
                  </Badge>
                  {insight.complianceFlag && (
                    <Badge className="text-xs font-medium px-2 py-1 bg-red-100 text-red-800 border border-red-200">
                      COMPLIANCE
                    </Badge>
                  )}
                </div>
              </div>

              {/* Tabbed Content Area */}
              <div className="p-4">
                {/* Tab Navigation */}
                <div className="flex border-b border-gray-200 mb-4">
                  <button className="px-3 py-2 text-sm font-medium text-blue-600 border-b-2 border-blue-600 bg-blue-50 rounded-t">
                    Overview
                  </button>
                  <button className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-t transition-colors">
                    Impact
                  </button>
                  <button className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-t transition-colors">
                    Actions
                  </button>
                </div>
                
                {/* Overview Tab Content */}
                <div className="space-y-4">
                  <div className="max-h-32 overflow-y-auto pr-2 custom-scrollbar">
                    <p className="text-sm text-gray-700 leading-relaxed line-height-1.6">
                      {insight.description}
                    </p>
                  </div>
                  
                  {/* Priority Score Breakdown */}
                  {insight.priorityScore && (
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-lg border border-blue-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-blue-900">Priority Score</span>
                        <span className="text-lg font-bold text-blue-900">{insight.priorityScore}/100</span>
                      </div>
                      <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="text-blue-700">Client Impact:</span>
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-blue-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-blue-600 rounded-full transition-all duration-500"
                                style={{ width: `${((insight.priorityBreakdown?.clientImpact || 0) / 40) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-blue-800 font-medium">{insight.priorityBreakdown?.clientImpact || 0}/40</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-blue-700">Strategic:</span>
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-blue-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-blue-600 rounded-full transition-all duration-500"
                                style={{ width: `${((insight.priorityBreakdown?.strategicAlignment || 0) / 30) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-blue-800 font-medium">{insight.priorityBreakdown?.strategicAlignment || 0}/30</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-blue-700">Market:</span>
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-blue-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-blue-600 rounded-full transition-all duration-500"
                                style={{ width: `${((insight.priorityBreakdown?.marketOpportunity || 0) / 20) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-blue-800 font-medium">{insight.priorityBreakdown?.marketOpportunity || 0}/20</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Strategic Alignment Section */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-lg border border-green-100 mt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-green-800 font-medium">
                        {insight.strategicAlignment}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-green-900 bg-green-100 px-2 py-1 rounded">
                      {(insight.alignmentScore * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>

                {/* Compact Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="text-center p-3 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border">
                    <p className="text-xs text-gray-600 font-medium mb-1">Business Value</p>
                    <p className={`text-sm font-bold ${
                      insight.businessValue === 'high' ? 'text-green-600' :
                      insight.businessValue === 'medium' ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {insight.businessValue.charAt(0).toUpperCase() + insight.businessValue.slice(1)}
                    </p>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border">
                    <p className="text-xs text-gray-600 font-medium mb-1">Development Effort</p>
                    <p className="text-sm font-bold text-gray-700">
                      {insight.estimatedEffort.charAt(0).toUpperCase() + insight.estimatedEffort.slice(1)}
                    </p>
                  </div>
                </div>

                {/* Collapsible Recommended Actions */}
                <details className="group mt-4">
                  <summary className="cursor-pointer flex items-center justify-between py-2.5 px-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors border">
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      Actions ({insight.recommendedActions.length})
                    </span>
                    <svg className="w-4 h-4 transition-transform duration-200 group-open:rotate-180 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="mt-2 space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
                    {insight.recommendedActions.map((action, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-100 rounded-lg hover:bg-blue-100 transition-colors">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2.5 shrink-0"></div>
                        <span className="text-sm text-blue-900 leading-relaxed">{action}</span>
                      </div>
                    ))}
                  </div>
                </details>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between mt-8 p-4 bg-gray-50 rounded-lg">
        <div className="text-sm text-gray-600">
          Showing <span className="font-medium">{insights.length}</span> of <span className="font-medium">{insights.length}</span> insights
        </div>
        <div className="flex items-center gap-2">
          <button 
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" 
            disabled
          >
            Previous
          </button>
          <span className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md font-medium">1</span>
          <button 
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" 
            disabled
          >
            Next
          </button>
        </div>
      </div>
      
      {/* Analytics Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sentiment Distribution */}
        <Card className="card-elevation">
          <CardContent className="p-6">
            <h3 className="text-lg text-navy-deep font-serif font-semibold mb-4">
              Sentiment Distribution
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span className="text-charcoal">Negative</span>
                </div>
                <span className="font-semibold text-charcoal">{sentimentData.negative}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-red-500 h-2 rounded-full transition-all duration-500" 
                  style={{ width: `${sentimentData.negative}%` }}
                ></div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span className="text-charcoal">Positive</span>
                </div>
                <span className="font-semibold text-charcoal">{sentimentData.positive}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-500" 
                  style={{ width: `${sentimentData.positive}%` }}
                ></div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-gray-500 rounded"></div>
                  <span className="text-charcoal">Neutral</span>
                </div>
                <span className="font-semibold text-charcoal">{sentimentData.neutral}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gray-500 h-2 rounded-full transition-all duration-500" 
                  style={{ width: `${sentimentData.neutral}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Category Distribution */}
        <Card className="card-elevation">
          <CardContent className="p-6">
            <h3 className="text-lg text-navy-deep font-serif font-semibold mb-4">
              Category Distribution
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <AlertCircle className="w-4 h-4 text-orange-500" />
                  <span className="text-charcoal">Bug Reports</span>
                </div>
                <span className="font-semibold text-charcoal">{categoryData.bugs}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-orange-500 h-2 rounded-full transition-all duration-500" 
                  style={{ width: `${categoryData.bugs}%` }}
                ></div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-4 h-4 text-blue-500" />
                  <span className="text-charcoal">Feature Requests</span>
                </div>
                <span className="font-semibold text-charcoal">{categoryData.features}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-500" 
                  style={{ width: `${categoryData.features}%` }}
                ></div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Shield className="w-4 h-4 text-purple-500" />
                  <span className="text-charcoal">Strategic Input</span>
                </div>
                <span className="font-semibold text-charcoal">{categoryData.strategic}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full transition-all duration-500" 
                  style={{ width: `${categoryData.strategic}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Role-Based Analytics Dashboard */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-6 text-navy-deep font-serif">Role-Based Analytics Dashboard</h2>
        <RoleAnalytics insights={insights} summary={summary} />
      </div>
    </div>
  );
}
