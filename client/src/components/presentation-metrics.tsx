import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, DollarSign, Shield, Clock, CheckCircle, AlertTriangle } from "lucide-react";

interface PresentationMetricsProps {
  totalSessions?: number;
  processingTime?: string;
  complianceScore?: number;
  costAnalysis?: number;
}

export function PresentationMetrics({ 
  totalSessions = 156, 
  processingTime = "4.2s avg",
  complianceScore = 98.5,
  costAnalysis = 0.12
}: PresentationMetricsProps) {
  return (
    <div className="fixed bottom-4 right-4 w-80 bg-white rounded-lg shadow-lg border border-gray-200 p-4 z-50">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm text-gray-900">Live System Metrics</h3>
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
          <CheckCircle className="w-3 h-3 mr-1" />
          Active
        </Badge>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            <span className="text-xs text-blue-600">Sessions</span>
          </div>
          <div className="text-lg font-bold text-blue-900">{totalSessions}</div>
          <div className="text-xs text-blue-600">Analyzed</div>
        </div>
        
        <div className="bg-green-50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <Clock className="w-4 h-4 text-green-600" />
            <span className="text-xs text-green-600">Speed</span>
          </div>
          <div className="text-lg font-bold text-green-900">{processingTime}</div>
          <div className="text-xs text-green-600">Per session</div>
        </div>
        
        <div className="bg-purple-50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <Shield className="w-4 h-4 text-purple-600" />
            <span className="text-xs text-purple-600">Compliance</span>
          </div>
          <div className="text-lg font-bold text-purple-900">{complianceScore}%</div>
          <div className="text-xs text-purple-600">CFPB Ready</div>
        </div>
        
        <div className="bg-amber-50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <DollarSign className="w-4 h-4 text-amber-600" />
            <span className="text-xs text-amber-600">Cost</span>
          </div>
          <div className="text-lg font-bold text-amber-900">${costAnalysis}</div>
          <div className="text-xs text-amber-600">Per analysis</div>
        </div>
      </div>
      
      <div className="mt-3 p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded border border-blue-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-gray-700">System Status</span>
          </div>
          <div className="text-xs text-green-600 font-medium">Optimal Performance</div>
        </div>
      </div>
      
      <div className="mt-2 text-xs text-gray-500 text-center">
        🎯 Demo Mode • JPMorgan Chase CCB Division
      </div>
    </div>
  );
}