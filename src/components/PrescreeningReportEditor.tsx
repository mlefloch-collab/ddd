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
  Sparkles
} from 'lucide-react';
import { PRESCREENING_FIELDS, PRESCREENING_SECTIONS, PrescreeningFieldConfig } from '@/config/prescreeningFields';
import { OpportunityFormData } from '@/types/opportunity';

interface PrescreeningReportEditorProps {
  initialData?: Partial<OpportunityFormData>;
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
  onCreateOpportunity: (data: OpportunityFormData) => Promise<void>;
}

export const PrescreeningReportEditor: React.FC<PrescreeningReportEditorProps> = ({
  initialData = {},
  onSave,
  onCancel,
  onCreateOpportunity
}) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<any>(initialData);
  const [activeTab, setActiveTab] = useState('preview');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAIPrompt, setShowAIPrompt] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [selectedField, setSelectedField] = useState<string | null>(null);

  const handleFieldChange = (fieldName: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const handleAIAssist = async (fieldName?: string) => {
    if (!aiPrompt.trim()) return;

    setIsProcessing(true);
    try {
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (fieldName) {
        // Update specific field
        setFormData((prev: any) => ({
          ...prev,
          [fieldName]: prev[fieldName] + '\n\n' + `[AI Enhancement: ${aiPrompt}]`
        }));
      } else {
        // General enhancement
        toast({
          title: "AI Enhancement Applied",
          description: "The report has been enhanced with AI-generated insights.",
        });
      }
      
      setAiPrompt('');
      setShowAIPrompt(false);
      setSelectedField(null);
    } catch (error) {
      toast({
        title: "AI Enhancement Failed",
        description: "Please try again or edit manually.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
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
      // Map prescreening data to opportunity fields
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

  const renderField = (field: PrescreeningFieldConfig) => {
    return (
      <div key={field.name} className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Label htmlFor={field.name}>{field.label}</Label>
            {field.isReportSpecific && (
              <Badge variant="secondary" className="text-xs">Report Only</Badge>
            )}
            {field.isOpportunityField && (
              <Badge variant="outline" className="text-xs">Synced</Badge>
            )}
          </div>
          {(field.type === 'richtext' || field.type === 'textarea') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedField(field.name);
                setShowAIPrompt(true);
              }}
            >
              <Wand2 className="h-3 w-3 mr-1" />
              AI Enhance
            </Button>
          )}
        </div>
        
        {field.type === 'richtext' ? (
          <Textarea
            value={formData[field.name] || ''}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            rows={4}
          />
        ) : field.type === 'select' ? (
          <Select value={formData[field.name]} onValueChange={(value) => handleFieldChange(field.name, value)}>
            <SelectTrigger>
              <SelectValue placeholder={`Select ${field.label}`} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map(option => (
                <SelectItem key={option} value={option}>{option}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <Input
            value={formData[field.name] || ''}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            type={field.type === 'number' ? 'number' : 'text'}
          />
        )}
        
        {field.tooltip && (
          <p className="text-xs text-muted-foreground">{field.tooltip}</p>
        )}
      </div>
    );
  };

  const renderFormContent = () => {
    const sections = Object.values(PRESCREENING_SECTIONS);
    
    return (
      <div className="space-y-8">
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
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {sectionFields.map(field => (
                    <div 
                      key={field.name}
                      className={field.fullWidth ? "md:col-span-2" : ""}
                    >
                      {renderField(field)}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  };

  const renderPreview = () => {
    return (
      <div className="space-y-8 max-w-4xl mx-auto">
        <div className="text-center space-y-4 p-8 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg">
          <h1 className="text-3xl font-bold text-gray-900">
            {formData.opportunityName || 'Prescreening Report'}
          </h1>
          <p className="text-lg text-gray-600">Investment Opportunity Pre-Screening Analysis</p>
          <div className="flex justify-center space-x-4 text-sm text-gray-500">
            <span>Generated: {new Date().toLocaleDateString()}</span>
            <span>•</span>
            <span>Status: Draft</span>
          </div>
        </div>

        {Object.values(PRESCREENING_SECTIONS).map((sectionName) => {
          const sectionFields = PRESCREENING_FIELDS.filter(
            field => field.section === sectionName && formData[field.name]
          );
          
          if (sectionFields.length === 0) return null;
          
          return (
            <div key={sectionName} className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">
                {sectionName}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sectionFields.map(field => {
                  const value = formData[field.name];
                  if (!value) return null;
                  
                  return (
                    <div key={field.name} className={field.fullWidth ? "md:col-span-2" : ""}>
                      <h4 className="font-medium text-gray-700 mb-1">{field.label}</h4>
                      <div className="text-gray-600">
                        {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onCancel}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Prescreening Report Editor</h1>
            <p className="text-muted-foreground">
              Review and edit the AI-generated prescreening report
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            onClick={() => {
              setSelectedField(null);
              setShowAIPrompt(true);
            }}
          >
            <Sparkles className="h-4 w-4 mr-2" />
            AI Enhance All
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

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="form">
            <Edit3 className="h-4 w-4 mr-2" />
            Edit Form
          </TabsTrigger>
          <TabsTrigger value="preview">
            <Eye className="h-4 w-4 mr-2" />
            Preview Report
          </TabsTrigger>
        </TabsList>

        <TabsContent value="form" className="space-y-6">
          {renderFormContent()}
        </TabsContent>

        <TabsContent value="preview" className="space-y-6">
          {renderPreview()}
        </TabsContent>
      </Tabs>

      {/* AI Enhancement Dialog */}
      <Dialog open={showAIPrompt} onOpenChange={setShowAIPrompt}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {selectedField ? `Enhance ${PRESCREENING_FIELDS.find(f => f.name === selectedField)?.label}` : 'Enhance Report'}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="aiPrompt">Enhancement Instructions</Label>
              <Textarea
                id="aiPrompt"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Describe how you want to enhance this content..."
                rows={4}
              />
            </div>
            
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowAIPrompt(false)}>
                Cancel
              </Button>
              <Button 
                onClick={() => handleAIAssist(selectedField || undefined)}
                disabled={!aiPrompt.trim() || isProcessing}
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
        </DialogContent>
      </Dialog>
    </div>
  );
};