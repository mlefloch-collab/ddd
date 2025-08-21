import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/components/ui/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Sparkles, 
  Upload, 
  X, 
  Send, 
  AlertTriangle,
  CheckCircle,
  FileText,
  Paperclip,
  Lightbulb,
  Zap,
  Target,
  TrendingUp
} from 'lucide-react';

interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
}

interface Inconsistency {
  id: string;
  field: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  sources: string[];
}

interface AICopilotProps {
  formData: any;
  onFieldUpdate: (fieldName: string, value: any) => void;
  isOpen: boolean;
  onClose: () => void;
}

const PROMPT_EXAMPLES = [
  {
    category: "Content Enhancement",
    icon: <TrendingUp className="h-4 w-4" />,
    prompts: [
      "Improve the executive summary for clarity and impact",
      "Enhance the investment thesis with stronger arguments",
      "Refine the competitive advantage section",
      "Optimize the financial projections narrative"
    ]
  },
  {
    category: "Analysis & Insights", 
    icon: <Target className="h-4 w-4" />,
    prompts: [
      "Analyze market trends and their impact on this opportunity",
      "Identify potential risks and mitigation strategies",
      "Compare with similar investments in the portfolio",
      "Suggest key performance indicators to track"
    ]
  },
  {
    category: "Due Diligence",
    icon: <CheckCircle className="h-4 w-4" />,
    prompts: [
      "Generate follow-up questions for management",
      "Identify missing information for investment decision",
      "Create a checklist for due diligence completion",
      "Suggest additional data sources to validate claims"
    ]
  }
];

export const AICopilot: React.FC<AICopilotProps> = ({
  formData,
  onFieldUpdate,
  isOpen,
  onClose
}) => {
  const { toast } = useToast();
  const [prompt, setPrompt] = React.useState('');
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [attachments, setAttachments] = React.useState<Attachment[]>([]);
  const [inconsistencies, setInconsistencies] = React.useState<Inconsistency[]>([]);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Mock inconsistencies for demo
  React.useEffect(() => {
    setInconsistencies([
      {
        id: '1',
        field: 'Revenue Projections',
        description: 'Market size in executive summary ($50M) differs from financial projections ($75M)',
        severity: 'high',
        sources: ['Executive Summary', 'Financial Model']
      },
      {
        id: '2',
        field: 'Team Size',
        description: 'Company description mentions 15 employees but org chart shows 12',
        severity: 'medium',
        sources: ['Company Overview', 'Management Team']
      },
      {
        id: '3',
        field: 'Funding History',
        description: 'Previous funding round amount inconsistent between sections',
        severity: 'low',
        sources: ['Funding History', 'Capitalization Table']
      }
    ]);
  }, []);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    
    files.forEach(file => {
      const newAttachment: Attachment = {
        id: Date.now().toString() + Math.random(),
        name: file.name,
        type: file.type,
        size: file.size,
        url: URL.createObjectURL(file)
      };
      
      setAttachments(prev => [...prev, newAttachment]);
    });

    toast({
      title: "Files Uploaded",
      description: `${files.length} file(s) attached successfully`,
    });
  };

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(att => att.id !== id));
  };

  const handleSubmitPrompt = async () => {
    if (!prompt.trim()) return;

    setIsProcessing(true);
    
    try {
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "AI Analysis Complete",
        description: "Report improvements have been applied",
      });
      
      setPrompt('');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to process AI request",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePromptExample = (examplePrompt: string) => {
    setPrompt(examplePrompt);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-[800px] h-[700px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">AI Copilot</h2>
              <p className="text-gray-500 text-sm">Enhance your prescreening report with AI</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Main Content */}
          <div className="flex-1 flex flex-col p-6">
            {/* Inconsistencies Alert */}
            {inconsistencies.length > 0 && (
              <Card className="mb-6 border-orange-200 bg-orange-50">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-orange-600" />
                    <CardTitle className="text-sm text-orange-800">
                      Data Inconsistencies Detected
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  {inconsistencies.slice(0, 2).map((inconsistency) => (
                    <div key={inconsistency.id} className={`p-3 rounded border ${getSeverityColor(inconsistency.severity)}`}>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-sm">{inconsistency.field}</p>
                          <p className="text-xs mt-1">{inconsistency.description}</p>
                          <div className="flex items-center space-x-1 mt-2">
                            {inconsistency.sources.map((source, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {source}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Badge className={`text-xs ${getSeverityColor(inconsistency.severity)}`}>
                          {inconsistency.severity}
                        </Badge>
                      </div>
                    </div>
                  ))}
                  {inconsistencies.length > 2 && (
                    <p className="text-xs text-orange-600 font-medium">
                      +{inconsistencies.length - 2} more inconsistencies
                    </p>
                  )}
                </CardContent>
              </Card>
            )}

            {/* AI Prompt Input */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="ai-prompt">What would you like me to help you with?</Label>
                <div className="relative mt-2">
                  <Textarea
                    id="ai-prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe how you'd like to improve this report..."
                    className="min-h-[100px] pr-12"
                  />
                  <Button
                    size="sm"
                    onClick={handleSubmitPrompt}
                    disabled={!prompt.trim() || isProcessing}
                    className="absolute bottom-2 right-2"
                  >
                    {isProcessing ? (
                      <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* File Attachments */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label>Attachments</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Paperclip className="h-4 w-4 mr-2" />
                    Attach Files
                  </Button>
                </div>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleFileUpload}
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt"
                />
                
                {attachments.length > 0 && (
                  <div className="space-y-2 max-h-20 overflow-y-auto">
                    {attachments.map((attachment) => (
                      <div key={attachment.id} className="flex items-center justify-between p-2 bg-gray-50 rounded border">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-sm truncate">{attachment.name}</span>
                          <span className="text-xs text-gray-400">
                            ({(attachment.size / 1024).toFixed(1)} KB)
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeAttachment(attachment.id)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Prompt Examples Sidebar */}
          <div className="w-80 border-l bg-gray-50 p-4">
            <h3 className="font-medium mb-4 flex items-center">
              <Lightbulb className="h-4 w-4 mr-2" />
              Prompt Examples
            </h3>
            
            <ScrollArea className="h-[500px]">
              <div className="space-y-4">
                {PROMPT_EXAMPLES.map((category, idx) => (
                  <div key={idx}>
                    <div className="flex items-center space-x-2 mb-2">
                      {category.icon}
                      <h4 className="font-medium text-sm">{category.category}</h4>
                    </div>
                    <div className="space-y-1">
                      {category.prompts.map((example, promptIdx) => (
                        <button
                          key={promptIdx}
                          onClick={() => handlePromptExample(example)}
                          className="w-full text-left p-2 text-xs bg-white border rounded hover:bg-blue-50 hover:border-blue-200 transition-colors"
                        >
                          {example}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>
    </div>
  );
};