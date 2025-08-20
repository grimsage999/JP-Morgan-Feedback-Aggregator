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
    case 'bug':
      return <AlertCircle className="w-5 h-5 text-red-600" />;
    case 'feature_request':
      return <TrendingUp className="w-5 h-5 text-blue-600" />;
    case 'compliance':
      return <Shield className="w-5 h-5 text-purple-600" />;
    case 'strategic_input':
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    default:
      return <FileText className="w-5 h-5 text-gray-600" />;
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-600';
    case 'medium':
      return 'bg-yellow-100 text-yellow-600';
    case 'low':
      return 'bg-green-100 text-green-600';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'bug':
      return 'bg-orange-100 text-orange-600';
    case 'feature_request':
      return 'bg-blue-100 text-blue-600';
    case 'compliance':
      return 'bg-purple-100 text-purple-600';
    case 'strategic_input':
      return 'bg-green-100 text-green-600';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

export function ResultsTab({ 
  sessionId, 
  summary, 
  insights, 
  onRefresh, 
  isRefreshing = false 
}: ResultsTabProps) {
  // Calculate sentiment distribution
  const sentimentData = {
    negative: Math.round((insights.filter(i => i.category === 'bug').length / insights.length) * 100) || 0,
    positive: Math.round((insights.filter(i => i.category === 'strategic_input').length / insights.length) * 100) || 0,
    neutral: Math.round((insights.filter(i => ['feature_request', 'compliance'].includes(i.category)).length / insights.length) * 100) || 0,
  };

  // Calculate category distribution
  const categoryData = {
    bugs: Math.round((insights.filter(i => i.category === 'bug').length / insights.length) * 100) || 0,
    features: Math.round((insights.filter(i => i.category === 'feature_request').length / insights.length) * 100) || 0,
    strategic: Math.round((insights.filter(i => i.category === 'strategic_input').length / insights.length) * 100) || 0,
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
      
      {/* Insights Grid */}
      <div className="data-grid">
        {insights.map(insight => (
          <Card key={insight.id} className="insight-card">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    {getCategoryIcon(insight.category)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal">{insight.title}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge className={`text-xs font-medium ${getPriorityColor(insight.priority)}`}>
                        {insight.priority.toUpperCase()} PRIORITY
                      </Badge>
                      <Badge className={`text-xs font-medium ${getCategoryColor(insight.category)}`}>
                        {insight.category.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </div>
                <span className="text-meta text-green-600 font-semibold">
                  {(insight.confidence * 100).toFixed(0)}% Confidence
                </span>
              </div>
              
              <p className="text-slate-text text-body mb-4">
                {insight.description}
              </p>
              
              {/* Strategic Alignment */}
              <div className="bg-gray-50 p-3 rounded-lg mb-4">
                <div className="flex items-center justify-between text-meta">
                  <span className="text-slate-text">
                    Strategic Alignment: <span className="font-semibold">{insight.strategicAlignment}</span>
                  </span>
                  <span className="text-green-600 font-semibold">
                    {(insight.alignmentScore * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
              
              {/* Impact Factors */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="text-center">
                  <p className="text-meta text-slate-text">Client Impact</p>
                  <p className={`font-bold ${
                    insight.clientImpact.toLowerCase().includes('high') ? 'text-red-600' :
                    insight.clientImpact.toLowerCase().includes('medium') ? 'text-yellow-600' :
                    'text-green-600'
                  }`}>
                    {insight.clientImpact}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-meta text-slate-text">Business Value</p>
                  <p className={`font-bold ${
                    insight.businessValue === 'high' ? 'text-green-600' :
                    insight.businessValue === 'medium' ? 'text-yellow-600' :
                    'text-red-600'
                  }`}>
                    {insight.businessValue.charAt(0).toUpperCase() + insight.businessValue.slice(1)}
                  </p>
                </div>
              </div>
              
              {/* Recommended Actions */}
              <div className="border-t pt-4">
                <h4 className="font-medium text-charcoal mb-2">Recommended Actions:</h4>
                <ul className="text-meta text-slate-text space-y-1">
                  {insight.recommendedActions.map((action, index) => (
                    <li key={index}>• {action}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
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
