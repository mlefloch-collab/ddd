import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { FieldRenderer } from '@/components/ui/field-renderer';
import { useToast } from '@/components/ui/use-toast';
import { 
  FileText, 
  Edit3, 
  Wand2, 
  Save, 
  ArrowLeft,
  Eye,
  Settings,
  Plus,
  Sparkles,
  Upload,
  X,
  Lightbulb,
  Database,
  Target,
  Clock,
  Users,
  Globe
} from 'lucide-react';
import { PRESCREENING_FIELDS, PRESCREENING_SECTIONS, PrescreeningFieldConfig } from '@/config/prescreeningFields';
import { OpportunityFormData } from '@/types/opportunity';
import { TableEditor } from '@/components/ui/table-editor';
import { ListEditor } from '@/components/ui/list-editor';
import { ChartEditor, ChartData } from '@/components/ui/chart-editor';
import { InvestmentTargetSelector } from '@/components/ui/investment-target-selector';
import { RichTextEditor } from '@/components/ui/rich-text-editor';

interface CustomReportGeneratorProps {
  opportunityId?: string;
}

export const CustomReportGenerator: React.FC<CustomReportGeneratorProps> = ({
  opportunityId
}) => {
  const { toast } = useToast();
  const [activeStep, setActiveStep] = useState<'datasource' | 'edit' | 'preview'>('datasource');
  const [formData, setFormData] = useState<any>({});
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAIPrompt, setShowAIPrompt] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [reportTitle, setReportTitle] = useState('');
  const [reportType, setReportType] = useState('');

  // Data Sources
  const dataSources = [
    {
      id: 'opportunity-data',
      name: 'Opportunity Data',
      description: 'Basic opportunity information and metrics',
      icon: Target,
      fields: ['opportunityOverview', 'investmentSize', 'targetReturn', 'marketSize']
    },
    {
      id: 'financial-data',
      name: 'Financial Analysis',
      description: 'Financial metrics, projections, and performance data',
      icon: FileText,
      fields: ['performanceHistory', 'performanceScenario', 'financialProjections', 'keyMetrics']
    },
    {
      id: 'market-data',
      name: 'Market Analysis',
      description: 'Market size, competition, and industry analysis',
      icon: Users,
      fields: ['marketAnalysis', 'competitiveAnalysis', 'marketTrends', 'industryOverview']
    },
    {
      id: 'risk-data',
      name: 'Risk Assessment',
      description: 'Risk factors, mitigation strategies, and compliance',
      icon: Clock,
      fields: ['keyRisks', 'riskMitigation', 'compliance', 'riskScoring']
    }
  ];

  const handleFieldChange = (fieldName: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const handleSave = async () => {
    setIsProcessing(true);
    try {
      // Save report logic here
      toast({
        title: "Report Saved",
        description: "Your custom report has been saved successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save report. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAIEnhancement = async () => {
    if (!aiPrompt.trim()) return;
    
    setIsProcessing(true);
    try {
      // AI enhancement logic here
      toast({
        title: "AI Enhancement Applied",
        description: "Report content has been enhanced with AI.",
      });
      setShowAIPrompt(false);
      setAiPrompt('');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to apply AI enhancement. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const renderFieldEditor = (field: PrescreeningFieldConfig) => {
    if (!field) return null;

    return (
      <div className="space-y-4 p-6 border rounded-lg">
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
          {/* Investment Target Editor for specific fields */}
          {(field.name === 'investmentTargets' || field.name.includes('target') || field.name.includes('Target') || field.label.toLowerCase().includes('investment target')) && (
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Investment Targets
              </label>
              <InvestmentTargetSelector
                value={(() => {
                  const fieldValue = formData[field.name];
                  if (Array.isArray(fieldValue)) return fieldValue;
                  if (typeof fieldValue === 'string') return fieldValue.split(',').filter(Boolean);
                  return [];
                })()}
                onChange={(value) => handleFieldChange(field.name, value)}
                placeholder="Select investment targets for this opportunity..."
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Select relevant investment targets to assess strategic alignment and fit with this opportunity.
              </p>
            </div>
          )}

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
          {(field.name === 'investmentTargets' || field.name.includes('target') || field.name.includes('Target') || field.label.toLowerCase().includes('investment target')) ? (
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Use the investment target selector above to manage targets for this field.
              </p>
            </div>
          ) : field.name === 'performanceScenario' || field.name.includes('chart') || field.name.includes('Chart') || field.name.includes('scenario') ? (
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
                  return fieldValue.map(item => typeof item === 'string' ? item : String(item));
                }
                if (typeof fieldValue === 'string') {
                  return fieldValue.split('\n').filter(Boolean);
                }
                return [];
              })()}
              onChange={(value) => handleFieldChange(field.name, value)}
              placeholder={`Enter ${field.label.toLowerCase()}...`}
            />
          ) : (
            <RichTextEditor
              content={formData[field.name] || ''}
              onChange={(value) => handleFieldChange(field.name, value)}
              placeholder={field.tooltip || `Enter ${field.label.toLowerCase()}...`}
            />
          )}
        </div>
      </div>
    );
  };

  // Step 1: Data Source Selection
  const renderDataSourceStep = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">Create Custom Report</h2>
        <p className="text-muted-foreground">Select data sources and configure your report</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Report Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reportTitle">Report Title</Label>
              <Input
                id="reportTitle"
                value={reportTitle}
                onChange={(e) => setReportTitle(e.target.value)}
                placeholder="Enter report title..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reportType">Report Type</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select report type..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="investment-analysis">Investment Analysis</SelectItem>
                  <SelectItem value="due-diligence">Due Diligence</SelectItem>
                  <SelectItem value="market-research">Market Research</SelectItem>
                  <SelectItem value="financial-review">Financial Review</SelectItem>
                  <SelectItem value="risk-assessment">Risk Assessment</SelectItem>
                  <SelectItem value="custom">Custom Report</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Templates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => {
                setReportTitle('Investment Committee Memo');
                setReportType('investment-analysis');
                setSelectedFields(['opportunityOverview', 'investmentSize', 'keyMetrics', 'keyRisks']);
              }}
            >
              <FileText className="h-4 w-4 mr-2" />
              IC Memo Template
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => {
                setReportTitle('Due Diligence Report');
                setReportType('due-diligence');
                setSelectedFields(['marketAnalysis', 'competitiveAnalysis', 'performanceHistory', 'riskMitigation']);
              }}
            >
              <Sparkles className="h-4 w-4 mr-2" />
              DD Report Template
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => {
                setReportTitle('Market Analysis');
                setReportType('market-research');
                setSelectedFields(['marketSize', 'marketTrends', 'competitiveAnalysis', 'industryOverview']);
              }}
            >
              <Users className="h-4 w-4 mr-2" />
              Market Analysis Template
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Data Sources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {dataSources.map((source) => (
              <Card 
                key={source.id} 
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => {
                  setSelectedFields(prev => [...prev, ...source.fields.filter(f => !prev.includes(f))]);
                }}
              >
                <CardContent className="p-4 text-center">
                  <source.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <h3 className="font-medium mb-1">{source.name}</h3>
                  <p className="text-xs text-muted-foreground">{source.description}</p>
                  <Badge variant="outline" className="mt-2">
                    {source.fields.length} fields
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Document Links Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Document Links & References
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Document Upload */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Upload Supporting Documents</Label>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-4">
              <div className="flex items-center justify-center text-center">
                <Upload className="h-6 w-6 text-muted-foreground mr-2" />
                <div>
                  <p className="text-sm font-medium">Upload Documents</p>
                  <p className="text-xs text-muted-foreground">PDF, DOCX, PPTX files up to 10MB each</p>
                </div>
              </div>
              <Input
                type="file"
                multiple
                accept=".pdf,.docx,.pptx"
                onChange={(e) => {
                  const files = Array.from(e.target.files || []);
                  setFormData(prev => ({
                    ...prev,
                    supportingDocuments: [...(prev.supportingDocuments || []), ...files.map(file => ({
                      name: file.name,
                      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
                      type: file.type,
                      file
                    }))]
                  }));
                }}
                className="mt-2"
              />
            </div>
            
            {formData.supportingDocuments && formData.supportingDocuments.length > 0 && (
              <div className="mt-3 space-y-2">
                <Label>Uploaded Documents ({formData.supportingDocuments.length})</Label>
                <div className="max-h-32 overflow-y-auto space-y-2">
                  {formData.supportingDocuments.map((doc: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded-lg">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-blue-600" />
                        <div>
                          <p className="text-sm font-medium">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">{doc.size}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setFormData(prev => ({
                            ...prev,
                            supportingDocuments: prev.supportingDocuments?.filter((_: any, i: number) => i !== index) || []
                          }));
                        }}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Separator />

          {/* Web Links */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Reference Links</Label>
            <div className="flex space-x-2">
              <Input
                placeholder="Enter website URL (e.g., https://company.com)"
                value={formData.linkInput || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, linkInput: e.target.value }))}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && formData.linkInput?.trim()) {
                    setFormData(prev => ({
                      ...prev,
                      referenceLinks: [...(prev.referenceLinks || []), {
                        url: prev.linkInput.trim(),
                        title: prev.linkInput.trim(),
                        description: ''
                      }],
                      linkInput: ''
                    }));
                  }
                }}
              />
              <Button 
                onClick={() => {
                  if (formData.linkInput?.trim()) {
                    setFormData(prev => ({
                      ...prev,
                      referenceLinks: [...(prev.referenceLinks || []), {
                        url: prev.linkInput.trim(),
                        title: prev.linkInput.trim(),
                        description: ''
                      }],
                      linkInput: ''
                    }));
                  }
                }}
                disabled={!formData.linkInput?.trim()}
              >
                Add
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Add relevant websites, research links, or external resources
            </p>

            {formData.referenceLinks && formData.referenceLinks.length > 0 && (
              <div className="mt-3 space-y-2">
                <Label>Reference Links ({formData.referenceLinks.length})</Label>
                <div className="max-h-32 overflow-y-auto space-y-2">
                  {formData.referenceLinks.map((link: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded-lg">
                      <div className="flex items-center space-x-2 flex-1">
                        <Globe className="h-4 w-4 text-green-600" />
                        <div className="flex-1">
                          <p className="text-sm font-medium truncate">{link.title}</p>
                          <p className="text-xs text-muted-foreground truncate">{link.url}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setFormData(prev => ({
                            ...prev,
                            referenceLinks: prev.referenceLinks?.filter((_: any, i: number) => i !== index) || []
                          }));
                        }}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" disabled>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>
        <Button 
          onClick={() => setActiveStep('edit')}
          disabled={!reportTitle || selectedFields.length === 0}
        >
          Next: Configure Fields
          <Edit3 className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );

  // Step 2: Field Configuration and Editing
  const renderEditStep = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{reportTitle}</h2>
          <p className="text-muted-foreground">Configure and edit report fields</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowAIPrompt(true)}>
            <Wand2 className="h-4 w-4 mr-2" />
            AI Enhancement
          </Button>
          <Button onClick={() => setActiveStep('preview')}>
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {selectedFields.map((fieldName) => {
          const field = PRESCREENING_FIELDS.find(f => f.name === fieldName);
          if (!field) return null;
          return (
            <div key={fieldName}>
              {renderFieldEditor(field)}
            </div>
          );
        })}
      </div>

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setActiveStep('datasource')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Data Sources
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSave} disabled={isProcessing}>
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button onClick={() => setActiveStep('preview')}>
            Preview Report
            <Eye className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );

  // Step 3: Preview
  const renderPreviewStep = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{reportTitle}</h2>
          <p className="text-muted-foreground">Preview your custom report</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setActiveStep('edit')}>
            <Edit3 className="h-4 w-4 mr-2" />
            Edit
          </Button>
          <Button onClick={handleSave} disabled={isProcessing}>
            <Save className="h-4 w-4 mr-2" />
            Save Report
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-8">
          <div className="prose max-w-none">
            <h1>{reportTitle}</h1>
            <p className="text-muted-foreground">Generated on {new Date().toLocaleDateString()}</p>
            
            {selectedFields.map((fieldName) => {
              const field = PRESCREENING_FIELDS.find(f => f.name === fieldName);
              const value = formData[fieldName];
              if (!field || !value) return null;
              
              return (
                <div key={fieldName} className="mt-6">
                  <h3>{field.label}</h3>
                  {typeof value === 'string' ? (
                    <div dangerouslySetInnerHTML={{ __html: value }} />
                  ) : Array.isArray(value) ? (
                    <ul>
                      {value.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{JSON.stringify(value)}</p>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center gap-4">
          {['datasource', 'edit', 'preview'].map((step, index) => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                activeStep === step ? 'bg-primary text-primary-foreground' : 
                'bg-muted text-muted-foreground'
              }`}>
                {index + 1}
              </div>
              <span className={`ml-2 ${
                activeStep === step ? 'text-foreground font-medium' : 'text-muted-foreground'
              }`}>
                {step === 'datasource' ? 'Data Sources' : 
                 step === 'edit' ? 'Edit Fields' : 'Preview'}
              </span>
              {index < 2 && <div className="w-8 h-px bg-border mx-4" />}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      {activeStep === 'datasource' && renderDataSourceStep()}
      {activeStep === 'edit' && renderEditStep()}
      {activeStep === 'preview' && renderPreviewStep()}

      {/* AI Enhancement Dialog */}
      <Dialog open={showAIPrompt} onOpenChange={setShowAIPrompt}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wand2 className="h-5 w-5" />
              AI Enhancement
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="aiPrompt">Enhancement Instructions</Label>
              <Textarea
                id="aiPrompt"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Describe how you want to enhance the report content..."
                rows={4}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAIPrompt(false)}>
                Cancel
              </Button>
              <Button onClick={handleAIEnhancement} disabled={isProcessing || !aiPrompt.trim()}>
                {isProcessing ? 'Enhancing...' : 'Apply Enhancement'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};