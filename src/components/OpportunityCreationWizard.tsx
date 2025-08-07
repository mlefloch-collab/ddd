import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { OpportunityForm } from '@/components/OpportunityForm';
import { OpportunityFormData } from '@/types/opportunity';
import { useToast } from '@/components/ui/use-toast';
import { 
  FileText, 
  Upload, 
  Link2, 
  Edit, 
  ArrowRight, 
  ArrowLeft, 
  X,
  Globe,
  FolderOpen,
  Sparkles,
  Check
} from 'lucide-react';

interface OpportunityCreationWizardProps {
  onSubmit: (data: OpportunityFormData) => Promise<void>;
  onCancel?: () => void;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

type CreationMethod = 'scratch' | 'document' | 'link';

interface DocumentUpload {
  file: File;
  name: string;
  size: string;
  type: string;
}

interface WebLink {
  url: string;
  title?: string;
  description?: string;
}

export const OpportunityCreationWizard: React.FC<OpportunityCreationWizardProps> = ({
  onSubmit,
  onCancel,
  isOpen,
  onOpenChange
}) => {
  const { toast } = useToast();
  const [step, setStep] = useState<'method' | 'data' | 'form'>('method');
  const [creationMethod, setCreationMethod] = useState<CreationMethod | null>(null);
  const [documents, setDocuments] = useState<DocumentUpload[]>([]);
  const [links, setLinks] = useState<WebLink[]>([]);
  const [linkInput, setLinkInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState<Partial<OpportunityFormData> | null>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    const newDocuments = files.map(file => ({
      file,
      name: file.name,
      size: formatFileSize(file.size),
      type: file.type
    }));
    setDocuments(prev => [...prev, ...newDocuments]);
  };

  const handleAddLink = () => {
    if (linkInput.trim()) {
      setLinks(prev => [...prev, { url: linkInput.trim() }]);
      setLinkInput('');
    }
  };

  const handleRemoveDocument = (index: number) => {
    setDocuments(prev => prev.filter((_, i) => i !== index));
  };

  const handleRemoveLink = (index: number) => {
    setLinks(prev => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const processDataSources = async () => {
    setIsProcessing(true);
    try {
      // Simulate AI processing of documents and links
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock extracted data based on creation method
      let mockData: Partial<OpportunityFormData> = {};
      
      if (creationMethod === 'document' && documents.length > 0) {
        mockData = {
          opportunityName: 'TechCorp Growth Investment',
          assetClass: 'Growth Equity',
          geography: [{ region: 'North America', percentage: 100 }],
          fundSize: 500000000,
          opportunityDescription: 'Investment opportunity in technology growth company based on document analysis',
          sector: 'Technology',
          dealStatus: 'Pre-Screening'
        };
      } else if (creationMethod === 'link' && links.length > 0) {
        mockData = {
          opportunityName: 'Market Analysis Investment',
          assetClass: 'Private Equity',
          geography: [{ region: 'Europe', percentage: 100 }],
          opportunityDescription: 'Investment opportunity derived from web research and market analysis',
          sector: 'Financial Services',
          dealStatus: 'Pre-Screening'
        };
      }
      
      setExtractedData(mockData);
      
      toast({
        title: "Data Processing Complete",
        description: `Successfully extracted information from ${documents.length} documents and ${links.length} links.`,
      });
      
      setStep('form');
    } catch (error) {
      toast({
        title: "Processing Error",
        description: "Failed to process data sources. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleMethodSelect = (method: CreationMethod) => {
    setCreationMethod(method);
    if (method === 'scratch') {
      setStep('form');
    } else {
      setStep('data');
    }
  };

  const handleBack = () => {
    if (step === 'form') {
      setStep(creationMethod === 'scratch' ? 'method' : 'data');
    } else if (step === 'data') {
      setStep('method');
    }
  };

  const handleNext = () => {
    if (step === 'data') {
      processDataSources();
    }
  };

  const resetWizard = () => {
    setStep('method');
    setCreationMethod(null);
    setDocuments([]);
    setLinks([]);
    setLinkInput('');
    setExtractedData(null);
    setIsProcessing(false);
  };

  const handleClose = () => {
    resetWizard();
    onOpenChange(false);
    onCancel?.();
  };

  const handleFormSubmit = async (data: OpportunityFormData) => {
    await onSubmit(data);
    resetWizard();
    onOpenChange(false);
  };

  const renderMethodSelection = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="text-xl font-semibold">How would you like to create this opportunity?</h3>
        <p className="text-muted-foreground">Choose the method that best fits your workflow</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card 
          className="cursor-pointer hover:shadow-md transition-all border-2 hover:border-primary/50"
          onClick={() => handleMethodSelect('scratch')}
        >
          <CardHeader className="text-center">
            <Edit className="h-12 w-12 mx-auto text-blue-600 mb-2" />
            <CardTitle className="text-lg">Start from Scratch</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground text-center">
              Create a new opportunity manually by filling out all the details yourself.
            </p>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:shadow-md transition-all border-2 hover:border-primary/50"
          onClick={() => handleMethodSelect('document')}
        >
          <CardHeader className="text-center">
            <Upload className="h-12 w-12 mx-auto text-green-600 mb-2" />
            <CardTitle className="text-lg">Upload Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground text-center">
              Upload pitch decks, investment memos, or other documents to extract information automatically.
            </p>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:shadow-md transition-all border-2 hover:border-primary/50"
          onClick={() => handleMethodSelect('link')}
        >
          <CardHeader className="text-center">
            <Link2 className="h-12 w-12 mx-auto text-purple-600 mb-2" />
            <CardTitle className="text-lg">Add Web Links</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground text-center">
              Provide website URLs, company pages, or online resources to gather information.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderDataCollection = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm" onClick={handleBack}>
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </Button>
        <div className="flex-1 text-center">
          <h3 className="text-xl font-semibold">
            {creationMethod === 'document' ? 'Upload Documents' : 'Add Web Links'}
          </h3>
          <p className="text-muted-foreground">
            {creationMethod === 'document' 
              ? 'Upload files to extract opportunity information' 
              : 'Add website URLs to gather information'}
          </p>
        </div>
      </div>

      {creationMethod === 'document' && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FolderOpen className="h-5 w-5" />
                <span>Document Upload</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <div className="space-y-2">
                  <p className="text-lg font-medium">Upload your documents</p>
                  <p className="text-sm text-muted-foreground">
                    Drag and drop files here, or click to browse
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Supports PDF, DOCX, PPTX files up to 10MB each
                  </p>
                </div>
                <Input
                  type="file"
                  multiple
                  accept=".pdf,.docx,.pptx"
                  onChange={handleFileUpload}
                  className="mt-4"
                />
              </div>

              {documents.length > 0 && (
                <div className="space-y-2">
                  <Label>Uploaded Documents ({documents.length})</Label>
                  {documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-medium">{doc.name}</p>
                          <p className="text-sm text-muted-foreground">{doc.size}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveDocument(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {creationMethod === 'link' && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="h-5 w-5" />
                <span>Web Links</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex space-x-2">
                <Input
                  placeholder="Enter website URL (e.g., https://company.com)"
                  value={linkInput}
                  onChange={(e) => setLinkInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddLink()}
                />
                <Button onClick={handleAddLink} disabled={!linkInput.trim()}>
                  Add Link
                </Button>
              </div>

              {links.length > 0 && (
                <div className="space-y-2">
                  <Label>Added Links ({links.length})</Label>
                  {links.map((link, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Link2 className="h-5 w-5 text-purple-600" />
                        <div>
                          <p className="font-medium">{link.url}</p>
                          {link.title && (
                            <p className="text-sm text-muted-foreground">{link.title}</p>
                          )}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveLink(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      <div className="flex justify-end">
        <Button 
          onClick={handleNext} 
          disabled={
            (creationMethod === 'document' && documents.length === 0) ||
            (creationMethod === 'link' && links.length === 0) ||
            isProcessing
          }
        >
          {isProcessing ? (
            <>
              <Sparkles className="h-4 w-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              Process & Continue
              <ArrowRight className="h-4 w-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  );

  const renderForm = () => (
    <div className="space-y-4">
      {creationMethod !== 'scratch' && extractedData && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Check className="h-5 w-5 text-green-600" />
            <h4 className="font-medium text-green-800">Data Extraction Complete</h4>
          </div>
          <p className="text-sm text-green-700">
            We've pre-filled the form with information extracted from your {creationMethod === 'document' ? 'documents' : 'links'}. 
            Review and modify the details as needed.
          </p>
        </div>
      )}
      
      <OpportunityForm
        mode="create"
        onSubmit={handleFormSubmit}
        onCancel={handleBack}
        initialData={extractedData || undefined}
      />
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle>Create New Opportunity</DialogTitle>
              <DialogDescription>
                {step === 'method' && 'Choose how you want to create your opportunity'}
                {step === 'data' && `Add your ${creationMethod === 'document' ? 'documents' : 'links'}`}
                {step === 'form' && 'Fill in the opportunity details'}
              </DialogDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={handleClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Progress indicator */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Step {step === 'method' ? 1 : step === 'data' ? 2 : 3} of 3</span>
              <span>
                {step === 'method' && 'Select Method'}
                {step === 'data' && 'Add Data Sources'}
                {step === 'form' && 'Create Opportunity'}
              </span>
            </div>
            <Progress 
              value={
                step === 'method' ? 33 : 
                step === 'data' ? 66 : 
                100
              } 
              className="h-2" 
            />
          </div>
        </DialogHeader>

        <div className="mt-6">
          {step === 'method' && renderMethodSelection()}
          {step === 'data' && renderDataCollection()}
          {step === 'form' && renderForm()}
        </div>
      </DialogContent>
    </Dialog>
  );
};