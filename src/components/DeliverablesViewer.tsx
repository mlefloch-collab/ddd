import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  X,
  Eye,
  EyeOff,
  Clock,
  FileText,
  Target,
  Download,
  Share,
} from 'lucide-react';

interface DeliverableEdit {
  id: string;
  author: string;
  timestamp: string;
  section: string;
  type: 'addition' | 'deletion' | 'modification';
  originalText?: string;
  newText: string;
  comment?: string;
  status: 'pending' | 'accepted' | 'rejected';
}

interface Deliverable {
  id: string;
  title: string;
  type: 'sniff-test' | 'investment-memo' | 'investor-memo' | 'teaser';
  content: {
    summary?: string;
    keyMerits?: string[];
    keyRisks?: string[];
    recommendation?: string;
    executiveSummary?: string;
    investmentThesis?: string;
    marketAnalysis?: string;
    financialAnalysis?: string;
    managementTeam?: string;
    risks?: string;
    valuation?: string;
    conclusion?: string;
  };
  contributors: string[];
  lastModified: string;
  status: 'draft' | 'under-review' | 'approved';
  edits: DeliverableEdit[];
}

interface DeliverablesViewerProps {
  isOpen: boolean;
  onClose: () => void;
  deliverable: Deliverable | null;
}

const mockSniffTestDeliverable: Deliverable = {
  id: 'sniff-test-001',
  title: 'Sniff Test Report - Nordic Digital Health Solutions',
  type: 'sniff-test',
  content: {
    summary: 'Nordic Digital Health Solutions is a leading provider of digital health platforms across Scandinavia. The company has demonstrated strong growth in recurring revenue and has established partnerships with major healthcare providers. The investment opportunity presents attractive entry valuation with significant expansion potential.',
    keyMerits: [
      'Market-leading position in Nordic digital health with 65% market share',
      'Strong recurring revenue model with 95% customer retention',
      'Experienced management team with proven track record',
      'Significant expansion opportunities in Central Europe',
      'Strong competitive moats through proprietary technology and data insights'
    ],
    keyRisks: [
      'Regulatory changes in healthcare data privacy could impact operations',
      'Competitive pressure from larger tech companies entering the market',
      'Customer concentration risk with top 3 clients representing 45% of revenue',
      'Currency exposure to NOK and SEK fluctuations'
    ],
    recommendation: 'PROCEED - Strong strategic fit with our digital health thesis. Recommend proceeding to full due diligence with focus on regulatory compliance and customer diversification strategies.'
  },
  contributors: ['Sarah Johnson', 'Michael Chen', 'Emma Wilson'],
  lastModified: '2024-01-15T10:30:00Z',
  status: 'under-review',
  edits: [
    {
      id: 'edit-001',
      author: 'Michael Chen',
      timestamp: '2024-01-15T09:15:00Z',
      section: 'Key Merits',
      type: 'modification',
      originalText: 'Market-leading position in Nordic digital health with 60% market share',
      newText: 'Market-leading position in Nordic digital health with 65% market share',
      comment: 'Updated with latest market data from Q4 report',
      status: 'accepted'
    },
    {
      id: 'edit-002',
      author: 'Emma Wilson',
      timestamp: '2024-01-15T10:20:00Z',
      section: 'Key Risks',
      type: 'addition',
      newText: 'Currency exposure to NOK and SEK fluctuations',
      comment: 'Important to highlight FX risk given Nordic focus',
      status: 'pending'
    },
    {
      id: 'edit-003',
      author: 'Sarah Johnson',
      timestamp: '2024-01-15T08:45:00Z',
      section: 'Summary',
      type: 'modification',
      originalText: 'attractive entry valuation',
      newText: 'attractive entry valuation with significant expansion potential',
      comment: 'Added more context on growth prospects',
      status: 'accepted'
    }
  ]
};

export function DeliverablesViewer({ isOpen, onClose, deliverable }: DeliverablesViewerProps) {
  const [showRedlines, setShowRedlines] = useState(false);
  const [selectedEdit, setSelectedEdit] = useState<string | null>(null);

  // Use provided deliverable or fallback based on type
  const currentDeliverable = deliverable ? {
    ...deliverable,
    content: deliverable.content || (deliverable.type === 'investment-memo' ? {
      investmentOverview: 'Nordic Healthcare Platform is a comprehensive digital health ecosystem serving over 2M+ patients across Scandinavia. The platform integrates telemedicine, electronic health records (EHR), and patient management solutions with cutting-edge AI/ML capabilities for predictive analytics and automated diagnosis support.\n\nThe company has established market leadership in Sweden and Norway with 35% market share and is expanding into Denmark and Finland. Strategic partnerships with 150+ healthcare providers and 25 hospital networks provide strong network effects and competitive moats.',
      keyInvestmentTerms: {
        'Investment Size': '€85M',
        'Ownership %': '25%',
        'Target IRR': '18-22%',
        'Target Multiple': '2.2x-2.8x',
        'Investment Type': 'Primary Growth',
        'Valuation': '€340M pre-money',
        'Board Seats': '2 of 7 seats',
        'Anti-dilution': 'Weighted average',
        'Liquidation Preference': '1x non-participating preferred'
      },
      financialMetrics: {
        'Revenue (2024E)': '€45M',
        'EBITDA (2024E)': '€12M',
        'Revenue Growth': '35% CAGR',
        'EBITDA Margin': '27%',
        'ARR': '€38M',
        'Net Revenue Retention': '118%'
      },
      marketAnalysis: 'The Nordic digital health market is experiencing robust growth, driven by aging demographics, government digitization initiatives, and increasing healthcare costs. The total addressable market is estimated at €2.8B by 2026, with digital health platforms representing 40% of the market.',
      competitiveAdvantage: 'Nordic Healthcare Platform benefits from first-mover advantage, regulatory compliance expertise, strong data network effects, and proven scalability across multiple Nordic healthcare systems.',
      riskAssessment: 'Key risks include regulatory changes, competitive threats from tech giants, customer concentration, and potential economic downturn affecting healthcare IT spending.',
      managementTeam: 'Experienced leadership team with proven track record in healthcare technology and successful exits. CEO Dr. Anna Lindqvist (former McKinsey Partner), CTO Erik Johansson (ex-Spotify), CFO Maria Svensson (ex-King Digital).'
    } : mockSniffTestDeliverable.content),
    edits: deliverable.edits || (deliverable.type === 'investment-memo' ? [
      {
        id: 'edit-memo-001',
        author: 'Michael Chen',
        timestamp: '2025-01-20T14:30:00Z',
        section: 'Investment Overview',
        type: 'modification',
        originalText: 'over 2M+ patients',
        newText: 'over 2.3M+ patients',
        comment: 'Updated with latest patient count from Q4 2024',
        status: 'accepted'
      },
      {
        id: 'edit-memo-002',
        author: 'Sarah Johnson',
        timestamp: '2025-01-20T16:45:00Z',
        section: 'Market Analysis',
        type: 'addition',
        newText: 'The market is also benefiting from EU Digital Health regulations that favor established platforms.',
        comment: 'Important regulatory tailwind to highlight',
        status: 'pending'
      },
      {
        id: 'edit-memo-003',
        author: 'Emma Wilson',
        timestamp: '2025-01-21T09:15:00Z',
        section: 'Risk Assessment',
        type: 'modification',
        originalText: 'customer concentration',
        newText: 'customer concentration (top 3 clients = 45% revenue)',
        comment: 'Added specific concentration metrics for clarity',
        status: 'accepted'
      }
    ] : mockSniffTestDeliverable.edits)
  } : mockSniffTestDeliverable;

  const renderContentWithEdits = (content: string, section: string) => {
    // Ensure content is a string
    const safeContent = content || '';
    
    if (!showRedlines) {
      return <p className="text-sm leading-relaxed">{safeContent}</p>;
    }

    // Ensure edits array exists
    const edits = currentDeliverable?.edits || [];
    const sectionEdits = edits.filter(edit => edit.section === section);
    let renderedContent = safeContent;

    // Apply edits to content for visualization
    sectionEdits.forEach(edit => {
      if (!edit || !edit.newText) return; // Skip invalid edits
      
      if (edit.type === 'addition' && edit.status === 'accepted') {
        renderedContent = renderedContent + ' ' + edit.newText;
      } else if (edit.type === 'modification' && edit.originalText && edit.status === 'accepted') {
        // Ensure both strings exist before replace
        if (renderedContent && edit.originalText) {
          renderedContent = renderedContent.replace(edit.originalText, edit.newText);
        }
      }
    });

    return (
      <div className="space-y-2">
        <p className="text-sm leading-relaxed">{renderedContent}</p>
        {sectionEdits.length > 0 && (
          <div className="space-y-1">
            {sectionEdits.map(edit => (
              <div
                key={edit.id}
                className={`p-2 rounded text-xs border-l-2 cursor-pointer transition-colors group relative ${
                  edit.status === 'accepted' ? 'border-green-400 bg-green-50' :
                  edit.status === 'rejected' ? 'border-red-400 bg-red-50' :
                  'border-amber-400 bg-amber-50'
                } ${selectedEdit === edit.id ? 'ring-2 ring-blue-200' : ''}`}
                onClick={() => setSelectedEdit(selectedEdit === edit.id ? null : edit.id)}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{edit.author}</span>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${
                      edit.status === 'accepted' ? 'bg-green-100 text-green-700' :
                      edit.status === 'rejected' ? 'bg-red-100 text-red-700' :
                      'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {edit.status}
                  </Badge>
                </div>
                
                {edit.comment && (
                  <div className="absolute z-10 invisible group-hover:visible bg-gray-900 text-white text-xs p-2 rounded shadow-lg -top-2 left-full ml-2 w-64">
                    <div className="absolute -left-1 top-3 w-2 h-2 bg-gray-900 rotate-45"></div>
                    {edit.comment}
                  </div>
                )}
                
                {edit.type === 'modification' && (
                  <div className="mt-2 space-y-1">
                    {edit.originalText && (
                      <div className="text-red-600 line-through">{edit.originalText}</div>
                    )}
                    <div className="text-green-600">{edit.newText}</div>
                  </div>
                )}
                {edit.type === 'addition' && (
                  <div className="mt-2 text-green-600 bg-green-100 p-1 rounded">{edit.newText}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderSniffTestContent = () => {
    const content = currentDeliverable?.content || {};
    
    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-3 flex items-center">
            <FileText className="h-5 w-5 mr-2 text-primary" />
            Executive Summary
          </h3>
          {renderContentWithEdits((content as any).summary || '', 'Summary')}
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-3 text-green-700">Key Merits</h3>
          <div className="space-y-2">
            {((content as any).keyMerits || []).map((merit: string, index: number) => (
              <div key={index} className="flex items-start space-x-2">
                <div className="h-2 w-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                {renderContentWithEdits(merit || '', 'Key Merits')}
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-3 text-red-700">Key Risks</h3>
          <div className="space-y-2">
            {((content as any).keyRisks || []).map((risk: string, index: number) => (
              <div key={index} className="flex items-start space-x-2">
                <div className="h-2 w-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                {renderContentWithEdits(risk || '', 'Key Risks')}
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-3 flex items-center">
            <Target className="h-5 w-5 mr-2 text-primary" />
            Recommendation
          </h3>
          {renderContentWithEdits((content as any).recommendation || '', 'Recommendation')}
        </div>
      </div>
    );
  };

  const renderInvestmentMemoContent = () => {
    const content = currentDeliverable?.content || {};
    
    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-3 flex items-center">
            <Target className="h-5 w-5 mr-2 text-primary" />
            Investment Overview
          </h3>
          {renderContentWithEdits((content as any).investmentOverview || '', 'Investment Overview')}
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-3 text-blue-700">Key Investment Terms</h3>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries((content as any).keyInvestmentTerms || {}).map(([key, value]) => (
              <div key={key} className="flex justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">{key}:</span>
                <span className="text-gray-700">{value as string}</span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-3 text-green-700">Financial Metrics</h3>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries((content as any).financialMetrics || {}).map(([key, value]) => (
              <div key={key} className="flex justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                <span className="font-medium text-green-800">{key}:</span>
                <span className="text-green-700 font-semibold">{value as string}</span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-3 text-purple-700">Market Analysis</h3>
          {renderContentWithEdits((content as any).marketAnalysis || '', 'Market Analysis')}
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-3 text-indigo-700">Competitive Advantage</h3>
          {renderContentWithEdits((content as any).competitiveAdvantage || '', 'Competitive Advantage')}
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-3 text-amber-700">Risk Assessment</h3>
          {renderContentWithEdits((content as any).riskAssessment || '', 'Risk Assessment')}
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-3 text-slate-700">Management Team</h3>
          {renderContentWithEdits((content as any).managementTeam || '', 'Management Team')}
        </div>
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl">{currentDeliverable?.title || 'Deliverable'}</DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center space-x-4">
              <Badge 
                variant="outline" 
                className={`${
                  (currentDeliverable?.status || 'draft') === 'approved' ? 'bg-green-100 text-green-700' :
                  (currentDeliverable?.status || 'draft') === 'under-review' ? 'bg-amber-100 text-amber-700' :
                  'bg-gray-100 text-gray-700'
                }`}
              >
                {(currentDeliverable?.status || 'draft').replace('-', ' ')}
              </Badge>
              
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Last modified {currentDeliverable?.lastModified ? new Date(currentDeliverable.lastModified).toLocaleDateString() : 'Unknown'}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowRedlines(!showRedlines)}
                className={showRedlines ? 'bg-blue-50 border-blue-200' : ''}
              >
                {showRedlines ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
                {showRedlines ? 'Hide Edits' : 'Show Edits'}
              </Button>
              
              <Button variant="outline" size="sm">
                <Share className="h-4 w-4 mr-2" />
                Share
              </Button>
              
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 min-h-0">
          <ScrollArea className="h-full w-full [&>[data-radix-scroll-area-viewport]]:max-h-[60vh]">
            <div className="py-4 pr-4">
              {(currentDeliverable?.type || 'sniff-test') === 'sniff-test' && renderSniffTestContent()}
              {(currentDeliverable?.type || 'sniff-test') === 'investment-memo' && renderInvestmentMemoContent()}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}