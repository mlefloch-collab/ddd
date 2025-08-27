import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { TemplateForm } from '@/components/TemplateForm';
import { 
  FileText,
  Plus,
  Edit,
  Trash2,
  Eye,
  Settings,
  Copy
} from 'lucide-react';

interface TemplateData {
  id: string;
  name: string;
  description: string;
  type: string;
  templateType: 'opportunity' | 'prescreening';
  reportType?: string;
  fields: string[] | number;
  sections?: Record<string, string[] | number>;
  isStandard: boolean;
}

export const TemplateManagement = () => {
  const [activeTab, setActiveTab] = useState('opportunity');
  const [showTemplateForm, setShowTemplateForm] = useState(false);
  const [templateFormMode, setTemplateFormMode] = useState<'create' | 'edit' | 'view'>('create');
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateData | null>(null);
  const { toast } = useToast();

  const [opportunityTemplates, setOpportunityTemplates] = useState<TemplateData[]>([
    {
      id: 'fund-template',
      name: 'Fund Template',
      type: 'Fund',
      templateType: 'opportunity',
      description: 'Template for Fund investment opportunities with fund-specific fields',
      fields: [
        'opportunityName', 'assetManager', 'opportunityDescription', 'assetClass', 'subAssetClass',
        'geography', 'investmentStrategy', 'fundSize', 'targetIRRRange', 'targetMOICRange',
        'targetYieldRange', 'targetHoldingPeriod', 'receiveDate', 'expectedICDate', 'closingDate'
      ],
      sections: {
        opportunityInformation: ['opportunityName', 'assetManager', 'opportunityDescription', 'assetClass', 'subAssetClass', 'geography', 'investmentStrategy'],
        investmentTerms: ['fundSize', 'targetIRRRange', 'targetMOICRange', 'targetYieldRange', 'targetHoldingPeriod'],
        timelineProcess: ['receiveDate', 'expectedICDate', 'closingDate']
      },
      isStandard: true
    },
    {
      id: 'co-investment-template',
      name: 'Co-investment Template', 
      type: 'Co-investment',
      templateType: 'opportunity',
      description: 'Template for Co-investment opportunities with round-specific details',
      fields: [
        'opportunityName', 'assetManager', 'opportunityDescription', 'stage', 'securityComponent',
        'geography', 'sector', 'investmentStrategy', 'roundSize', 'preMoneyValuation',
        'targetMOICRange', 'targetIRRRange', 'targetHoldingPeriod', 'receiveDate', 'expectedICDate', 'closingDate'
      ],
      sections: {
        opportunityInformation: ['opportunityName', 'assetManager', 'opportunityDescription', 'stage', 'securityComponent', 'geography', 'sector', 'investmentStrategy'],
        investmentTerms: ['roundSize', 'preMoneyValuation', 'targetMOICRange', 'targetIRRRange', 'targetHoldingPeriod'],
        timelineProcess: ['receiveDate', 'expectedICDate', 'closingDate']
      },
      isStandard: true
    },
    {
      id: 'direct-template',
      name: 'Direct Template',
      type: 'Direct',
      templateType: 'opportunity',
      description: 'Template for Direct investment opportunities with valuation focus',
      fields: [
        'opportunityName', 'opportunityDescription', 'stage', 'securityComponent', 'geography',
        'sector', 'investmentStrategy', 'roundSize', 'preMoneyValuation', 'targetMOICRange',
        'targetIRRRange', 'targetHoldingPeriod', 'receiveDate', 'expectedICDate', 'closingDate'
      ],
      sections: {
        opportunityInformation: ['opportunityName', 'opportunityDescription', 'stage', 'securityComponent', 'geography', 'sector', 'investmentStrategy'],
        investmentTerms: ['roundSize', 'preMoneyValuation', 'targetMOICRange', 'targetIRRRange', 'targetHoldingPeriod'],
        timelineProcess: ['receiveDate', 'expectedICDate', 'closingDate']
      },
      isStandard: true
    },
    {
      id: 'comprehensive-analysis',
      name: 'Comprehensive Analysis',
      type: 'Custom',
      templateType: 'opportunity',
      description: 'Complete template with all available fields for thorough opportunity analysis',
      fields: 95,
      isStandard: true
    },
    {
      id: 'quick-screening',
      name: 'Quick Screening',
      type: 'Custom',
      templateType: 'opportunity',
      description: 'Essential fields for rapid opportunity evaluation and initial screening',
      fields: 25,
      isStandard: true
    }
  ]);

  const [prescreeningTemplates, setPrescreeningTemplates] = useState<TemplateData[]>([
    {
      id: 'prescreening-co-investment',
      name: 'Pre-screening Co-investment',
      type: 'Co-investment',
      templateType: 'prescreening',
      description: 'Pre-screening template for co-investment opportunities with executive summary and key criteria',
      reportType: 'Pre-screening',
      sections: {
        executiveSummary: ['opportunityOverview', 'keyTerms'],
        keyCriteria: ['strategicFit', 'businessModel', 'swotAnalysis', 'marketAnalysis'],
        recommendation: ['keyRisks', 'keyMerits', 'recommendation']
      },
      fields: 15,
      isStandard: true
    },
    {
      id: 'prescreening-direct',
      name: 'Pre-screening Direct',
      type: 'Direct',
      templateType: 'prescreening',
      description: 'Pre-screening template for direct investment opportunities',
      reportType: 'Pre-screening',
      sections: {
        executiveSummary: ['opportunityOverview', 'keyTerms'],
        keyCriteria: ['strategicFit', 'businessModel', 'swotAnalysis', 'marketAnalysis'],
        recommendation: ['keyRisks', 'keyMerits', 'recommendation']
      },
      fields: 15,
      isStandard: true
    },
    {
      id: 'prescreening-fund',
      name: 'Pre-screening Fund',
      type: 'Fund',
      templateType: 'prescreening',
      description: 'Pre-screening template for fund investment opportunities',
      reportType: 'Pre-screening',
      sections: {
        executiveSummary: ['opportunityOverview', 'keyTerms'],
        keyCriteria: ['strategicFit', 'swotAnalysis', 'marketAnalysis', 'trackRecord', 'team'],
        recommendation: ['keyRisks', 'keyMerits', 'recommendation']
      },
      fields: 18,
      isStandard: true
    },
    {
      id: 'ic-memorandum-co-investment',
      name: 'IC Memorandum Co-investment',
      type: 'Co-investment',
      templateType: 'prescreening',
      description: 'IC Memorandum template for co-investment opportunities with detailed analysis',
      reportType: 'IC Memorandum',
      sections: {
        executiveSummary: ['opportunityOverview', 'keyTerms'],
        assetManager: ['description', 'thesis', 'trackRecord', 'team'],
        detailedAnalysis: ['valueProposition', 'businessModel', 'financials', 'valuation'],
        recommendation: ['keyRisks', 'keyMerits', 'recommendation']
      },
      fields: 25,
      isStandard: true
    },
    {
      id: 'ic-memorandum-direct',
      name: 'IC Memorandum Direct',
      type: 'Direct',
      templateType: 'prescreening',
      description: 'IC Memorandum template for direct investment opportunities',
      reportType: 'IC Memorandum',
      sections: {
        executiveSummary: ['opportunityOverview', 'keyTerms'],
        detailedAnalysis: ['valueProposition', 'businessModel', 'financials', 'valuation'],
        recommendation: ['keyRisks', 'keyMerits', 'recommendation']
      },
      fields: 22,
      isStandard: true
    },
    {
      id: 'ic-memorandum-fund',
      name: 'IC Memorandum Fund',
      type: 'Fund',
      templateType: 'prescreening',
      description: 'IC Memorandum template for fund investment opportunities with comprehensive fund strategy analysis',
      reportType: 'IC Memorandum',
      sections: {
        executiveSummary: ['opportunityOverview', 'keyTerms'],
        assetManager: ['backgroundInformation', 'trackRecord', 'team'],
        fundStrategy: ['strategyDescription', 'investmentObjectives', 'portfolioDiversification'],
        marketAnalysis: ['marketAnalysis', 'competitiveLandscape'],
        investmentDecision: ['keyMerits', 'keyRisks', 'recommendation']
      },
      fields: 30,
      isStandard: true
    }
  ]);

  const handleAddTemplate = (templateType: 'opportunity' | 'prescreening') => {
    setSelectedTemplate(null);
    setTemplateFormMode('create');
    setShowTemplateForm(true);
  };

  const handleEditTemplate = (template: TemplateData) => {
    // Convert template data to form format
    const formData = {
      ...template,
      fields: Array.isArray(template.fields) ? template.fields : []
    };
    setSelectedTemplate(formData);
    setTemplateFormMode('edit');
    setShowTemplateForm(true);
  };

  const handleViewTemplate = (template: TemplateData) => {
    // Convert template data to form format
    const formData = {
      ...template,
      fields: Array.isArray(template.fields) ? template.fields : []
    };
    setSelectedTemplate(formData);
    setTemplateFormMode('view');
    setShowTemplateForm(true);
  };

  const handleCopyTemplate = (template: TemplateData) => {
    const newTemplate: TemplateData = {
      ...template,
      id: `${template.id}-copy-${Date.now()}`,
      name: `${template.name} (Copy)`,
      isStandard: false
    };

    if (template.templateType === 'opportunity') {
      setOpportunityTemplates(prev => [...prev, newTemplate]);
    } else {
      setPrescreeningTemplates(prev => [...prev, newTemplate]);
    }

    toast({
      title: "Template Copied",
      description: `"${template.name}" has been copied successfully.`,
    });
  };

  const handleSubmitTemplate = async (data: any) => {
    try {
      if (templateFormMode === 'create') {
        const newTemplate: TemplateData = {
          ...data,
          id: `template-${Date.now()}`,
          isStandard: false
        };

        if (data.templateType === 'opportunity') {
          setOpportunityTemplates(prev => [...prev, newTemplate]);
        } else {
          setPrescreeningTemplates(prev => [...prev, newTemplate]);
        }

        toast({
          title: "Template Created",
          description: `"${data.name}" has been created successfully.`,
        });
      } else if (templateFormMode === 'edit' && selectedTemplate) {
        const updatedTemplate = { ...selectedTemplate, ...data };

        if (data.templateType === 'opportunity') {
          setOpportunityTemplates(prev => 
            prev.map(t => t.id === selectedTemplate.id ? updatedTemplate : t)
          );
        } else {
          setPrescreeningTemplates(prev => 
            prev.map(t => t.id === selectedTemplate.id ? updatedTemplate : t)
          );
        }

        toast({
          title: "Template Updated",
          description: `"${data.name}" has been updated successfully.`,
        });
      }

      setShowTemplateForm(false);
      setSelectedTemplate(null);
    } catch (error) {
      console.error('Error saving template:', error);
      toast({
        title: "Error",
        description: "Failed to save template. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleDeleteTemplate = (template: TemplateData) => {
    if (template.templateType === 'opportunity') {
      setOpportunityTemplates(prev => prev.filter(t => t.id !== template.id));
    } else {
      setPrescreeningTemplates(prev => prev.filter(t => t.id !== template.id));
    }

    toast({
      title: "Template Deleted",
      description: `"${template.name}" has been deleted successfully.`,
    });
  };

  if (showTemplateForm) {
    return (
      <TemplateForm
        initialData={selectedTemplate as any}
        onSubmit={handleSubmitTemplate}
        onCancel={() => {
          setShowTemplateForm(false);
          setSelectedTemplate(null);
        }}
        mode={templateFormMode}
        templateType={activeTab as 'opportunity' | 'prescreening'}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Templates</h2>
          <p className="text-muted-foreground">Manage opportunity and prescreening templates with visual layouts</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="opportunity">Opportunity</TabsTrigger>
          <TabsTrigger value="prescreening">Prescreening</TabsTrigger>
        </TabsList>

        <TabsContent value="opportunity" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold">Opportunity Templates</h3>
              <p className="text-sm text-muted-foreground">Manage opportunity templates for different investment strategies</p>
            </div>
            <Button onClick={() => handleAddTemplate('opportunity')}>
              <Plus className="h-4 w-4 mr-2" />
              Add Template
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunityTemplates.map((template) => (
              <Card key={template.id} className="border-2 hover:shadow-md transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      {template.isStandard && (
                        <Badge variant="secondary" className="text-xs">standard</Badge>
                      )}
                      {template.type && (
                        <Badge variant="outline" className="text-xs">{template.type}</Badge>
                      )}
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 w-8 p-0"
                      onClick={() => handleViewTemplate(template)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {template.description}
                  </p>
                  
                  <div>
                    <div className="text-sm font-medium mb-2">Included Fields:</div>
                    <div className="text-lg font-bold text-blue-600">
                      {Array.isArray(template.fields) ? template.fields.length : template.fields} 
                      {Array.isArray(template.fields) ? ' fields' : ' of 95 fields'}
                    </div>
                    
                    {template.sections && (
                      <div className="mt-3 space-y-1">
                        {Object.entries(template.sections).map(([section, fieldsOrCount]) => (
                          <div key={section} className="flex justify-between text-xs">
                            <span className="capitalize">{section.replace(/([A-Z])/g, ' $1').trim()}</span>
                            <span className="text-muted-foreground">
                              {Array.isArray(fieldsOrCount) ? fieldsOrCount.length : fieldsOrCount} fields
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-2 pt-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleEditTemplate(template)}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleCopyTemplate(template)}
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="prescreening" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold">Prescreening Templates</h3>
              <p className="text-sm text-muted-foreground">Manage prescreening report templates</p>
            </div>
            <Button onClick={() => handleAddTemplate('prescreening')}>
              <Plus className="h-4 w-4 mr-2" />
              Add Template
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {prescreeningTemplates.map((template) => (
              <Card key={template.id} className="border-2 hover:shadow-md transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      {template.isStandard && (
                        <Badge variant="secondary" className="text-xs">standard</Badge>
                      )}
                      {template.type && (
                        <Badge variant="outline" className="text-xs">{template.type}</Badge>
                      )}
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 w-8 p-0"
                      onClick={() => handleViewTemplate(template)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {template.description}
                  </p>
                  
                  <div>
                    <div className="text-sm font-medium mb-2">Included Fields:</div>
                    <div className="text-lg font-bold text-blue-600">{template.fields} fields</div>
                    
                    {template.reportType && (
                      <div className="mt-2">
                        <Badge variant="outline" className="text-xs">
                          {template.reportType}
                        </Badge>
                      </div>
                    )}
                    
                    {template.sections && (
                      <div className="mt-3 space-y-1">
                        {Object.entries(template.sections).map(([section, fields]) => (
                          <div key={section} className="flex justify-between text-xs">
                            <span className="capitalize">{section.replace(/([A-Z])/g, ' $1').trim()}</span>
                            <span className="text-muted-foreground">
                              {Array.isArray(fields) ? fields.length : fields} fields
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-2 pt-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleEditTemplate(template)}
                      disabled={template.isStandard}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleCopyTemplate(template)}
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                    {!template.isStandard && (
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => handleDeleteTemplate(template)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
