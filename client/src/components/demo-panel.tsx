import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Zap, TrendingUp, Shield, Clock } from "lucide-react";

interface DemoPanelProps {
  onLoadDemo: (demoType: string) => void;
  isLoading?: boolean;
}

export function DemoPanel({ onLoadDemo, isLoading }: DemoPanelProps) {
  const demoScenarios = [
    {
      id: 'chase-mobile',
      title: 'Chase Mobile App Reviews',
      description: 'Real customer feedback from app store reviews with authentication and deposit issues',
      icon: <Play className="w-5 h-5" />,
      badge: 'Critical Issues',
      badgeColor: 'destructive' as const,
      feedbackCount: 8,
      severity: 'High Priority',
    },
    {
      id: 'branch-experience',
      title: 'Branch & ATM Feedback', 
      description: 'Service quality concerns and operational efficiency feedback from physical locations',
      icon: <TrendingUp className="w-5 h-5" />,
      badge: 'Service Quality',
      badgeColor: 'secondary' as const,
      feedbackCount: 12,
      severity: 'Medium Priority',
    },
    {
      id: 'regulatory-compliance',
      title: 'Regulatory & Compliance Issues',
      description: 'Fee disclosure, fair lending, and CFPB compliance concerns requiring immediate attention',
      icon: <Shield className="w-5 h-5" />,
      badge: 'Compliance Risk',
      badgeColor: 'destructive' as const,
      feedbackCount: 6,
      severity: 'Critical',
    },
  ];

  return (
    <div className="mb-8">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-navy-deep">🎯 Demo Scenarios</h3>
            <p className="text-sm text-gray-600 mt-1">Realistic JPMorgan Chase customer feedback patterns</p>
          </div>
          <Badge variant="outline" className="bg-blue-100 text-blue-800">
            <Zap className="w-3 h-3 mr-1" />
            Live Demo
          </Badge>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {demoScenarios.map((scenario) => (
            <Card key={scenario.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    {scenario.icon}
                    <CardTitle className="text-sm">{scenario.title}</CardTitle>
                  </div>
                  <Badge variant={scenario.badgeColor} className="text-xs">
                    {scenario.badge}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-xs text-gray-600 mb-3">{scenario.description}</p>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>{scenario.feedbackCount} entries</span>
                  </div>
                  <span className="text-xs font-medium text-amber-600">{scenario.severity}</span>
                </div>
                
                <Button 
                  size="sm" 
                  className="w-full"
                  onClick={() => onLoadDemo(scenario.id)}
                  disabled={isLoading}
                  variant={scenario.id === 'regulatory-compliance' ? 'destructive' : 'default'}
                >
                  {isLoading ? 'Loading...' : 'Load Demo Data'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-4 p-3 bg-blue-100 rounded-lg">
          <p className="text-xs text-blue-800">
            💡 <strong>Presentation Tip:</strong> Each demo showcases different aspects - mobile app issues (technical), 
            branch feedback (operational), and compliance concerns (regulatory). Perfect for demonstrating 
            comprehensive banking feedback analysis capabilities.
          </p>
        </div>
      </div>
    </div>
  );
}