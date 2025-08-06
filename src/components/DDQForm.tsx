import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  Brain, 
  FileText, 
  Save, 
  Send, 
  AlertCircle, 
  CheckCircle2, 
  Clock,
  User,
  Bot,
  Upload,
  Eye,
  Edit3,
  Lightbulb
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DDQFormProps {
  ddqId: string | null;
  opportunityId: string;
  opportunityName: string;
}

interface DDQQuestion {
  id: string;
  section: string;
  subsection?: string;
  question: string;
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'number' | 'file';
  required: boolean;
  options?: string[];
  answer?: any;
  aiSuggested?: boolean;
  confidence?: number;
  sourceDocument?: string;
  lastModified?: Date;
  modifiedBy?: string;
  comments?: string[];
  assignedTo?: string;
}

export const DDQForm: React.FC<DDQFormProps> = ({
  ddqId,
  opportunityId,
  opportunityName
}) => {
  const { toast } = useToast();
  const [selectedSection, setSelectedSection] = useState<string>('legal');
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [enhancingQuestion, setEnhancingQuestion] = useState<string | null>(null);

  // Mock DDQ data - would come from API
  const ddqQuestions: DDQQuestion[] = [
    {
      id: 'legal-001',
      section: 'legal',
      subsection: 'Corporate Structure',
      question: 'What is the legal structure of the target company?',
      type: 'select',
      required: true,
      options: ['Corporation', 'LLC', 'Partnership', 'Other'],
      answer: 'Corporation',
      aiSuggested: true,
      confidence: 0.95,
      sourceDocument: 'Company_Profile.pdf',
      lastModified: new Date(),
      modifiedBy: 'AI Assistant'
    },
    {
      id: 'legal-002',
      section: 'legal',
      subsection: 'Corporate Structure',
      question: 'Provide details about the board composition and governance structure.',
      type: 'textarea',
      required: true,
      answer: 'The company has a 7-member board consisting of 3 independent directors, 2 investor representatives, and 2 founders. The board meets quarterly and has established audit, compensation, and governance committees.',
      lastModified: new Date(),
      modifiedBy: 'john.doe@firm.com'
    },
    {
      id: 'financial-001',
      section: 'financial',
      subsection: 'Revenue & Growth',
      question: 'What was the company\'s revenue for the last three fiscal years?',
      type: 'textarea',
      required: true,
      answer: '',
      assignedTo: 'External - CFO'
    },
    {
      id: 'financial-002',
      section: 'financial',
      subsection: 'Revenue & Growth',
      question: 'Annual recurring revenue (ARR) growth rate',
      type: 'number',
      required: true,
      answer: 45,
      aiSuggested: true,
      confidence: 0.88,
      sourceDocument: 'Financial_Model.xlsx'
    },
    {
      id: 'technical-001',
      section: 'technical',
      subsection: 'Platform & Technology',
      question: 'Describe the core technology platform and architecture.',
      type: 'textarea',
      required: true,
      answer: '',
      assignedTo: 'Technical Team'
    }
  ];

  const sections = [
    { id: 'legal', name: 'Legal & Compliance', icon: FileText },
    { id: 'financial', name: 'Financial Analysis', icon: FileText },
    { id: 'technical', name: 'Technical Assessment', icon: FileText },
    { id: 'commercial', name: 'Commercial Due Diligence', icon: FileText },
    { id: 'esg', name: 'ESG Assessment', icon: FileText }
  ];

  const getSectionQuestions = (sectionId: string) => {
    return ddqQuestions.filter(q => q.section === sectionId);
  };

  const getSectionProgress = (sectionId: string) => {
    const questions = getSectionQuestions(sectionId);
    const answered = questions.filter(q => q.answer !== '' && q.answer !== undefined && q.answer !== null).length;
    return questions.length > 0 ? (answered / questions.length) * 100 : 0;
  };

  const getAnswerStatusIcon = (question: DDQQuestion) => {
    if (question.aiSuggested) {
      return <Bot className="h-4 w-4 text-blue-500" />;
    }
    if (question.answer) {
      return <CheckCircle2 className="h-4 w-4 text-green-500" />;
    }
    if (question.assignedTo) {
      return <User className="h-4 w-4 text-orange-500" />;
    }
    return <Clock className="h-4 w-4 text-gray-400" />;
  };

  const enhanceWithAI = async (questionId: string, currentAnswer: string) => {
    setEnhancingQuestion(questionId);
    try {
      // Simulate AI enhancement
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Answer Enhanced",
        description: "AI has improved the answer quality and structure.",
      });
    } catch (error) {
      toast({
        title: "Enhancement Failed",
        description: "Could not enhance the answer. Please try again.",
        variant: "destructive"
      });
    } finally {
      setEnhancingQuestion(null);
    }
  };

  const renderQuestionInput = (question: DDQQuestion) => {
    const commonProps = {
      disabled: isPreviewMode,
      className: question.aiSuggested ? "border-blue-200 bg-blue-50/50" : ""
    };

    switch (question.type) {
      case 'text':
        return (
          <Input
            {...commonProps}
            value={question.answer || ''}
            placeholder="Enter your answer..."
          />
        );
      case 'textarea':
        return (
          <Textarea
            {...commonProps}
            value={question.answer || ''}
            placeholder="Enter detailed answer..."
            rows={4}
          />
        );
      case 'select':
        return (
          <Select disabled={isPreviewMode} value={question.answer || ''}>
            <SelectTrigger className={commonProps.className}>
              <SelectValue placeholder="Select an option..." />
            </SelectTrigger>
            <SelectContent>
              {question.options?.map(option => (
                <SelectItem key={option} value={option}>{option}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      case 'number':
        return (
          <Input
            {...commonProps}
            type="number"
            value={question.answer || ''}
            placeholder="Enter number..."
          />
        );
      case 'checkbox':
        return (
          <div className="flex items-center space-x-2">
            <Checkbox 
              disabled={isPreviewMode}
              checked={question.answer || false} 
            />
            <span className="text-sm">Yes</span>
          </div>
        );
      case 'file':
        return (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
            <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
          </div>
        );
      default:
        return null;
    }
  };

  if (!ddqId) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No DDQ Selected</h3>
          <p className="text-gray-600">Please select a DDQ from the overview tab to begin.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-[600px]">
      {/* Left Sidebar - Sections */}
      <div className="w-80 border-r bg-gray-50 p-4 overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">DDQ Sections</h3>
          <div className="flex gap-1">
            <Button
              variant={isPreviewMode ? "outline" : "default"}
              size="sm"
              onClick={() => setIsPreviewMode(false)}
            >
              <Edit3 className="h-4 w-4" />
            </Button>
            <Button
              variant={isPreviewMode ? "default" : "outline"}
              size="sm"
              onClick={() => setIsPreviewMode(true)}
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="space-y-2">
          {sections.map(section => {
            const Icon = section.icon;
            const progress = getSectionProgress(section.id);
            const questions = getSectionQuestions(section.id);
            
            return (
              <Card 
                key={section.id}
                className={`cursor-pointer transition-all ${
                  selectedSection === section.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedSection(section.id)}
              >
                <CardContent className="p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="h-4 w-4" />
                    <span className="font-medium text-sm">{section.name}</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>{questions.filter(q => q.answer).length}/{questions.length} completed</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-1" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Separator className="my-4" />
        
        <div className="space-y-2">
          <Button className="w-full" size="sm">
            <Save className="h-4 w-4 mr-2" />
            Save Progress
          </Button>
          <Button variant="outline" className="w-full" size="sm">
            <Send className="h-4 w-4 mr-2" />
            Submit for Review
          </Button>
        </div>
      </div>

      {/* Main Content - Questions */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">
            {sections.find(s => s.id === selectedSection)?.name}
          </h2>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span>
              {getSectionQuestions(selectedSection).filter(q => q.answer).length} of{' '}
              {getSectionQuestions(selectedSection).length} questions answered
            </span>
            <Badge variant="outline">
              {Math.round(getSectionProgress(selectedSection))}% complete
            </Badge>
          </div>
        </div>

        <div className="space-y-6">
          {getSectionQuestions(selectedSection).map(question => (
            <Card key={question.id} className="relative">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    {question.subsection && (
                      <div className="text-sm text-gray-600 mb-1">{question.subsection}</div>
                    )}
                    <CardTitle className="text-base flex items-center gap-2">
                      {question.question}
                      {question.required && <span className="text-red-500">*</span>}
                    </CardTitle>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    {getAnswerStatusIcon(question)}
                    {question.aiSuggested && question.confidence && (
                      <Badge variant="secondary" className="text-xs">
                        {Math.round(question.confidence * 100)}% confidence
                      </Badge>
                    )}
                  </div>
                </div>
                
                {question.assignedTo && (
                  <div className="text-sm text-orange-600 bg-orange-50 px-2 py-1 rounded">
                    Assigned to: {question.assignedTo}
                  </div>
                )}
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3">
                  {renderQuestionInput(question)}
                  
                  {question.answer && (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => enhanceWithAI(question.id, question.answer)}
                        disabled={enhancingQuestion === question.id}
                      >
                        {enhancingQuestion === question.id ? (
                          <Clock className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Brain className="h-4 w-4 mr-2" />
                        )}
                        Enhance with AI
                      </Button>
                      <Button variant="outline" size="sm">
                        <Lightbulb className="h-4 w-4 mr-2" />
                        AI Suggestions
                      </Button>
                    </div>
                  )}
                  
                  {question.aiSuggested && question.sourceDocument && (
                    <div className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      AI-suggested from: {question.sourceDocument}
                    </div>
                  )}
                  
                  {question.lastModified && (
                    <div className="text-xs text-gray-500">
                      Last modified: {question.lastModified.toLocaleString()} by {question.modifiedBy}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};