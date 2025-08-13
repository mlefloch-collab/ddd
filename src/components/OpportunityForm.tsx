import React, { useState, useEffect } from 'react';
import { useFieldPreferences } from '@/hooks/useFieldPreferences';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { RichTextEditor } from '@/components/ui/rich-text-editor';
import { GeographySelector } from '@/components/ui/geography-selector';
import { LiquidityTermsStructured } from '@/components/ui/liquidity-terms-structured';
import { LockupPeriodsStructured } from '@/components/ui/lockup-periods-structured';
import { TagSelector } from '@/components/ui/tag-selector';
import { CommentingSystem } from '@/components/CommentingSystem';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { OPPORTUNITY_FIELDS, OPPORTUNITY_SECTIONS, getFieldsBySection } from '@/config/opportunityFields';
import { OpportunityFormData, VisibilityLevel } from '@/types/opportunity';
import { AIService } from '@/services/aiService';
import { FieldRenderer } from '@/components/ui/field-renderer';
import { cn } from '@/lib/utils';
import { 
  ChevronDown, 
  ChevronRight, 
  Info, 
  Save, 
  X, 
  Plus,
  Eye,
  EyeOff,
  Calculator,
  ArrowLeft
} from 'lucide-react';

interface OpportunityFormProps {
  initialData?: OpportunityFormData;
  onSubmit: (data: OpportunityFormData) => Promise<void>;
  onCancel?: () => void;
  onBack?: () => void;
  mode: 'create' | 'edit' | 'view';
}

const createValidationSchema = (visibilityLevel: VisibilityLevel) => {
  const schema: Record<string, any> = {};
  
  OPPORTUNITY_FIELDS
    .filter(field => {
      const levels = ['L0', 'L1', 'L2'];
      const currentIndex = levels.indexOf(visibilityLevel);
      const fieldIndex = levels.indexOf(field.visibilityLevel);
      return fieldIndex <= currentIndex;
    })
    .forEach(field => {
      let validator;
      
      switch (field.type) {
        case 'text':
        case 'textarea':
        case 'richtext':
          validator = z.string();
          break;
        case 'number':
        case 'currency':
          validator = z.number().min(0);
          break;
        case 'date':
          validator = z.date();
          break;
        case 'boolean':
          validator = z.boolean();
          break;
        case 'select':
        case 'multiselect':
        case 'assetManagerSelect':
          validator = field.type === 'multiselect' ? z.array(z.string()) : z.string();
          break;
        case 'range':
          validator = z.object({
            min: z.number(),
            max: z.number()
          });
          break;
        default:
          validator = z.any();
      }
      
      if (field.required && !field.autoCalculated) {
        switch (field.type) {
          case 'text':
          case 'textarea':
          case 'richtext':
            validator = validator.min(1, `${field.label} is required`);
            break;
          case 'number':
          case 'currency':
            validator = validator.min(0, `${field.label} must be a positive number`);
            break;
          case 'date':
            validator = validator.refine(val => val !== undefined && val !== null, {
              message: `${field.label} is required`
            });
            break;
          case 'boolean':
            // Boolean fields are typically not "required" in the traditional sense
            // If they need to be true, use refine
            break;
          case 'select':
          case 'assetManagerSelect':
            validator = validator.min(1, `${field.label} is required`);
            break;
          case 'multiselect':
            validator = validator.min(1, `At least one ${field.label} must be selected`);
            break;
          case 'range':
            validator = validator.refine(val => val && val.min !== undefined && val.max !== undefined, {
              message: `${field.label} range is required`
            });
            break;
          default:
            validator = validator.refine(val => val !== undefined && val !== null && val !== '', {
              message: `${field.label} is required`
            });
        }
      } else {
        validator = validator.optional();
      }
      
      schema[field.name] = validator;
    });
  
  return z.object(schema);
};

export const OpportunityForm: React.FC<OpportunityFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  onBack,
  mode
}) => {
  // Strategic fit assessment functions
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

  const getQualitativeRatingColor = (rating: string): string => {
    switch (rating) {
      case 'Excellent': return 'bg-green-100 text-green-800';
      case 'Very Good': return 'bg-blue-100 text-blue-800';
      case 'Good': return 'bg-amber-100 text-amber-800';
      case 'Poor': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  const { getVisibleFields, getFieldLabel, getAllFields } = useFieldPreferences();
  
  const [visibilityLevel, setVisibilityLevel] = useState<VisibilityLevel>('L0');
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set([OPPORTUNITY_SECTIONS.GENERAL, OPPORTUNITY_SECTIONS.INVESTMENT])
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const validationSchema = createValidationSchema(visibilityLevel);
  
  const form = useForm<OpportunityFormData>({
    resolver: zodResolver(validationSchema),
    defaultValues: initialData || {
      dealStatus: 'New',
      source: 'Manual Entry',
      createdOn: new Date(),
      receiveDate: new Date()
    }
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(section)) {
        newSet.delete(section);
      } else {
        newSet.add(section);
      }
      return newSet;
    });
  };


  const getSectionProgress = (section: string) => {
    const sectionFields = getFieldsBySection(section).filter(field => {
      const levels = ['L0', 'L1', 'L2'];
      const currentIndex = levels.indexOf(visibilityLevel);
      const fieldIndex = levels.indexOf(field.visibilityLevel);
      return fieldIndex <= currentIndex;
    });
    
    const filledFields = sectionFields.filter(field => {
      const value = form.getValues(field.name as any);
      return value !== undefined && value !== '' && value !== null;
    });
    
    return sectionFields.length > 0 ? (filledFields.length / sectionFields.length) * 100 : 0;
  };

  const renderField = (field: any) => {
    // Handle conditional fields
    if (field.conditionalField) {
      const dependentValue = form.watch(field.conditionalField.dependsOn);
      if (dependentValue !== field.conditionalField.showWhen) {
        return null;
      }
    }
    
    return (
      <FieldRenderer
        key={field.name}
        field={field}
        form={form}
        mode={mode}
      />
    );
  };

  const handleFormSubmit = async (data: OpportunityFormData) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
    } finally {
      setIsSubmitting(false);
    }
  };

  const visibleFields = getVisibleFields(visibilityLevel);
  const sectionNames = Object.values(OPPORTUNITY_SECTIONS);

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">
            {mode === 'create' ? 'New Opportunity' : 
             mode === 'edit' ? 'Edit Opportunity' : 'Opportunity Details'}
          </h2>
          <p className="text-muted-foreground">
            {mode === 'create' ? 'Create a new investment opportunity' :
             mode === 'edit' ? 'Update opportunity information' : 'View opportunity details'}
          </p>
        </div>
        
        {/* Visibility Level Controls */}
        <div className="flex items-center space-x-4">
          
          <div className="flex items-center space-x-2">
            <Label className="text-sm font-medium">Detail Level:</Label>
            <Tabs value={visibilityLevel} onValueChange={(value) => setVisibilityLevel(value as VisibilityLevel)}>
              <TabsList className="grid grid-cols-3">
                <TabsTrigger value="L0" className="text-xs">Summary</TabsTrigger>
                <TabsTrigger value="L1" className="text-xs">Details</TabsTrigger>
                <TabsTrigger value="L2" className="text-xs">All Fields</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          
          <div className="text-sm text-muted-foreground">
            {visibleFields.length} fields visible
          </div>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
          {/* Section Navigation */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Form Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {sectionNames.map(section => {
                  const progress = getSectionProgress(section);
                  const hasFields = getFieldsBySection(section).some(field => {
                    const levels = ['L0', 'L1', 'L2'];
                    const currentIndex = levels.indexOf(visibilityLevel);
                    const fieldIndex = levels.indexOf(field.visibilityLevel);
                    return fieldIndex <= currentIndex;
                  });
                  
                  if (!hasFields) return null;
                  
                  return (
                    <div key={section} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium">{section}</span>
                        <span className="text-xs text-muted-foreground">{Math.round(progress)}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Form Sections */}
          {sectionNames.map(section => {
            const sectionFields = getFieldsBySection(section).filter(field => {
              const levels = ['L0', 'L1', 'L2'];
              const currentIndex = levels.indexOf(visibilityLevel);
              const fieldIndex = levels.indexOf(field.visibilityLevel);
              return fieldIndex <= currentIndex;
            });
            
            if (sectionFields.length === 0) return null;
            
            const isExpanded = expandedSections.has(section);
            const progress = getSectionProgress(section);
            
            return (
              <Card key={section}>
                <Collapsible open={isExpanded} onOpenChange={() => toggleSection(section)}>
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                          <CardTitle className="text-lg">{section}</CardTitle>
                          <Badge variant="secondary" className="text-xs">
                            {sectionFields.length} fields
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-muted-foreground">{Math.round(progress)}% complete</span>
                          <Progress value={progress} className="w-16 h-2" />
                        </div>
                      </div>
                    </CardHeader>
                  </CollapsibleTrigger>
                  
                  <CollapsibleContent>
                     <CardContent className="pt-0">
                        {section === 'Strategic Fit Assessment' ? (
                          <div className="space-y-6">
                            {/* Investment Target Selection */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                              {sectionFields.map(field => (
                                <div 
                                  key={field.name as string}
                                  className={cn(
                                    field.fullWidth && "md:col-span-2 lg:col-span-3"
                                  )}
                                >
                                  {renderField(field)}
                                </div>
                              ))}
                            </div>
                            
                            {/* Strategic Fit Assessment Display */}
                            {form.watch('investmentTargets')?.length > 0 && (
                              <div className="space-y-4">
                                <Label className="text-lg font-semibold">Fit Assessment</Label>
                                {form.watch('investmentTargets').map((targetId: string) => (
                                  <div key={targetId} className="border rounded-lg p-4 space-y-4">
                                    <div className="flex items-center justify-between">
                                      <h4 className="font-medium text-sm text-muted-foreground">
                                        Target: {targetId}
                                      </h4>
                                      <Badge 
                                        variant="secondary" 
                                        className={cn(
                                          "text-sm font-medium",
                                          getQualitativeRatingColor(getQualitativeRating(targetId))
                                        )}
                                      >
                                        {getQualitativeRating(targetId)}
                                      </Badge>
                                    </div>
                                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                      <p className="text-sm leading-relaxed text-blue-900">
                                        {getStrategicFitAssessment(targetId)}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {sectionFields.map(field => (
                              <div 
                                key={field.name as string}
                                className={cn(
                                  field.fullWidth && "md:col-span-2 lg:col-span-3"
                                )}
                              >
                                {renderField(field)}
                              </div>
                            ))}
                          </div>
                        )}
                      </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            );
          })}

          {/* Form Actions */}
          {mode !== 'view' && (
            <div className="flex items-center justify-between pt-6">
              <div>
                {onBack && (
                  <Button type="button" variant="outline" onClick={onBack}>
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back
                  </Button>
                )}
              </div>
              <div className="flex items-center space-x-4">
                {onCancel && (
                  <Button type="button" variant="outline" onClick={onCancel}>
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                )}
                <Button type="submit" disabled={isSubmitting}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSubmitting ? 'Saving...' : mode === 'create' ? 'Create Opportunity' : 'Save Changes'}
                </Button>
              </div>
            </div>
          )}
        </form>
      </Form>

      {/* Commenting System - Distinct Jira-like Feature */}
      <div className="mt-8">
        <CommentingSystem 
          opportunityId={initialData?.id || 'new'} 
          mode={mode === 'create' ? 'edit' : mode}
        />
      </div>
    </div>
  );
};