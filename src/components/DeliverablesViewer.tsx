import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  X,
  Eye,
  EyeOff,
  Users,
  Clock,
  MessageCircle,
  Edit3,
  Check,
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

  // Use mock data if no deliverable provided or if deliverable lacks content
  const currentDeliverable = deliverable && deliverable.content ? deliverable : mockSniffTestDeliverable;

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
                className={`p-2 rounded text-xs border-l-2 cursor-pointer transition-colors ${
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
                <p className="text-muted-foreground mt-1">{edit.comment}</p>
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
          {renderContentWithEdits(content.summary || '', 'Summary')}
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-3 text-green-700">Key Merits</h3>
          <div className="space-y-2">
            {(content.keyMerits || []).map((merit, index) => (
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
            {(content.keyRisks || []).map((risk, index) => (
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
          {renderContentWithEdits(content.recommendation || '', 'Recommendation')}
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
                <Users className="h-4 w-4" />
                <span>{(currentDeliverable?.contributors || []).join(', ')}</span>
              </div>
              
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
          <Tabs defaultValue="content" className="h-full flex flex-col">
            <TabsList className="flex-shrink-0">
              <TabsTrigger value="content">Document Content</TabsTrigger>
              <TabsTrigger value="edits">
                Edit History ({(currentDeliverable?.edits || []).length})
              </TabsTrigger>
              <TabsTrigger value="comments">
                Comments ({(currentDeliverable?.edits || []).filter(e => e.comment).length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="content" className="flex-1 min-h-0">
              <ScrollArea className="h-full pr-4">
                <div className="py-4">
                  {(currentDeliverable?.type || 'sniff-test') === 'sniff-test' && renderSniffTestContent()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="edits" className="flex-1 min-h-0">
              <ScrollArea className="h-full pr-4">
                <div className="py-4 space-y-4">
                  {(currentDeliverable?.edits || []).map(edit => (
                    <div key={edit.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <span className="font-medium">{edit.author}</span>
                          <Badge 
                            variant="outline"
                            className={`${
                              edit.type === 'addition' ? 'bg-green-100 text-green-700' :
                              edit.type === 'deletion' ? 'bg-red-100 text-red-700' :
                              'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {edit.type}
                          </Badge>
                          <span className="text-sm text-muted-foreground">{edit.section}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-muted-foreground">
                            {new Date(edit.timestamp).toLocaleString()}
                          </span>
                          <Badge 
                            variant="outline"
                            className={`${
                              edit.status === 'accepted' ? 'bg-green-100 text-green-700' :
                              edit.status === 'rejected' ? 'bg-red-100 text-red-700' :
                              'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {edit.status}
                          </Badge>
                        </div>
                      </div>
                      
                      {edit.comment && (
                        <p className="text-sm text-muted-foreground mb-2">{edit.comment}</p>
                      )}
                      
                      <div className="space-y-1">
                        {edit.originalText && (
                          <div className="text-sm text-red-600 line-through bg-red-50 p-2 rounded">
                            {edit.originalText}
                          </div>
                        )}
                        <div className="text-sm text-green-600 bg-green-50 p-2 rounded">
                          {edit.newText}
                        </div>
                      </div>
                      
                      {edit.status === 'pending' && (
                        <div className="flex space-x-2 mt-3">
                          <Button size="sm" variant="outline" className="text-green-600">
                            <Check className="h-4 w-4 mr-1" />
                            Accept
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600">
                            <X className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="comments" className="flex-1 min-h-0">
              <ScrollArea className="h-full pr-4">
                <div className="py-4 space-y-4">
                  {(currentDeliverable?.edits || []).filter(edit => edit.comment).map(edit => (
                    <div key={edit.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <span className="font-medium">{edit.author}</span>
                          <span className="text-sm text-muted-foreground">{edit.section}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(edit.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm">{edit.comment}</p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}