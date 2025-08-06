import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { 
  ChevronLeft, 
  ChevronRight, 
  Wand2, 
  Target, 
  TrendingUp, 
  AlertTriangle, 
  ShieldCheck,
  FileText,
  CheckCircle,
  X,
  Sparkles,
  Users,
  Send,
  Clock
} from 'lucide-react';

interface SniffTestWizardProps {
  isOpen: boolean;
  onClose: () => void;
  opportunityId: string;
  opportunityName: string;
}

interface SniffTestStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  icon: React.ComponentType<any>;
}

interface SniffTestData {
  opportunitySummary: string;
  keyMerits: Array<{ text: string; source: string }>;
  keyRisks: Array<{ text: string; source: string }>;
  recommendation: 'proceed' | 'hold' | 'pass' | '';
  rationale: string;
  reviewers: string[];
  approvalStatus: 'draft' | 'review' | 'approved' | 'rejected';
  reviewComments: string;
  sources: string[];
}

export const SniffTestWizard: React.FC<SniffTestWizardProps> = ({
  isOpen,
  onClose,
  opportunityId,
  opportunityName
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [sniffTestData, setSniffTestData] = useState<SniffTestData>({
    opportunitySummary: 'Nordic Healthcare Platform is a leading digital healthcare ecosystem serving 2M+ patients across Scandinavia. The company operates an integrated platform combining telemedicine, EHR, and patient management solutions with 35% market share in Sweden/Norway. Key value proposition centers on AI-powered diagnostic tools (94% accuracy) and strong network effects with 500+ healthcare providers.',
    keyMerits: [
      { text: 'Market-leading position with 35% share in core Nordic markets and strong competitive moats', source: 'Company Presentation (Q3 2024)' },
      { text: 'Proven AI technology platform with 94% diagnostic accuracy creating differentiation', source: 'Technical Due Diligence Report' },
      { text: 'Recurring revenue model with 95%+ retention and network effects driving growth', source: 'Financial Model & Metrics' },
      { text: 'Experienced management team with track record of healthcare technology exits', source: 'Management Presentations' },
      { text: 'Secular growth drivers from aging demographics and digital health adoption', source: 'Market Research Report' }
    ],
    keyRisks: [
      { text: 'Geographic concentration risk with limited presence outside Nordic region', source: 'Revenue Breakdown Analysis' },
      { text: 'Regulatory risk from evolving healthcare data privacy requirements', source: 'Legal & Regulatory Review' },
      { text: 'Competition from Big Tech players (Google Health, Amazon) entering market', source: 'Competitive Landscape Study' },
      { text: 'Customer concentration with top 5 clients representing 45% of revenue', source: 'Customer Analysis Report' },
      { text: 'Technology infrastructure requires significant modernization investment', source: 'Technical Architecture Review' }
    ],
    recommendation: 'proceed',
    rationale: 'Strong proceed recommendation based on market leadership, defensible technology platform, and attractive growth profile. The opportunity combines defensive healthcare characteristics with secular digitization trends. While geographic concentration and competition risks exist, the company\'s strong market position and proven technology provide competitive advantages.',
    reviewers: [],
    approvalStatus: 'draft',
    reviewComments: '',
    sources: ['Company Presentation (Q3 2024)', 'Technical Due Diligence Report', 'Financial Model & Metrics', 'Management Presentations', 'Market Research Report', 'Revenue Breakdown Analysis', 'Legal & Regulatory Review', 'Competitive Landscape Study', 'Customer Analysis Report', 'Technical Architecture Review']
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const steps: SniffTestStep[] = [
    {
      id: 'summary',
      title: 'Opportunity Summary',
      description: 'Generate a concise overview of the investment opportunity',
      completed: !!sniffTestData.opportunitySummary,
      icon: Target
    },
    {
      id: 'merits',
      title: 'Key Merits',
      description: 'Identify the strongest investment positives',
        completed: sniffTestData.keyMerits.length > 0,
      icon: TrendingUp
    },
    {
      id: 'risks',
      title: 'Key Risks',
      description: 'Highlight potential investment concerns',
        completed: sniffTestData.keyRisks.length > 0,
      icon: AlertTriangle
    },
    {
      id: 'recommendation',
      title: 'Recommendation',
      description: 'Provide investment decision and rationale',
      completed: !!sniffTestData.recommendation,
      icon: ShieldCheck
    },
    {
      id: 'review',
      title: 'Review & Approval',
      description: 'Send for review and validation',
      completed: sniffTestData.approvalStatus === 'approved',
      icon: CheckCircle
    }
  ];

  const currentStep = steps[currentStepIndex];
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const generateAIContent = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation with realistic content
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    switch (currentStep.id) {
      case 'summary':
        setSniffTestData(prev => ({
          ...prev,
          opportunitySummary: `Nordic Healthcare Platform is a leading digital healthcare ecosystem serving 2M+ patients across Scandinavia. The company operates an integrated platform combining telemedicine, EHR, and patient management solutions with 35% market share in Sweden/Norway. Key value proposition centers on AI-powered diagnostic tools (94% accuracy) and strong network effects with 500+ healthcare providers. The opportunity represents a growth investment in healthcare digitization with defensive characteristics and demographic tailwinds.`
        }));
        break;
      case 'merits':
        setSniffTestData(prev => ({
          ...prev,
          keyMerits: [
            { text: 'Market-leading position with 35% share in core Nordic markets and strong competitive moats', source: 'Company Presentation (Q3 2024)' },
            { text: 'Proven AI technology platform with 94% diagnostic accuracy creating differentiation', source: 'Technical Due Diligence Report' },
            { text: 'Recurring revenue model with 95%+ retention and network effects driving growth', source: 'Financial Model & Metrics' },
            { text: 'Experienced management team with track record of healthcare technology exits', source: 'Management Presentations' },
            { text: 'Secular growth drivers from aging demographics and digital health adoption', source: 'Market Research Report' }
          ]
        }));
        break;
      case 'risks':
        setSniffTestData(prev => ({
          ...prev,
          keyRisks: [
            { text: 'Geographic concentration risk with limited presence outside Nordic region', source: 'Revenue Breakdown Analysis' },
            { text: 'Regulatory risk from evolving healthcare data privacy requirements', source: 'Legal & Regulatory Review' },
            { text: 'Competition from Big Tech players (Google Health, Amazon) entering market', source: 'Competitive Landscape Study' },
            { text: 'Customer concentration with top 5 clients representing 45% of revenue', source: 'Customer Analysis Report' },
            { text: 'Technology infrastructure requires significant modernization investment', source: 'Technical Architecture Review' }
          ]
        }));
        break;
      case 'recommendation':
        setSniffTestData(prev => ({
          ...prev,
          recommendation: 'proceed',
          rationale: 'Strong proceed recommendation based on market leadership, defensible technology platform, and attractive growth profile. The opportunity combines defensive healthcare characteristics with secular digitization trends. While geographic concentration and competition risks exist, the company\'s strong market position and proven technology provide competitive advantages. Recommend advancing to full due diligence with focus on expansion strategy and technology scalability.',
          reviewers: ['john.smith@fund.com', 'sarah.johnson@fund.com'],
          approvalStatus: 'draft'
        }));
        break;
    }
    
    setIsGenerating(false);
  };

  const handleFinish = () => {
    // Here you would save the sniff test data
    console.log('Sniff test completed:', sniffTestData);
    onClose();
  };

  const renderStepContent = () => {
    switch (currentStep.id) {
      case 'summary':
        return (
          <div className="space-y-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="text-sm text-blue-700 dark:text-blue-300 mb-2">
                <strong>Auto-generated Summary</strong> - Based on deal documentation
              </div>
              <div className="text-xs text-muted-foreground mb-2">
                Sources: Company Presentation (Q3 2024), Financial Model & Metrics, Market Research Report
              </div>
            </div>
            <Textarea
              placeholder="Enter opportunity summary..."
              value={sniffTestData.opportunitySummary}
              onChange={(e) => setSniffTestData(prev => ({ ...prev, opportunitySummary: e.target.value }))}
              className="min-h-32"
            />
            <Button 
              onClick={generateAIContent} 
              disabled={isGenerating}
              className="w-full"
              variant="outline"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                  Refining with AI...
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4 mr-2" />
                  Refine with AI Assistant
                </>
              )}
            </Button>
          </div>
        );

      case 'merits':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              {sniffTestData.keyMerits.map((merit, index) => (
                <div key={index} className="p-3 bg-emerald-50 dark:bg-emerald-950/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm mb-1">{merit.text}</div>
                      <div className="text-xs text-muted-foreground italic">Source: {merit.source}</div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        const newText = prompt('Edit merit:', merit.text);
                        if (newText) {
                          setSniffTestData(prev => ({
                            ...prev,
                            keyMerits: prev.keyMerits.map((m, i) => 
                              i === index ? { ...m, text: newText } : m
                            )
                          }));
                        }
                      }}
                    >
                      <Wand2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <Button 
              onClick={generateAIContent} 
              disabled={isGenerating}
              className="w-full"
              variant="outline"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                  Refining with AI...
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4 mr-2" />
                  Refine with AI Assistant
                </>
              )}
            </Button>
          </div>
        );

      case 'risks':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              {sniffTestData.keyRisks.map((risk, index) => (
                <div key={index} className="p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg border border-amber-200 dark:border-amber-800">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm mb-1">{risk.text}</div>
                      <div className="text-xs text-muted-foreground italic">Source: {risk.source}</div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        const newText = prompt('Edit risk:', risk.text);
                        if (newText) {
                          setSniffTestData(prev => ({
                            ...prev,
                            keyRisks: prev.keyRisks.map((r, i) => 
                              i === index ? { ...r, text: newText } : r
                            )
                          }));
                        }
                      }}
                    >
                      <Wand2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <Button 
              onClick={generateAIContent} 
              disabled={isGenerating}
              className="w-full"
              variant="outline"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                  Refining with AI...
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4 mr-2" />
                  Refine with AI Assistant
                </>
              )}
            </Button>
          </div>
        );

      case 'recommendation':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {['proceed', 'hold', 'pass'].map((option) => (
                <Button
                  key={option}
                  variant={sniffTestData.recommendation === option ? 'default' : 'outline'}
                  onClick={() => setSniffTestData(prev => ({ ...prev, recommendation: option as any }))}
                  className={`h-12 ${
                    option === 'proceed' ? 'border-emerald-200 text-emerald-700 hover:bg-emerald-50' :
                    option === 'hold' ? 'border-amber-200 text-amber-700 hover:bg-amber-50' :
                    'border-red-200 text-red-700 hover:bg-red-50'
                  }`}
                >
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </Button>
              ))}
            </div>
            <Textarea
              placeholder="Enter recommendation rationale..."
              value={sniffTestData.rationale}
              onChange={(e) => setSniffTestData(prev => ({ ...prev, rationale: e.target.value }))}
              className="min-h-24"
            />
            <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="text-sm text-green-700 dark:text-green-300 mb-1">
                <strong>Auto-generated Recommendation</strong> - Based on analysis above
              </div>
              <div className="text-xs text-muted-foreground">
                Sources: All deal documentation and analysis above
              </div>
            </div>
            <Button 
              onClick={generateAIContent} 
              disabled={isGenerating}
              className="w-full"
              variant="outline"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                  Refining with AI...
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4 mr-2" />
                  Refine with AI Assistant
                </>
              )}
            </Button>
          </div>
        );

      case 'review':
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Ready for Review</h4>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                The sniff test analysis is complete and ready to be sent for review and approval.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Select Reviewers</label>
                <div className="space-y-2">
                  {['john.smith@fund.com', 'sarah.johnson@fund.com', 'michael.chen@fund.com'].map((email, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input 
                        type="checkbox" 
                        id={`reviewer-${index}`}
                        checked={sniffTestData.reviewers.includes(email)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSniffTestData(prev => ({
                              ...prev,
                              reviewers: [...prev.reviewers, email]
                            }));
                          } else {
                            setSniffTestData(prev => ({
                              ...prev,
                              reviewers: prev.reviewers.filter(r => r !== email)
                            }));
                          }
                        }}
                        className="rounded border-gray-300"
                      />
                      <label htmlFor={`reviewer-${index}`} className="text-sm">{email}</label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Review Comments (Optional)</label>
                <Textarea
                  placeholder="Add any specific notes for reviewers..."
                  value={sniffTestData.reviewComments}
                  onChange={(e) => setSniffTestData(prev => ({ ...prev, reviewComments: e.target.value }))}
                  className="min-h-20"
                />
              </div>

              <div className="flex space-x-2">
                <Button 
                  onClick={() => {
                    setSniffTestData(prev => ({ ...prev, approvalStatus: 'review' }));
                    // Here you would send for review
                  }}
                  className="flex-1"
                  disabled={sniffTestData.reviewers.length === 0}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send for Review
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => {
                    setSniffTestData(prev => ({ ...prev, approvalStatus: 'approved' }));
                    // Self-approve for demo purposes
                  }}
                  className="flex-1"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Self-Approve
                </Button>
              </div>

              {sniffTestData.approvalStatus === 'review' && (
                <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-amber-500" />
                    <span className="text-sm font-medium text-amber-700 dark:text-amber-300">
                      Pending Review
                    </span>
                  </div>
                  <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">
                    Sent to {sniffTestData.reviewers.length} reviewer(s) for approval.
                  </p>
                </div>
              )}

              {sniffTestData.approvalStatus === 'approved' && (
                <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                      Approved
                    </span>
                  </div>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-1">
                    Sniff test has been approved. Investment memo generation is now available.
                  </p>
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl">Sniff Test Wizard</DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">{opportunityName}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex flex-col">
          {/* Progress */}
          <div className="flex-shrink-0 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">{currentStepIndex + 1} of {steps.length}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Step Navigation */}
          <div className="flex-shrink-0 mb-6">
            <div className="flex space-x-1 bg-muted rounded-lg p-1">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <button
                    key={step.id}
                    onClick={() => setCurrentStepIndex(index)}
                    className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      index === currentStepIndex
                        ? 'bg-background text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{step.title}</span>
                    {step.completed && <CheckCircle className="h-3 w-3 text-emerald-500" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step Content */}
          <div className="flex-1 overflow-auto">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <currentStep.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>{currentStep.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{currentStep.description}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {renderStepContent()}
              </CardContent>
            </Card>
          </div>

          {/* Navigation */}
          <div className="flex-shrink-0 flex items-center justify-between pt-6 border-t">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStepIndex === 0}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>

            <div className="flex space-x-2">
              {currentStepIndex === steps.length - 1 ? (
                <Button
                  onClick={handleFinish}
                  disabled={!currentStep.completed}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Complete Sniff Test
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  disabled={!currentStep.completed}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};