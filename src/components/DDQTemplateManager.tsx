import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus, 
  Edit3, 
  Copy, 
  Trash2, 
  FileText, 
  Settings,
  Users,
  List,
  Eye,
  Save
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DDQTemplateManagerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface DDQTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  isDefault: boolean;
  sections: TemplateSection[];
  createdAt: Date;
  updatedAt: Date;
  usageCount: number;
}

interface TemplateSection {
  id: string;
  name: string;
  description?: string;
  order: number;
  questions: TemplateQuestion[];
}

interface TemplateQuestion {
  id: string;
  question: string;
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'number' | 'file';
  required: boolean;
  options?: string[];
  placeholder?: string;
  helpText?: string;
  defaultAssignee?: string;
  order: number;
}

export const DDQTemplateManager: React.FC<DDQTemplateManagerProps> = ({
  open,
  onOpenChange
}) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('templates');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [editingTemplate, setEditingTemplate] = useState<DDQTemplate | null>(null);
  const [newTemplate, setNewTemplate] = useState<Partial<DDQTemplate>>({
    name: '',
    description: '',
    category: 'general',
    sections: []
  });

  // Mock template data
  const templates: DDQTemplate[] = [
    {
      id: 'tpl-001',
      name: 'Healthcare Technology DDQ',
      description: 'Comprehensive due diligence questionnaire for healthcare technology investments',
      category: 'healthcare',
      isDefault: true,
      usageCount: 15,
      createdAt: new Date('2024-12-01'),
      updatedAt: new Date('2025-01-15'),
      sections: [
        {
          id: 'sec-legal',
          name: 'Legal & Compliance',
          description: 'Legal structure, compliance, and regulatory matters',
          order: 1,
          questions: [
            {
              id: 'q-legal-001',
              question: 'What is the legal structure of the target company?',
              type: 'select',
              required: true,
              options: ['Corporation', 'LLC', 'Partnership', 'Other'],
              order: 1
            },
            {
              id: 'q-legal-002',
              question: 'Provide details about regulatory compliance status.',
              type: 'textarea',
              required: true,
              placeholder: 'Include FDA, HIPAA, and other relevant regulatory compliance details...',
              order: 2
            }
          ]
        },
        {
          id: 'sec-financial',
          name: 'Financial Analysis',
          description: 'Revenue, profitability, and financial projections',
          order: 2,
          questions: [
            {
              id: 'q-fin-001',
              question: 'Annual recurring revenue (ARR) for the last 3 years',
              type: 'textarea',
              required: true,
              defaultAssignee: 'Finance Team',
              order: 1
            }
          ]
        }
      ]
    },
    {
      id: 'tpl-002',
      name: 'SaaS Technology DDQ',
      description: 'Specialized questionnaire for SaaS and software investments',
      category: 'technology',
      isDefault: false,
      usageCount: 8,
      createdAt: new Date('2024-11-15'),
      updatedAt: new Date('2024-12-20'),
      sections: []
    }
  ];

  const categories = [
    { value: 'general', label: 'General' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'technology', label: 'Technology' },
    { value: 'fintech', label: 'FinTech' },
    { value: 'real_estate', label: 'Real Estate' },
    { value: 'manufacturing', label: 'Manufacturing' }
  ];

  const questionTypes = [
    { value: 'text', label: 'Short Text' },
    { value: 'textarea', label: 'Long Text' },
    { value: 'select', label: 'Single Choice' },
    { value: 'checkbox', label: 'Yes/No' },
    { value: 'number', label: 'Number' },
    { value: 'file', label: 'File Upload' }
  ];

  const createTemplate = () => {
    if (!newTemplate.name || !newTemplate.description) {
      toast({
        title: "Missing Information",
        description: "Please provide template name and description.",
        variant: "destructive"
      });
      return;
    }

    // Create template logic here
    toast({
      title: "Template Created",
      description: `DDQ template "${newTemplate.name}" has been created successfully.`
    });
    
    setNewTemplate({ name: '', description: '', category: 'general', sections: [] });
    setActiveTab('templates');
  };

  const duplicateTemplate = (template: DDQTemplate) => {
    toast({
      title: "Template Duplicated",
      description: `Created a copy of "${template.name}".`
    });
  };

  const deleteTemplate = (templateId: string) => {
    const template = templates.find(t => t.id === templateId);
    if (template?.isDefault) {
      toast({
        title: "Cannot Delete",
        description: "Default templates cannot be deleted.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Template Deleted",
      description: "The template has been permanently deleted."
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            DDQ Template Manager
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="create">Create Template</TabsTrigger>
            <TabsTrigger value="edit">Edit Template</TabsTrigger>
          </TabsList>

          <TabsContent value="templates" className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Available Templates</h3>
              <Button onClick={() => setActiveTab('create')}>
                <Plus className="h-4 w-4 mr-2" />
                New Template
              </Button>
            </div>

            <div className="grid gap-4">
              {templates.map(template => (
                <Card key={template.id} className="relative">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <FileText className="h-5 w-5" />
                          {template.name}
                          {template.isDefault && (
                            <Badge variant="secondary">Default</Badge>
                          )}
                        </CardTitle>
                        <CardDescription>{template.description}</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedTemplate(template.id);
                            setEditingTemplate(template);
                            setActiveTab('edit');
                          }}
                        >
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => duplicateTemplate(template)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteTemplate(template.id)}
                          disabled={template.isDefault}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Category:</span>
                        <Badge variant="outline" className="ml-2">
                          {categories.find(c => c.value === template.category)?.label}
                        </Badge>
                      </div>
                      <div>
                        <span className="font-medium">Sections:</span>
                        <span className="ml-2">{template.sections.length}</span>
                      </div>
                      <div>
                        <span className="font-medium">Questions:</span>
                        <span className="ml-2">
                          {template.sections.reduce((acc, section) => acc + section.questions.length, 0)}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium">Usage:</span>
                        <span className="ml-2">{template.usageCount} times</span>
                      </div>
                    </div>
                    <div className="mt-4 text-xs text-gray-500">
                      Created: {template.createdAt.toLocaleDateString()} | 
                      Updated: {template.updatedAt.toLocaleDateString()}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="create" className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Create New Template</h3>
              
              <div className="grid gap-4">
                <div>
                  <label className="text-sm font-medium">Template Name</label>
                  <Input
                    value={newTemplate.name || ''}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Biotech Due Diligence Template"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    value={newTemplate.description || ''}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe the purpose and scope of this template..."
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium">Category</label>
                  <Select
                    value={newTemplate.category || 'general'}
                    onValueChange={(value) => setNewTemplate(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex gap-2 mt-6">
                <Button onClick={createTemplate}>
                  <Save className="h-4 w-4 mr-2" />
                  Create Template
                </Button>
                <Button variant="outline" onClick={() => setActiveTab('templates')}>
                  Cancel
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="edit">
            {editingTemplate ? (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Edit Template: {editingTemplate.name}</h3>
                  <div className="flex gap-2">
                    <Button variant="outline">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                    <Button>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </div>
                
                <div className="grid gap-4">
                  <Input
                    value={editingTemplate.name}
                    onChange={(e) => setEditingTemplate(prev => prev ? { ...prev, name: e.target.value } : null)}
                    className="text-lg font-medium"
                  />
                  
                  <Textarea
                    value={editingTemplate.description}
                    onChange={(e) => setEditingTemplate(prev => prev ? { ...prev, description: e.target.value } : null)}
                    rows={2}
                  />
                </div>

                {/* Section and Question Editor would go here */}
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-medium">Sections & Questions</h4>
                    <Button variant="outline" size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Section
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    {editingTemplate.sections.map(section => (
                      <Card key={section.id}>
                        <CardHeader>
                          <CardTitle className="text-base">{section.name}</CardTitle>
                          {section.description && (
                            <CardDescription>{section.description}</CardDescription>
                          )}
                        </CardHeader>
                        <CardContent>
                          <div className="text-sm text-gray-600">
                            {section.questions.length} questions
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <Edit3 className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Template Selected</h3>
                  <p className="text-gray-600">Select a template from the Templates tab to edit.</p>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};