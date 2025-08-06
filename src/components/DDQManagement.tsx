import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  FileText, 
  Users, 
  Download, 
  Share2, 
  Eye, 
  Edit3,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  Settings,
  Upload,
  Brain,
  MessageSquare
} from "lucide-react";
import { DDQForm } from "./DDQForm";
import { DDQTemplateManager } from "./DDQTemplateManager";
import { DDQCollaboration } from "./DDQCollaboration";
import { DDQDocumentExtraction } from "./DDQDocumentExtraction";

interface DDQManagementProps {
  opportunityId: string;
  opportunityName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface DDQInstance {
  id: string;
  templateId: string;
  templateName: string;
  status: 'draft' | 'in_progress' | 'review' | 'completed';
  version: string;
  createdAt: Date;
  updatedAt: Date;
  completionPercentage: number;
  sections: DDQSection[];
  assignedTo: string[];
  collaborators: DDQCollaborator[];
}

interface DDQSection {
  id: string;
  name: string;
  description?: string;
  completionPercentage: number;
  questionsTotal: number;
  questionsAnswered: number;
  assignedTo?: string;
  priority: 'high' | 'medium' | 'low';
}

interface DDQCollaborator {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'invited' | 'active' | 'completed';
  sectionsAssigned: string[];
}

export const DDQManagement: React.FC<DDQManagementProps> = ({
  opportunityId,
  opportunityName,
  open,
  onOpenChange
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDDQ, setSelectedDDQ] = useState<string | null>(null);
  const [showTemplateManager, setShowTemplateManager] = useState(false);
  const [showDocumentExtraction, setShowDocumentExtraction] = useState(false);

  // Mock data - would come from API
  const ddqInstances: DDQInstance[] = [
    {
      id: 'ddq-001',
      templateId: 'tpl-001',
      templateName: 'Healthcare Technology DDQ',
      status: 'in_progress',
      version: '1.2',
      createdAt: new Date('2025-01-15'),
      updatedAt: new Date('2025-01-18'),
      completionPercentage: 65,
      sections: [
        {
          id: 'legal',
          name: 'Legal & Compliance',
          completionPercentage: 85,
          questionsTotal: 24,
          questionsAnswered: 20,
          assignedTo: 'Legal Team',
          priority: 'high'
        },
        {
          id: 'financial',
          name: 'Financial Analysis',
          completionPercentage: 70,
          questionsTotal: 18,
          questionsAnswered: 13,
          assignedTo: 'Finance Team',
          priority: 'high'
        },
        {
          id: 'technical',
          name: 'Technical Assessment',
          completionPercentage: 45,
          questionsTotal: 15,
          questionsAnswered: 7,
          assignedTo: 'Technical Team',
          priority: 'medium'
        }
      ],
      assignedTo: ['john.doe@firm.com', 'jane.smith@firm.com'],
      collaborators: [
        {
          id: 'collab-1',
          name: 'Company CFO',
          email: 'cfo@targetcompany.com',
          role: 'External - Finance',
          status: 'active',
          sectionsAssigned: ['financial']
        },
        {
          id: 'collab-2',
          name: 'Company Legal Counsel',
          email: 'legal@targetcompany.com',
          role: 'External - Legal',
          status: 'invited',
          sectionsAssigned: ['legal']
        }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'review': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="h-4 w-4" />;
      case 'in_progress': return <Clock className="h-4 w-4" />;
      case 'review': return <AlertCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Due Diligence Questionnaires - {opportunityName}
            </DialogTitle>
          </DialogHeader>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="form">DDQ Form</TabsTrigger>
              <TabsTrigger value="collaboration">Collaboration</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">DDQ Instances</h3>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setShowTemplateManager(true)}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Manage Templates
                  </Button>
                  <Button onClick={() => {/* Create new DDQ */}}>
                    <Plus className="h-4 w-4 mr-2" />
                    New DDQ
                  </Button>
                </div>
              </div>

              <div className="grid gap-4">
                {ddqInstances.map((ddq) => (
                  <Card key={ddq.id} className="cursor-pointer hover:shadow-md transition-shadow"
                        onClick={() => {
                          setSelectedDDQ(ddq.id);
                          setActiveTab('form');
                        }}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            {getStatusIcon(ddq.status)}
                            {ddq.templateName}
                            <Badge variant="outline">v{ddq.version}</Badge>
                          </CardTitle>
                          <CardDescription>
                            Created {ddq.createdAt.toLocaleDateString()} • 
                            Last updated {ddq.updatedAt.toLocaleDateString()}
                          </CardDescription>
                        </div>
                        <Badge className={getStatusColor(ddq.status)}>
                          {ddq.status.replace('_', ' ')}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Overall Progress</span>
                            <span>{ddq.completionPercentage}%</span>
                          </div>
                          <Progress value={ddq.completionPercentage} className="h-2" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {ddq.sections.map((section) => (
                            <div key={section.id} className="p-3 border rounded-lg">
                              <div className="flex justify-between items-center mb-2">
                                <h4 className="font-medium text-sm">{section.name}</h4>
                                <Badge 
                                  variant={section.priority === 'high' ? 'destructive' : 
                                          section.priority === 'medium' ? 'default' : 'secondary'}
                                  className="text-xs"
                                >
                                  {section.priority}
                                </Badge>
                              </div>
                              <div className="text-xs text-muted-foreground mb-2">
                                {section.questionsAnswered}/{section.questionsTotal} answered
                              </div>
                              <Progress value={section.completionPercentage} className="h-1" />
                              {section.assignedTo && (
                                <div className="text-xs text-muted-foreground mt-1">
                                  Assigned to: {section.assignedTo}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {ddq.collaborators.length} collaborators
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageSquare className="h-4 w-4" />
                              {ddq.sections.reduce((acc, section) => acc + section.questionsTotal, 0)} questions
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-1" />
                              Preview
                            </Button>
                            <Button variant="outline" size="sm">
                              <Share2 className="h-4 w-4 mr-1" />
                              Share
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4 mr-1" />
                              Export
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="form">
              <DDQForm 
                ddqId={selectedDDQ}
                opportunityId={opportunityId}
                opportunityName={opportunityName}
              />
            </TabsContent>

            <TabsContent value="collaboration">
              <DDQCollaboration 
                ddqId={selectedDDQ}
                collaborators={ddqInstances.find(d => d.id === selectedDDQ)?.collaborators || []}
              />
            </TabsContent>

            <TabsContent value="documents">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Document Analysis</h3>
                <Button onClick={() => setShowDocumentExtraction(true)}>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Documents
                </Button>
              </div>
              <DDQDocumentExtraction 
                ddqId={selectedDDQ}
                onExtractComplete={(answers) => {
                  console.log('Extracted answers:', answers);
                }}
              />
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      <DDQTemplateManager
        open={showTemplateManager}
        onOpenChange={setShowTemplateManager}
      />

      <Dialog open={showDocumentExtraction} onOpenChange={setShowDocumentExtraction}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Upload Documents for AI Analysis</DialogTitle>
          </DialogHeader>
          <DDQDocumentExtraction 
            ddqId={selectedDDQ}
            onExtractComplete={(answers) => {
              console.log('Extracted answers:', answers);
              setShowDocumentExtraction(false);
            }}
          />
        </DialogContent>
      </Dialog>
    </>
  );
};