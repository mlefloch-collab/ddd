import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  X,
  FileText,
  Edit,
  Users,
  Send,
  Save,
  Target,
  TrendingUp,
  DollarSign,
  Shield,
  Briefcase,
  BarChart3,
  AlertTriangle,
  CheckCircle2,
  Bot,
  Wand2,
} from 'lucide-react';
import { toast } from 'sonner';

interface InvestmentMemoWizardProps {
  isOpen: boolean;
  onClose: () => void;
  opportunityId: string;
  opportunityName: string;
}

interface MemoData {
  executiveSummary: string;
  investmentThesis: string;
  marketAnalysis: string;
  financialAnalysis: string;
  managementTeam: string;
  riskAssessment: string;
  investmentTerms: string;
  recommendation: string;
  sources: Record<string, string>;
}

export function InvestmentMemoWizard({ isOpen, onClose, opportunityId, opportunityName }: InvestmentMemoWizardProps) {
  const [activeTab, setActiveTab] = useState('content');
  const [selectedReviewers, setSelectedReviewers] = useState<string[]>([]);
  const [reviewComments, setReviewComments] = useState('');
  
  // Auto-generated memo data with sources (following sniff test pattern)
  const [memoData, setMemoData] = useState<MemoData>({
    executiveSummary: `Nordic Digital Health Solutions represents a compelling investment opportunity in the rapidly growing digital health sector. The company has established a market-leading position with 65% market share in the Nordic region, demonstrating strong competitive advantages through proprietary technology and deep customer relationships. With a proven business model generating 95% customer retention and expanding into Central European markets, this investment aligns with our digital health thesis and portfolio strategy.`,
    
    investmentThesis: `Our investment thesis centers on Nordic Digital Health's ability to capitalize on the accelerating digitization of healthcare across Europe. The company's proprietary platform addresses critical pain points in healthcare delivery, offering measurable ROI to healthcare providers. Key value drivers include: (1) Market expansion into underserved Central European markets, (2) Product enhancement through AI and machine learning capabilities, (3) Strategic partnerships with major healthcare systems, and (4) Potential for consolidation play in fragmented market.`,
    
    marketAnalysis: `The European digital health market is experiencing robust growth, driven by regulatory support, increasing healthcare costs, and post-pandemic digitization acceleration. The addressable market is estimated at €15B+ with 12-15% annual growth projected through 2030. Nordic Digital Health operates in the healthcare workflow optimization segment, which represents 25% of the total market. Competitive landscape includes established players like Epic and emerging SaaS providers, but Nordic Digital Health's regional focus and specialized offerings provide sustainable competitive advantages.`,
    
    financialAnalysis: `Nordic Digital Health demonstrates strong financial fundamentals with €45M ARR growing at 35% annually. EBITDA margins have improved from 15% to 25% over the past two years, reflecting operational leverage and customer expansion. The company maintains negative net working capital due to annual subscription billing, generating strong cash flow. Financial projections show path to €100M ARR within 3 years, supported by existing customer expansion and new market penetration. Valuation at 8x ARR reflects reasonable entry multiple given growth profile and market position.`,
    
    managementTeam: `The management team combines deep healthcare domain expertise with proven execution capabilities. CEO Anna Lindberg has 15+ years in digital health, previously scaling two successful exits. CTO Erik Hansen leads a 45-person engineering team with strong retention and innovation track record. The broader leadership team includes former executives from major healthcare systems and technology companies. Key personnel have significant equity stakes ensuring alignment, and the team has successfully navigated regulatory challenges across multiple jurisdictions.`,
    
    riskAssessment: `Principal risks include: (1) Regulatory changes in healthcare data privacy could impact operations and require significant compliance investments, (2) Competitive pressure from larger technology companies entering the market with greater resources, (3) Customer concentration with top 3 clients representing 45% of revenue creating vulnerability, (4) Currency exposure to NOK and SEK fluctuations affecting financial performance, (5) Technology risks related to data security and system availability in mission-critical healthcare environments. Mitigation strategies are in place for each identified risk area.`,
    
    investmentTerms: `Proposed investment of €25M for 35% equity stake, valuing the company at €71M pre-money. Investment structure includes: Series B Preferred Shares with 1x non-participating liquidation preference, board representation (2 of 5 seats), standard protective provisions, and anti-dilution protection. Management team retains 45% ownership post-investment with option pool expansion. Use of proceeds allocated to: market expansion (40%), product development (35%), team scaling (20%), and working capital (5%). Expected investment horizon of 5-7 years targeting strategic exit or IPO.`,
    
    recommendation: `RECOMMEND INVESTMENT - Nordic Digital Health Solutions presents an attractive risk-adjusted return opportunity aligned with our investment thesis. The company demonstrates strong market position, proven execution, and clear path to scale. Management team quality and market dynamics support growth projections. While risks exist around customer concentration and competitive pressures, mitigation strategies are appropriate. Expected IRR of 25-30% with multiple exit pathways supports investment recommendation. Recommend proceeding with term sheet negotiations and comprehensive due diligence process.`,
    
    sources: {
      executiveSummary: 'Company Management Presentation.pptx, Market Research Report.pdf',
      investmentThesis: 'Investment Thesis Document.docx, Sector Analysis Report.pdf',
      marketAnalysis: 'Market Research Report.pdf, Industry Analysis.xlsx',
      financialAnalysis: 'Financial Statements Q3 2024.pdf, Financial Model.xlsx',
      managementTeam: 'Management Bios.pdf, Reference Call Notes.docx',
      riskAssessment: 'Risk Assessment Matrix.xlsx, Legal Due Diligence Report.pdf',
      investmentTerms: 'Term Sheet Template.docx, Valuation Analysis.xlsx',
      recommendation: 'All source documents, Investment Committee Guidelines.pdf'
    }
  });

  const handleFieldChange = (field: keyof Omit<MemoData, 'sources'>, value: string) => {
    setMemoData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAIRefinement = (field: keyof Omit<MemoData, 'sources'>) => {
    toast.success(`AI assistant is refining the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}...`);
    // AI refinement logic would go here
  };

  const handleSubmitForReview = () => {
    if (selectedReviewers.length === 0) {
      toast.error('Please select at least one reviewer');
      return;
    }
    
    toast.success(`Investment memo submitted for review to ${selectedReviewers.join(', ')}`);
    console.log('Submitted for review:', {
      memo: memoData,
      reviewers: selectedReviewers,
      comments: reviewComments
    });
    onClose();
  };

  const mockReviewers = [
    'Sarah Johnson - Investment Partner',
    'Michael Chen - Senior Associate', 
    'Emma Wilson - Investment Director',
    'David Kumar - Managing Partner'
  ];

  const renderField = (
    title: string,
    field: keyof Omit<MemoData, 'sources'>,
    icon: React.ReactNode,
    placeholder: string
  ) => (
    <Card className="mb-6">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center text-lg">
          {icon}
          <span className="ml-2">{title}</span>
          <Badge variant="secondary" className="ml-auto text-xs">
            Auto-generated
          </Badge>
        </CardTitle>
        {memoData.sources[field] && (
          <p className="text-sm text-muted-foreground">
            <strong>Sources:</strong> {memoData.sources[field]}
          </p>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        <Textarea
          value={memoData[field]}
          onChange={(e) => handleFieldChange(field, e.target.value)}
          placeholder={placeholder}
          className="min-h-[120px] resize-y"
        />
        <div className="flex justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleAIRefinement(field)}
            className="text-blue-600 border-blue-200 hover:bg-blue-50"
          >
            <Wand2 className="h-4 w-4 mr-2" />
            AI Refine
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl flex items-center">
              <FileText className="h-6 w-6 mr-2 text-blue-600" />
              IC Investment Memo - {opportunityName}
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex items-center space-x-4 pt-2">
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              Auto-Generated
            </Badge>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              Editable
            </Badge>
            <span className="text-sm text-muted-foreground">
              All fields are pre-filled and ready for review
            </span>
          </div>
        </DialogHeader>

        <div className="flex-1 min-h-0">
          <div className="flex border-b">
            <button
              className={`px-4 py-2 text-sm font-medium ${
                activeTab === 'content' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-muted-foreground'
              }`}
              onClick={() => setActiveTab('content')}
            >
              Document Content
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium ${
                activeTab === 'review' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-muted-foreground'
              }`}
              onClick={() => setActiveTab('review')}
            >
              Submit for Review
            </button>
          </div>

          {activeTab === 'content' && (
            <ScrollArea className="h-full w-full [&>[data-radix-scroll-area-viewport]]:max-h-[60vh]">
              <div className="p-6 space-y-6">
                {renderField(
                  'Executive Summary',
                  'executiveSummary',
                  <Target className="h-5 w-5 text-blue-600" />,
                  'Provide a high-level overview of the investment opportunity...'
                )}

                {renderField(
                  'Investment Thesis',
                  'investmentThesis',
                  <TrendingUp className="h-5 w-5 text-green-600" />,
                  'Outline the key value proposition and strategic rationale...'
                )}

                {renderField(
                  'Market Analysis',
                  'marketAnalysis',
                  <BarChart3 className="h-5 w-5 text-purple-600" />,
                  'Analyze market size, growth trends, and competitive landscape...'
                )}

                {renderField(
                  'Financial Analysis',
                  'financialAnalysis',
                  <DollarSign className="h-5 w-5 text-emerald-600" />,
                  'Review financial performance, projections, and valuation...'
                )}

                {renderField(
                  'Management Team',
                  'managementTeam',
                  <Users className="h-5 w-5 text-orange-600" />,
                  'Assess leadership team experience and capabilities...'
                )}

                {renderField(
                  'Risk Assessment',
                  'riskAssessment',
                  <AlertTriangle className="h-5 w-5 text-red-600" />,
                  'Identify key risks and mitigation strategies...'
                )}

                {renderField(
                  'Investment Terms',
                  'investmentTerms',
                  <Briefcase className="h-5 w-5 text-indigo-600" />,
                  'Outline proposed investment structure and terms...'
                )}

                {renderField(
                  'Recommendation',
                  'recommendation',
                  <CheckCircle2 className="h-5 w-5 text-green-600" />,
                  'Provide investment committee recommendation and rationale...'
                )}
              </div>
            </ScrollArea>
          )}

          {activeTab === 'review' && (
            <div className="p-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Submit for Review & Approval
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="reviewers">Select Reviewers</Label>
                    <Select value={selectedReviewers[0] || ''} onValueChange={(value) => setSelectedReviewers(value ? [value] : [])}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose reviewers..." />
                      </SelectTrigger>
                      <SelectContent>
                        {mockReviewers.map((reviewer) => (
                          <SelectItem key={reviewer} value={reviewer}>
                            {reviewer}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="comments">Review Comments (Optional)</Label>
                    <Textarea
                      id="comments"
                      value={reviewComments}
                      onChange={(e) => setReviewComments(e.target.value)}
                      placeholder="Add any specific comments or requests for the reviewers..."
                      className="min-h-[100px]"
                    />
                  </div>

                  <Separator />

                  <div className="flex justify-end space-x-3">
                    <Button variant="outline" onClick={onClose}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Draft
                    </Button>
                    <Button onClick={handleSubmitForReview}>
                      <Send className="h-4 w-4 mr-2" />
                      Submit for Review
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}