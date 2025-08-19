import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BrainCircuit, X } from "lucide-react";

interface ProcessingTabProps {
  progress: number;
  processingTime: string;
  feedbackCount: number;
  currentInsight?: string;
  onCancel: () => void;
}

export function ProcessingTab({
  progress,
  processingTime,
  feedbackCount,
  currentInsight,
  onCancel
}: ProcessingTabProps) {
  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <Card className="card-elevation">
        <CardContent className="p-8 text-center">
          <div className="mb-6">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-accent to-blue-light rounded-full flex items-center justify-center mb-4">
              <BrainCircuit className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-section text-navy-deep font-serif font-semibold mb-2">
              AI Processing in Progress
            </h2>
            <p className="text-gray-warm text-body">
              Analyzing feedback with advanced natural language processing...
            </p>
            {currentInsight && (
              <p className="text-blue-accent text-meta mt-2 font-medium">
                Currently analyzing: {currentInsight}
              </p>
            )}
          </div>
          
          {/* Progress Bar */}
          <div className="mb-6">
            <Progress value={progress} className="w-full h-3 mb-2" />
            <p className="text-meta text-slate-text">
              {Math.round(progress)}% Complete
            </p>
          </div>
          
          {/* Processing Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-meta text-slate-text">Processing Time</p>
              <p className="font-semibold text-charcoal">{processingTime}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-meta text-slate-text">Feedback Entries</p>
              <p className="font-semibold text-charcoal">{feedbackCount}</p>
            </div>
          </div>
          
          {/* Cancel Button */}
          <Button
            variant="outline"
            onClick={onCancel}
            className="text-red-600 bg-red-50 border-red-200 hover:bg-red-100"
          >
            <div className="flex items-center space-x-2">
              <X className="w-4 h-4" />
              <span>Cancel Processing</span>
            </div>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
