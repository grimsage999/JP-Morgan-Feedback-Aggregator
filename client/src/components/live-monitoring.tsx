import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Activity, 
  Eye, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp,
  Zap,
  Shield,
  Users,
  Clock
} from "lucide-react";
import { useState, useEffect } from "react";

export function LiveMonitoring() {
  const [realTimeMetrics, setRealTimeMetrics] = useState({
    activeUsers: 127,
    processingQueue: 3,
    systemHealth: 98.5,
    avgResponseTime: 4.2,
    errorRate: 0.02
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeMetrics(prev => ({
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 6) - 3,
        processingQueue: Math.max(0, prev.processingQueue + Math.floor(Math.random() * 4) - 2),
        systemHealth: Math.min(100, prev.systemHealth + Math.random() * 2 - 1),
        avgResponseTime: Math.max(3, prev.avgResponseTime + Math.random() * 0.8 - 0.4),
        errorRate: Math.max(0, prev.errorRate + Math.random() * 0.02 - 0.01)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const alertsLog = [
    {
      time: "1:48 PM",
      type: "success",
      message: "High-priority regulatory issue successfully flagged and escalated",
      severity: "info"
    },
    {
      time: "1:45 PM", 
      type: "warning",
      message: "Increased volume of mobile banking complaints detected",
      severity: "warning"
    },
    {
      time: "1:42 PM",
      type: "success", 
      message: "Sentiment analysis accuracy improved to 94.8%",
      severity: "success"
    },
    {
      time: "1:38 PM",
      type: "critical",
      message: "Potential compliance violation detected - immediate review required",
      severity: "error"
    }
  ];

  const getAlertIcon = (severity: string) => {
    switch (severity) {
      case 'error': return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'success': return <CheckCircle className="w-4 h-4 text-green-600" />;
      default: return <Activity className="w-4 h-4 text-blue-600" />;
    }
  };

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case 'error': return 'border-red-200 bg-red-50';
      case 'warning': return 'border-yellow-200 bg-yellow-50';
      case 'success': return 'border-green-200 bg-green-50';
      default: return 'border-blue-200 bg-blue-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Real-time System Monitoring */}
      <Card className="border-2 border-green-200 bg-gradient-to-r from-green-50 to-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-800">
            <Activity className="w-5 h-5" />
            Live System Monitoring
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse ml-2"></div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-blue-600" />
                <span className="text-xs text-gray-600">Active Users</span>
              </div>
              <div className="text-2xl font-bold text-blue-800">{realTimeMetrics.activeUsers}</div>
              <div className="text-xs text-green-600">Currently online</div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-yellow-600" />
                <span className="text-xs text-gray-600">Processing Queue</span>
              </div>
              <div className="text-2xl font-bold text-yellow-800">{realTimeMetrics.processingQueue}</div>
              <div className="text-xs text-gray-600">Sessions in queue</div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-green-600" />
                <span className="text-xs text-gray-600">System Health</span>
              </div>
              <div className="text-2xl font-bold text-green-800">{realTimeMetrics.systemHealth.toFixed(1)}%</div>
              <Progress value={realTimeMetrics.systemHealth} className="h-1 mt-1" />
            </div>
            
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-purple-600" />
                <span className="text-xs text-gray-600">Response Time</span>
              </div>
              <div className="text-2xl font-bold text-purple-800">{realTimeMetrics.avgResponseTime.toFixed(1)}s</div>
              <div className="text-xs text-gray-600">Average</div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-red-600" />
                <span className="text-xs text-gray-600">Error Rate</span>
              </div>
              <div className="text-2xl font-bold text-red-800">{(realTimeMetrics.errorRate * 100).toFixed(2)}%</div>
              <div className="text-xs text-gray-600">Last hour</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-blue-600" />
              Live Activity Feed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {alertsLog.map((alert, idx) => (
                <div key={idx} className={`p-3 rounded-lg border ${getAlertColor(alert.severity)}`}>
                  <div className="flex items-start gap-3">
                    {getAlertIcon(alert.severity)}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600">{alert.time}</span>
                        <Badge variant="outline" className="text-xs">
                          {alert.type}
                        </Badge>
                      </div>
                      <p className="text-sm">{alert.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Current Processing Sessions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-600" />
              Current Processing Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">Chase Mobile App Reviews</span>
                  <Badge className="bg-blue-600 text-white text-xs">Processing</Badge>
                </div>
                <div className="text-xs text-gray-600 mb-2">Session ID: mba-2024-001</div>
                <Progress value={72} className="h-2" />
                <div className="text-xs text-gray-600 mt-1">72% complete • 8 feedback entries</div>
              </div>
              
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">Regulatory Compliance Analysis</span>
                  <Badge className="bg-green-600 text-white text-xs">Finalizing</Badge>
                </div>
                <div className="text-xs text-gray-600 mb-2">Session ID: reg-2024-003</div>
                <Progress value={94} className="h-2" />
                <div className="text-xs text-gray-600 mt-1">94% complete • 6 compliance issues</div>
              </div>
              
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">Branch Experience Feedback</span>
                  <Badge className="bg-yellow-600 text-white text-xs">Queued</Badge>
                </div>
                <div className="text-xs text-gray-600 mb-2">Session ID: brn-2024-012</div>
                <Progress value={15} className="h-2" />
                <div className="text-xs text-gray-600 mt-1">15% complete • 12 feedback entries</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Performance Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            Performance Trends (Last 24 Hours)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-lg font-bold text-purple-800">1,247</div>
              <div className="text-xs text-gray-600">Sessions Processed</div>
              <div className="text-xs text-green-600 font-medium">+18% vs yesterday</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-lg font-bold text-blue-800">96.8%</div>
              <div className="text-xs text-gray-600">Uptime</div>
              <div className="text-xs text-green-600 font-medium">Industry leading</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-lg font-bold text-green-800">42</div>
              <div className="text-xs text-gray-600">Critical Issues Found</div>
              <div className="text-xs text-orange-600 font-medium">+12% detection rate</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-lg font-bold text-orange-800">$156</div>
              <div className="text-xs text-gray-600">Analysis Cost</div>
              <div className="text-xs text-green-600 font-medium">-23% vs manual</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}