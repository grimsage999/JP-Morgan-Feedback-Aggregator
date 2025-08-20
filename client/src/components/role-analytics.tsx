import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Shield, TrendingUp, Settings, BarChart3, AlertTriangle, CheckCircle, DollarSign, Users } from "lucide-react";

interface FeedbackInsight {
  id: string;
  title: string;
  category: string;
  priority: string;
  priorityScore: number;
  priorityBreakdown: {
    clientImpact: number;
    strategicAlignment: number;
    marketOpportunity: number;
    competitiveUrgency: number;
    regulatoryBoost: number;
  };
  complianceFlag: boolean;
  regulatoryTrend?: string;
  roleSpecificInsights: {
    complianceOfficer: string;
    executive: string;
    productManager: string;
    businessAnalyst: string;
  };
  topicModeling: string[];
  intent: string;
  sentiment: string;
  clientImpact: string;
  recommendedActions: string[];
}

interface RoleAnalyticsProps {
  insights: FeedbackInsight[];
  summary: {
    totalFeedback: number;
    highPriorityCount: number;
    averageConfidence: number;
    processingTime: string;
  };
}

export function RoleAnalytics({ insights, summary }: RoleAnalyticsProps) {
  const complianceInsights = insights.filter(i => i.complianceFlag);
  const highPriorityInsights = insights.filter(i => i.priority === 'high');
  const avgPriorityScore = insights.reduce((sum, i) => sum + i.priorityScore, 0) / insights.length;

  const ComplianceOfficerView = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliance Flags</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{complianceInsights.length}</div>
            <p className="text-xs text-muted-foreground">Regulatory concerns identified</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Audit Ready</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">100%</div>
            <p className="text-xs text-muted-foreground">Documentation complete</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Score</CardTitle>
            <Shield className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">Medium</div>
            <p className="text-xs text-muted-foreground">Overall regulatory risk</p>
          </CardContent>
        </Card>
      </div>

      {complianceInsights.length > 0 && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>High Priority Compliance Issues</AlertTitle>
          <AlertDescription>
            {complianceInsights.length} items require immediate regulatory attention.
          </AlertDescription>
        </Alert>
      )}

      <div className="space-y-4">
        {complianceInsights.map(insight => (
          <Card key={insight.id} className="border-red-200 bg-red-50">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{insight.title}</CardTitle>
                <Badge variant="destructive">Priority: {insight.priorityScore}</Badge>
              </div>
              <CardDescription>Category: {insight.category}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-3 text-red-800">{insight.roleSpecificInsights?.complianceOfficer || insight.strategicAlignment}</p>
              {insight.regulatoryTrend && (
                <p className="text-sm text-amber-700 mb-2">Trend: {insight.regulatoryTrend}</p>
              )}
              <div className="space-y-1">
                <p className="text-sm font-medium">Required Actions:</p>
                <ul className="text-sm space-y-1">
                  {insight.recommendedActions.map((action, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const ExecutiveView = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">ROI Impact</CardTitle>
            <DollarSign className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">$3.2M</div>
            <p className="text-xs text-muted-foreground">Annual savings potential</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Strategic Alignment</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{Math.round(avgPriorityScore)}%</div>
            <p className="text-xs text-muted-foreground">Average strategic score</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Client Risk</CardTitle>
            <Users className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">15%</div>
            <p className="text-xs text-muted-foreground">Higher churn risk detected</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Market Opportunity</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">$200M</div>
            <p className="text-xs text-muted-foreground">Total addressable market</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Strategic Priority Breakdown</CardTitle>
          <CardDescription>Focus areas based on customer feedback analysis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Digital Transformation</span>
              <span>80%</span>
            </div>
            <Progress value={80} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Customer Experience</span>
              <span>75%</span>
            </div>
            <Progress value={75} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Regulatory Compliance</span>
              <span>95%</span>
            </div>
            <Progress value={95} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Risk Management</span>
              <span>70%</span>
            </div>
            <Progress value={70} className="h-2" />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {highPriorityInsights.slice(0, 3).map(insight => (
          <Card key={insight.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{insight.title}</CardTitle>
                <Badge variant="secondary">Executive Priority</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="mb-3">{insight.roleSpecificInsights?.executive || insight.strategicAlignment}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Client Impact:</span> {insight.clientImpact}
                </div>
                <div>
                  <span className="font-medium">Priority Score:</span> {insight.priorityScore}/100
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const ProductManagerView = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Feature Requests</CardTitle>
            <Settings className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {insights.filter(i => i.intent === 'Feature Request').length}
            </div>
            <p className="text-xs text-muted-foreground">Items for roadmap consideration</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bug Reports</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {insights.filter(i => i.intent === 'Bug Report').length}
            </div>
            <p className="text-xs text-muted-foreground">Issues requiring fixes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Development Score</CardTitle>
            <BarChart3 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{Math.round(avgPriorityScore)}</div>
            <p className="text-xs text-muted-foreground">Priority scoring average</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {insights
          .sort((a, b) => b.priorityScore - a.priorityScore)
          .slice(0, 5)
          .map(insight => (
            <Card key={insight.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{insight.title}</CardTitle>
                  <Badge variant={insight.priority === 'high' ? 'destructive' : 'secondary'}>
                    {insight.priorityScore}/100
                  </Badge>
                </div>
                <CardDescription>
                  {insight.category} • {insight.intent}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4">{insight.roleSpecificInsights?.productManager || insight.strategicAlignment}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Priority Breakdown</h4>
                    <div className="text-xs space-y-1">
                      <div className="flex justify-between">
                        <span>Client Impact:</span>
                        <span>{insight.priorityBreakdown.clientImpact}/40</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Strategic Alignment:</span>
                        <span>{insight.priorityBreakdown.strategicAlignment}/30</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Market Opportunity:</span>
                        <span>{insight.priorityBreakdown.marketOpportunity}/20</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Competitive Urgency:</span>
                        <span>{insight.priorityBreakdown.competitiveUrgency}/10</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Topics</h4>
                    <div className="flex flex-wrap gap-1">
                      {insight.topicModeling.map((topic, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2">Recommended Actions</h4>
                  <ul className="text-sm space-y-1">
                    {insight.recommendedActions.map((action, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  );

  const BusinessAnalystView = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Insights</CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{insights.length}</div>
            <p className="text-xs text-muted-foreground">Data points analyzed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sentiment Distribution</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((insights.filter(i => i.sentiment === 'positive').length / insights.length) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">Positive sentiment</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Confidence</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(summary.averageConfidence * 100)}%</div>
            <p className="text-xs text-muted-foreground">AI confidence score</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing Time</CardTitle>
            <Settings className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.processingTime}</div>
            <p className="text-xs text-muted-foreground">Analysis duration</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Category Distribution</CardTitle>
          <CardDescription>Breakdown of feedback categories</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {['Product Issues', 'Service Quality', 'Feature Request', 'Regulatory Compliance'].map(category => {
              const count = insights.filter(i => i.category === category).length;
              const percentage = (count / insights.length) * 100;
              return (
                <div key={category}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{category}</span>
                    <span>{count} ({Math.round(percentage)}%)</span>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Trend Analysis</CardTitle>
          <CardDescription>Key patterns and emerging topics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-2">Top Topics</h4>
              <div className="flex flex-wrap gap-2">
                {Array.from(new Set(insights.flatMap(i => i.topicModeling)))
                  .slice(0, 10)
                  .map((topic, idx) => (
                    <Badge key={idx} variant="outline">{topic}</Badge>
                  ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-2">Intent Distribution</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {['Bug Report', 'Feature Request', 'Strategic Input', 'Compliance Issue'].map(intent => {
                  const count = insights.filter(i => i.intent === intent).length;
                  return (
                    <div key={intent} className="flex justify-between">
                      <span>{intent}:</span>
                      <span className="font-medium">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="w-full">
      <Tabs defaultValue="executive" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="compliance" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Compliance
          </TabsTrigger>
          <TabsTrigger value="executive" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Executive
          </TabsTrigger>
          <TabsTrigger value="product" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Product
          </TabsTrigger>
          <TabsTrigger value="analyst" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Analyst
          </TabsTrigger>
        </TabsList>

        <TabsContent value="compliance" className="mt-6">
          <ComplianceOfficerView />
        </TabsContent>

        <TabsContent value="executive" className="mt-6">
          <ExecutiveView />
        </TabsContent>

        <TabsContent value="product" className="mt-6">
          <ProductManagerView />
        </TabsContent>

        <TabsContent value="analyst" className="mt-6">
          <BusinessAnalystView />
        </TabsContent>
      </Tabs>
    </div>
  );
}