import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/components/ui/use-toast';
import { 
  FileText, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Settings,
  Save,
  Layout,
  Palette,
  Grid,
  Type,
  BarChart3,
  Image as ImageIcon
} from 'lucide-react';
import { PRESCREENING_FIELDS, PRESCREENING_SECTIONS, PrescreeningFieldConfig } from '@/config/prescreeningFields';
import { VisualCreator } from '@/components/ui/visual-creator';

interface Template {
  id: string;
  name: string;
  description: string;
  type: 'standard' | 'custom';
  fields: string[]; // Field names included in this template
  layout?: any; // Visual layout configuration
}

interface PrescreeningTemplateManagerProps {
  onClose?: () => void;
}

export const PrescreeningTemplateManager: React.FC<PrescreeningTemplateManagerProps> = ({
  onClose
}) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('fields');
  const [templates, setTemplates] = useState<Template[]>([
    {
      id: 'standard-pe',
      name: 'Standard Private Equity',
      description: 'Comprehensive PE prescreening template with all sections',
      type: 'standard',
      fields: PRESCREENING_FIELDS.map(f => f.name)
    },
    {
      id: 'vc-focused',
      name: 'Venture Capital Focused',
      description: 'VC-specific prescreening template emphasizing growth metrics',
      type: 'standard',
      fields: PRESCREENING_FIELDS.filter(f => 
        !['fundTerm', 'carriedInterest', 'hurdleRate'].includes(f.name)
      ).map(f => f.name)
    },
    {
      id: 'real-estate',
      name: 'Real Estate Investment',
      description: 'Real estate focused prescreening template',
      type: 'standard',
      fields: PRESCREENING_FIELDS.filter(f => 
        f.section !== PRESCREENING_SECTIONS.TRACK_RECORD
      ).map(f => f.name)
    }
  ]);
  
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [fieldVisibility, setFieldVisibility] = useState<Record<string, boolean>>(
    PRESCREENING_FIELDS.reduce((acc, field) => ({
      ...acc,
      [field.name]: true
    }), {})
  );
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState('');
  const [newTemplateDescription, setNewTemplateDescription] = useState('');
  const [showVisualEditor, setShowVisualEditor] = useState(false);

  const handleFieldToggle = (fieldName: string, enabled: boolean) => {
    setFieldVisibility(prev => ({
      ...prev,
      [fieldName]: enabled
    }));
  };

  const handleCreateTemplate = () => {
    if (!newTemplateName.trim()) return;

    const enabledFields = Object.entries(fieldVisibility)
      .filter(([_, enabled]) => enabled)
      .map(([fieldName]) => fieldName);

    const newTemplate: Template = {
      id: `custom-${Date.now()}`,
      name: newTemplateName,
      description: newTemplateDescription,
      type: 'custom',
      fields: enabledFields
    };

    setTemplates(prev => [...prev, newTemplate]);
    setNewTemplateName('');
    setNewTemplateDescription('');
    setShowCreateDialog(false);

    toast({
      title: "Template Created",
      description: `Template "${newTemplateName}" has been created successfully.`,
    });
  };

  const handleDeleteTemplate = (templateId: string) => {
    setTemplates(prev => prev.filter(t => t.id !== templateId));
    toast({
      title: "Template Deleted",
      description: "Template has been deleted successfully.",
    });
  };

  const renderFieldManagement = () => {
    const sections = Object.values(PRESCREENING_SECTIONS);
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium">Field Configuration</h3>
            <p className="text-sm text-muted-foreground">
              Configure which fields appear in prescreening reports
            </p>
          </div>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Template
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Template</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="templateName">Template Name</Label>
                  <Input
                    id="templateName"
                    value={newTemplateName}
                    onChange={(e) => setNewTemplateName(e.target.value)}
                    placeholder="Enter template name"
                  />
                </div>
                <div>
                  <Label htmlFor="templateDescription">Description</Label>
                  <Input
                    id="templateDescription"
                    value={newTemplateDescription}
                    onChange={(e) => setNewTemplateDescription(e.target.value)}
                    placeholder="Enter template description"
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateTemplate}>
                    <Save className="h-4 w-4 mr-2" />
                    Create Template
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {sections.map((sectionName) => {
          const sectionFields = PRESCREENING_FIELDS.filter(
            field => field.section === sectionName
          );
          
          if (sectionFields.length === 0) return null;
          
          return (
            <Card key={sectionName}>
              <CardHeader>
                <CardTitle className="text-lg">{sectionName}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {sectionFields.map(field => (
                  <div key={field.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{field.label}</span>
                        {field.isReportSpecific && (
                          <Badge variant="secondary" className="text-xs">Report Only</Badge>
                        )}
                        {field.isOpportunityField && (
                          <Badge variant="outline" className="text-xs">Synced</Badge>
                        )}
                        {field.required && (
                          <Badge variant="destructive" className="text-xs">Required</Badge>
                        )}
                      </div>
                      {field.tooltip && (
                        <p className="text-sm text-muted-foreground">{field.tooltip}</p>
                      )}
                    </div>
                    <div className="flex items-center space-x-4">
                      <Select defaultValue={field.visibilityLevel}>
                        <SelectTrigger className="w-20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="L0">L0</SelectItem>
                          <SelectItem value="L1">L1</SelectItem>
                          <SelectItem value="L2">L2</SelectItem>
                        </SelectContent>
                      </Select>
                      <Switch
                        checked={fieldVisibility[field.name]}
                        onCheckedChange={(checked) => handleFieldToggle(field.name, checked)}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  };

  const renderTemplateList = () => {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium">Report Templates</h3>
            <p className="text-sm text-muted-foreground">
              Manage prescreening report templates and layouts
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <Card key={template.id} className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{template.name}</CardTitle>
                    <Badge variant={template.type === 'standard' ? 'default' : 'secondary'}>
                      {template.type}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedTemplate(template)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowVisualEditor(true)}
                    >
                      <Layout className="h-4 w-4" />
                    </Button>
                    {template.type === 'custom' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteTemplate(template.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {template.description}
                </p>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Included Fields:</div>
                  <div className="text-xs text-muted-foreground">
                    {template.fields.length} of {PRESCREENING_FIELDS.length} fields
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {Object.values(PRESCREENING_SECTIONS).map(section => {
                      const sectionFields = PRESCREENING_FIELDS.filter(
                        f => f.section === section && template.fields.includes(f.name)
                      ).length;
                      return sectionFields > 0 ? (
                        <Badge key={section} variant="outline" className="text-xs">
                          {section.split(' ')[0]} ({sectionFields})
                        </Badge>
                      ) : null;
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  const renderVisualLayout = () => {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium">Visual Layout Designer</h3>
            <p className="text-sm text-muted-foreground">
              Design custom layouts for your prescreening reports
            </p>
          </div>
          <Button onClick={() => setShowVisualEditor(true)}>
            <Layout className="h-4 w-4 mr-2" />
            Open Layout Designer
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Preset Layout Templates */}
          <Card className="border-2 border-dashed">
            <CardHeader>
              <CardTitle className="text-lg">Executive Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="bg-blue-50 p-3 rounded text-center">
                  <Type className="h-6 w-6 mx-auto mb-1 text-blue-600" />
                  <div className="text-sm font-medium">Title Section</div>
                </div>
                <div className="bg-green-50 p-3 rounded">
                  <BarChart3 className="h-6 w-6 mx-auto mb-1 text-green-600" />
                  <div className="text-sm font-medium">Key Metrics Grid</div>
                </div>
                <div className="bg-purple-50 p-3 rounded">
                  <FileText className="h-6 w-6 mx-auto mb-1 text-purple-600" />
                  <div className="text-sm font-medium">Summary Text</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-dashed">
            <CardHeader>
              <CardTitle className="text-lg">Detailed Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="bg-yellow-50 p-3 rounded">
                  <Grid className="h-6 w-6 mx-auto mb-1 text-yellow-600" />
                  <div className="text-sm font-medium">Two Column Layout</div>
                </div>
                <div className="bg-indigo-50 p-3 rounded">
                  <BarChart3 className="h-6 w-6 mx-auto mb-1 text-indigo-600" />
                  <div className="text-sm font-medium">Charts & Graphs</div>
                </div>
                <div className="bg-pink-50 p-3 rounded">
                  <FileText className="h-6 w-6 mx-auto mb-1 text-pink-600" />
                  <div className="text-sm font-medium">Risk Analysis</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-dashed">
            <CardHeader>
              <CardTitle className="text-lg">Visual Dashboard</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="bg-orange-50 p-3 rounded">
                  <ImageIcon className="h-6 w-6 mx-auto mb-1 text-orange-600" />
                  <div className="text-sm font-medium">Image Gallery</div>
                </div>
                <div className="bg-teal-50 p-3 rounded">
                  <BarChart3 className="h-6 w-6 mx-auto mb-1 text-teal-600" />
                  <div className="text-sm font-medium">Interactive Charts</div>
                </div>
                <div className="bg-red-50 p-3 rounded">
                  <Palette className="h-6 w-6 mx-auto mb-1 text-red-600" />
                  <div className="text-sm font-medium">Custom Styling</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Visual Layout Editor Dialog */}
        <Dialog open={showVisualEditor} onOpenChange={setShowVisualEditor}>
          <DialogContent className="max-w-7xl max-h-[90vh]">
            <DialogHeader>
              <DialogTitle>Visual Layout Designer</DialogTitle>
            </DialogHeader>
            <div className="h-[80vh]">
              <div className="h-full flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                <div className="text-center">
                  <Layout className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium mb-2">Visual Layout Designer</h3>
                  <p className="text-gray-500 mb-4">Drag and drop components to create custom report layouts</p>
                  <Button onClick={() => {
                    setShowVisualEditor(false);
                    toast({
                      title: "Layout Designer",
                      description: "Visual layout designer would be implemented here with drag-and-drop functionality.",
                    });
                  }}>
                    Start Designing
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Prescreening Report Templates</h2>
          <p className="text-muted-foreground">
            Manage fields, templates, and visual layouts for prescreening reports
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="fields">
            <Settings className="h-4 w-4 mr-2" />
            Field Management
          </TabsTrigger>
          <TabsTrigger value="templates">
            <FileText className="h-4 w-4 mr-2" />
            Templates
          </TabsTrigger>
          <TabsTrigger value="layout">
            <Layout className="h-4 w-4 mr-2" />
            Visual Layout
          </TabsTrigger>
        </TabsList>

        <TabsContent value="fields" className="space-y-6">
          {renderFieldManagement()}
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          {renderTemplateList()}
        </TabsContent>

        <TabsContent value="layout" className="space-y-6">
          {renderVisualLayout()}
        </TabsContent>
      </Tabs>
    </div>
  );
};