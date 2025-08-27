import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { TableEditor } from '@/components/ui/table-editor';
import { ListEditor } from '@/components/ui/list-editor';
import { ChartEditor, ChartData } from '@/components/ui/chart-editor';
import { InvestmentTargetSelector } from '@/components/ui/investment-target-selector';
import { useToast } from '@/components/ui/use-toast';
import { EnhancedReportPreview } from '@/components/EnhancedReportPreview';
import { RichTextEditor } from '@/components/ui/rich-text-editor';
import { 
  FileText, 
  Edit3, 
  Wand2, 
  Save, 
  ArrowLeft,
  Settings,
  Plus,
  Sparkles,
  Upload,
  X,
  Lightbulb,
  ChevronRight,
  ChevronLeft,
  MessageSquare,
  HelpCircle,
  Zap,
  MessageCircle,
  Clock,
  User
} from 'lucide-react';
import { PRESCREENING_FIELDS, PRESCREENING_SECTIONS, PrescreeningFieldConfig } from '@/config/prescreeningFields';
import { OpportunityFormData } from '@/types/opportunity';

interface PrescreeningReportViewerProps {
  initialData?: Partial<OpportunityFormData>;
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
  onCreateOpportunity: (data: OpportunityFormData) => Promise<void>;
}

export const PrescreeningReportViewer: React.FC<PrescreeningReportViewerProps> = ({
  initialData = {},
  onSave,
  onCancel,
  onCreateOpportunity
}) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<any>(initialData);
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const [activeSection, setActiveSection] = useState<string>('edit');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAIPrompt, setShowAIPrompt] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [originalFieldValue, setOriginalFieldValue] = useState<any>(null);
  const [uploadedDocuments, setUploadedDocuments] = useState<File[]>([]);
  const [questions, setQuestions] = useState<string[]>([]);
  const [newQuestion, setNewQuestion] = useState('');
  const [showQuestionPrompt, setShowQuestionPrompt] = useState(false);
  const [questionDraft, setQuestionDraft] = useState('');
  const [editingQuestionIndex, setEditingQuestionIndex] = useState<number | null>(null);
  const [editingDraft, setEditingDraft] = useState('');
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [emailTo, setEmailTo] = useState('');
  const [emailCc, setEmailCc] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [webhookUrl, setWebhookUrl] = useState('');
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [aiEnhancementPreview, setAiEnhancementPreview] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  
  // Comments state
  const [comments, setComments] = useState<Record<string, { id: string; author: string; text: string; timestamp: Date; sectionId: string }[]>>({});
  const [newComment, setNewComment] = useState('');
  const [selectedSectionForComment, setSelectedSectionForComment] = useState<string | null>(null);
  
  // Field source tracking
  const [fieldSources, setFieldSources] = useState<Record<string, {
    type: 'document' | 'manual' | 'ai' | 'api' | 'imported';
    sourceName: string;
    documentId?: string;
    documentSection?: string;
    pageNumber?: number;
    confidence?: number;
    timestamp: Date;
    extractedBy?: string;
  }>>({});

  // Add some sample questions for demonstration
  React.useEffect(() => {
    setQuestions([
      "What is the minimum investment amount?",
      "Are there any geographic restrictions?",
      "What is the expected time to first close?"
    ]);

    // Add sample field sources for demonstration
    setFieldSources({
      opportunityName: {
        type: 'document',
        sourceName: 'Investment Deck.pdf',
        documentId: 'doc_001',
        documentSection: 'Executive Summary',
        pageNumber: 1,
        confidence: 95,
        timestamp: new Date('2024-01-15'),
        extractedBy: 'AI Document Parser'
      },
      assetManager: {
        type: 'document',
        sourceName: 'Pitchbook.pdf',
        documentId: 'doc_002',
        documentSection: 'Fund Overview',
        pageNumber: 2,
        confidence: 98,
        timestamp: new Date('2024-01-15'),
        extractedBy: 'AI Document Parser'
      },
      managementFee: {
        type: 'document',
        sourceName: 'Term Sheet.pdf',
        documentId: 'doc_003',
        documentSection: 'Fee Structure',
        pageNumber: 3,
        confidence: 100,
        timestamp: new Date('2024-01-15'),
        extractedBy: 'AI Document Parser'
      },
      fundStrategy: {
        type: 'manual',
        sourceName: 'Manual Entry',
        timestamp: new Date('2024-01-16'),
        extractedBy: 'Investment Analyst'
      },
      investmentSize: {
        type: 'api',
        sourceName: 'PitchBook API',
        confidence: 85,
        timestamp: new Date('2024-01-14'),
        extractedBy: 'Data Integration Service'
      },
      // Add more fields to ensure we have coverage
      fundStrategyInsights: {
        type: 'ai',
        sourceName: 'AI Analysis Engine',
        confidence: 88,
        timestamp: new Date('2024-01-16'),
        extractedBy: 'AI Content Generator'
      },
      feeStructureInsights: {
        type: 'document',
        sourceName: 'PPM Document.pdf',
        documentId: 'doc_004',
        documentSection: 'Investment Terms',
        pageNumber: 15,
        confidence: 92,
        timestamp: new Date('2024-01-15'),
        extractedBy: 'AI Document Parser'
      },
      trackRecordInsights: {
        type: 'document',
        sourceName: 'Track Record Report.pdf',
        documentId: 'doc_005',
        documentSection: 'Historical Performance',
        pageNumber: 8,
        confidence: 96,
        timestamp: new Date('2024-01-15'),
        extractedBy: 'AI Document Parser'
      },
      // Add strategic fit assessments for investment targets
      'strategicFitAssessment_target1': {
        type: 'document',
        sourceName: 'Investment Committee Memo.pdf',
        documentId: 'doc_006',
        documentSection: 'Strategic Analysis',
        pageNumber: 12,
        confidence: 94,
        timestamp: new Date('2024-01-16'),
        extractedBy: 'AI Document Parser'
      },
      'strategicFitAssessment_target2': {
        type: 'manual',
        sourceName: 'Analyst Review',
        timestamp: new Date('2024-01-16'),
        extractedBy: 'Senior Investment Analyst'
      },
      // Add common field names that appear in the form
      targetIRRGross: {
        type: 'document',
        sourceName: 'Financial Projections.xlsx',
        documentId: 'doc_007',
        documentSection: 'IRR Analysis',
        pageNumber: 4,
        confidence: 92,
        timestamp: new Date('2024-01-15'),
        extractedBy: 'AI Document Parser'
      },
      targetIRRNet: {
        type: 'document',
        sourceName: 'Financial Projections.xlsx',
        documentId: 'doc_007',
        documentSection: 'IRR Analysis',
        pageNumber: 4,
        confidence: 92,
        timestamp: new Date('2024-01-15'),
        extractedBy: 'AI Document Parser'
      },
      targetMOICGross: {
        type: 'document',
        sourceName: 'Financial Projections.xlsx',
        documentId: 'doc_007',
        documentSection: 'MOIC Analysis',
        pageNumber: 5,
        confidence: 94,
        timestamp: new Date('2024-01-15'),
        extractedBy: 'AI Document Parser'
      },
      targetMOICNet: {
        type: 'document',
        sourceName: 'Financial Projections.xlsx',
        documentId: 'doc_007',
        documentSection: 'MOIC Analysis',
        pageNumber: 5,
        confidence: 94,
        timestamp: new Date('2024-01-15'),
        extractedBy: 'AI Document Parser'
      },
      carriedInterest: {
        type: 'document',
        sourceName: 'Term Sheet.pdf',
        documentId: 'doc_003',
        documentSection: 'Fee Structure',
        pageNumber: 3,
        confidence: 100,
        timestamp: new Date('2024-01-15'),
        extractedBy: 'AI Document Parser'
      },
      fundSize: {
        type: 'document',
        sourceName: 'Investment Deck.pdf',
        documentId: 'doc_001',
        documentSection: 'Fund Overview',
        pageNumber: 3,
        confidence: 98,
        timestamp: new Date('2024-01-15'),
        extractedBy: 'AI Document Parser'
      },
      vintageYear: {
        type: 'api',
        sourceName: 'PitchBook API',
        confidence: 90,
        timestamp: new Date('2024-01-14'),
        extractedBy: 'Data Integration Service'
      }
    });
  }, []);

  // Auto-generate Insights & Recommendations on load based on current data
  React.useEffect(() => {
    const toList = (val: any): string[] => {
      if (!val) return [];
      if (Array.isArray(val)) return val
        .map((item) => {
          if (typeof item === 'string') return item;
          if (item && typeof item === 'object') return (item.text ?? item.value ?? '').toString();
          return String(item ?? '');
        })
        .map((s) => s.replace(/^•\s*/, '').trim())
        .filter((s) => s.length > 0);
      if (typeof val === 'string') return val
        .split('\n')
        .map((s) => s.replace(/^•\s*/, '').trim())
        .filter(Boolean);
      return [];
    };

    setFormData((prev: any) => {
      const updated: any = { ...prev };
      let changed = false;
      const get = (k: string) => prev?.[k];

      if (!get('fundStrategyInsights')) {
        const period = get('investingPeriod') ?? get('investmentPeriod');
        const term = get('fundTerm');
        const industriesVal = get('targetIndustries');
        const industries = Array.isArray(industriesVal) ? industriesVal.join(', ') : (industriesVal || '');
        const strategy = get('fundStrategy') || 'Fund strategy not yet detailed';
        updated.fundStrategyInsights =
          `Summary: ${strategy}` +
          `\n\nObservations: Investment period ${period || 'N/A'} years, fund term ${term || 'N/A'} years` +
          (industries ? `, target industries: ${industries}.` : '.') +
          `\nRecommendations: Validate pipeline fit and pacing against the ${period || 'N/A'}-year deployment plan; outline sourcing channels and differentiation.`;
        changed = true;
      }

      if (!get('feeStructureInsights')) {
        const mgmt = get('managementFee');
        const carry = get('carriedInterest');
        const gp = get('gpInvestmentPercent') ?? get('gpCommitmentPercent');
        const gpUsd = get('gpCommitmentUSD') ?? get('gpCommitmentUsd');
        updated.feeStructureInsights =
          `Summary: Management fee ${mgmt ?? 'TBD'}, carry ${carry ?? 'TBD'}, GP commitment ${gp ?? 'TBD'}%` +
          (gpUsd ? ` (~$${gpUsd}).` : '.') +
          `\nRecommendations: Benchmark fees vs peers; confirm hurdle and catch-up; ensure GP commit is funded and aligned.`;
        changed = true;
      }

      if (!get('trackRecordInsights')) {
        const acq = get('numberOfAcquisitions');
        const moic = get('grossMOICFlagshipFunds') ?? get('grossMoicAcrossFunds');
        const loss = get('lossRatio');
        updated.trackRecordInsights =
          `Summary: ${acq ?? 'N/A'} acquisitions, gross MOIC ${moic ?? 'N/A'}x, loss ratio ${loss ?? 'N/A'}.` +
          `\nRecommendations: Provide DPI and realized/unrealized split; highlight top exits and lessons from losses.`;
        changed = true;
      }

      if (!get('currentPortfolioInsights')) {
        const num = get('numberOfActiveCompanies') ?? get('numberOfActivePortfolioCompanies');
        const sectors = get('sectorsInPortfolio') ?? get('sectorsInCurrentPortfolio');
        const geo = get('geographicSpreadPortfolio') ?? get('geographicSpreadCurrentPortfolio');
        const sectorsStr = Array.isArray(sectors) ? sectors.join(', ') : (sectors || 'N/A');
        updated.currentPortfolioInsights =
          `Summary: ${num ?? 'N/A'} active companies; sectors: ${sectorsStr}; geography: ${geo || 'N/A'}.` +
          `\nRecommendations: Assess concentration risk; map follow-on needs; include recent marks and pipeline.`;
        changed = true;
      }

      if (!get('keyMeritsInsights')) {
        const merits = toList(prev?.keyMerits || []);
        updated.keyMeritsInsights =
          `Summary: ${merits.length ? merits.slice(0, 3).join('; ') : 'Key merits to be articulated.'}` +
          `\nRecommendations: Prioritize 3-5 investment pillars with evidence and KPIs.`;
        changed = true;
      }

      if (!get('keyRisksInsights')) {
        const risks = toList(prev?.keyRisks || []);
        updated.keyRisksInsights =
          `Summary: ${risks.length ? risks.slice(0, 3).join('; ') : 'Key risks to be articulated.'}` +
          `\nRecommendations: Define mitigants, triggers, and monitoring cadence for top risks.`;
        changed = true;
      }

      if (!get('financialOverviewInsights')) {
        const toNum = (v: any) => {
          if (v === null || v === undefined) return NaN;
          const n = parseFloat(String(v).replace(/[^0-9.-]/g, ''));
          return isNaN(n) ? NaN : n;
        };

        const irrGFrom = toNum(get('targetIrrGrossFrom') ?? get('targetIRRGrossFrom'));
        const irrGTo = toNum(get('targetIrrGrossTo') ?? get('targetIRRGrossTo'));
        const irrNFrom = toNum(get('targetIrrNetFrom') ?? get('targetIRRNetFrom'));
        const irrNTo = toNum(get('targetIrrNetTo') ?? get('targetIRRNetTo'));
        const moicGFrom = toNum(get('targetMoicGrossFrom') ?? get('targetMOICGrossFrom'));
        const moicGTo = toNum(get('targetMoicGrossTo') ?? get('targetMOICGrossTo'));
        const moicNFrom = toNum(get('targetMoicNetFrom') ?? get('targetMOICNetFrom'));
        const moicNTo = toNum(get('targetMoicNetTo') ?? get('targetMOICNetTo'));

        const fmtPct = (n: number) => (isNaN(n) ? 'N/A' : `${n}%`);
        const fmtRangePct = (a: number, b: number) => `${fmtPct(a)} - ${fmtPct(b)}`;
        const fmtMoic = (n: number) => (isNaN(n) ? 'N/A' : `${n}x`);
        const fmtRangeMoic = (a: number, b: number) => `${fmtMoic(a)} - ${fmtMoic(b)}`;

        const irrGMid = isNaN(irrGFrom) || isNaN(irrGTo) ? NaN : (irrGFrom + irrGTo) / 2;
        const irrNMid = isNaN(irrNFrom) || isNaN(irrNTo) ? NaN : (irrNFrom + irrNTo) / 2;
        const moicGMid = isNaN(moicGFrom) || isNaN(moicGTo) ? NaN : (moicGFrom + moicGTo) / 2;
        const moicNMid = isNaN(moicNFrom) || isNaN(moicNTo) ? NaN : (moicNFrom + moicNTo) / 2;

        const feeDrag = !isNaN(irrGMid) && !isNaN(irrNMid) ? irrGMid - irrNMid : NaN;
        const irrNWidth = !isNaN(irrNFrom) && !isNaN(irrNTo) ? Math.abs(irrNTo - irrNFrom) : NaN;
        const moicNWidth = !isNaN(moicNFrom) && !isNaN(moicNTo) ? Math.abs(moicNTo - moicNFrom) : NaN;

        const irrTone = !isNaN(irrNMid) ? (irrNMid > 18 ? 'ambitious' : irrNMid >= 12 ? 'balanced' : 'conservative') : 'unspecified';
        const moicTone = !isNaN(moicNMid) ? (moicNMid > 2.0 ? 'ambitious' : moicNMid >= 1.6 ? 'balanced' : 'conservative') : 'unspecified';

        const obs: string[] = [];
        if (!isNaN(feeDrag)) obs.push(`implied fee drag ~${feeDrag.toFixed(1)}% (gross vs net IRR midpoints)`);
        if (!isNaN(irrNWidth) && irrNWidth > 8) obs.push('wide net IRR dispersion (>8pp)');
        if (!isNaN(moicNWidth) && moicNWidth > 0.6) obs.push('wide net MOIC dispersion (>0.6x)');
        if (!isNaN(irrNMid)) obs.push(`net IRR outlook ${irrTone}`);
        if (!isNaN(moicNMid)) obs.push(`net MOIC outlook ${moicTone}`);

        const recs: string[] = [];
        recs.push('Provide base/low/high case drivers and key sensitivities (entry, leverage, exits).');
        if (!isNaN(feeDrag) && feeDrag > 5) recs.push('Detail fee mechanics and hurdle/catch-up to explain fee drag.');
        if (!isNaN(irrNMid) && irrNMid < 12) recs.push('Consider de-risking to lift net IRR or clarify downside protection.');
        if (!isNaN(irrNMid) && irrNMid > 20) recs.push('Substantiate aggressive targets with pipeline evidence and track record.');
        if (!isNaN(irrNWidth) && irrNWidth > 8) recs.push('Narrow guidance or show probability-weighted case.');
        recs.push('Benchmark targets vs relevant peer set and recent vintages.');

        updated.financialOverviewInsights =
`Summary: Gross IRR ${fmtRangePct(irrGFrom, irrGTo)}, Net IRR ${fmtRangePct(irrNFrom, irrNTo)}; Gross MOIC ${fmtRangeMoic(moicGFrom, moicGTo)}, Net MOIC ${fmtRangeMoic(moicNFrom, moicNTo)}.
Observations: ${obs.length ? obs.join('; ') : 'Targets provided; awaiting further detail.'}
Recommendations: ${recs.join(' ')}`;
        changed = true;
      }

      return changed ? updated : prev;
    });
  }, []);

  const handleFieldChange = (fieldName: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [fieldName]: value
    }));
    
    // Dispatch event for logo updates so EnhancedReportPreview can listen
    if (fieldName === 'companyLogo' || fieldName === 'opportunityLogo') {
      const event = new CustomEvent('setFieldValue', {
        detail: {
          fieldName: fieldName,
          value: value
        }
      });
      window.dispatchEvent(event);
    }
  };

  const handleDocumentUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedDocuments(prev => [...prev, ...files]);
  };

  const removeDocument = (index: number) => {
    setUploadedDocuments(prev => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleAIGenerate = async () => {
    if (!aiPrompt.trim()) return;

    setIsProcessing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate sample enhanced content
      const sampleEnhancement = `Enhanced content based on: "${aiPrompt}"\n\nThis is a sample AI-generated enhancement that would be more detailed and comprehensive in a real implementation. The content would be tailored to the specific field and prompt provided.`;
      
      setAiEnhancementPreview(sampleEnhancement);
      setShowPreview(true);
    } catch (error) {
      toast({
        title: "AI Generation Failed",
        description: "Please try again or edit manually.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleApplyEnhancement = () => {
    if (selectedField && aiEnhancementPreview) {
      setFormData((prev: any) => ({
        ...prev,
        [selectedField]: aiEnhancementPreview
      }));
      setShowAIPrompt(false);
      setShowPreview(false);
      setAiPrompt('');
      setAiEnhancementPreview('');
      setUploadedDocuments([]);
      toast({
        title: "Enhancement Applied",
        description: "The AI-generated content has been applied to the field.",
      });
    }
  };

  const handleSave = async () => {
    try {
      await onSave(formData);
      toast({
        title: "Prescreening Report Saved",
        description: "Your changes have been saved successfully.",
      });
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleCreateOpportunity = async () => {
    try {
      const opportunityData: OpportunityFormData = {
        ...formData,
        dealStatus: 'Pre-Screening',
        source: 'AI Sourced'
      };
      
      await onCreateOpportunity(opportunityData);
      toast({
        title: "Opportunity Created",
        description: "The opportunity has been created from the prescreening report.",
      });
    } catch (error) {
      toast({
        title: "Creation Failed",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const addQuestion = () => {
    if (newQuestion.trim()) {
      setQuestions(prev => [...prev, newQuestion.trim()]);
      setNewQuestion('');
    }
  };

  const removeQuestion = (index: number) => {
    setQuestions(prev => prev.filter((_, i) => i !== index));
  };

  const renderReportPreview = () => {
    return (
      <EnhancedReportPreview 
        formData={formData}
        onFieldClick={(fieldName) => {
          setSelectedField(fieldName);
          setOriginalFieldValue(formData[fieldName] || '');
          setActiveSection('edit');
          setIsPanelOpen(true);
        }}
        onSectionComment={(sectionId) => {
          setSelectedSectionForComment(sectionId);
          setActiveSection('comments');
          setIsPanelOpen(true);
        }}
        sectionComments={comments}
      />
    );
  };

  const renderEditPanel = () => {
    const field = selectedField ? PRESCREENING_FIELDS.find(f => f.name === selectedField) : null;
    
    if (!field) {
      return (
        <div className="p-6 text-center text-muted-foreground">
          <Edit3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Click on any field in the report to edit it</p>
        </div>
      );
    }

    return (
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">{field.label}</h3>
            <p className="text-sm text-muted-foreground">{field.section}</p>
          </div>
        </div>

        {field.tooltip && (
          <p className="text-xs text-muted-foreground p-3 bg-blue-50 rounded-lg">
            {field.tooltip}
          </p>
        )}

        <div className="space-y-4">
          {/* Field Type Indicator */}
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="text-xs">
              {field.type || 'text'}
            </Badge>
            {(field.name === 'performanceScenario' || field.name.includes('chart') || field.name.includes('Chart') || field.name.includes('scenario')) && (
              <Badge variant="secondary" className="text-xs">Chart Format</Badge>
            )}
            {(field.name === 'performanceHistory' || field.name.includes('table') || field.name.includes('Table')) && (
              <Badge variant="secondary" className="text-xs">Table Format</Badge>
            )}
            {(field.name.includes('list') || field.name.includes('List') || field.name === 'keyRisks' || field.name === 'competitiveAdvantages') && (
              <Badge variant="secondary" className="text-xs">List Format</Badge>
            )}
          </div>

          {/* Dynamic field rendering based on type */}
          {field.name === 'performanceScenario' || field.name.includes('chart') || field.name.includes('Chart') || field.name.includes('scenario') ? (
            <ChartEditor
              value={formData[field.name] || {
                type: 'bar',
                title: field.label || 'Performance Chart',
                data: [
                  { name: 'Base Case', Series1: 12, Series2: 15, Series3: 18 },
                  { name: 'Good Case', Series1: 18, Series2: 22, Series3: 25 },
                  { name: 'Bad Case', Series1: 8, Series2: 10, Series3: 12 }
                ],
                series: ['Series1', 'Series2', 'Series3'],
                labels: { show: true, field: 'name' }
              }}
              onChange={(value) => handleFieldChange(field.name, value)}
            />
          ) : field.name === 'performanceHistory' || (field.name.includes('table') && !field.name.includes('notable')) || field.name.includes('Table') ? (
            <TableEditor
              value={formData[field.name] || { 
                headers: ['Year', 'Revenue', 'Growth %', 'EBITDA'],
                rows: [
                  ['2023', '$50M', '15%', '$12M'],
                  ['2022', '$43M', '22%', '$10M'],
                  ['2021', '$35M', '18%', '$8M']
                ]
              }}
              onChange={(value) => handleFieldChange(field.name, value)}
            />
          ) : field.name.includes('list') || field.name.includes('List') || field.name === 'keyRisks' || field.name === 'keyMerits' || field.name === 'competitiveAdvantages' ? (
            <ListEditor
              value={(() => {
                const fieldValue = formData[field.name];
                if (!fieldValue) return [];
                if (Array.isArray(fieldValue)) {
                  return fieldValue.map((item: any) => 
                    typeof item === 'string' ? item : (item?.text || item?.value || String(item))
                  );
                }
                if (typeof fieldValue === 'string') {
                  return fieldValue
                    .split('\n')
                    .map((s: string) => s.replace(/^•\s*/, '').trim())
                    .filter(Boolean);
                }
                return [];
              })()}
              onChange={(value) => handleFieldChange(field.name, value)}
              placeholder={`Add ${field.label.toLowerCase()} item`}
            />
          ) : field.type === 'boolean' ? (
            <div className="flex items-center space-x-2">
              <Switch
                checked={formData[field.name] || false}
                onCheckedChange={(checked) => handleFieldChange(field.name, checked)}
              />
              <Label className="text-sm">{field.label}</Label>
            </div>
          ) : field.type === 'richtext' ? (
            <>
              <RichTextEditor
                content={formData[field.name] || ''}
                onChange={(content) => handleFieldChange(field.name, content)}
                placeholder={`Enter ${field.label.toLowerCase()}`}
                fieldName={field.name}
              />
              
              {/* AI Enhancement Section - appears after rich text field */}
              <div className="space-y-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium flex items-center text-blue-700">
                    <Sparkles className="h-4 w-4 mr-2" />
                    AI Enhancement
                  </h4>
                  {showAIPrompt && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setShowAIPrompt(false);
                        setAiPrompt('');
                        setUploadedDocuments([]);
                        setShowPreview(false);
                        setAiEnhancementPreview('');
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                {!showAIPrompt ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAIPrompt(true)}
                    className="w-full"
                  >
                    <Wand2 className="h-3 w-3 mr-1" />
                    Enhance with AI
                  </Button>
                ) : (
                  <div className="space-y-4">
                    {/* Prompt Suggestions */}
                    <div className="space-y-3">
                      <Label className="text-sm font-medium">Quick Prompts</Label>
                      <div className="grid grid-cols-1 gap-2">
                        {[
                          "Make this more detailed and comprehensive",
                          "Add specific examples and case studies",
                          "Include relevant metrics and benchmarks",
                          "Improve clarity and structure",
                          "Add regulatory and compliance considerations"
                        ].map((suggestion, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            className="justify-start text-left h-auto p-2 text-xs"
                            onClick={() => setAiPrompt(suggestion)}
                          >
                            <Lightbulb className="h-3 w-3 mr-2 text-yellow-600" />
                            <span>{suggestion}</span>
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Custom Prompt */}
                    <div className="space-y-2">
                      <Label htmlFor="aiPrompt" className="text-sm">Custom Enhancement Instructions</Label>
                      <Textarea
                        id="aiPrompt"
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="Describe how you want to enhance this field..."
                        rows={3}
                        className="resize-none"
                      />
                    </div>

                    {/* Preview Section */}
                    {showPreview && aiEnhancementPreview && (
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">Preview Generated Content</Label>
                        <div className="p-3 bg-white border rounded-lg max-h-40 overflow-y-auto">
                          <div className="text-sm whitespace-pre-wrap">{aiEnhancementPreview}</div>
                        </div>
                        <div className="flex justify-between">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => {
                              setShowPreview(false);
                              setAiEnhancementPreview('');
                            }}
                          >
                            Regenerate
                          </Button>
                          <Button 
                            size="sm"
                            onClick={handleApplyEnhancement}
                          >
                            Apply to Field
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    {!showPreview && (
                      <div className="flex justify-between pt-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            setShowAIPrompt(false);
                            setAiPrompt('');
                            setUploadedDocuments([]);
                          }}
                        >
                          Cancel
                        </Button>
                        <Button 
                          size="sm"
                          onClick={() => handleAIGenerate()}
                          disabled={!aiPrompt.trim() || isProcessing}
                          className="min-w-[100px]"
                        >
                          {isProcessing ? (
                            <>
                              <Sparkles className="h-3 w-3 mr-1 animate-spin" />
                              Generating...
                            </>
                          ) : (
                            <>
                              <Wand2 className="h-3 w-3 mr-1" />
                              Generate Preview
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : field.type === 'textarea' ? (
            <Textarea
              data-field={field.name}
              value={formData[field.name] || ''}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              rows={6}
              placeholder={`Enter ${field.label.toLowerCase()}...`}
            />
          ) : field.type === 'select' ? (
            <Select value={formData[field.name]} onValueChange={(value) => handleFieldChange(field.name, value)}>
              <SelectTrigger data-field={field.name}>
                <SelectValue placeholder={`Select ${field.label}`} />
              </SelectTrigger>
              <SelectContent className="bg-background border shadow-lg z-50">
                {field.options?.filter(option => option && option.trim() !== '').map(option => (
                  <SelectItem key={option} value={option}>{option}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : field.type === 'number' ? (
            <Input
              data-field={field.name}
              value={formData[field.name] || ''}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              type="number"
              placeholder={`Enter ${field.label.toLowerCase()}...`}
            />
          ) : field.type === 'investmentTargetSelect' ? (
            <InvestmentTargetSelector
              value={Array.isArray(formData[field.name]) ? formData[field.name] : []}
              onChange={(value) => handleFieldChange(field.name, value)}
              placeholder="Select investment targets..."
            />
          ) : field.type === 'file' ? (
            <div className="space-y-2">
              <Input
                type="file"
                accept={field.acceptedFileTypes?.join(',') || 'image/*'}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    // Convert to base64 for image fields
                    if (field.acceptedFileTypes?.some(type => type.startsWith('image'))) {
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        const dataUrl = event.target?.result as string;
                        handleFieldChange(field.name, dataUrl);
                      };
                      reader.readAsDataURL(file);
                    } else {
                      handleFieldChange(field.name, file);
                    }
                  }
                }}
                data-field={field.name}
              />
              {field.acceptedFileTypes && (
                <p className="text-xs text-muted-foreground">
                  Accepted formats: {field.acceptedFileTypes.join(', ')}
                </p>
              )}
              {formData[field.name] && (
                <div className="space-y-2">
                  {/* Image preview for logo fields */}
                  {field.acceptedFileTypes?.some(type => type.startsWith('image')) && 
                   typeof formData[field.name] === 'string' && 
                   formData[field.name].startsWith('data:') ? (
                    <div className="flex items-center space-x-2 p-2 bg-muted/50 rounded">
                      <img 
                        src={formData[field.name]} 
                        alt="Logo preview" 
                        className="h-12 w-12 object-contain rounded border"
                      />
                      <span className="text-sm text-muted-foreground">Logo uploaded</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2 p-2 bg-muted/50 rounded text-sm">
                      <span className="text-sm text-muted-foreground">
                        {typeof formData[field.name] === 'string' 
                          ? 'File uploaded' 
                          : formData[field.name].name
                        }
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <Input
              data-field={field.name}
              value={formData[field.name] || ''}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              type="text"
              placeholder={`Enter ${field.label.toLowerCase()}...`}
            />
          )}
        </div>

        {/* Field Source Information - appears at bottom */}
        {fieldSources[field.name] && (
          <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
            <div className="flex items-center space-x-2 mb-3">
              <FileText className="h-4 w-4 text-slate-600" />
              <span className="text-sm font-medium text-slate-700">Source Information</span>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Badge variant={
                  fieldSources[field.name].type === 'document' ? 'default' :
                  fieldSources[field.name].type === 'manual' ? 'secondary' :
                  fieldSources[field.name].type === 'ai' ? 'destructive' :
                  'outline'
                } className="text-xs">
                  {fieldSources[field.name].type === 'document' ? 'Document' :
                   fieldSources[field.name].type === 'manual' ? 'Manual' :
                   fieldSources[field.name].type === 'ai' ? 'AI Generated' :
                   fieldSources[field.name].type === 'api' ? 'API' : 'Imported'}
                </Badge>
                {fieldSources[field.name].confidence && (
                  <Badge variant="outline" className="text-xs">
                    {fieldSources[field.name].confidence}% confidence
                  </Badge>
                )}
              </div>
              
              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex items-center space-x-2">
                  <span className="font-medium min-w-[60px]">Source:</span>
                  {fieldSources[field.name].type === 'document' ? (
                    <button 
                      className="text-blue-600 hover:text-blue-800 underline"
                      onClick={() => {
                        toast({
                          title: "Opening Document",
                          description: `Opening ${fieldSources[field.name].sourceName}...`,
                        });
                      }}
                    >
                      {fieldSources[field.name].sourceName}
                    </button>
                  ) : (
                    <span>{fieldSources[field.name].sourceName}</span>
                  )}
                </div>
                
                {fieldSources[field.name].documentSection && (
                  <div className="flex items-center space-x-2">
                    <span className="font-medium min-w-[60px]">Section:</span>
                    <span>{fieldSources[field.name].documentSection}</span>
                    {fieldSources[field.name].pageNumber && (
                      <span className="text-slate-500">(Page {fieldSources[field.name].pageNumber})</span>
                    )}
                  </div>
                )}
                
                <div className="flex items-center space-x-2">
                  <Clock className="h-3 w-3" />
                  <span className="font-medium">Extracted:</span>
                  <span>{fieldSources[field.name].timestamp.toLocaleDateString()}</span>
                  {fieldSources[field.name].extractedBy && (
                    <>
                      <span className="text-slate-400">by</span>
                      <span>{fieldSources[field.name].extractedBy}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

         <div className="flex space-x-2">
          <Button variant="outline" onClick={() => {
            // Restore original value and close edit panel
            if (selectedField && originalFieldValue !== null) {
              handleFieldChange(selectedField, originalFieldValue);
            }
            setSelectedField(null);
            setOriginalFieldValue(null);
          }}>
            Cancel
          </Button>
          <Button 
            variant="outline"
            onClick={() => {
              const generated = `Need clarification on ${field.label}: What additional information is required?`;
              setQuestionDraft(generated);
              setShowQuestionPrompt(true);
            }}
          >
            <HelpCircle className="h-3 w-3 mr-1" />
            Ask Question
          </Button>
          <Button onClick={async () => {
            if (!selectedField) return;
            
            // Get the current value from the form element or state
            let updatedValue;
            const fieldElement = document.querySelector(`[data-field="${selectedField}"]`) as HTMLInputElement | HTMLTextAreaElement;
            
            if (fieldElement) {
              updatedValue = fieldElement.value;
            } else {
              // For complex fields like charts, tables, lists - get from current formData
              updatedValue = formData[selectedField];
            }
            
            // Update form data immediately for instant preview
            const updatedData = { ...formData, [selectedField]: updatedValue };
            setFormData(updatedData);
            
            // Save changes to the parent system
            try {
              await onSave(updatedData);
              toast({ 
                title: "Field Saved Successfully", 
                description: "Your changes have been saved and applied to the report." 
              });
              
              // Collapse the left panel after successful save
              setIsPanelOpen(false);
              setSelectedField(null);
              setOriginalFieldValue(null);
            } catch (error) {
              toast({ 
                title: "Save Error", 
                description: "Failed to save changes. Please try again.",
                variant: "destructive"
              });
              return;
            }
          }}>
            Save Field
          </Button>
        </div>
      </div>
    );
  };

  const renderCommentsPanel = () => {
    const allComments = Object.values(comments).flat().sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    const selectedSectionComments = selectedSectionForComment ? comments[selectedSectionForComment] || [] : [];

    const addComment = () => {
      if (!newComment.trim() || !selectedSectionForComment) return;
      
      const comment = {
        id: Date.now().toString(),
        author: 'Current User',
        text: newComment.trim(),
        timestamp: new Date(),
        sectionId: selectedSectionForComment
      };

      setComments(prev => ({
        ...prev,
        [selectedSectionForComment]: [...(prev[selectedSectionForComment] || []), comment]
      }));
      
      setNewComment('');
      toast({ title: 'Comment Added', description: 'Your comment has been added to the section.' });
    };

    const removeComment = (commentId: string, sectionId: string) => {
      setComments(prev => ({
        ...prev,
        [sectionId]: prev[sectionId]?.filter(c => c.id !== commentId) || []
      }));
      toast({ title: 'Comment Removed', description: 'Comment has been deleted.' });
    };

    return (
      <div className="space-y-4 p-6">
        <div className="space-y-4">
          <h3 className="font-semibold flex items-center">
            <MessageCircle className="h-4 w-4 mr-2" />
            Section Comments
          </h3>

          {selectedSectionForComment ? (
            <>
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm font-medium text-blue-800">
                  Commenting on: {selectedSectionForComment.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex space-x-2">
                  <Textarea
                    placeholder="Add a comment about this section..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    rows={2}
                    onKeyPress={(e) => e.key === 'Enter' && e.ctrlKey && addComment()}
                  />
                  <Button onClick={addComment} disabled={!newComment.trim()}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">Press Ctrl+Enter to add comment</p>

                {selectedSectionComments.length > 0 && (
                  <div className="space-y-2">
                    <Label className="text-sm">Comments on this section ({selectedSectionComments.length})</Label>
                    <div className="max-h-60 overflow-y-auto space-y-2">
                      {selectedSectionComments.map((comment) => (
                        <div key={comment.id} className="p-3 border rounded-lg bg-gray-50">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <User className="h-3 w-3 text-gray-500" />
                                <span className="text-xs font-medium text-gray-700">{comment.author}</span>
                                <Clock className="h-3 w-3 text-gray-400" />
                                <span className="text-xs text-gray-500">
                                  {comment.timestamp.toLocaleDateString()} {comment.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                              <p className="text-sm text-gray-800">{comment.text}</p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeComment(comment.id, comment.sectionId)}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-center text-muted-foreground py-8">
              <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="mb-2">No section selected</p>
              <p className="text-sm">Click the comment icon on any section in the report to add comments</p>
            </div>
          )}

          {allComments.length > 0 && (
            <div className="border-t pt-4">
              <Label className="text-sm font-medium">All Comments ({allComments.length})</Label>
              <div className="mt-2 max-h-40 overflow-y-auto space-y-2">
                {allComments.slice(0, 5).map((comment) => (
                  <div key={comment.id} className="p-2 bg-gray-50 rounded text-xs">
                    <div className="font-medium text-gray-700">
                      {comment.sectionId.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </div>
                    <div className="text-gray-600 truncate">{comment.text}</div>
                  </div>
                ))}
                {allComments.length > 5 && (
                  <p className="text-xs text-center text-muted-foreground">
                    +{allComments.length - 5} more comments
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderQuestionsPanel = () => {
    return (
      <div className="space-y-4 p-6">
        <div className="space-y-4">
          <h3 className="font-semibold flex items-center">
            <MessageSquare className="h-4 w-4 mr-2" />
            Questions & Missing Information
          </h3>

          <div className="space-y-3">
            <div className="flex space-x-2">
              <Input
                placeholder="What information is missing or unclear?"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addQuestion()}
              />
              <Button onClick={addQuestion} disabled={!newQuestion.trim()}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {questions.length > 0 && (
              <div className="space-y-2">
                <Label className="text-sm">Outstanding Questions ({questions.length})</Label>
                <div className="max-h-60 overflow-y-auto space-y-2">
                  {questions.map((question, index) => (
                    <div key={index} className="flex items-start justify-between p-3 border rounded-lg bg-yellow-50">
                      <div className="flex items-start space-x-2 w-full">
                        <HelpCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
                        {editingQuestionIndex === index ? (
                          <div className="space-y-2 w-full">
                            <Textarea
                              value={editingDraft}
                              onChange={(e) => setEditingDraft(e.target.value)}
                              rows={2}
                            />
                            <div className="flex items-center space-x-2">
                              <Button
                                size="sm"
                                onClick={() => {
                                  if (!editingDraft.trim()) return;
                                  setQuestions(prev => prev.map((q, i) => i === index ? editingDraft.trim() : q));
                                  setEditingQuestionIndex(null);
                                  setEditingDraft('');
                                  toast({ title: 'Updated', description: 'Question updated.' });
                                }}
                              >
                                Save
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setEditingQuestionIndex(null);
                                  setEditingDraft('');
                                }}
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm">{question}</p>
                        )}
                      </div>
                      <div className="flex items-center space-x-1">
                        {editingQuestionIndex !== index && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => { setEditingQuestionIndex(index); setEditingDraft(question); }}
                          >
                            <Edit3 className="h-3 w-3" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeQuestion(index)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end pt-2">
                  <Button
                    onClick={() => {
                      const subject = `Questions on ${formData.title || formData.opportunityName || 'Prescreening Report'}`;
                      const body = `Hi,\n\nPlease find our questions:\n\n${questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}\n\nThanks,\n`;
                      setEmailSubject(subject);
                      setEmailBody(body);
                      setShowEmailDialog(true);
                    }}
                    disabled={questions.length === 0}
                  >
                    Preview Email
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderAIPanel = () => {
    return (
      <div className="space-y-4 p-6">
        <h3 className="font-semibold flex items-center">
          <Sparkles className="h-4 w-4 mr-2" />
          AI Enhancement
        </h3>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Enhancement Instructions</Label>
            <Textarea
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Describe how you want to enhance the report..."
              rows={4}
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm">Quick Actions</Label>
            <div className="grid grid-cols-1 gap-2">
              {[
                "Add more financial details and metrics",
                "Enhance risk analysis with specific examples",
                "Improve competitive positioning analysis",
                "Add market opportunity assessment",
                "Include regulatory considerations"
              ].map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="justify-start text-left h-auto p-3"
                  onClick={() => setAiPrompt(suggestion)}
                >
                  <Zap className="h-3 w-3 mr-2 text-yellow-600" />
                  <span className="text-sm">{suggestion}</span>
                </Button>
              ))}
            </div>
          </div>

          <Button 
            onClick={() => handleAIGenerate()}
            disabled={!aiPrompt.trim() || isProcessing}
            className="w-full"
          >
            {isProcessing ? (
              <>
                <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                Enhancing...
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4 mr-2" />
                Apply Enhancement
              </>
            )}
          </Button>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="flex h-full w-full">
        {/* Left Sidebar Panel */}
        <div className={`flex-shrink-0 bg-white border-r shadow-lg transition-all duration-300 ${
          isPanelOpen ? 'w-96' : 'w-0'
        } overflow-hidden h-full`}>
          {/* Panel Content */}
          <div className="h-full flex flex-col w-96">
            {/* Panel Tabs */}
            <div className="border-b">
              <div className="flex">
                {[
                  { id: 'edit', label: 'Edit Fields', icon: Edit3 },
                  { id: 'comments', label: 'Comments', icon: MessageCircle },
                  { id: 'questions', label: 'Questions', icon: MessageSquare },
                  { id: 'ai', label: 'AI Enhance', icon: Sparkles }
                ].map((tab) => (
                  <Button
                    key={tab.id}
                    variant={activeSection === tab.id ? "default" : "ghost"}
                    className="flex-1 rounded-none"
                    onClick={() => setActiveSection(tab.id)}
                  >
                    <tab.icon className="h-4 w-4 mr-1" />
                    {tab.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Panel Body */}
            <div className="flex-1 overflow-y-auto">
              {activeSection === 'edit' && renderEditPanel()}
              {activeSection === 'comments' && renderCommentsPanel()}
              {activeSection === 'questions' && renderQuestionsPanel()}
              {activeSection === 'ai' && renderAIPanel()}
            </div>
          </div>
        </div>

        {/* Panel Toggle Button */}
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsPanelOpen(!isPanelOpen)}
            className="absolute top-1/2 -translate-y-1/2 bg-white border shadow-md rounded-r-lg rounded-l-none z-10 h-12 w-8 p-0"
          >
            {isPanelOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </Button>
        </div>

        {/* Main Report Preview */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b bg-white flex-shrink-0">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onCancel}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <div className="flex items-center space-x-3">
                  <h1 className="text-2xl font-bold">Prescreening Report</h1>
                  <Badge 
                    variant={formData.reportStatus === 'validated' ? 'default' : 
                            formData.reportStatus === 'pending' ? 'secondary' : 'outline'}
                    className="text-xs"
                  >
                    {formData.reportStatus || 'Draft'}
                  </Badge>
                </div>
                <p className="text-muted-foreground">
                  Review the AI-generated report and make enhancements
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  // Mock PDF download
                  toast({
                    title: "PDF Downloaded",
                    description: "Prescreening report has been downloaded as PDF.",
                  });
                }}
              >
                <FileText className="h-4 w-4 mr-1" />
                PDF
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  // Mock DOCX download
                  toast({
                    title: "DOCX Downloaded", 
                    description: "Prescreening report has been downloaded as DOCX.",
                  });
                }}
              >
                <FileText className="h-4 w-4 mr-1" />
                DOCX
              </Button>
              <Button 
                variant="outline"
                onClick={() => {
                  // Mock send for validation
                  setFormData(prev => ({ ...prev, reportStatus: 'pending' }));
                  toast({
                    title: "Sent for Validation",
                    description: "Report has been sent to reviewers for validation.",
                  });
                }}
                disabled={formData.reportStatus === 'pending' || formData.reportStatus === 'validated'}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Send for Validation
              </Button>
              <Button variant="outline" onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button onClick={handleCreateOpportunity}>
                <Plus className="h-4 w-4 mr-2" />
                Create Opportunity
              </Button>
            </div>
          </div>

          {/* Report Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {renderReportPreview()}
          </div>
        </div>
      </div>

      {/* Question Dialog */}
      <Dialog open={showQuestionPrompt} onOpenChange={setShowQuestionPrompt}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Review Question</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <Label htmlFor="questionDraft">Edit the question before adding</Label>
            <Textarea
              id="questionDraft"
              value={questionDraft}
              onChange={(e) => setQuestionDraft(e.target.value)}
              rows={4}
              placeholder="Type your question..."
            />
            <div className="flex justify-end space-x-2 pt-2">
              <Button variant="outline" onClick={() => setShowQuestionPrompt(false)}>Cancel</Button>
              <Button onClick={() => {
                if (questionDraft.trim()) {
                  setQuestions(prev => [...prev, questionDraft.trim()]);
                  setActiveSection('questions');
                  toast({ title: 'Question Added', description: 'Your question has been added to the list.' });
                }
                setShowQuestionPrompt(false);
                setQuestionDraft('');
              }}>Add Question</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Email Preview Dialog */}
      <Dialog open={showEmailDialog} onOpenChange={setShowEmailDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Preview Email</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-6 gap-3 items-center">
              <Label className="col-span-1 text-sm">To</Label>
              <Input className="col-span-5" placeholder="recipient@example.com" value={emailTo} onChange={(e) => setEmailTo(e.target.value)} />
              <Label className="col-span-1 text-sm">CC</Label>
              <Input className="col-span-5" placeholder="cc@example.com" value={emailCc} onChange={(e) => setEmailCc(e.target.value)} />
              <Label className="col-span-1 text-sm">Subject</Label>
              <Input className="col-span-5" value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} />
              <Label className="col-span-1 text-sm">Webhook</Label>
              <Input className="col-span-5" placeholder="https://hooks.zapier.com/hooks/catch/..." value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Email Body</Label>
              <Textarea rows={10} value={emailBody} onChange={(e) => setEmailBody(e.target.value)} />
            </div>
            <div className="flex items-center justify-between pt-2">
              <Button
                variant="outline"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(`${emailSubject}\n\n${emailBody}`);
                    toast({ title: 'Copied', description: 'Email subject and body copied to clipboard.' });
                  } catch (err) {
                    toast({ title: 'Copy failed', description: 'Could not copy to clipboard.', variant: 'destructive' });
                  }
                }}
              >
                Copy
              </Button>
              <div className="space-x-2">
                <Button variant="outline" onClick={() => setShowEmailDialog(false)}>Cancel</Button>
                <Button
                  onClick={async () => {
                    if (!webhookUrl.trim()) {
                      toast({ title: 'Error', description: 'Please enter your Zapier webhook URL', variant: 'destructive' });
                      return;
                    }
                    setIsSendingEmail(true);
                    try {
                      await fetch(webhookUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        mode: 'no-cors',
                        body: JSON.stringify({
                          to: emailTo,
                          cc: emailCc,
                          subject: emailSubject,
                          body: emailBody,
                          timestamp: new Date().toISOString(),
                          triggered_from: window.location.origin,
                        }),
                      });
                      toast({
                        title: 'Request Sent',
                        description: "The request was sent to Zapier. Please check your Zap's history to confirm it was triggered.",
                      });
                    } catch (error) {
                      console.error('Error triggering webhook:', error);
                      toast({ title: 'Error', description: 'Failed to trigger the Zapier webhook. Please check the URL and try again.', variant: 'destructive' });
                    } finally {
                      setIsSendingEmail(false);
                    }
                  }}
                  disabled={isSendingEmail}
                >
                  {isSendingEmail ? 'Sending...' : 'Send'}
                </Button>
                <Button
                  onClick={() => {
                    if (!emailTo.trim()) {
                      toast({ title: 'Recipient required', description: 'Please enter at least one recipient email.', variant: 'destructive' });
                      return;
                    }
                    const ccParam = emailCc.trim() ? `&cc=${encodeURIComponent(emailCc.trim())}` : '';
                    const mailto = `mailto:${encodeURIComponent(emailTo.trim())}?subject=${encodeURIComponent(emailSubject)}${ccParam}&body=${encodeURIComponent(emailBody)}`;
                    window.location.href = mailto;
                    setShowEmailDialog(false);
                  }}
                >
                  Open Email Client
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};