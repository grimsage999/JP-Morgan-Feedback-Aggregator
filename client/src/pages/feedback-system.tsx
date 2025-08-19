import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FeedbackInput } from "@/components/feedback-input";
import { ProcessingTab } from "@/components/processing-tab";
import { ResultsTab } from "@/components/results-tab";
import { useWebSocket, type ProgressData } from "@/lib/websocket";
import { useToast } from "@/hooks/use-toast";
import { BrainCircuit, Upload, Zap, TrendingUp, Settings } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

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

interface StrategicInsight {
  id: string;
  title: string;
  description: string;
  category: 'bug' | 'feature_request' | 'compliance' | 'strategic_input';
  priority: 'high' | 'medium' | 'low';
  confidence: number;
  strategicAlignment: string;
  alignmentScore: number;
  clientImpact: string;
  businessValue: 'high' | 'medium' | 'low';
  estimatedEffort: 'high' | 'medium' | 'low';
  recommendedActions: string[];
  createdAt: string;
}

interface ProcessingResults {
  sessionId: string;
  summary: ResultsSummary;
  insights: StrategicInsight[];
  status: string;
}

export default function FeedbackSystem() {
  const [activeTab, setActiveTab] = useState<'input' | 'processing' | 'results'>('input');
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

  const handleRefresh = () => {
    if (currentSessionId) {
      refetchResults().then(({ data }) => {
        if (data) {
          setResults(data);
        }
      });
    }
  };

  const TabButton = ({ 
    id, 
    icon: Icon, 
    label, 
    isActive 
  }: { 
    id: 'input' | 'processing' | 'results'; 
    icon: any; 
    label: string; 
    isActive: boolean; 
  }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`px-6 py-4 text-sm font-semibold rounded-t-lg transition-all duration-200 ${
        isActive 
          ? 'tab-active' 
          : 'text-slate-text hover:text-blue-accent'
      }`}
    >
      <div className="flex items-center space-x-2">
        <Icon className="w-4 h-4" />
        <span>{label}</span>
      </div>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header Section */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            {/* Main Title with Enhanced Design */}
            <div className="flex items-center space-x-5">
              <div className="p-4 bg-gradient-to-br from-blue-accent to-blue-light rounded-2xl shadow-lg">
                <BrainCircuit className="w-9 h-9 text-white" />
              </div>
              <div>
                <h1 className="text-title text-navy-deep font-serif font-bold letter-spacing-wide text-shadow">
                  <span className="gradient-text">Financial AI</span>{" "}
                  <span className="text-charcoal">Feedback Intelligence</span>
                </h1>
                <p className="text-gray-warm font-medium mt-2 tracking-wide text-body">
                  Transform customer insights into strategic business advantage
                </p>
              </div>
            </div>
            
            {/* Controls */}
            <div className="flex items-center space-x-4">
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

      {/* Tab Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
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
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'input' && (
          <FeedbackInput
            feedbackText={feedbackText}
            onFeedbackChange={setFeedbackText}
            strategicGoals={strategicGoals}
            onStrategicGoalsChange={setStrategicGoals}
            onProcess={handleProcessFeedback}
            isProcessing={createSessionMutation.isPending || processSessionMutation.isPending}
            error={error}
          />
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
      </main>
    </div>
  );
}
