import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { OpportunityForm } from '@/components/OpportunityForm';
import { PrescreeningReportEditor } from '@/components/PrescreeningReportEditor';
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
  Check,
  Cloud
} from 'lucide-react';

interface OpportunityCreationWizardProps {
  onSubmit: (data: OpportunityFormData) => Promise<void>;
  onCancel?: () => void;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

type CreationMethod = 'scratch' | 'data-sources';

interface DocumentUpload {
  file: File;
  name: string;
  size: string;
  type: string;
  source: 'computer' | 'google-drive';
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
  const [step, setStep] = useState<'method' | 'data' | 'prescreening' | 'form'>('method');
  const [creationMethod, setCreationMethod] = useState<CreationMethod | null>(null);
  const [documents, setDocuments] = useState<DocumentUpload[]>([]);
  const [links, setLinks] = useState<WebLink[]>([]);
  const [linkInput, setLinkInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState<Partial<OpportunityFormData> | null>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, source: 'computer' | 'google-drive' = 'computer') => {
    const files = Array.from(event.target.files || []);
    const newDocuments = files.map(file => ({
      file,
      name: file.name,
      size: formatFileSize(file.size),
      type: file.type,
      source
    }));
    setDocuments(prev => [...prev, ...newDocuments]);
  };

  const handleGoogleDriveUpload = () => {
    // Mock Google Drive integration
    toast({
      title: "Google Drive Integration",
      description: "Google Drive integration would be implemented here.",
    });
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
      
      // Mock extracted data based on available data sources
      let mockData: Partial<OpportunityFormData> = {};
      let suggestedTargets: string[] = [];
      
      if (documents.length > 0 || links.length > 0) {
        // AI suggests targets based on data analysis
        suggestedTargets = ['IT-2025-001', 'IT-2025-005']; // Mock AI suggestions
        
        mockData = {
          opportunityName: 'AI-Extracted Investment Opportunity',
          assetClass: 'Growth Equity',
          geography: [{ region: 'North America', percentage: 100 }],
          fundSize: 500000000,
          opportunityDescription: `Investment opportunity extracted from ${documents.length} documents and ${links.length} web sources.`,
          sector: 'Technology',
          dealStatus: 'Pre-Screening',
          investmentTargets: suggestedTargets
        };
      }
      
      setExtractedData(mockData);
      
      toast({
        title: "Data Processing Complete",
        description: `Successfully extracted information from ${documents.length} documents and ${links.length} links. ${suggestedTargets.length > 0 ? `Suggested ${suggestedTargets.length} matching investment targets.` : ''}`,
      });
      
      setStep('prescreening');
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
      setStep(creationMethod === 'scratch' ? 'method' : 'prescreening');
    } else if (step === 'prescreening') {
      setStep('data');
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
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
          onClick={() => handleMethodSelect('data-sources')}
        >
          <CardHeader className="text-center">
            <div className="flex justify-center space-x-2 mb-2">
              <Upload className="h-6 w-6 text-green-600" />
              <Link2 className="h-6 w-6 text-purple-600" />
            </div>
            <CardTitle className="text-lg">Use Data Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground text-center">
              Upload documents and add web links to automatically extract and populate opportunity information.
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
          <h3 className="text-xl font-semibold">Add Data Sources</h3>
          <p className="text-muted-foreground">Upload documents and add web links to extract opportunity information</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Document Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FolderOpen className="h-5 w-5" />
              <span>Document Upload</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Computer Upload */}
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
              <div className="space-y-2">
                <p className="font-medium">Upload from Computer</p>
                <p className="text-xs text-muted-foreground">
                  PDF, DOCX, PPTX files up to 10MB each
                </p>
              </div>
              <Input
                type="file"
                multiple
                accept=".pdf,.docx,.pptx"
                onChange={(e) => handleFileUpload(e, 'computer')}
                className="mt-3"
              />
            </div>

            <Separator />

            {/* Google Drive Upload */}
            <div className="border-2 border-dashed border-blue-200 rounded-lg p-6 text-center">
              <Cloud className="h-8 w-8 mx-auto text-blue-600 mb-2" />
              <div className="space-y-2">
                <p className="font-medium">Upload from Google Drive</p>
                <p className="text-xs text-muted-foreground">
                  Select files from your Google Drive
                </p>
              </div>
              <Input
                type="file"
                multiple
                accept=".pdf,.docx,.pptx"
                onChange={(e) => handleFileUpload(e, 'google-drive')}
                className="mt-3"
              />
            </div>

            {documents.length > 0 && (
              <div className="space-y-2">
                <Label>Uploaded Documents ({documents.length})</Label>
                <div className="max-h-40 overflow-y-auto space-y-2">
                  {documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded-lg">
                      <div className="flex items-center space-x-2">
                        {doc.source === 'google-drive' ? (
                          <Cloud className="h-4 w-4 text-blue-600" />
                        ) : (
                          <FileText className="h-4 w-4 text-blue-600" />
                        )}
                        <div>
                          <p className="text-sm font-medium">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">{doc.size}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveDocument(index)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Web Links Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Globe className="h-5 w-5" />
              <span>Web Links</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex space-x-2">
                <Input
                  placeholder="Enter website URL (e.g., https://company.com)"
                  value={linkInput}
                  onChange={(e) => setLinkInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddLink()}
                />
                <Button onClick={handleAddLink} disabled={!linkInput.trim()}>
                  Add
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Add company websites, pitch decks, news articles, or any relevant web content
              </p>
            </div>

            {links.length > 0 && (
              <div className="space-y-2">
                <Label>Added Links ({links.length})</Label>
                <div className="max-h-40 overflow-y-auto space-y-2">
                  {links.map((link, index) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Link2 className="h-4 w-4 text-purple-600" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{link.url}</p>
                          {link.title && (
                            <p className="text-xs text-muted-foreground truncate">{link.title}</p>
                          )}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveLink(index)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button 
          onClick={handleNext} 
          disabled={
            (documents.length === 0 && links.length === 0) ||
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

  const renderPrescreeningReport = () => (
    <PrescreeningReportEditor
      initialData={extractedData || {}}
      onSave={async (data) => {
        setExtractedData(data);
        toast({
          title: "Prescreening Report Saved",
          description: "Your changes have been saved.",
        });
      }}
      onCancel={handleBack}
      onCreateOpportunity={async (data) => {
        await handleFormSubmit(data);
      }}
    />
  );

  const renderForm = () => (
    <div className="space-y-4">
      {creationMethod !== 'scratch' && extractedData && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Check className="h-5 w-5 text-green-600" />
            <h4 className="font-medium text-green-800">Data Extraction Complete</h4>
          </div>
          <p className="text-sm text-green-700 mb-3">
            We've pre-filled the form with information extracted from your data sources. 
            Review and modify the details as needed.
          </p>
        </div>
      )}
      
      <OpportunityForm
        mode="create"
        onSubmit={handleFormSubmit}
        onCancel={handleBack}
        onBack={handleBack}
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
                {step === 'data' && 'Add your data sources'}
                {step === 'prescreening' && 'Review and edit the generated prescreening report'}
                {step === 'form' && 'Fill in the opportunity details'}
              </DialogDescription>
            </div>
          </div>
          
          {/* Progress indicator */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Step {step === 'method' ? 1 : step === 'data' ? 2 : step === 'prescreening' ? 3 : 4} of 4</span>
              <span>
                {step === 'method' && 'Select Method'}
                {step === 'data' && 'Add Data Sources'}
                {step === 'prescreening' && 'Review Prescreening Report'}
                {step === 'form' && 'Create Opportunity'}
              </span>
            </div>
            <Progress 
              value={
                step === 'method' ? 25 : 
                step === 'data' ? 50 : 
                step === 'prescreening' ? 75 :
                100
              } 
              className="h-2" 
            />
          </div>
        </DialogHeader>

        <div className="mt-6">
          {step === 'method' && renderMethodSelection()}
          {step === 'data' && renderDataCollection()}
          {step === 'prescreening' && renderPrescreeningReport()}
          {step === 'form' && renderForm()}
        </div>
      </DialogContent>
    </Dialog>
  );
};