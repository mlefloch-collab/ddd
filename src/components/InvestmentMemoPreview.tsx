import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ReportChart } from '@/components/ui/report-chart';
import { ReportMetricCard } from '@/components/ui/report-metric-card';
import { ReportSectionCard } from '@/components/ui/report-section-card';
import { SectionBuilder } from '@/components/ui/section-builder';
import { CustomSectionRenderer } from '@/components/ui/custom-section-renderer';
import { INVESTMENT_MEMO_FIELDS, INVESTMENT_MEMO_SECTIONS } from '@/config/investmentMemoFields';
import { TrendingUp, Users, MapPin, Building, DollarSign, Target, Calendar, Award, AlertTriangle, CheckCircle, Edit3, GripVertical, MessageSquare, FileText, Shield, BarChart3, PieChart, FileCheck } from 'lucide-react';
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

interface InvestmentMemoPreviewProps {
  formData: any;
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
}

export const InvestmentMemoPreview: React.FC<InvestmentMemoPreviewProps> = ({
  formData,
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

  // State for drag and drop and custom sections
  const [sectionOrder, setSectionOrder] = React.useState(Object.values(INVESTMENT_MEMO_SECTIONS));
  const [customSections, setCustomSections] = React.useState<CustomSection[]>([]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setSectionOrder((items) => {
        const oldIndex = items.findIndex(item => item === active.id);
        const newIndex = items.findIndex(item => item === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const addCustomSection = (section: CustomSection) => {
    setCustomSections(prev => [...prev, section]);
  };

  const removeCustomSection = (sectionId: string) => {
    setCustomSections(prev => prev.filter(s => s.id !== sectionId));
  };

  const updateCustomSection = (sectionId: string, updatedSection: Partial<CustomSection>) => {
    setCustomSections(prev =>
      prev.map(s => s.id === sectionId ? { ...s, ...updatedSection } : s)
    );
  };

  // Investment Memo Header with visual summary
  const renderHeader = () => (
    <div className="bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white rounded-xl p-8 mb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <FileCheck className="h-8 w-8" />
              </div>
              <div>
                <Badge 
                  variant="secondary" 
                  className="mb-2 bg-white/20 text-white border-white/30 cursor-pointer hover:bg-white/30 transition-colors" 
                  onClick={() => onFieldClick('assetClass')} 
                  title="Click to edit asset class"
                >
                  {formData.assetClass || 'Private Equity'}
                </Badge>
                <h1 className="text-4xl font-bold cursor-pointer hover:bg-white/10 rounded px-2 py-1 transition-colors" onClick={() => onFieldClick('opportunityName')} title="Click to edit title">
                  {formData.opportunityName || 'TechCorp Solutions'}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <p className="text-xl opacity-90">Investment Memo</p>
              <p className="text-sm opacity-75">Generated: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
          <div className="text-right">
          </div>
        </div>
        
        {/* Key Metrics Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <ReportMetricCard
            title="Investment Size"
            value={formData.investmentAmount || formData.investmentSize || '$45M'}
            trend="up"
            onClick={() => onFieldClick('investmentAmount')}
          />
          <ReportMetricCard
            title="Expected IRR"
            value={formData.targetIRR ? `${formData.targetIRR.min}-${formData.targetIRR.max}%` : '20-25%'}
            trend="up"
            onClick={() => onFieldClick('targetIRR')}
          />
          <ReportMetricCard
            title="Geography"
            value={formData.geography?.[0]?.region || 'North America'}
            onClick={() => onFieldClick('geography')}
          />
          <ReportMetricCard
            title="Fit Score"
            value={`${formData.fitScore || 96}/100`}
            trend="up"
            badge="High"
            onClick={() => onFieldClick('fitScore')}
          />
        </div>
      </div>
    </div>
  );

  // Get icon for each section
  const getSectionIcon = (sectionName: string) => {
    switch (sectionName) {
      case INVESTMENT_MEMO_SECTIONS.EXECUTIVE_SUMMARY:
        return <FileText className="h-5 w-5" />;
      case INVESTMENT_MEMO_SECTIONS.INVESTMENT_THESIS:
        return <Target className="h-5 w-5" />;
      case INVESTMENT_MEMO_SECTIONS.MARKET_ANALYSIS:
        return <TrendingUp className="h-5 w-5" />;
      case INVESTMENT_MEMO_SECTIONS.FINANCIAL_ANALYSIS:
        return <BarChart3 className="h-5 w-5" />;
      case INVESTMENT_MEMO_SECTIONS.RISK_ASSESSMENT:
        return <Shield className="h-5 w-5" />;
      case INVESTMENT_MEMO_SECTIONS.TEAM_MANAGEMENT:
        return <Users className="h-5 w-5" />;
      case INVESTMENT_MEMO_SECTIONS.TRANSACTION_STRUCTURE:
        return <PieChart className="h-5 w-5" />;
      case INVESTMENT_MEMO_SECTIONS.EXIT_STRATEGY:
        return <Target className="h-5 w-5" />;
      case INVESTMENT_MEMO_SECTIONS.RECOMMENDATION:
        return <CheckCircle className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  // Sortable section component
  const SortableSection: React.FC<{ sectionName: string; children: React.ReactNode }> = ({ sectionName, children }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({ id: sectionName });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.5 : 1,
    };

    return (
      <div ref={setNodeRef} style={style} className="relative group">
        <div className="absolute left-2 top-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 cursor-grab active:cursor-grabbing"
            {...attributes}
            {...listeners}
          >
            <GripVertical className="h-4 w-4" />
          </Button>
        </div>
        {children}
      </div>
    );
  };

  // Render individual investment memo sections with full functionality
  const renderMemoSection = (sectionName: string) => {
    const sectionFields = INVESTMENT_MEMO_FIELDS.filter(field => field.section === sectionName);
    const fieldsWithData = sectionFields.filter(field => formData[field.name]);
    
    if (fieldsWithData.length === 0) return null;

    return (
      <SortableSection key={sectionName} sectionName={sectionName}>
        <Card className="hover:shadow-lg transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-3 border-b border-border/50 pb-3">
              {getSectionIcon(sectionName)}
              {sectionName}
              <div className="ml-auto flex items-center gap-2">
                {getUnresolvedCommentCount(sectionName) > 0 && (
                  <Badge variant="destructive">
                    {getUnresolvedCommentCount(sectionName)} comments
                  </Badge>
                )}
                {onCommentClick && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onCommentClick(sectionName)}
                  >
                    <MessageSquare className="h-4 w-4" />
                    {getCommentCount(sectionName) > 0 && (
                      <span className="ml-1 text-xs">{getCommentCount(sectionName)}</span>
                    )}
                  </Button>
                )}
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {fieldsWithData.map(field => {
                const value = formData[field.name];
                return (
                  <div 
                    key={field.name} 
                    className={`space-y-2 ${field.fullWidth ? "col-span-full" : ""} cursor-pointer hover:bg-muted/20 p-3 rounded-lg transition-colors border border-transparent hover:border-border/50`}
                    onClick={() => onFieldClick(field.name)}
                  >
                    <div className="flex items-center gap-2 justify-between">
                      <h4 className="font-medium text-foreground flex items-center gap-2">
                        <Edit3 className="h-3 w-3 opacity-50" />
                        {field.label}
                      </h4>
                      <div className="flex items-center gap-2">
                        {field.isMemoSpecific && (
                          <Badge variant="secondary" className="text-xs">Memo Only</Badge>
                        )}
                        {field.isPrescreeningField && (
                          <Badge variant="outline" className="text-xs">From Prescreening</Badge>
                        )}
                        {onCommentClick && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              onCommentClick(sectionName, field.name);
                            }}
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <div className="text-muted-foreground">
                      {field.type === 'list' && Array.isArray(value) ? (
                        <ul className="list-disc list-inside space-y-1">
                          {value.map((item, idx) => (
                            <li key={idx} className="text-sm">{item}</li>
                          ))}
                        </ul>
                      ) : field.type === 'table' && typeof value === 'object' ? (
                        <div className="text-sm bg-muted/30 p-3 rounded border">
                          Table data (click to edit)
                        </div>
                      ) : field.type === 'chart' && typeof value === 'object' ? (
                        <div className="text-sm bg-muted/30 p-3 rounded border">
                          Chart data (click to edit)
                        </div>
                      ) : field.type === 'richtext' || field.type === 'textarea' ? (
                        <div 
                          className="prose prose-sm max-w-none"
                          dangerouslySetInnerHTML={{ 
                            __html: String(value).replace(/\n/g, '<br/>') 
                          }}
                        />
                      ) : (
                        <span className="text-sm">{String(value)}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </SortableSection>
    );
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header with visual summary */}
      {renderHeader()}

      {/* Draggable Investment Memo Sections */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={sectionOrder}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-6">
            {sectionOrder.map(sectionName => renderMemoSection(sectionName))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Custom Sections */}
      {customSections.map(section => (
        <CustomSectionRenderer
          key={section.id}
          section={section}
          onEdit={(updatedSection) => updateCustomSection(section.id, updatedSection)}
          onDelete={() => removeCustomSection(section.id)}
        />
      ))}

      {/* Section Builder */}
      <SectionBuilder onAddSection={addCustomSection} existingSections={customSections} />
    </div>
  );
};