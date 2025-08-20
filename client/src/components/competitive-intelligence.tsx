import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Target, 
  TrendingUp, 
  Shield, 
  Users, 
  Zap,
  Crown,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

export function CompetitiveIntelligence() {
  const competitorAnalysis = [
    {
      competitor: "Bank of America",
      strengths: ["Mobile UX", "Digital Features"],
      weaknesses: ["Customer Service", "Fee Structure"],
      threatLevel: "High",
      marketShare: 13.8,
      customerSat: 73
    },
    {
      competitor: "Wells Fargo", 
      strengths: ["Branch Network", "Business Banking"],
      weaknesses: ["Regulatory Issues", "Digital Innovation"],
      threatLevel: "Medium",
      marketShare: 11.2,
      customerSat: 68
    },
    {
      competitor: "Citibank",
      strengths: ["Global Presence", "Credit Cards"],
      weaknesses: ["Consumer Banking", "Branch Access"],
      threatLevel: "Low",
      marketShare: 6.4,
      customerSat: 71
    }
  ];

  const featureComparison = [
    {
      feature: "Mobile Check Deposit",
      chase: "Best in Class",
      competitors: { boa: "Strong", wells: "Average", citi: "Average" },
      advantage: "Leading"
    },
    {
      feature: "Digital Onboarding",
      chase: "Strong", 
      competitors: { boa: "Best in Class", wells: "Weak", citi: "Average" },
      advantage: "Behind"
    },
    {
      feature: "Fee Transparency",
      chase: "Average",
      competitors: { boa: "Weak", wells: "Weak", citi: "Strong" },
      advantage: "Competitive"
    },
    {
      feature: "AI-Powered Insights",
      chase: "Best in Class",
      competitors: { boa: "Average", wells: "Weak", citi: "Weak" },
      advantage: "Leading"
    }
  ];

  const getAdvantageColor = (advantage: string) => {
    switch (advantage) {
      case 'Leading': return 'text-green-600 bg-green-50';
      case 'Behind': return 'text-red-600 bg-red-50';
      default: return 'text-yellow-600 bg-yellow-50';
    }
  };

  const getThreatColor = (threat: string) => {
    switch (threat) {
      case 'High': return 'destructive';
      case 'Medium': return 'default';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      {/* Competitive Landscape Overview */}
      <Card className="border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-red-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-800">
            <Target className="w-5 h-5" />
            Competitive Intelligence Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {competitorAnalysis.map((comp, idx) => (
              <div key={idx} className="bg-white p-4 rounded-lg border">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-sm">{comp.competitor}</h4>
                  <Badge variant={getThreatColor(comp.threatLevel) as any} className="text-xs">
                    {comp.threatLevel} Threat
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Market Share</div>
                    <div className="flex items-center gap-2">
                      <Progress value={comp.marketShare} className="flex-1 h-2" />
                      <span className="text-xs font-medium">{comp.marketShare}%</span>
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Customer Satisfaction</div>
                    <div className="flex items-center gap-2">
                      <Progress value={comp.customerSat} className="flex-1 h-2" />
                      <span className="text-xs font-medium">{comp.customerSat}%</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-gray-600 mb-1">Strengths</div>
                      {comp.strengths.map((strength, i) => (
                        <div key={i} className="text-green-600">• {strength}</div>
                      ))}
                    </div>
                    <div>
                      <div className="text-gray-600 mb-1">Weaknesses</div>
                      {comp.weaknesses.map((weakness, i) => (
                        <div key={i} className="text-red-600">• {weakness}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Feature Comparison Matrix */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-purple-600" />
            Feature Competitive Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {featureComparison.map((feature, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-sm">{feature.feature}</h4>
                  <Badge className={`text-xs ${getAdvantageColor(feature.advantage)}`}>
                    {feature.advantage === 'Leading' && <Crown className="w-3 h-3 mr-1" />}
                    {feature.advantage === 'Behind' && <AlertTriangle className="w-3 h-3 mr-1" />}
                    {feature.advantage === 'Competitive' && <CheckCircle className="w-3 h-3 mr-1" />}
                    {feature.advantage}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  <div className="p-2 bg-blue-100 rounded border border-blue-300">
                    <div className="font-medium text-blue-800">Chase</div>
                    <div className="text-blue-600">{feature.chase}</div>
                  </div>
                  <div className="p-2 bg-white rounded border">
                    <div className="font-medium text-gray-800">Bank of America</div>
                    <div className="text-gray-600">{feature.competitors.boa}</div>
                  </div>
                  <div className="p-2 bg-white rounded border">
                    <div className="font-medium text-gray-800">Wells Fargo</div>
                    <div className="text-gray-600">{feature.competitors.wells}</div>
                  </div>
                  <div className="p-2 bg-white rounded border">
                    <div className="font-medium text-gray-800">Citibank</div>
                    <div className="text-gray-600">{feature.competitors.citi}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Strategic Recommendations */}
      <Card className="border-purple-200 bg-purple-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-800">
            <Zap className="w-5 h-5" />
            AI-Generated Strategic Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-purple-800">Immediate Actions (0-3 months)</h4>
              <div className="space-y-2">
                <div className="p-3 bg-white rounded border-l-4 border-green-500">
                  <div className="font-medium text-xs text-green-800">Strengthen Digital Onboarding</div>
                  <div className="text-xs text-gray-600">Bank of America has superior digital onboarding. Implement streamlined 5-minute account opening.</div>
                </div>
                <div className="p-3 bg-white rounded border-l-4 border-blue-500">
                  <div className="font-medium text-xs text-blue-800">Enhance Fee Transparency</div>
                  <div className="text-xs text-gray-600">Proactive fee disclosure to prevent regulatory issues and improve customer trust.</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-purple-800">Strategic Initiatives (3-12 months)</h4>
              <div className="space-y-2">
                <div className="p-3 bg-white rounded border-l-4 border-purple-500">
                  <div className="font-medium text-xs text-purple-800">AI-Powered Personalization</div>
                  <div className="text-xs text-gray-600">Leverage AI advantages to create hyper-personalized banking experiences.</div>
                </div>
                <div className="p-3 bg-white rounded border-l-4 border-orange-500">
                  <div className="font-medium text-xs text-orange-800">Regulatory Compliance Leadership</div>
                  <div className="text-xs text-gray-600">Position as industry leader in proactive compliance management.</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}