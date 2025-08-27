import React, { useState, useEffect } from 'react';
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
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { OPPORTUNITY_FIELDS, OPPORTUNITY_SECTIONS, getFieldsBySection } from '@/config/opportunityFields';
import { PRESCREENING_FIELDS, PRESCREENING_SECTIONS } from '@/config/prescreeningFields';
import { SectionBuilder } from '@/components/ui/section-builder';
import { FieldRenderer } from '@/components/ui/field-renderer';
import { useToast } from '@/hooks/use-toast';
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
  ArrowLeft,
  Settings,
  FileText,
  Layout,
  Edit3,
  Wand2,
  Sparkles,
  Upload
} from 'lucide-react';

interface TemplateFormData {
  id?: string;
  name: string;
  description: string;
  type: string;
  templateType: 'opportunity' | 'prescreening';
  reportType?: string;
  fields: string[];
  sections?: Record<string, string[]>;
  isStandard?: boolean;
}

interface TemplateFormProps {
  initialData?: TemplateFormData;
  onSubmit: (data: TemplateFormData) => Promise<void>;
  onCancel?: () => void;
  mode: 'create' | 'edit' | 'view';
  templateType: 'opportunity' | 'prescreening';
}

const templateSchema = z.object({
  name: z.string().min(1, 'Template name is required'),
  description: z.string().min(1, 'Description is required'),
  type: z.string().min(1, 'Type is required'),
  templateType: z.enum(['opportunity', 'prescreening']),
  reportType: z.string().optional(),
  fields: z.array(z.string()).min(1, 'At least one field must be selected'),
  sections: z.record(z.array(z.string())).optional(),
  isStandard: z.boolean().optional()
});

export const TemplateForm: React.FC<TemplateFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  mode,
  templateType
}) => {
  const [selectedFields, setSelectedFields] = useState<string[]>(initialData?.fields || []);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(
    Object.fromEntries(Object.values(
      templateType === 'opportunity' ? OPPORTUNITY_SECTIONS : PRESCREENING_SECTIONS
    ).map(section => [section, true]))
  );
  const [templateLayout, setTemplateLayout] = useState<any>({});
  const [previewMode, setPreviewMode] = useState(false);
  const [customSections, setCustomSections] = useState<any[]>([]);
  const { toast } = useToast();

  const form = useForm<TemplateFormData>({
    resolver: zodResolver(templateSchema),
    defaultValues: {
      name: initialData?.name || '',
      description: initialData?.description || '',
      type: initialData?.type || '',
      templateType,
      reportType: initialData?.reportType || '',
      fields: selectedFields,
      sections: initialData?.sections || {},
      isStandard: initialData?.isStandard || false
    }
  });

  const availableFields = templateType === 'opportunity' ? OPPORTUNITY_FIELDS : PRESCREENING_FIELDS;
  const availableSections = templateType === 'opportunity' ? OPPORTUNITY_SECTIONS : PRESCREENING_SECTIONS;

  const handleFieldToggle = (fieldName: string, checked: boolean) => {
    const newSelectedFields = checked 
      ? [...selectedFields, fieldName]
      : selectedFields.filter(f => f !== fieldName);
    
    setSelectedFields(newSelectedFields);
    form.setValue('fields', newSelectedFields);
  };

  const handleSectionToggle = (sectionName: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionName]: !prev[sectionName]
    }));
  };

  const handleSelectAllInSection = (sectionName: string, select: boolean) => {
    const sectionFields = availableFields
      .filter(field => field.section === sectionName)
      .map(field => field.name);
    
    const newSelectedFields = select
      ? [...new Set([...selectedFields, ...sectionFields])]
      : selectedFields.filter(f => !sectionFields.includes(f));
    
    setSelectedFields(newSelectedFields);
    form.setValue('fields', newSelectedFields);
  };

  const handleSubmit = async (data: TemplateFormData) => {
    try {
      await onSubmit({
        ...data,
        fields: selectedFields
      });
    } catch (error) {
      console.error('Error submitting template:', error);
    }
  };

  const getTypeOptions = () => {
    if (templateType === 'opportunity') {
      return ['Fund', 'Co-investment', 'Direct', 'Custom'];
    } else {
      return ['Co-investment', 'Direct', 'Fund', 'Custom'];
    }
  };

  const getReportTypeOptions = () => {
    return ['Pre-screening', 'IC Memorandum'];
  };

  const handleAddCustomSection = (section: any) => {
    setCustomSections(prev => [...prev, section]);
    toast({
      title: "Section Added",
      description: "Custom section has been added to the template.",
    });
  };

  const handleFieldChange = (fieldName: string, value: any) => {
    setTemplateLayout((prev: any) => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const renderPrescreeningBuilder = () => {
    if (templateType !== 'prescreening') return null;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium">Prescreening Report Builder</h3>
            <p className="text-sm text-muted-foreground">
              Design your prescreening template using the same builder as reports
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => setPreviewMode(!previewMode)}
          >
            {previewMode ? <Edit3 className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
            {previewMode ? 'Edit' : 'Preview'}
          </Button>
        </div>

        {previewMode ? (
          <div className="space-y-8 max-w-4xl mx-auto p-6 bg-white border rounded-lg">
            <div className="text-center space-y-4 p-8 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg">
              <h1 className="text-3xl font-bold text-gray-900">
                {form.watch('name') || 'Template Preview'}
              </h1>
              <p className="text-lg text-gray-600">{form.watch('description') || 'Template Description'}</p>
              <div className="flex justify-center space-x-4 text-sm text-gray-500">
                <span>Template Type: {form.watch('type') || 'Not Set'}</span>
                <span>•</span>
                <span>Fields: {selectedFields.length}</span>
              </div>
            </div>

            {Object.values(PRESCREENING_SECTIONS).map((sectionName) => {
              const sectionFields = PRESCREENING_FIELDS.filter(
                field => field.section === sectionName && selectedFields.includes(field.name)
              );
              
              if (sectionFields.length === 0) return null;
              
              return (
                <div key={sectionName} className="space-y-4">
                  <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">
                    {sectionName}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {sectionFields.map(field => (
                      <div key={field.name} className={field.fullWidth ? "md:col-span-2" : ""}>
                        <h4 className="font-medium text-gray-700 mb-2">{field.label}</h4>
                        <div className="min-h-[40px] p-3 bg-gray-50 rounded border text-sm text-gray-500">
                          {field.type === 'richtext' ? 'Rich text content will appear here...' :
                           field.type === 'select' ? `Select from: ${field.options?.join(', ') || 'Options'}` :
                           field.type === 'number' ? 'Numerical value' :
                           'Text input field'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Custom Sections */}
            {customSections.map((section, index) => (
              <div key={`custom-${index}`} className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">
                  {section.title}
                </h2>
                <div className="p-4 bg-gray-50 rounded border">
                  <p className="text-sm text-gray-600">Custom section: {section.layout.name}</p>
                </div>
              </div>
            ))}

            {/* Section Builder for adding custom sections */}
            <SectionBuilder
              onAddSection={handleAddCustomSection}
              existingSections={customSections}
            />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Template Configuration */}
            <Card>
              <CardHeader>
                <CardTitle>Report Structure Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(PRESCREENING_SECTIONS).map(([sectionKey, sectionName]) => {
                  const sectionFields = PRESCREENING_FIELDS.filter(field => field.section === sectionName);
                  const selectedInSection = sectionFields.filter(field => selectedFields.includes(field.name)).length;
                  
                  if (sectionFields.length === 0) return null;

                  return (
                    <Card key={sectionKey} className="border">
                      <Collapsible
                        open={expandedSections[sectionName]}
                        onOpenChange={() => handleSectionToggle(sectionName)}
                      >
                        <CollapsibleTrigger asChild>
                          <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                {expandedSections[sectionName] ? 
                                  <ChevronDown className="h-4 w-4" /> : 
                                  <ChevronRight className="h-4 w-4" />
                                }
                                <CardTitle className="text-lg">{sectionName}</CardTitle>
                                <Badge variant={selectedInSection > 0 ? "default" : "outline"}>
                                  {selectedInSection}/{sectionFields.length}
                                </Badge>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelectAllInSection(sectionName, selectedInSection !== sectionFields.length);
                                  }}
                                >
                                  {selectedInSection === sectionFields.length ? 'Deselect All' : 'Select All'}
                                </Button>
                              </div>
                            </div>
                          </CardHeader>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <CardContent className="space-y-4">
                            {sectionFields.map(field => (
                              <div key={field.name} className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="space-y-1">
                                  <div className="flex items-center space-x-2">
                                    <span className="font-medium">{field.label}</span>
                                    <Badge variant="outline" className="text-xs">
                                      {field.visibilityLevel}
                                    </Badge>
                                    {field.required && (
                                      <Badge variant="destructive" className="text-xs">Required</Badge>
                                    )}
                                    {field.isReportSpecific && (
                                      <Badge variant="secondary" className="text-xs">Report Only</Badge>
                                    )}
                                    {field.isOpportunityField && (
                                      <Badge variant="outline" className="text-xs">Synced</Badge>
                                    )}
                                  </div>
                                  {field.tooltip && (
                                    <p className="text-sm text-muted-foreground">{field.tooltip}</p>
                                  )}
                                  <p className="text-xs text-muted-foreground">
                                    Type: {field.type} 
                                    {field.options && ` | Options: ${field.options.slice(0, 3).join(', ')}${field.options.length > 3 ? '...' : ''}`}
                                  </p>
                                </div>
                                <div className="flex items-center space-x-2">
                                  {(field.type === 'richtext' || field.type === 'textarea') && (
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      size="sm"
                                      className="h-8"
                                    >
                                      <Wand2 className="h-3 w-3" />
                                    </Button>
                                  )}
                                  <Checkbox
                                    checked={selectedFields.includes(field.name)}
                                    onCheckedChange={(checked) => 
                                      handleFieldToggle(field.name, checked as boolean)
                                    }
                                  />
                                </div>
                              </div>
                            ))}
                          </CardContent>
                        </CollapsibleContent>
                      </Collapsible>
                    </Card>
                  );
                })}
              </CardContent>
            </Card>

            {/* Custom Sections Management */}
            <Card>
              <CardHeader>
                <CardTitle>Custom Sections</CardTitle>
              </CardHeader>
              <CardContent>
                {customSections.length > 0 ? (
                  <div className="space-y-2 mb-4">
                    {customSections.map((section, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <span className="font-medium">{section.title}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setCustomSections(prev => prev.filter((_, i) => i !== index))}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground mb-4">No custom sections added yet.</p>
                )}
                
                <SectionBuilder
                  onAddSection={handleAddCustomSection}
                  existingSections={customSections}
                />
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    );
  };

  const renderFieldSelection = () => {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium">Field Selection</h3>
            <p className="text-sm text-muted-foreground">
              Choose which fields to include in this template
            </p>
          </div>
          <div className="text-sm text-muted-foreground">
            {selectedFields.length} of {availableFields.length} fields selected
          </div>
        </div>

        {Object.entries(availableSections).map(([sectionKey, sectionName]) => {
          const sectionFields = availableFields.filter(field => field.section === sectionName);
          const selectedInSection = sectionFields.filter(field => selectedFields.includes(field.name)).length;
          const allSelected = selectedInSection === sectionFields.length;
          const someSelected = selectedInSection > 0;

          if (sectionFields.length === 0) return null;

          return (
            <Card key={sectionKey}>
              <Collapsible
                open={expandedSections[sectionName]}
                onOpenChange={() => handleSectionToggle(sectionName)}
              >
                <CollapsibleTrigger asChild>
                  <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        {expandedSections[sectionName] ? 
                          <ChevronDown className="h-4 w-4" /> : 
                          <ChevronRight className="h-4 w-4" />
                        }
                        <CardTitle className="text-lg">{sectionName}</CardTitle>
                        <Badge variant={someSelected ? "default" : "outline"}>
                          {selectedInSection}/{sectionFields.length}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectAllInSection(sectionName, !allSelected);
                          }}
                        >
                          {allSelected ? 'Deselect All' : 'Select All'}
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="space-y-4">
                    {sectionFields.map(field => (
                      <div key={field.name} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">{field.label}</span>
                            <Badge variant="outline" className="text-xs">
                              {field.visibilityLevel}
                            </Badge>
                            {field.required && (
                              <Badge variant="destructive" className="text-xs">Required</Badge>
                            )}
                          </div>
                          {field.tooltip && (
                            <p className="text-sm text-muted-foreground">{field.tooltip}</p>
                          )}
                        </div>
                        <Checkbox
                          checked={selectedFields.includes(field.name)}
                          onCheckedChange={(checked) => 
                            handleFieldToggle(field.name, checked as boolean)
                          }
                        />
                      </div>
                    ))}
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          );
        })}
      </div>
    );
  };

  if (mode === 'view') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">{initialData?.name}</h2>
            <p className="text-muted-foreground">{initialData?.description}</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={onCancel}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Template Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Type</Label>
                <p className="text-sm">{initialData?.type}</p>
              </div>
              {initialData?.reportType && (
                <div>
                  <Label>Report Type</Label>
                  <p className="text-sm">{initialData.reportType}</p>
                </div>
              )}
              <div>
                <Label>Fields</Label>
                <p className="text-sm">{initialData?.fields.length} fields selected</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {templateType === 'prescreening' ? renderPrescreeningBuilder() : renderFieldSelection()}
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">
              {mode === 'create' ? 'Create Template' : 'Edit Template'}
            </h2>
            <p className="text-muted-foreground">
              {mode === 'create' ? 'Create a new template' : 'Modify template settings and field selection'}
            </p>
          </div>
          <div className="flex space-x-2">
            <Button type="button" variant="outline" onClick={onCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button type="submit">
              <Save className="h-4 w-4 mr-2" />
              {mode === 'create' ? 'Create Template' : 'Save Changes'}
            </Button>
          </div>
        </div>

        <Tabs defaultValue="basic" className="w-full">
        <TabsList>
          <TabsTrigger value="basic">
            <Settings className="h-4 w-4 mr-2" />
            Basic Info
          </TabsTrigger>
          <TabsTrigger value="fields">
            {templateType === 'prescreening' ? (
              <>
                <Layout className="h-4 w-4 mr-2" />
                Report Builder
              </>
            ) : (
              <>
                <FileText className="h-4 w-4 mr-2" />
                Field Selection
              </>
            )}
          </TabsTrigger>
        </TabsList>

          <TabsContent value="basic" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Template Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Template Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter template name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Describe this template's purpose and use case" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Template Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select template type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {getTypeOptions().map(option => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {templateType === 'prescreening' && (
                  <FormField
                    control={form.control}
                    name="reportType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Report Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select report type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {getReportTypeOptions().map(option => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fields" className="space-y-6">
            {templateType === 'prescreening' ? renderPrescreeningBuilder() : renderFieldSelection()}
          </TabsContent>
        </Tabs>
      </form>
    </Form>
  );
};
