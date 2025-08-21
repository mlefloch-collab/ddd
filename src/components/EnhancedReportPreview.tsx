import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ReportChart } from '@/components/ui/report-chart';
import { ReportMetricCard } from '@/components/ui/report-metric-card';
import { ReportSectionCard } from '@/components/ui/report-section-card';

import { SectionBuilder } from '@/components/ui/section-builder';
import { CustomSectionRenderer } from '@/components/ui/custom-section-renderer';
import { PRESCREENING_FIELDS, PRESCREENING_SECTIONS } from '@/config/prescreeningFields';
import { INVESTMENT_MEMO_FIELDS, INVESTMENT_MEMO_SECTIONS } from '@/config/investmentMemoFields';
import { TrendingUp, Users, MapPin, Building, DollarSign, Target, Calendar, Award, AlertTriangle, CheckCircle, Edit3, GripVertical, FileText, Clock, User, Crown, Briefcase } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
interface CustomSection {
  id: string;
  title: string;
  layout: any;
  data: Record<string, any>;
}

interface EnhancedReportPreviewProps {
  formData: any;
  reportType?: 'prescreening' | 'investment-memo';
  onFieldClick: (fieldName: string) => void;
  onCommentClick?: (section: string, fieldName?: string) => void;
  comments?: Record<string, Array<{
    id: string;
    text: string;
    author: string;
    timestamp: Date;
    resolved: boolean;
    sectionName: string;
    fieldName?: string;
  }>>;
  getCommentCount?: (sectionName: string) => number;
  getUnresolvedCommentCount?: (sectionName: string) => number;
}
export const EnhancedReportPreview: React.FC<EnhancedReportPreviewProps> = ({
  formData,
  reportType = 'prescreening',
  onFieldClick,
  onCommentClick,
  comments = {}
}) => {
  // Helper functions for comments
  const getCommentsForSection = (sectionName: string) => {
    return comments[sectionName] || [];
  };

  const getCommentCount = (sectionName: string) => {
    const sectionComments = getCommentsForSection(sectionName);
    return sectionComments.length;
  };

  const getUnresolvedCommentCount = (sectionName: string) => {
    const sectionComments = getCommentsForSection(sectionName);
    return sectionComments.filter(comment => !comment.resolved).length;
  };

  // Track if we've pre-populated data to avoid duplicate events
  const [prePopulatedFields, setPrePopulatedFields] = React.useState<Set<string>>(new Set());
  const [companyLogo, setCompanyLogo] = React.useState<string | null>(formData.companyLogo || null);
  const [opportunityLogo, setOpportunityLogo] = React.useState<string | null>(formData.opportunityLogo || null);
  const [customSections, setCustomSections] = React.useState<CustomSection[]>([]);

  // Section order state for drag and drop
  const [sectionOrder, setSectionOrder] = React.useState(() => {
    if (reportType === 'investment-memo') {
      return [
        'executive-summary',          // 1. Overview & Decision
        'investment-thesis',          // 2. Why this investment
        'market-analysis',           // 3. Market context & opportunity
        'management-team',           // 4. Who's executing the plan
        'financial-overview',        // 5. Current performance metrics
        'financial-analysis',        // 6. Detailed financial analysis
        'risk-assessment',           // 7. Investment risks
        'risk-merits',              // 8. Investment strengths vs risks
        'investment-structure',      // 9. Deal terms & structure
        'exit-strategy',            // 10. Exit planning
        'fund-strategy-structure',   // 11. Fund context (if relevant)
        'track-record',             // 12. Fund track record (if relevant)
        'team-portfolio',           // 13. Fund team context (if relevant)
        'recommendations'           // 14. Final decision & next steps
      ];
    }
    return [
      'executive-summary',
      'financial-overview', 
      'fund-strategy-structure',
      'track-record',
      'team-portfolio',
      'risk-merits',
      'additional-considerations'
    ];
  });

  // DnD sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Handle drag end
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setSectionOrder((items) => {
        const oldIndex = items.indexOf(active.id as string);
        const newIndex = items.indexOf(over.id as string);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  // Handle custom sections
  const handleAddSection = (section: CustomSection) => {
    setCustomSections(prev => [...prev, section]);
    setSectionOrder(prev => [...prev, section.id]);
  };

  const handleEditSection = (section: CustomSection) => {
    // For now, just log - could open edit dialog
    console.log('Edit section:', section);
  };

  const handleDeleteSection = (sectionId: string) => {
    setCustomSections(prev => prev.filter(s => s.id !== sectionId));
    setSectionOrder(prev => prev.filter(id => id !== sectionId));
  };

  // Listen for field value changes (logos)
  React.useEffect(() => {
    const handleFieldValueChange = (event: CustomEvent) => {
      const { fieldName, value } = event.detail;
      
      if (fieldName === 'companyLogo') {
        setCompanyLogo(value);
      } else if (fieldName === 'opportunityLogo') {
        setOpportunityLogo(value);
      }
    };

    window.addEventListener('setFieldValue', handleFieldValueChange as EventListener);
    return () => {
      window.removeEventListener('setFieldValue', handleFieldValueChange as EventListener);
    };
  }, []);

  // Handle range field editing
  const handleRangeFieldEdit = (fieldName: string) => {
    const fieldConfig = PRESCREENING_FIELDS.find(f => f.name === fieldName);
    if (fieldConfig?.rangeFields) {
      // Pre-populate both from and to values in the form
      const fromValue = formData[fieldConfig.rangeFields.from] || '';
      const toValue = formData[fieldConfig.rangeFields.to] || '';
      
      // Set the from value
      const event1 = new CustomEvent('setFieldValue', {
        detail: {
          fieldName: fieldConfig.rangeFields.from,
          value: fromValue
        }
      });
      // Set the to value  
      const event2 = new CustomEvent('setFieldValue', {
        detail: {
          fieldName: fieldConfig.rangeFields.to,
          value: toValue
        }
      });
      
      window.dispatchEvent(event1);
      window.dispatchEvent(event2);
      
      // Trigger the original field click to open the editing panel
      onFieldClick(fieldName);
    }
  };

  const formatCurrency = (value: number) => {
    if (!value) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };
  const formatPercentage = (value: number) => {
    if (!value) return 'N/A';
    return `${value}%`;
  };

  // Normalize list-like fields that may be string, array, or structured objects
  const toList = (val: any): string[] => {
    if (!val) return [];
    if (Array.isArray(val)) return val.map(item => {
      if (typeof item === 'string') return item;
      if (item && typeof item === 'object') return (item.text ?? item.value ?? '').toString();
      return String(item ?? '');
    }).map(s => s.replace(/^•\s*/, '').trim()).filter(s => s.length > 0);
    if (typeof val === 'string') return val.split('\n').map(s => s.replace(/^•\s*/, '').trim()).filter(Boolean);
    return [];
  };

  // Sentiment helpers and badge for AI Insights
  type Sentiment = 'positive' | 'neutral' | 'negative';
  const SentimentBadge: React.FC<{
    sentiment: Sentiment;
  }> = ({
    sentiment
  }) => {
    const map = {
      positive: {
        label: 'Positive',
        dot: 'bg-green-500',
        text: 'text-green-700',
        border: 'border-green-200'
      },
      neutral: {
        label: 'Neutral',
        dot: 'bg-slate-400',
        text: 'text-slate-700',
        border: 'border-slate-200'
      },
      negative: {
        label: 'Negative',
        dot: 'bg-red-500',
        text: 'text-red-700',
        border: 'border-red-200'
      }
    } as const;
    const m = map[sentiment];
    return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs border transform -translate-x-[32px] ${m.border} ${m.text}`}>
        <span className={`h-2 w-2 rounded-full ${m.dot}`} />
        {m.label}
      </span>;
  };
  const toNumber = (v: any): number => {
    if (v === null || v === undefined) return NaN;
    const n = parseFloat(String(v).replace(/[^0-9.-]/g, ''));
    return isNaN(n) ? NaN : n;
  };
  const computeFundStrategySentiment = (): Sentiment => {
    const inv = toNumber(formData.investingPeriod ?? formData.investmentPeriod);
    const term = toNumber(formData.fundTerm);
    const score = (inv ? 1 : 0) + (term ? 1 : 0);
    return score >= 2 ? 'positive' : score === 1 ? 'neutral' : 'neutral';
  };
  const computeFeeStructureSentiment = (): Sentiment => {
    const mgmt = toNumber(formData.managementFee);
    const carry = toNumber(formData.carriedInterest);
    const gp = toNumber(formData.gpInvestmentPercent ?? formData.gpCommitmentPercent);
    let score = 0;
    if (!isNaN(mgmt) && mgmt <= 2) score++;
    if (!isNaN(carry) && carry <= 20) score++;
    if (!isNaN(gp) && gp >= 2) score++;
    return score >= 2 ? 'positive' : score === 1 ? 'neutral' : 'negative';
  };
  const computeTrackRecordSentiment = (): Sentiment => {
    const moic = toNumber(formData.grossMOICFlagshipFunds ?? formData.grossMoicAcrossFunds);
    const loss = toNumber(formData.lossRatio);
    let score = 0;
    if (!isNaN(moic) && moic >= 2) score++;
    if (!isNaN(loss) && loss <= 20) score++;
    return score >= 2 ? 'positive' : score === 1 ? 'neutral' : 'negative';
  };
  const computePortfolioSentiment = (): Sentiment => {
    const num = toNumber(formData.numberOfActiveCompanies ?? formData.numberOfActivePortfolioCompanies);
    const sectorsStr = formData.sectorsInPortfolio ?? formData.sectorsInCurrentPortfolio;
    const sectors = Array.isArray(sectorsStr) ? sectorsStr.length : typeof sectorsStr === 'string' ? sectorsStr.split(',').filter(Boolean).length : 0;
    let score = 0;
    if (!isNaN(num) && num >= 10) score++;
    if (sectors >= 3) score++;
    return score >= 2 ? 'positive' : score === 1 ? 'neutral' : 'neutral';
  };
  const computeMeritsSentiment = (): Sentiment => {
    const n = (toList(formData.keyMerits) || []).length;
    return n >= 4 ? 'positive' : n >= 2 ? 'neutral' : 'negative';
  };
  const computeRisksSentiment = (): Sentiment => {
    const n = (toList(formData.keyRisks) || []).length;
    return n >= 3 ? 'negative' : 'neutral';
  };
  const computeFinancialOverviewSentiment = (): Sentiment => {
    const irrNet = toNumber(formData.targetIRRNetFrom ?? formData.targetIrrNetFrom);
    const moicNet = toNumber(formData.targetMOICNetFrom ?? formData.targetMoicNetFrom);
    let score = 0;
    if (!isNaN(irrNet) && irrNet >= 15) score++;
    if (!isNaN(moicNet) && moicNet >= 1.8) score++;
    return score >= 2 ? 'positive' : score === 1 ? 'neutral' : 'neutral';
  };
  const computeTeamOverviewSentiment = (): Sentiment => {
    const hasTeamInfo = formData.managementTeamOverview && formData.managementTeamOverview.length > 50;
    const hasExpertise = formData.keyPartnersExpertise && formData.keyPartnersExpertise.length > 20;
    const hasAchievements = formData.notableAchievements && formData.notableAchievements.length > 20;
    let score = 0;
    if (hasTeamInfo) score++;
    if (hasExpertise) score++;
    if (hasAchievements) score++;
    return score >= 3 ? 'positive' : score >= 2 ? 'neutral' : 'negative';
  };

  // Strategic Fit helpers
  const INVESTMENT_TARGETS = [{
    id: 'IT-2025-001',
    name: 'European Growth Equity'
  }, {
    id: 'IT-2025-002',
    name: 'Asia-Pacific Technology Growth'
  }, {
    id: 'IT-2025-003',
    name: 'Emerging Market Opportunities'
  }, {
    id: 'IT-2025-004',
    name: 'Infrastructure Transformation'
  }, {
    id: 'IT-2025-005',
    name: 'Healthcare Innovation Fund'
  }, {
    id: 'IT-2025-006',
    name: 'Global Healthcare Technology Growth'
  }];
  const getTargetName = (id: string) => INVESTMENT_TARGETS.find(t => t.id === id)?.name || id;
  const getStrategicFitAssessment = (targetId: string): string => {
    const assessments: Record<string, string> = {
      'IT-2025-001': 'Strong alignment with European Growth Equity strategy. The Nordic Healthcare Platform represents an ideal fit with our thesis of investing in market-leading digital transformation companies in the European healthcare sector. High growth potential (35% revenue growth), strong market position (35% market share), and expansion opportunities align perfectly with our 15-20% IRR target and growth equity mandate.',
      'IT-2025-004': 'Excellent strategic fit for Infrastructure Transformation theme. This digital healthcare infrastructure investment aligns with our focus on essential digital services with predictable revenue streams. The platform serves critical healthcare infrastructure with high switching costs and network effects, matching our infrastructure investment criteria and target returns.',
      'IT-2025-005': 'Perfect match for Healthcare Innovation Fund focus. Nordic Healthcare Platform exemplifies our investment thesis in healthcare technology companies driving digital transformation. Strong AI/ML capabilities, proven management team, and clear value creation opportunities align with our healthcare innovation mandate and return expectations.',
      'default': 'Please select an investment target to assess strategic fit with this opportunity.'
    };
    return assessments[targetId] || assessments['default'];
  };
  const getQualitativeRating = (targetId: string): string => {
    const ratings: Record<string, string> = {
      'IT-2025-001': 'Excellent',
      'IT-2025-004': 'Very Good',
      'IT-2025-005': 'Excellent',
      'default': 'TBD'
    };
    return ratings[targetId] || ratings['default'];
  };

  // Sortable Section Component
  const SortableSection: React.FC<{
    id: string;
    children: React.ReactNode;
  }> = ({ id, children }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
    } = useSortable({ id });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
    };

    return (
      <div ref={setNodeRef} style={style} className="relative group">
        <div
          {...attributes}
          {...listeners}
          className="absolute top-2 left-2 z-10 cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 rounded p-1 shadow-sm hover:bg-white"
          title="Drag to reorder section"
        >
          <GripVertical className="h-4 w-4 text-gray-500" />
        </div>
        {children}
      </div>
    );
  };

  // Section rendering functions
  const renderExecutiveSummary = () => (
    <ReportSectionCard 
      title="Executive Summary" 
      badge="Key Highlights & Strategic Fit" 
      onEdit={() => onFieldClick('opportunityDescription')}
      onCommentClick={onCommentClick}
      commentCount={getCommentCount('Executive Summary')}
      unresolvedCommentCount={getUnresolvedCommentCount('Executive Summary')}
      sectionName="Executive Summary"
      fieldName="opportunityDescription"
    >
      {/* Header with Investment Stage and Sector Focus */}
      <div className="mb-6 pb-4 border-b border-gray-100">
        <div className="flex flex-wrap items-center gap-4 mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-600">Investment Stage:</span>
            <span 
              className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium cursor-pointer hover:bg-blue-200 transition-colors"
              onClick={() => onFieldClick('stageOfInvestment')}
              title="Click to edit investment stage"
            >
              {formData.stageOfInvestment || 'Series B'}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-600">Sector Focus:</span>
            <span 
              className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium cursor-pointer hover:bg-green-200 transition-colors"
              onClick={() => onFieldClick('sector')}
              title="Click to edit sector focus"
            >
              {formData.sector || 'Healthcare Technology'}
            </span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="text-gray-700 leading-relaxed prose prose-sm max-w-none" dangerouslySetInnerHTML={{
          __html: formData.opportunityDescription || 'No description available'
        }} />
          
          {/* Strategic Fit Assessment integrated */}
          <div className="space-y-4">
            <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">Strategic Fit Assessment</h4>
                  <button onClick={e => {
                  e.stopPropagation();
                  onFieldClick('strategicFit');
                }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-100 rounded" aria-label="Edit Strategic Fit">
                    <Edit3 className="h-3 w-3 text-blue-600" />
                  </button>
                </div>
                <div className="text-sm text-gray-600 prose prose-sm max-w-none">
                  {(formData.investmentTargets || []).length > 0 ? <div className="space-y-2">
                      <p>This opportunity aligns with the following investment targets:</p>
                      {(formData.investmentTargets as string[]).map((id: string, index: number) => <div key={id} className="flex items-center space-x-2">
                          <Badge variant="outline" className={`cursor-pointer hover:bg-gray-50 transition-colors ${getQualitativeRating(id) === 'Excellent' ? 'border-green-500 text-green-700 hover:bg-green-50' : getQualitativeRating(id) === 'Very Good' ? 'border-blue-500 text-blue-700 hover:bg-blue-50' : getQualitativeRating(id) === 'Good' ? 'border-amber-500 text-amber-700 hover:bg-amber-50' : 'border-gray-400 text-gray-600 hover:bg-gray-50'}`} onClick={() => onFieldClick('investmentTargets')} title="Click to edit investment targets">
                            {getTargetName(id)} - {getQualitativeRating(id)}
                          </Badge>
                        </div>)}
                      <div className="mt-2">
                        
                      </div>
                    </div> : <p>Please select investment targets to see strategic alignment assessment.</p>}
                </div>
              </div>
            </div>

            {/* Fit Assessment Details */}
            {(formData.investmentTargets || []).length > 0 && <div className="space-y-3">
                {(formData.investmentTargets as string[]).map((id: string) => <div key={id} className="border rounded-lg p-3 bg-white">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium text-sm text-muted-foreground">Target: {getTargetName(id)}</h5>
                      <Badge variant="secondary" className={`cursor-pointer hover:opacity-80 transition-opacity ${getQualitativeRating(id) === 'Excellent' ? 'bg-green-100 text-green-800' : getQualitativeRating(id) === 'Very Good' ? 'bg-blue-100 text-blue-800' : getQualitativeRating(id) === 'Good' ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-800'}`} onClick={() => {
                  const currentRating = getQualitativeRating(id);
                  if (!formData.strategicFitRating) {
                    // Set current displayed value as default
                    const event = new CustomEvent('setFieldValue', {
                      detail: {
                        fieldName: 'strategicFitRating',
                        value: currentRating
                      }
                    });
                    window.dispatchEvent(event);
                  }
                  onFieldClick('strategicFitRating');
                }} title="Click to edit assessment rating">
                        {getQualitativeRating(id)}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-700 cursor-pointer hover:bg-muted/10 rounded p-1 -m-1 transition-colors" onClick={() => {
                const currentAssessment = getStrategicFitAssessment(id);
                if (!formData.strategicFitAssessment) {
                  // Set current displayed value as default
                  const event = new CustomEvent('setFieldValue', {
                    detail: {
                      fieldName: 'strategicFitAssessment',
                      value: currentAssessment
                    }
                  });
                  window.dispatchEvent(event);
                }
                onFieldClick('strategicFitAssessment');
              }} title="Click to edit assessment text">
                      {getStrategicFitAssessment(id)}
                    </p>
                  </div>)}
              </div>}
          </div>
        </div>
      </div>
    </ReportSectionCard>
  );

  const renderFinancialOverview = () => (
    <ReportSectionCard 
      title="Financial Overview" 
      badge="Performance Targets" 
      onEdit={() => onFieldClick('targetIrrGrossFrom')}
      onCommentClick={onCommentClick}
      commentCount={getCommentCount('Financial Overview')}
      unresolvedCommentCount={getUnresolvedCommentCount('Financial Overview')}
      sectionName="Financial Overview"
      fieldName="targetIrrGrossFrom"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h4 className="font-medium text-gray-900 mb-4 cursor-pointer hover:text-primary transition-colors p-2 hover:bg-muted/20 rounded" onClick={() => onFieldClick('performanceTargetsSection')} title="Click to edit performance targets section">
            Return Targets
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <ReportMetricCard 
              title="Gross IRR" 
              value={`${formData.targetIrrGrossFrom || formData.targetIRRGrossFrom || 0}% - ${formData.targetIrrGrossTo || formData.targetIRRGrossTo || 0}%`} 
              onClick={() => handleRangeFieldEdit('targetIRRGross')} 
              isRange={true}
            />
            <ReportMetricCard 
              title="Net IRR" 
              value={`${formData.targetIrrNetFrom || formData.targetIRRNetFrom || 0}% - ${formData.targetIrrNetTo || formData.targetIRRNetTo || 0}%`} 
              onClick={() => handleRangeFieldEdit('targetIRRNet')} 
              isRange={true}
            />
            <ReportMetricCard 
              title="Gross MOIC" 
              value={`${formData.targetMoicGrossFrom || formData.targetMOICGrossFrom || 0}x - ${formData.targetMoicGrossTo || formData.targetMOICGrossTo || 0}x`} 
              onClick={() => handleRangeFieldEdit('targetMOICGross')} 
              isRange={true}
            />
            <ReportMetricCard 
              title="Net MOIC" 
              value={`${formData.targetMoicNetFrom || formData.targetMOICNetFrom || 0}x - ${formData.targetMoicNetTo || formData.targetMOICNetTo || 0}x`} 
              onClick={() => handleRangeFieldEdit('targetMOICNet')} 
              isRange={true}
            />
          </div>
        </div>
        <div>
          <h4 className="font-medium text-gray-900 mb-4 cursor-pointer hover:text-primary transition-colors p-2 hover:bg-muted/20 rounded" onClick={() => onFieldClick('performanceScenario')} title="Click to edit performance scenarios chart">
            Performance Scenarios
          </h4>
          <div className="cursor-pointer hover:bg-muted/10 rounded-lg transition-colors p-2" onClick={() => onFieldClick('performanceScenario')} title="Click to edit performance chart">
            <ReportChart title="TVPI Scenarios" type={formData.performanceScenario?.type || 'bar'} data={formData.performanceScenario?.data ? formData.performanceScenario.data.map((item: any) => ({
            name: item.name,
            value: formData.performanceScenario.series?.[0] ? item[formData.performanceScenario.series[0]] : Object.values(item).find(v => typeof v === 'number') || 0
          })) : Array.isArray(formData.performanceScenarioData) ? formData.performanceScenarioData : []} />
          </div>
        </div>
      </div>
      <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('financialOverviewInsights')} title="Click to edit Insights & Recommendations">
        <div className="flex items-center justify-between mb-1">
          <div className="text-sm font-medium">Insights & Recommendations</div>
          <SentimentBadge sentiment={computeFinancialOverviewSentiment()} />
        </div>
        <button onClick={e => {
        e.stopPropagation();
        onFieldClick('financialOverviewInsights');
      }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
          <Edit3 className="h-3 w-3 text-blue-600" />
        </button>
        <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
        __html: formData.financialOverviewInsights || 'Add insights and recommendations for Financial Overview...'
      }} />
      </div>
    </ReportSectionCard>
  );

  const renderFundStrategyStructure = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ReportSectionCard 
        title="Fund Strategy" 
        onEdit={() => onFieldClick('fundStrategy')}
        onCommentClick={onCommentClick}
        commentCount={getCommentCount('Fund Strategy')}
        unresolvedCommentCount={getUnresolvedCommentCount('Fund Strategy')}
        sectionName="Fund Strategy"
        fieldName="fundStrategy"
      >
        <div className="space-y-4">
          <div className="text-gray-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
          __html: formData.fundStrategy || 'Fund strategy details to be provided'
        }} />
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100" onClick={() => onFieldClick('investingPeriod')} title="Click to edit investment period">
              <p className="text-2xl font-bold text-blue-600">{formData.investingPeriod ?? formData.investmentPeriod ?? 'N/A'}</p>
              <p className="text-xs text-gray-600">Investment Period (Years)</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100" onClick={() => onFieldClick('fundTerm')} title="Click to edit fund term">
              <p className="text-2xl font-bold text-blue-600">{formData.fundTerm || 'N/A'}</p>
              <p className="text-xs text-gray-600">Fund Term (Years)</p>
            </div>
          </div>
          <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('fundStrategyInsights')} title="Click to edit Insights & Recommendations">
            <div className="flex items-center justify-between mb-1">
              <div className="text-sm font-medium">Insights & Recommendations</div>
              <SentimentBadge sentiment={computeFundStrategySentiment()} />
            </div>
            <button onClick={e => {
            e.stopPropagation();
            onFieldClick('fundStrategyInsights');
          }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
              <Edit3 className="h-3 w-3 text-blue-600" />
            </button>
            <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
            __html: formData.fundStrategyInsights || 'Add insights and recommendations for Fund Strategy...'
          }} />
          </div>
        </div>
      </ReportSectionCard>

      <ReportSectionCard 
        title="Fee Structure" 
        onEdit={() => onFieldClick('managementFee')}
        onCommentClick={onCommentClick}
        commentCount={getCommentCount('Fee Structure')}
        unresolvedCommentCount={getUnresolvedCommentCount('Fee Structure')}
        sectionName="Fee Structure"
        fieldName="managementFee"
      >
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100" onClick={() => onFieldClick('managementFee')} title="Click to edit management fee">
              <span className="text-sm font-medium">Management Fee</span>
              <span className="text-sm">{formData.managementFee ?? 'TBD'}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100" onClick={() => onFieldClick('carriedInterest')} title="Click to edit carried interest">
              <span className="text-sm font-medium">Carried Interest</span>
              <span className="text-sm">{formData.carriedInterest ?? 'TBD'}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100" onClick={() => onFieldClick('gpInvestmentPercent')} title="Click to edit GP commitment">
              <span className="text-sm font-medium">GP Commitment</span>
              <span className="text-sm font-bold text-green-700">
                {formatPercentage(formData.gpInvestmentPercent ?? formData.gpCommitmentPercent)} ({formatCurrency(formData.gpCommitmentUSD ?? formData.gpCommitmentUsd)})
              </span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('feeStructureInsights')} title="Click to edit Insights & Recommendations">
            <div className="flex items-center justify-between mb-1">
              <div className="text-sm font-medium">Insights & Recommendations</div>
              <SentimentBadge sentiment={computeFeeStructureSentiment()} />
            </div>
            <button onClick={e => {
            e.stopPropagation();
            onFieldClick('feeStructureInsights');
          }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
              <Edit3 className="h-3 w-3 text-blue-600" />
            </button>
            <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
            __html: formData.feeStructureInsights || 'Add insights and recommendations for Fee Structure...'
          }} />
          </div>
        </div>
      </ReportSectionCard>
    </div>
  );

  const renderTrackRecord = () => (
    <ReportSectionCard 
      title="Track Record & Performance" 
      badge="Historical Performance" 
      onEdit={() => onFieldClick('trackRecordBrief')}
      onCommentClick={onCommentClick}
      commentCount={getCommentCount('Track Record')}
      unresolvedCommentCount={getUnresolvedCommentCount('Track Record')}
      sectionName="Track Record"
      fieldName="trackRecordBrief"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="text-gray-700 mb-4 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
          __html: formData.trackRecordBrief || 'Track record information to be provided'
        }} />
          <div className="grid grid-cols-3 gap-4">
            <ReportMetricCard title="Total Acquisitions" value={formData.numberOfAcquisitions || 'N/A'} onClick={() => onFieldClick('numberOfAcquisitions')} />
            <ReportMetricCard title="Gross MOIC" value={`${formData.grossMOICFlagshipFunds ?? formData.grossMoicAcrossFunds ?? 'N/A'}x`} trend="up" onClick={() => onFieldClick('grossMOICFlagshipFunds')} />
            <ReportMetricCard title="Loss Ratio" value={formData.lossRatio || 'N/A'} onClick={() => onFieldClick('lossRatio')} />
          </div>
        </div>
        <div className="cursor-pointer hover:bg-muted/10 rounded-lg transition-colors p-2" onClick={() => onFieldClick('trackRecordChart')} title="Click to edit performance history chart">
          <ReportChart title="Performance History" type={formData.trackRecordChart?.type || 'line'} data={formData.trackRecordChart?.data ? formData.trackRecordChart.data.map((item: any) => ({
          name: item.name,
          value: formData.trackRecordChart.series?.[0] ? item[formData.trackRecordChart.series[0]] : Object.values(item).find(v => typeof v === 'number') || 0
        })) : Array.isArray(formData.trackRecordChartData) ? formData.trackRecordChartData : []} />
        </div>
      </div>
      <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('trackRecordInsights')} title="Click to edit Insights & Recommendations">
        <div className="flex items-center justify-between mb-1">
          <div className="text-sm font-medium">Insights & Recommendations</div>
          <SentimentBadge sentiment={computeTrackRecordSentiment()} />
        </div>
        <button onClick={e => {
        e.stopPropagation();
        onFieldClick('trackRecordInsights');
      }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
          <Edit3 className="h-3 w-3 text-blue-600" />
        </button>
        <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
        __html: formData.trackRecordInsights || 'Add insights and recommendations for Track Record & Performance...'
      }} />
      </div>
    </ReportSectionCard>
  );

  const renderTeamPortfolio = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ReportSectionCard 
        title="Team Overview" 
        onEdit={() => onFieldClick('managementTeamOverview')}
        onCommentClick={onCommentClick}
        commentCount={getCommentCount('Team Overview')}
        unresolvedCommentCount={getUnresolvedCommentCount('Team Overview')}
        sectionName="Team Overview"
        fieldName="managementTeamOverview"
      >
        <div className="space-y-4">
          <div className="text-gray-700 text-sm prose prose-sm max-w-none" dangerouslySetInnerHTML={{
          __html: formData.managementTeamOverview || 'Team information to be provided'
        }} />
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium">Key Expertise</span>
            </div>
            <div className="text-sm text-gray-600 ml-6 cursor-pointer hover:text-primary prose prose-sm max-w-none" onClick={() => onFieldClick('keyPartnersExpertise')} title="Click to edit key expertise" dangerouslySetInnerHTML={{
            __html: formData.keyPartnersExpertise || 'Partner expertise details pending'
          }} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Award className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium">Notable Achievements</span>
            </div>
            <div className="text-sm text-gray-600 ml-6 cursor-pointer hover:text-primary prose prose-sm max-w-none" onClick={() => onFieldClick('notableAchievements')} title="Click to edit notable achievements" dangerouslySetInnerHTML={{
            __html: formData.notableAchievements || 'Achievement details pending'
          }} />
          </div>
          <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('teamOverviewInsights')} title="Click to edit Insights & Recommendations">
            <div className="flex items-center justify-between mb-1">
              <div className="text-sm font-medium">Insights & Recommendations</div>
              <SentimentBadge sentiment={computeTeamOverviewSentiment()} />
            </div>
            <button onClick={e => {
            e.stopPropagation();
            onFieldClick('teamOverviewInsights');
          }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
              <Edit3 className="h-3 w-3 text-blue-600" />
            </button>
            <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
            __html: formData.teamOverviewInsights || 'Add insights and recommendations for Team Overview...'
          }} />
          </div>
        </div>
      </ReportSectionCard>

      <ReportSectionCard 
        title="Current Portfolio" 
        onEdit={() => onFieldClick('currentPortfolioBrief')}
        onCommentClick={onCommentClick}
        commentCount={getCommentCount('Current Portfolio')}
        unresolvedCommentCount={getUnresolvedCommentCount('Current Portfolio')}
        sectionName="Current Portfolio"
        fieldName="currentPortfolioBrief"
      >
        <div className="space-y-4">
          <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg">
            <p className="text-3xl font-bold text-blue-600">{formData.numberOfActiveCompanies || 'N/A'}</p>
            <p className="text-sm text-gray-600">Active Portfolio Companies</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Building className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium">Sector Distribution</span>
            </div>
            <p className="text-sm text-gray-600 ml-6">
              {formData.sectorsInPortfolio || 'Sector breakdown pending'}
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium">Geographic Spread</span>
            </div>
            <p className="text-sm text-gray-600 ml-6">
              {formData.geographicSpreadPortfolio || 'Geographic details pending'}
            </p>
          </div>
          <div className="mt-2 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('currentPortfolioInsights')} title="Click to edit Insights & Recommendations">
            <div className="flex items-center justify-between mb-1">
              <div className="text-sm font-medium">Insights & Recommendations</div>
              <SentimentBadge sentiment={computePortfolioSentiment()} />
            </div>
            <button onClick={e => {
            e.stopPropagation();
            onFieldClick('currentPortfolioInsights');
          }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
              <Edit3 className="h-3 w-3 text-blue-600" />
            </button>
            <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
            __html: formData.currentPortfolioInsights || 'Add insights and recommendations for Current Portfolio...'
          }} />
          </div>
        </div>
      </ReportSectionCard>
    </div>
  );

  const renderRiskMerits = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ReportSectionCard 
        title="Key Merits" 
        badge="Investment Strengths" 
        onEdit={() => {
      // Pre-populate current data when editing
      if (formData.keyMerits && !prePopulatedFields.has('keyMerits')) {
        const currentValue = Array.isArray(formData.keyMerits) ? formData.keyMerits.map((item: any) => typeof item === 'string' ? item : item?.text || item?.value || '').join('\n') : formData.keyMerits;
        const event = new CustomEvent('setFieldValue', {
          detail: {
            fieldName: 'keyMerits',
            value: currentValue
          }
        });
        window.dispatchEvent(event);
        setPrePopulatedFields(prev => new Set(prev).add('keyMerits'));
      }
      onFieldClick('keyMerits');
    }}
        onCommentClick={onCommentClick}
        commentCount={getCommentCount('Key Merits')}
        unresolvedCommentCount={getUnresolvedCommentCount('Key Merits')}
        sectionName="Key Merits"
        fieldName="keyMerits"
      >
        <div className="space-y-3">
          {toList(formData.keyMerits).map((merit: string, index: number) => <div key={index} className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors" onClick={() => {
          // Pre-populate current data when editing individual item
          if (formData.keyMerits && !prePopulatedFields.has('keyMerits')) {
            const currentValue = Array.isArray(formData.keyMerits) ? formData.keyMerits.map((item: any) => typeof item === 'string' ? item : item?.text || item?.value || '').join('\n') : formData.keyMerits;
            const event = new CustomEvent('setFieldValue', {
              detail: {
                fieldName: 'keyMerits',
                value: currentValue
              }
            });
            window.dispatchEvent(event);
            setPrePopulatedFields(prev => new Set(prev).add('keyMerits'));
          }
          onFieldClick('keyMerits');
        }} title="Click to edit this merit item">
              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-700">{merit}</span>
            </div>)}
          {toList(formData.keyMerits).length === 0 && <p className="text-gray-500 text-sm cursor-pointer hover:text-gray-700 transition-colors p-2 rounded" onClick={() => onFieldClick('keyMerits')} title="Click to add merits">
              Key merits to be identified
            </p>}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('keyMeritsInsights')} title="Click to edit Insights & Recommendations">
            <div className="flex items-center justify-between mb-1">
              <div className="text-sm font-medium">Insights & Recommendations</div>
              <SentimentBadge sentiment={computeMeritsSentiment()} />
            </div>
            <button onClick={e => {
            e.stopPropagation();
            onFieldClick('keyMeritsInsights');
          }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
              <Edit3 className="h-3 w-3 text-blue-600" />
            </button>
            <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
            __html: formData.keyMeritsInsights || 'Add insights and recommendations for Key Merits...'
          }} />
          </div>
        </div>
      </ReportSectionCard>

      <ReportSectionCard 
        title="Key Risks" 
        badge="Risk Assessment" 
        onEdit={() => {
      // Pre-populate current data when editing
      if (formData.keyRisks && !prePopulatedFields.has('keyRisks')) {
        const currentValue = Array.isArray(formData.keyRisks) ? formData.keyRisks.map((item: any) => typeof item === 'string' ? item : item?.text || item?.value || '').join('\n') : formData.keyRisks;
        const event = new CustomEvent('setFieldValue', {
          detail: {
            fieldName: 'keyRisks',
            value: currentValue
          }
        });
        window.dispatchEvent(event);
        setPrePopulatedFields(prev => new Set(prev).add('keyRisks'));
      }
      onFieldClick('keyRisks');
    }}
        onCommentClick={onCommentClick}
        commentCount={getCommentCount('Key Risks')}
        unresolvedCommentCount={getUnresolvedCommentCount('Key Risks')}
        sectionName="Key Risks"
        fieldName="keyRisks"
      >
        <div className="space-y-3">
          {toList(formData.keyRisks).map((risk: string, index: number) => <div key={index} className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg cursor-pointer hover:bg-red-100 transition-colors" onClick={() => {
          // Pre-populate current data when editing individual item
          if (formData.keyRisks && !prePopulatedFields.has('keyRisks')) {
            const currentValue = Array.isArray(formData.keyRisks) ? formData.keyRisks.map((item: any) => typeof item === 'string' ? item : item?.text || item?.value || '').join('\n') : formData.keyRisks;
            const event = new CustomEvent('setFieldValue', {
              detail: {
                fieldName: 'keyRisks',
                value: currentValue
              }
            });
            window.dispatchEvent(event);
            setPrePopulatedFields(prev => new Set(prev).add('keyRisks'));
          }
          onFieldClick('keyRisks');
        }} title="Click to edit this risk item">
              <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-700">{risk}</span>
            </div>)}
          {toList(formData.keyRisks).length === 0 && <p className="text-gray-500 text-sm cursor-pointer hover:text-gray-700 transition-colors p-2 rounded" onClick={() => onFieldClick('keyRisks')} title="Click to add risks">
              Risk assessment to be completed
            </p>}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('keyRisksInsights')} title="Click to edit Insights & Recommendations">
            <div className="flex items-center justify-between mb-1">
              <div className="text-sm font-medium">Insights & Recommendations</div>
              <SentimentBadge sentiment={computeRisksSentiment()} />
            </div>
            <button onClick={e => {
            e.stopPropagation();
            onFieldClick('keyRisksInsights');
          }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
              <Edit3 className="h-3 w-3 text-blue-600" />
            </button>
            <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
            __html: formData.keyRisksInsights || 'Add insights and recommendations for Key Risks...'
          }} />
          </div>
        </div>
      </ReportSectionCard>
    </div>
  );

  const renderAdditionalConsiderations = () => (
    <ReportSectionCard 
      title="Additional Considerations" 
      onEdit={() => onFieldClick('specialConditions')}
      onCommentClick={onCommentClick}
      commentCount={getCommentCount('Additional Considerations')}
      unresolvedCommentCount={getUnresolvedCommentCount('Additional Considerations')}
      sectionName="Additional Considerations"
      fieldName="specialConditions"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Special Conditions</h4>
          <div className="text-sm text-gray-600 cursor-pointer hover:bg-gray-50 p-2 rounded border-dashed border border-transparent hover:border-gray-300 transition-colors" onClick={() => onFieldClick('specialConditions')}>
            <div dangerouslySetInnerHTML={{
            __html: formData.specialConditions || '<span class="text-gray-400">Click to add special conditions...</span>'
          }} />
          </div>
        </div>
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Regulatory Considerations</h4>
          <div className="text-sm text-gray-600 cursor-pointer hover:bg-gray-50 p-2 rounded border-dashed border border-transparent hover:border-gray-300 transition-colors" onClick={() => onFieldClick('regulatoryConcerns')}>
            <div dangerouslySetInnerHTML={{
            __html: formData.regulatoryConcerns || '<span class="text-gray-400">Click to add regulatory considerations...</span>'
          }} />
          </div>
        </div>
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Operational Notes</h4>
          <div className="text-sm text-gray-600 cursor-pointer hover:bg-gray-50 p-2 rounded border-dashed border border-transparent hover:border-gray-300 transition-colors" onClick={() => onFieldClick('operationalConsiderations')}>
            <div dangerouslySetInnerHTML={{
            __html: formData.operationalConsiderations || '<span class="text-gray-400">Click to add operational notes...</span>'
          }} />
          </div>
        </div>
      </div>
    </ReportSectionCard>
  );

  // Investment Memo Sections
  const renderInvestmentThesis = () => (
    <ReportSectionCard 
      title="Investment Thesis & Strategy" 
      badge="Core Investment Rationale" 
      onEdit={() => onFieldClick('investmentThesis')}
      onCommentClick={onCommentClick}
      commentCount={getCommentCount('Investment Thesis')}
      unresolvedCommentCount={getUnresolvedCommentCount('Investment Thesis')}
      sectionName="Investment Thesis"
      fieldName="investmentThesis"
    >
      <div className="space-y-4">
        <div className="prose prose-sm max-w-none">
          <div 
            className="text-gray-700 leading-relaxed cursor-pointer hover:bg-gray-50 p-3 rounded border-dashed border border-transparent hover:border-gray-300 transition-colors"
            onClick={() => onFieldClick('investmentThesis')}
            dangerouslySetInnerHTML={{
              __html: formData.investmentThesis || '<span class="text-gray-400">Click to add investment thesis...</span>'
            }}
          />
        </div>
        
        {/* Investment Thesis Insights */}
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('investmentThesisInsights')} title="Click to edit Insights & Recommendations">
          <div className="flex items-center justify-between mb-1">
            <div className="text-sm font-medium">Insights & Recommendations</div>
            <SentimentBadge sentiment="positive" />
          </div>
          <button onClick={e => {
            e.stopPropagation();
            onFieldClick('investmentThesisInsights');
          }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
            <Edit3 className="h-3 w-3 text-blue-600" />
          </button>
          <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
            __html: formData.investmentThesisInsights || 'This investment thesis demonstrates exceptional strategic alignment with our healthcare technology focus. The four-pillar approach (market leadership, scalable technology, expansion opportunity, value creation) provides a robust foundation for achieving target returns. Recommend proceeding with conviction given the compelling investment rationale and clear value creation pathways.'
          }} />
        </div>
      </div>
    </ReportSectionCard>
  );

  const renderMarketAnalysis = () => (
    <ReportSectionCard 
      title="Market Analysis" 
      badge="Market Size & Competition" 
      onEdit={() => onFieldClick('marketSizeOverview')}
      onCommentClick={onCommentClick}
      commentCount={getCommentCount('Market Analysis')}
      unresolvedCommentCount={getUnresolvedCommentCount('Market Analysis')}
      sectionName="Market Analysis"
      fieldName="marketSizeOverview"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Market Size & Growth</h4>
          <div 
            className="text-sm text-gray-600 cursor-pointer hover:bg-gray-50 p-3 rounded border-dashed border border-transparent hover:border-gray-300 transition-colors"
            onClick={() => onFieldClick('marketSizeOverview')}
            dangerouslySetInnerHTML={{
              __html: formData.marketSizeOverview || '<span class="text-gray-400">Click to add market analysis...</span>'
            }}
          />
        </div>
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Competitive Landscape</h4>
          <div 
            className="text-sm text-gray-600 cursor-pointer hover:bg-gray-50 p-3 rounded border-dashed border border-transparent hover:border-gray-300 transition-colors"
            onClick={() => onFieldClick('competitiveLandscape')}
            dangerouslySetInnerHTML={{
              __html: formData.competitiveLandscape || '<span class="text-gray-400">Click to add competitive analysis...</span>'
            }}
          />
        </div>
      </div>
      
      {/* Market Analysis Insights */}
      <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('marketAnalysisInsights')} title="Click to edit Insights & Recommendations">
        <div className="flex items-center justify-between mb-1">
          <div className="text-sm font-medium">Insights & Recommendations</div>
          <SentimentBadge sentiment="positive" />
        </div>
        <button onClick={e => {
          e.stopPropagation();
          onFieldClick('marketAnalysisInsights');
        }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
          <Edit3 className="h-3 w-3 text-blue-600" />
        </button>
        <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
          __html: formData.marketAnalysisInsights || 'The healthcare technology market presents exceptional growth potential with 15% CAGR and strong regulatory tailwinds. Nordic Healthcare Platform is well-positioned to capitalize on digital transformation trends. The competitive landscape favors established players with deep customer relationships and comprehensive platforms. Recommend leveraging market leadership position for aggressive European expansion.'
        }} />
      </div>
    </ReportSectionCard>
  );

  const renderFinancialAnalysis = () => (
    <ReportSectionCard 
      title="Financial Analysis" 
      badge="Performance & Projections" 
      onEdit={() => onFieldClick('financialSummary')}
      onCommentClick={onCommentClick}
      commentCount={getCommentCount('Financial Analysis')}
      unresolvedCommentCount={getUnresolvedCommentCount('Financial Analysis')}
      sectionName="Financial Analysis"
      fieldName="financialSummary"
    >
      <div className="space-y-4">
        <div 
          className="prose prose-sm max-w-none cursor-pointer hover:bg-gray-50 p-3 rounded border-dashed border border-transparent hover:border-gray-300 transition-colors"
          onClick={() => onFieldClick('financialSummary')}
          dangerouslySetInnerHTML={{
            __html: formData.financialSummary || '<span class="text-gray-400">Click to add financial analysis...</span>'
          }}
        />
        
        {/* Financial Analysis Insights */}
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('financialAnalysisInsights')} title="Click to edit Insights & Recommendations">
          <div className="flex items-center justify-between mb-1">
            <div className="text-sm font-medium">Insights & Recommendations</div>
            <SentimentBadge sentiment="positive" />
          </div>
          <button onClick={e => {
            e.stopPropagation();
            onFieldClick('financialAnalysisInsights');
          }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
            <Edit3 className="h-3 w-3 text-blue-600" />
          </button>
          <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
            __html: formData.financialAnalysisInsights || 'Outstanding financial performance with 92% gross margins and 45% EBITDA margins demonstrating exceptional operational efficiency. Strong unit economics with 8-month payback period and 125% net revenue retention indicate healthy business fundamentals. The 37% revenue growth trajectory supports premium valuation. Recommend monitoring customer concentration risk while accelerating growth investments.'
          }} />
        </div>
      </div>
    </ReportSectionCard>
  );

  const renderRiskAssessment = () => (
    <ReportSectionCard 
      title="Risk Assessment" 
      badge="Risk Mitigation" 
      onEdit={() => onFieldClick('riskAssessment')}
      onCommentClick={onCommentClick}
      commentCount={getCommentCount('Risk Assessment')}
      unresolvedCommentCount={getUnresolvedCommentCount('Risk Assessment')}
      sectionName="Risk Assessment"
      fieldName="riskAssessment"
    >
      <div className="space-y-6">
        {/* Risk Overview Dashboard */}
        <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <h3 className="font-semibold text-red-800">Risk Assessment Overview</h3>
            </div>
            <Badge className="bg-orange-100 text-orange-800 border-orange-300">
              Medium Risk
            </Badge>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-white/60 rounded-lg p-3 text-center animate-fade-in">
              <div className="text-2xl font-bold text-red-600">High</div>
              <div className="text-xs text-red-500">Market Risk</div>
            </div>
            <div className="bg-white/60 rounded-lg p-3 text-center animate-fade-in">
              <div className="text-2xl font-bold text-orange-600">Medium</div>
              <div className="text-xs text-orange-500">Operational</div>
            </div>
            <div className="bg-white/60 rounded-lg p-3 text-center animate-fade-in">
              <div className="text-2xl font-bold text-yellow-600">Low</div>
              <div className="text-xs text-yellow-500">Financial</div>
            </div>
            <div className="bg-white/60 rounded-lg p-3 text-center animate-fade-in">
              <div className="text-2xl font-bold text-green-600">Low</div>
              <div className="text-xs text-green-500">Regulatory</div>
            </div>
          </div>
        </div>

        {/* Risk Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* High Priority Risks */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 hover-scale">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <h4 className="font-medium text-red-800">High Priority Risks</h4>
            </div>
            <div className="space-y-2 text-sm text-red-700">
              <div className="flex items-start space-x-2 cursor-pointer hover:bg-red-100 p-2 rounded transition-colors" onClick={() => onFieldClick("highPriorityRisks")}>
                <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Market concentration & competitive pressure</span>
              </div>
              <div className="flex items-start space-x-2 cursor-pointer hover:bg-red-100 p-2 rounded transition-colors" onClick={() => onFieldClick("highPriorityRisks")}>
                <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Key customer dependency</span>
              </div>
            </div>
          </div>

          {/* Medium Priority Risks */}
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 hover-scale">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <h4 className="font-medium text-orange-800">Medium Priority Risks</h4>
            </div>
            <div className="space-y-2 text-sm text-orange-700">
              <div className="flex items-start space-x-2 cursor-pointer hover:bg-orange-100 p-2 rounded transition-colors" onClick={() => onFieldClick("mediumPriorityRisks")}>
                <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Technology disruption risks</span>
              </div>
              <div className="flex items-start space-x-2 cursor-pointer hover:bg-orange-100 p-2 rounded transition-colors" onClick={() => onFieldClick("mediumPriorityRisks")}>
                <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Talent retention challenges</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Risk Analysis */}
        <div className="bg-white border border-gray-200 rounded-lg">
          <div className="border-b border-gray-200 bg-gray-50 px-4 py-3 rounded-t-lg">
            <h4 className="font-medium text-gray-900 flex items-center">
              <FileText className="h-4 w-4 mr-2 text-blue-600" />
              Comprehensive Risk Analysis & Mitigation
            </h4>
          </div>
          <div 
            className="p-6 prose prose-sm max-w-none cursor-pointer hover:bg-gray-50 transition-colors min-h-[120px] relative group animate-fade-in"
            onClick={() => onFieldClick("riskAssessment")}
          >
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <Edit3 className="h-4 w-4 text-blue-600" />
            </div>
            <div 
              className="text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: formData.riskAssessment || 
                  '<div class="text-gray-400 italic text-center py-8 border-2 border-dashed border-gray-200 rounded-lg"><p>Click to add comprehensive risk assessment...</p><p class="text-sm mt-2">Include risk identification, analysis, and mitigation strategies</p></div>'
              }}
            />
          </div>
        </div>

        {/* Risk Mitigation Actions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-900 mb-3 flex items-center">
            <CheckCircle className="h-4 w-4 mr-2" />
            Risk Mitigation Strategies
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-white rounded-lg p-3 cursor-pointer hover:bg-blue-50 transition-colors hover-scale" onClick={() => onFieldClick("riskMitigation")}>
              <div className="font-medium text-sm text-blue-800">Operational Controls</div>
              <div className="text-sm text-blue-600">Process improvements</div>
            </div>
            <div className="bg-white rounded-lg p-3 cursor-pointer hover:bg-blue-50 transition-colors hover-scale" onClick={() => onFieldClick("riskMitigation")}>
              <div className="font-medium text-sm text-blue-800">Financial Hedging</div>
              <div className="text-sm text-blue-600">Risk transfer mechanisms</div>
            </div>
            <div className="bg-white rounded-lg p-3 cursor-pointer hover:bg-blue-50 transition-colors hover-scale" onClick={() => onFieldClick("riskMitigation")}>
              <div className="font-medium text-sm text-blue-800">Strategic Planning</div>
              <div className="text-sm text-blue-600">Scenario preparedness</div>
            </div>
          </div>
        </div>
      </div>
    </ReportSectionCard>
  );

  const renderManagementTeam = () => (
    <ReportSectionCard 
      title="Management Team" 
      badge="Team Assessment" 
      onEdit={() => onFieldClick('managementTeam')}
      onCommentClick={onCommentClick}
      commentCount={getCommentCount('Management Team')}
      unresolvedCommentCount={getUnresolvedCommentCount('Management Team')}
      sectionName="Management Team"
      fieldName="managementTeam"
    >
      <div className="space-y-6">
        {/* Management Team Overview */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-blue-600" />
              <h3 className="font-semibold text-blue-800">Leadership Structure</h3>
            </div>
            <Badge className="bg-blue-100 text-blue-800 border-blue-300">
              8 Key Leaders
            </Badge>
          </div>

          {/* Organizational Chart */}
          <div className="bg-white rounded-lg p-6 border border-blue-100">
            <div className="flex flex-col items-center space-y-6">
              {/* CEO Level */}
              <div className="relative">
                <div className="bg-gradient-to-r from-purple-100 to-blue-100 border-2 border-purple-300 rounded-lg p-4 text-center cursor-pointer hover:shadow-lg transition-all hover-scale" onClick={() => onFieldClick("ceoProfile")}>
                  <Crown className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                  <div className="font-semibold text-purple-800">John Smith</div>
                  <div className="text-sm text-purple-600">Chief Executive Officer</div>
                  <div className="text-xs text-purple-500 mt-1">15+ years experience</div>
                </div>
              </div>

              {/* Connection Lines */}
              <div className="w-px h-8 bg-gray-300"></div>

              {/* Executive Level */}
              <div className="flex flex-wrap justify-center gap-6 max-w-4xl">
                {/* CFO */}
                <div className="relative flex flex-col items-center">
                  <div className="bg-gradient-to-r from-green-100 to-emerald-100 border-2 border-green-300 rounded-lg p-3 text-center cursor-pointer hover:shadow-lg transition-all hover-scale animate-fade-in" onClick={() => onFieldClick("cfoProfile")}>
                    <DollarSign className="h-5 w-5 mx-auto mb-2 text-green-600" />
                    <div className="font-medium text-green-800 text-sm">Sarah Johnson</div>
                    <div className="text-xs text-green-600">CFO</div>
                    <div className="text-xs text-green-500">CPA, 12 years</div>
                  </div>
                  <div className="absolute -top-6 w-px h-6 bg-gray-300"></div>
                </div>

                {/* CTO */}
                <div className="relative flex flex-col items-center">
                  <div className="bg-gradient-to-r from-orange-100 to-red-100 border-2 border-orange-300 rounded-lg p-3 text-center cursor-pointer hover:shadow-lg transition-all hover-scale animate-fade-in" onClick={() => onFieldClick("ctoProfile")}>
                    <Briefcase className="h-5 w-5 mx-auto mb-2 text-orange-600" />
                    <div className="font-medium text-orange-800 text-sm">Mike Chen</div>
                    <div className="text-xs text-orange-600">CTO</div>
                    <div className="text-xs text-orange-500">PhD, 20 patents</div>
                  </div>
                  <div className="absolute -top-6 w-px h-6 bg-gray-300"></div>
                </div>

                {/* COO */}
                <div className="relative flex flex-col items-center">
                  <div className="bg-gradient-to-r from-blue-100 to-cyan-100 border-2 border-blue-300 rounded-lg p-3 text-center cursor-pointer hover:shadow-lg transition-all hover-scale animate-fade-in" onClick={() => onFieldClick("cooProfile")}>
                    <Target className="h-5 w-5 mx-auto mb-2 text-blue-600" />
                    <div className="font-medium text-blue-800 text-sm">Lisa Wang</div>
                    <div className="text-xs text-blue-600">COO</div>
                    <div className="text-xs text-blue-500">MBA, 14 years</div>
                  </div>
                  <div className="absolute -top-6 w-px h-6 bg-gray-300"></div>
                </div>
              </div>

              {/* Horizontal connecting line */}
              <div className="relative w-80 h-px bg-gray-300 -mt-3">
                <div className="absolute top-0 left-1/4 w-px h-6 bg-gray-300 -translate-y-6"></div>
                <div className="absolute top-0 right-1/4 w-px h-6 bg-gray-300 -translate-y-6"></div>
              </div>

              {/* Department Heads Level */}
              <div className="flex flex-wrap justify-center gap-4 max-w-5xl -mt-3">
                <div className="bg-gray-100 border border-gray-300 rounded-lg p-2 text-center cursor-pointer hover:bg-gray-200 transition-colors" onClick={() => onFieldClick("departmentHeads")}>
                  <User className="h-4 w-4 mx-auto mb-1 text-gray-600" />
                  <div className="text-xs font-medium text-gray-700">VP Sales</div>
                  <div className="text-xs text-gray-500">Tom Brown</div>
                </div>
                <div className="bg-gray-100 border border-gray-300 rounded-lg p-2 text-center cursor-pointer hover:bg-gray-200 transition-colors" onClick={() => onFieldClick("departmentHeads")}>
                  <User className="h-4 w-4 mx-auto mb-1 text-gray-600" />
                  <div className="text-xs font-medium text-gray-700">VP Marketing</div>
                  <div className="text-xs text-gray-500">Jane Davis</div>
                </div>
                <div className="bg-gray-100 border border-gray-300 rounded-lg p-2 text-center cursor-pointer hover:bg-gray-200 transition-colors" onClick={() => onFieldClick("departmentHeads")}>
                  <User className="h-4 w-4 mx-auto mb-1 text-gray-600" />
                  <div className="text-xs font-medium text-gray-700">VP Product</div>
                  <div className="text-xs text-gray-500">Alex Kim</div>
                </div>
                <div className="bg-gray-100 border border-gray-300 rounded-lg p-2 text-center cursor-pointer hover:bg-gray-200 transition-colors" onClick={() => onFieldClick("departmentHeads")}>
                  <User className="h-4 w-4 mx-auto mb-1 text-gray-600" />
                  <div className="text-xs font-medium text-gray-700">VP HR</div>
                  <div className="text-xs text-gray-500">Sam Lee</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4 text-center hover-scale">
            <div className="text-2xl font-bold text-blue-600">15+</div>
            <div className="text-sm text-gray-600">Avg Years Experience</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4 text-center hover-scale">
            <div className="text-2xl font-bold text-green-600">95%</div>
            <div className="text-sm text-gray-600">Retention Rate</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4 text-center hover-scale">
            <div className="text-2xl font-bold text-purple-600">8</div>
            <div className="text-sm text-gray-600">C-Suite Leaders</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4 text-center hover-scale">
            <div className="text-2xl font-bold text-orange-600">100+</div>
            <div className="text-sm text-gray-600">Total Employees</div>
          </div>
        </div>

        {/* Management Team Insights */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('managementTeamInsights')} title="Click to edit Insights & Recommendations">
            <div className="flex items-center justify-between mb-1">
              <div className="text-sm font-medium">Insights & Recommendations</div>
              <SentimentBadge sentiment="positive" />
            </div>
            <button onClick={e => {
              e.stopPropagation();
              onFieldClick('managementTeamInsights');
            }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
              <Edit3 className="h-3 w-3 text-blue-600" />
            </button>
            <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
              __html: formData.managementTeamInsights || 'Exceptional management team with perfect complementary skill sets across healthcare, technology, and finance. CEO John Smith brings proven scaling experience (€10M to €500M), while CTO Mike Chen provides deep technical expertise (PhD, 20+ patents). Strong succession planning and retention strategies in place. This leadership team significantly de-risks the investment and enhances execution probability.'
            }} />
          </div>
        </div>
      </div>
    </ReportSectionCard>
  );

  const renderInvestmentStructure = () => (
    <ReportSectionCard 
      title="Investment Structure" 
      badge="Terms & Structure" 
      onEdit={() => onFieldClick('investmentStructure')}
      onCommentClick={onCommentClick}
      commentCount={getCommentCount('Investment Structure')}
      unresolvedCommentCount={getUnresolvedCommentCount('Investment Structure')}
      sectionName="Investment Structure"
      fieldName="investmentStructure"
    >
      <div className="space-y-4">
        <div 
          className="prose prose-sm max-w-none cursor-pointer hover:bg-gray-50 p-3 rounded border-dashed border border-transparent hover:border-gray-300 transition-colors"
          onClick={() => onFieldClick('investmentStructure')}
          dangerouslySetInnerHTML={{
            __html: formData.investmentStructure || '<span class="text-gray-400">Click to add investment structure details...</span>'
          }}
        />
        
        {/* Investment Structure Insights */}
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('investmentStructureInsights')} title="Click to edit Insights & Recommendations">
          <div className="flex items-center justify-between mb-1">
            <div className="text-sm font-medium">Insights & Recommendations</div>
            <SentimentBadge sentiment="neutral" />
          </div>
          <button onClick={e => {
            e.stopPropagation();
            onFieldClick('investmentStructureInsights');
          }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
            <Edit3 className="h-3 w-3 text-blue-600" />
          </button>
          <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
            __html: formData.investmentStructureInsights || 'Investment structure is market-standard for Series B with appropriate investor protections. 20% ownership stake provides meaningful influence while allowing management retention of control. Use of proceeds allocation is well-balanced between growth initiatives (50% sales/marketing) and product development (30%). Board representation (2/7 seats) ensures adequate oversight without excessive control. Terms align investor and management interests effectively.'
          }} />
        </div>
      </div>
    </ReportSectionCard>
  );

  const renderExitStrategy = () => (
    <ReportSectionCard 
      title="Exit Strategy" 
      badge="Exit Planning" 
      onEdit={() => onFieldClick('exitStrategy')}
      onCommentClick={onCommentClick}
      commentCount={getCommentCount('Exit Strategy')}
      unresolvedCommentCount={getUnresolvedCommentCount('Exit Strategy')}
      sectionName="Exit Strategy"
      fieldName="exitStrategy"
    >
      <div className="space-y-4">
        <div 
          className="prose prose-sm max-w-none cursor-pointer hover:bg-gray-50 p-3 rounded border-dashed border border-transparent hover:border-gray-300 transition-colors"
          onClick={() => onFieldClick('exitStrategy')}
          dangerouslySetInnerHTML={{
            __html: formData.exitStrategy || '<span class="text-gray-400">Click to add exit strategy...</span>'
          }}
        />
        
        {/* Exit Strategy Insights */}
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('exitStrategyInsights')} title="Click to edit Insights & Recommendations">
          <div className="flex items-center justify-between mb-1">
            <div className="text-sm font-medium">Insights & Recommendations</div>
            <SentimentBadge sentiment="positive" />
          </div>
          <button onClick={e => {
            e.stopPropagation();
            onFieldClick('exitStrategyInsights');
          }} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2" aria-label="Edit Insights & Recommendations">
            <Edit3 className="h-3 w-3 text-blue-600" />
          </button>
          <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{
            __html: formData.exitStrategyInsights || 'Multiple high-probability exit pathways provide excellent optionality. Strategic acquisition (75% probability) offers premium valuation of 12-15x revenue due to platform synergies with major healthcare technology companies. The 3-5 year timeline aligns with optimal market positioning and scale achievement. Base case projections of 28% IRR with 3-5x multiple exceed target return thresholds significantly.'
          }} />
        </div>
      </div>
    </ReportSectionCard>
  );

  const renderRecommendations = () => (
    <ReportSectionCard 
      title="Investment Committee Recommendations" 
      badge="Final Recommendation" 
      onEdit={() => onFieldClick('recommendations')}
      onCommentClick={onCommentClick}
      commentCount={getCommentCount('Recommendations')}
      unresolvedCommentCount={getUnresolvedCommentCount('Recommendations')}
      sectionName="Recommendations"
      fieldName="recommendations"
    >
      <div className="space-y-6">
        {/* Investment Decision Banner */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <h3 className="font-semibold text-green-800">Investment Committee Decision</h3>
            </div>
            <Badge className="bg-green-100 text-green-800 border-green-300">
              {formData.investmentDecision || "PROCEED"}
            </Badge>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white/50 rounded-lg p-3">
              <div className="text-2xl font-bold text-green-700">{formData.investmentAmount || "$45M"}</div>
              <div className="text-sm text-green-600">Investment Amount</div>
            </div>
            <div className="bg-white/50 rounded-lg p-3">
              <div className="text-2xl font-bold text-blue-700">3-5x</div>
              <div className="text-sm text-blue-600">Target Multiple</div>
            </div>
            <div className="bg-white/50 rounded-lg p-3">
              <div className="text-2xl font-bold text-purple-700">25-35%</div>
              <div className="text-sm text-purple-600">Target IRR</div>
            </div>
          </div>
        </div>

        {/* Detailed Recommendations */}
        <div className="bg-white border border-gray-200 rounded-lg">
          <div className="border-b border-gray-200 bg-gray-50 px-4 py-3 rounded-t-lg">
            <h4 className="font-medium text-gray-900 flex items-center">
              <FileText className="h-4 w-4 mr-2 text-blue-600" />
              Investment Committee Recommendations
            </h4>
          </div>
          <div 
            className="p-6 prose prose-sm max-w-none cursor-pointer hover:bg-gray-50 transition-colors min-h-[120px] relative group"
            onClick={() => onFieldClick("recommendations")}
          >
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <Edit3 className="h-4 w-4 text-blue-600" />
            </div>
            <div 
              className="text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: formData.recommendations || 
                  '<div class="text-gray-400 italic text-center py-8 border-2 border-dashed border-gray-200 rounded-lg"><p>Click to add detailed investment committee recommendations...</p><p class="text-sm mt-2">Include conditions, next steps, and rationale</p></div>'
              }}
            />
          </div>
        </div>

        {/* Next Steps Action Items */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-900 mb-3 flex items-center">
            <Clock className="h-4 w-4 mr-2" />
            Immediate Next Steps
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 cursor-pointer hover:bg-blue-50 transition-colors" onClick={() => onFieldClick("nextSteps")}>
              <div className="font-medium text-sm text-blue-800">Due Diligence</div>
              <div className="text-sm text-blue-600">6-8 weeks completion</div>
            </div>
            <div className="bg-white rounded-lg p-3 cursor-pointer hover:bg-blue-50 transition-colors" onClick={() => onFieldClick("nextSteps")}>
              <div className="font-medium text-sm text-blue-800">Documentation</div>
              <div className="text-sm text-blue-600">Legal & financial review</div>
            </div>
          </div>
        </div>
      </div>
    </ReportSectionCard>
  );

  // Section mapping
  const sectionComponents = reportType === 'investment-memo' ? {
    'executive-summary': renderExecutiveSummary,
    'financial-overview': renderFinancialOverview,
    'investment-thesis': renderInvestmentThesis,
    'market-analysis': renderMarketAnalysis,
    'financial-analysis': renderFinancialAnalysis,
    'fund-strategy-structure': renderFundStrategyStructure,
    'track-record': renderTrackRecord,
    'team-portfolio': renderTeamPortfolio,
    'risk-assessment': renderRiskAssessment,
    'risk-merits': renderRiskMerits,
    'management-team': renderManagementTeam,
    'investment-structure': renderInvestmentStructure,
    'exit-strategy': renderExitStrategy,
    'recommendations': renderRecommendations,
  } : {
    'executive-summary': renderExecutiveSummary,
    'financial-overview': renderFinancialOverview,
    'fund-strategy-structure': renderFundStrategyStructure,
    'track-record': renderTrackRecord,
    'team-portfolio': renderTeamPortfolio,
    'risk-merits': renderRiskMerits,
    'additional-considerations': renderAdditionalConsiderations,
  };

  // Render section based on type
  const renderSection = (sectionId: string) => {
    // Check if it's a custom section
    const customSection = customSections.find(s => s.id === sectionId);
    if (customSection) {
      return (
        <CustomSectionRenderer
          section={customSection}
          onEdit={handleEditSection}
          onDelete={handleDeleteSection}
        />
      );
    }
    
    // Render standard section
    const component = sectionComponents[sectionId as keyof typeof sectionComponents];
    return component ? component() : null;
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white p-8">
        <div className="absolute inset-0 bg-opacity-30"></div>
        {/* Editable Opportunity Logo */}
        <div className="absolute top-4 right-4 cursor-pointer hover:bg-white/10 rounded-lg p-2 transition-colors" onClick={() => onFieldClick('opportunityLogo')} title="Click to edit opportunity logo">
          {opportunityLogo ? (
            <img src={opportunityLogo} alt="Opportunity Logo" className="h-12 w-auto max-w-32 object-contain" />
          ) : (
            <div className="h-12 w-32 bg-white/20 rounded flex items-center justify-center text-xs text-white/70">
              Opportunity Logo
            </div>
          )}
        </div>
        <div className="relative">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-4 mb-2">
                <img 
                  src={companyLogo || "/lovable-uploads/d41d50c5-ea9d-46c6-b1af-903845b046c1.png"} 
                  alt="Company Logo" 
                  className="h-12 w-12 rounded-full object-cover cursor-pointer hover:opacity-80 transition-opacity" 
                  onClick={() => onFieldClick('companyLogo')} 
                  title="Click to edit logo" 
                />
                <h1 className="text-4xl font-bold cursor-pointer hover:bg-white/10 rounded px-2 py-1 transition-colors" onClick={() => onFieldClick('title')} title="Click to edit title">
                  {formData.title || formData.opportunityName || 'Investment Opportunity'}
                </h1>
                <Badge variant="secondary" className="text-blue-900 bg-white/20 cursor-pointer hover:bg-white/30 transition-colors" onClick={() => onFieldClick('prescreeningRecordType')} title="Click to edit asset class">
                  {formData.prescreeningRecordType || formData.assetClass || 'Private Equity'}
                </Badge>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-xl opacity-90">{reportType === 'investment-memo' ? 'Investment Memo' : 'Pre-Screening Analysis Report'}</p>
                <p className="text-sm opacity-75">Generated: {new Date().toLocaleDateString()}</p>
              </div>
            </div>
            <div className="text-right">
            </div>
          </div>
          
          {/* Key Metrics Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center cursor-pointer hover:bg-white/20 transition-colors" onClick={() => onFieldClick('fundSize')} title="Click to edit fund size">
              <DollarSign className="h-6 w-6 mx-auto mb-2 opacity-75" />
              <p className="text-2xl font-bold">{formatCurrency(formData.fundSize)}</p>
              <p className="text-xs opacity-75">Fund Size</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center cursor-pointer hover:bg-white/20 transition-colors" onClick={() => onFieldClick('targetIRRNet')} title="Click to edit target IRR">
              <TrendingUp className="h-6 w-6 mx-auto mb-2 opacity-75" />
              <p className="text-2xl font-bold">{formatPercentage(formData.targetIRRNetFrom || formData.targetIrrNetFrom)}</p>
              <p className="text-xs opacity-75">Target IRR</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center cursor-pointer hover:bg-white/20 transition-colors" onClick={() => onFieldClick('fundTerm')} title="Click to edit fund term">
              <Calendar className="h-6 w-6 mx-auto mb-2 opacity-75" />
              <p className="text-2xl font-bold">{formData.fundTerm || 'N/A'}</p>
              <p className="text-xs opacity-75">Fund Term (Years)</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center cursor-pointer hover:bg-white/20 transition-colors" onClick={() => onFieldClick('numberOfAcquisitions')} title="Click to edit number of acquisitions">
              <Target className="h-6 w-6 mx-auto mb-2 opacity-75" />
              <p className="text-2xl font-bold">{formData.numberOfAcquisitions || 'N/A'}</p>
              <p className="text-xs opacity-75">Portfolio Companies</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sortable Sections */}
      <DndContext 
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext 
          items={sectionOrder}
          strategy={verticalListSortingStrategy}
        >
          {sectionOrder.map((sectionId) => (
            <SortableSection key={sectionId} id={sectionId}>
              {renderSection(sectionId)}
            </SortableSection>
          ))}
        </SortableContext>
      </DndContext>

      {/* Section Builder */}
      <SectionBuilder
        onAddSection={handleAddSection}
        existingSections={customSections}
      />
      {/* Footer */}
      <div className="text-center py-8 border-t border-gray-200">
        <p className="text-sm text-gray-500">
          This pre-screening report is confidential and intended for internal use only.
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Generated on {new Date().toLocaleDateString()} • Status: {formData.reportStatus || 'Draft'}
        </p>
      </div>
      
    </div>
  );
};