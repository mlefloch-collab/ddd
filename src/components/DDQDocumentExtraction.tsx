import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Upload, 
  FileText, 
  Brain, 
  CheckCircle2, 
  AlertCircle, 
  Clock,
  Download,
  Eye,
  Trash2,
  RefreshCw
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DDQDocumentExtractionProps {
  ddqId: string | null;
  onExtractComplete: (answers: ExtractedAnswer[]) => void;
}

interface UploadedDocument {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: Date;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  extractionProgress: number;
  extractedAnswers: ExtractedAnswer[];
}

interface ExtractedAnswer {
  questionId: string;
  question: string;
  answer: string;
  confidence: number;
  sourceDocument: string;
  sourcePage?: number;
  sourceSection?: string;
  verified: boolean;
}

export const DDQDocumentExtraction: React.FC<DDQDocumentExtractionProps> = ({
  ddqId,
  onExtractComplete
}) => {
  const { toast } = useToast();
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [extractionInProgress, setExtractionInProgress] = useState(false);

  // Mock extracted answers for demo
  const mockExtractedAnswers: ExtractedAnswer[] = [
    {
      questionId: 'legal-001',
      question: 'What is the legal structure of the target company?',
      answer: 'Corporation incorporated in Delaware',
      confidence: 0.95,
      sourceDocument: 'Company_Profile.pdf',
      sourcePage: 2,
      sourceSection: 'Corporate Information',
      verified: false
    },
    {
      questionId: 'financial-002',
      question: 'Annual recurring revenue (ARR) growth rate',
      answer: '45% year-over-year growth in ARR from $12M to $17.4M',
      confidence: 0.88,
      sourceDocument: 'Financial_Model.xlsx',
      sourceSection: 'Revenue Summary',
      verified: false
    },
    {
      questionId: 'technical-001',
      question: 'Describe the core technology platform and architecture',
      answer: 'Cloud-native microservices architecture built on AWS, using React frontend with Node.js backend. Implements GraphQL API layer with PostgreSQL database.',
      confidence: 0.76,
      sourceDocument: 'Technical_Overview.pdf',
      sourcePage: 5,
      sourceSection: 'System Architecture',
      verified: false
    }
  ];

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFileUpload(files);
  }, []);

  const handleFileUpload = (files: File[]) => {
    files.forEach(file => {
      const newDoc: UploadedDocument = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.type,
        size: file.size,
        uploadedAt: new Date(),
        status: 'uploading',
        extractionProgress: 0,
        extractedAnswers: []
      };

      setDocuments(prev => [...prev, newDoc]);

      // Simulate upload and processing
      setTimeout(() => {
        setDocuments(prev => 
          prev.map(doc => 
            doc.id === newDoc.id 
              ? { ...doc, status: 'processing', extractionProgress: 10 }
              : doc
          )
        );

        // Simulate AI extraction progress
        const progressInterval = setInterval(() => {
          setDocuments(prev => 
            prev.map(doc => {
              if (doc.id === newDoc.id && doc.status === 'processing') {
                const newProgress = Math.min(doc.extractionProgress + 15, 100);
                if (newProgress === 100) {
                  clearInterval(progressInterval);
                  return {
                    ...doc,
                    status: 'completed',
                    extractionProgress: 100,
                    extractedAnswers: mockExtractedAnswers.filter(() => Math.random() > 0.5)
                  };
                }
                return { ...doc, extractionProgress: newProgress };
              }
              return doc;
            })
          );
        }, 800);
      }, 1000);
    });

    toast({
      title: "Documents Uploaded",
      description: `Uploaded ${files.length} document(s) for AI analysis.`
    });
  };

  const startBulkExtraction = async () => {
    setExtractionInProgress(true);
    
    try {
      // Simulate AI extraction across all documents
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const allExtractedAnswers = documents.flatMap(doc => doc.extractedAnswers);
      onExtractComplete(allExtractedAnswers);
      
      toast({
        title: "Extraction Complete",
        description: `Successfully extracted ${allExtractedAnswers.length} answers from uploaded documents.`
      });
    } catch (error) {
      toast({
        title: "Extraction Failed",
        description: "AI analysis encountered an error. Please try again.",
        variant: "destructive"
      });
    } finally {
      setExtractionInProgress(false);
    }
  };

  const verifyAnswer = (documentId: string, answerId: string) => {
    setDocuments(prev =>
      prev.map(doc =>
        doc.id === documentId
          ? {
              ...doc,
              extractedAnswers: doc.extractedAnswers.map(answer =>
                answer.questionId === answerId
                  ? { ...answer, verified: true }
                  : answer
              )
            }
          : doc
      )
    );
  };

  const removeDocument = (documentId: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== documentId));
    toast({
      title: "Document Removed",
      description: "Document and its extracted answers have been removed."
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'processing': return <RefreshCw className="h-4 w-4 text-blue-500 animate-spin" />;
      case 'error': return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const formatFileSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Document Upload & AI Extraction
          </CardTitle>
          <CardDescription>
            Upload pitch decks, financial models, and company documents for automatic DDQ answer extraction
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              isDragging 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
          >
            <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium mb-2">Upload Documents</h3>
            <p className="text-gray-600 mb-4">
              Drag and drop files here, or click to browse
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Supported formats: PDF, Excel, Word, PowerPoint (Max 50MB each)
            </p>
            <input
              type="file"
              multiple
              accept=".pdf,.xlsx,.xls,.docx,.doc,.pptx,.ppt"
              onChange={(e) => e.target.files && handleFileUpload(Array.from(e.target.files))}
              className="hidden"
              id="file-upload"
            />
            <Button asChild>
              <label htmlFor="file-upload" className="cursor-pointer">
                Browse Files
              </label>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Documents */}
      {documents.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Uploaded Documents ({documents.length})</CardTitle>
                <CardDescription>
                  AI analysis progress and extracted answers
                </CardDescription>
              </div>
              <Button 
                onClick={startBulkExtraction}
                disabled={extractionInProgress || documents.every(d => d.status !== 'completed')}
              >
                <Brain className="h-4 w-4 mr-2" />
                {extractionInProgress ? 'Extracting...' : 'Extract All Answers'}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {documents.map(document => (
                <div key={document.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(document.status)}
                      <div>
                        <div className="font-medium">{document.name}</div>
                        <div className="text-sm text-gray-600">
                          {formatFileSize(document.size)} • {document.uploadedAt.toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={document.status === 'completed' ? 'default' : 'secondary'}>
                        {document.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => removeDocument(document.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {document.status === 'processing' && (
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>AI Analysis Progress</span>
                        <span>{document.extractionProgress}%</span>
                      </div>
                      <Progress value={document.extractionProgress} className="h-2" />
                    </div>
                  )}

                  {document.extractedAnswers.length > 0 && (
                    <div>
                      <Separator className="mb-3" />
                      <div className="text-sm font-medium mb-2">
                        Extracted Answers ({document.extractedAnswers.length})
                      </div>
                      <div className="space-y-2">
                        {document.extractedAnswers.map(answer => (
                          <div key={answer.questionId} className="bg-gray-50 rounded p-3">
                            <div className="flex justify-between items-start mb-2">
                              <div className="text-sm font-medium text-gray-700">
                                {answer.question}
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs">
                                  {Math.round(answer.confidence * 100)}% confidence
                                </Badge>
                                {!answer.verified && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => verifyAnswer(document.id, answer.questionId)}
                                  >
                                    <CheckCircle2 className="h-4 w-4" />
                                  </Button>
                                )}
                                {answer.verified && (
                                  <Badge className="text-xs bg-green-100 text-green-800">
                                    Verified
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="text-sm text-gray-900 mb-2">{answer.answer}</div>
                            <div className="text-xs text-gray-500">
                              Source: {answer.sourceSection}
                              {answer.sourcePage && ` (Page ${answer.sourcePage})`}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* AI Enhancement Suggestions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">AI Enhancement Options</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="h-auto p-4 text-left flex-col items-start">
              <div className="font-medium mb-1">Auto-fill Empty Questions</div>
              <div className="text-sm text-gray-600">
                Use uploaded documents to suggest answers for unanswered questions
              </div>
            </Button>
            <Button variant="outline" className="h-auto p-4 text-left flex-col items-start">
              <div className="font-medium mb-1">Improve Answer Quality</div>
              <div className="text-sm text-gray-600">
                Enhance existing answers with more detailed information from documents
              </div>
            </Button>
            <Button variant="outline" className="h-auto p-4 text-left flex-col items-start">
              <div className="font-medium mb-1">Cross-reference Validation</div>
              <div className="text-sm text-gray-600">
                Verify answer consistency across multiple documents
              </div>
            </Button>
            <Button variant="outline" className="h-auto p-4 text-left flex-col items-start">
              <div className="font-medium mb-1">Generate Missing Sections</div>
              <div className="text-sm text-gray-600">
                Identify and suggest additional DDQ sections based on document content
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};