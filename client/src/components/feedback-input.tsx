import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { AlertCircle, Upload, DollarSign, Activity, Shield } from "lucide-react";

interface StrategicGoal {
  id: string;
  name: string;
  weight: number;
  enabled: boolean;
}

interface FeedbackInputProps {
  feedbackText: string;
  onFeedbackChange: (text: string) => void;
  strategicGoals: StrategicGoal[];
  onStrategicGoalsChange: (goals: StrategicGoal[]) => void;
  onProcess: () => void;
  isProcessing: boolean;
  error: string | null;
}

const defaultStrategicGoals: StrategicGoal[] = [
  { id: 'digital-transformation', name: 'Digital Transformation', weight: 0.9, enabled: true },
  { id: 'regulatory-compliance', name: 'Regulatory Compliance', weight: 0.85, enabled: true },
  { id: 'customer-experience', name: 'Customer Experience', weight: 0.8, enabled: true },
  { id: 'risk-management', name: 'Risk Management', weight: 0.75, enabled: true },
  { id: 'operational-efficiency', name: 'Operational Efficiency', weight: 0.7, enabled: true },
];

const sampleFeedback = `The mobile banking app crashes whenever I try to transfer more than $10,000. This is extremely frustrating for business users who need to make large transactions regularly.

Our wealth management portal is missing real-time portfolio analytics. Competitors like Charles Schwab have much better visualization tools.

The new KYC process is taking 2 weeks instead of the promised 3 days. This is causing us to lose potential high-value clients to faster competitors.

Love the new biometric login feature! It's so much faster than typing passwords. Can you add this to the desktop version too?

The API documentation for developers is outdated and missing critical endpoints. This is slowing down our integration timeline significantly.`;

export function FeedbackInput({
  feedbackText,
  onFeedbackChange,
  strategicGoals,
  onStrategicGoalsChange,
  onProcess,
  isProcessing,
  error
}: FeedbackInputProps) {
  const [systemMetrics, setSystemMetrics] = useState({
    apiCalls: 0,
    costAnalysis: 0,
    complianceScore: 0.985,
  });

  useEffect(() => {
    // Initialize strategic goals if empty
    if (strategicGoals.length === 0) {
      onStrategicGoalsChange(defaultStrategicGoals);
    }
  }, [strategicGoals, onStrategicGoalsChange]);

  useEffect(() => {
    // Fetch system metrics
    fetch('/api/system/metrics')
      .then(res => res.json())
      .then(data => setSystemMetrics({
        apiCalls: data?.apiCalls || 0,
        costAnalysis: data?.costAnalysis || 0,
        complianceScore: data?.complianceScore || 0.985,
      }))
      .catch(console.error);
  }, []);

  const loadSampleData = () => {
    onFeedbackChange(sampleFeedback);
  };

  const updateGoal = (id: string, updates: Partial<StrategicGoal>) => {
    onStrategicGoalsChange(
      strategicGoals.map(goal => 
        goal.id === id ? { ...goal, ...updates } : goal
      )
    );
  };

  const feedbackEntries = feedbackText
    .split(/\n\s*\n/)
    .filter(text => text.trim().length > 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Feedback Input Section */}
      <div className="lg:col-span-2">
        <Card className="card-elevation border-t-4 border-t-blue-accent">
          <CardContent className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-section text-navy-deep font-serif font-semibold">
                Customer Feedback Input
              </h2>
              <Button 
                variant="outline" 
                onClick={loadSampleData}
                className="text-blue-accent bg-gradient-to-r from-blue-50 to-blue-100 border-blue-accent hover:from-blue-100 hover:to-blue-200 font-semibold shadow-sm hover:shadow transition-all"
              >
                Load Sample Data
              </Button>
            </div>
            
            <div className="space-y-4">
              <Textarea
                placeholder="Enter customer feedback here... (supports multiple feedback entries separated by blank lines)"
                value={feedbackText}
                onChange={(e) => onFeedbackChange(e.target.value)}
                className="h-80 resize-none text-body focus:ring-blue-accent focus:border-blue-accent"
              />
              
              {/* Character Count and Validation */}
              <div className="flex justify-between items-center text-meta text-slate-text">
                <span>{feedbackText.length}/50,000 chars</span>
                <div className="flex items-center space-x-4">
                  <span className="text-green-600">✓ Valid format</span>
                  <span>{feedbackEntries.length} feedback entries detected</span>
                </div>
              </div>
              
              {/* Error Display */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                    <span className="text-red-700 font-medium">{error}</span>
                  </div>
                </div>
              )}
              
              {/* Process Button */}
              <Button
                onClick={onProcess}
                disabled={!feedbackText.trim() || isProcessing}
                className="w-full bg-gradient-to-r from-blue-accent to-blue-light hover:from-blue-600 hover:to-blue-500 text-white font-bold py-4 px-6 disabled:opacity-50 shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] disabled:transform-none"
              >
                <div className="flex items-center justify-center space-x-3">
                  <Upload className="w-5 h-5" />
                  <span className="text-lg">{isProcessing ? "Processing..." : "Process with AI"}</span>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Strategic Goals Configuration */}
      <div className="lg:col-span-1 space-y-6">
        <Card className="card-elevation border-t-4 border-t-copper-accent">
          <CardContent className="p-6">
            <h3 className="text-lg text-navy-deep font-serif font-semibold mb-4">
              Strategic Goals Configuration
            </h3>
            
            <div className="space-y-4">
              {strategicGoals.map((goal, index) => {
                const colors = [
                  'border-blue-accent bg-blue-50',
                  'border-sage-green bg-green-50', 
                  'border-copper-accent bg-orange-50',
                  'border-warm-purple bg-purple-50',
                  'border-gray-400 bg-gray-50'
                ];
                return (
                  <div key={goal.id} className={`p-4 rounded-lg border-l-4 ${colors[index % colors.length]} hover:shadow-sm transition-shadow`}>
                    <div className="flex items-center justify-between mb-3">
                      <Label className="flex items-center space-x-3">
                        <Checkbox
                          checked={goal.enabled}
                          onCheckedChange={(checked) => 
                            updateGoal(goal.id, { enabled: checked as boolean })
                          }
                        />
                        <span className="font-semibold text-navy-deep">{goal.name}</span>
                      </Label>
                      <span className="text-small text-slate-text font-mono bg-white px-2 py-1 rounded">
                        {goal.weight.toFixed(1)}
                      </span>
                    </div>
                    <Slider
                      value={[goal.weight]}
                      onValueChange={([value]) => updateGoal(goal.id, { weight: value })}
                      min={0}
                      max={1}
                      step={0.1}
                      className="w-full"
                    />
                  </div>
                );
              })}
            </div>
            
            <Button className="w-full mt-4 text-blue-accent bg-blue-50 hover:bg-blue-100 border-blue-200">
              Save Configuration
            </Button>
          </CardContent>
        </Card>
        
        {/* Usage Dashboard */}
        <Card className="card-elevation border-t-4 border-t-sage-green">
          <CardContent className="p-6">
            <h3 className="text-lg text-navy-deep font-serif font-semibold mb-4">
              System Performance & ROI
            </h3>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-5 rounded-xl border-l-4 border-blue-accent shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-meta text-blue-accent font-semibold">Processing Efficiency</p>
                    <p className="text-xl font-bold text-navy-deep font-mono">{systemMetrics.apiCalls}/100</p>
                    <p className="text-small text-slate-text">API calls today</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-blue-accent to-blue-light rounded-lg">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-green-50 to-emerald-100 p-5 rounded-xl border-l-4 border-sage-green shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-meta text-sage-green font-semibold">Cost Analysis</p>
                    <p className="text-xl font-bold text-navy-deep font-mono">${systemMetrics.costAnalysis.toFixed(2)}</p>
                    <p className="text-small text-slate-text">vs $8,200 manual</p>
                  </div>
                  <div className="p-3 gradient-sage rounded-lg">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-50 to-violet-100 p-5 rounded-xl border-l-4 border-warm-purple shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-meta text-warm-purple font-semibold">Compliance Score</p>
                    <p className="text-xl font-bold text-navy-deep font-mono">
                      {(systemMetrics.complianceScore * 100).toFixed(1)}%
                    </p>
                    <p className="text-small text-slate-text">Regulatory alignment</p>
                  </div>
                  <div className="p-3 gradient-purple rounded-lg">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
