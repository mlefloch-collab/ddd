import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { 
  FileText, 
  Upload, 
  Download, 
  Eye, 
  Search, 
  Filter,
  Plus,
  Calendar,
  User,
  Building,
  Tag,
  Sparkles,
  MessageSquare,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  FileImage,
  FileSpreadsheet,
  Share,
  Archive,
  Star,
  Shield
} from 'lucide-react';
import { toast } from 'sonner';

interface Document {
  id: string;
  name: string;
  type: 'Investment Memo' | 'Pitch Deck' | 'Financial Model' | 'Due Diligence' | 'Legal Document' | 'Meeting Minutes' | 'Research Report' | 'Other';
  format: 'PDF' | 'DOCX' | 'XLSX' | 'PPTX' | 'TXT';
  size: string;
  uploadedBy: string;
  uploadDate: string;
  opportunityId: string;
  opportunityName: string;
  status: 'Draft' | 'Under Review' | 'Approved' | 'Rejected' | 'Final';
  tags: string[];
  version: string;
  approvalFlow?: boolean;
  generatedByAI?: boolean;
}

interface InvestmentMemoTemplate {
  id: string;
  name: string;
  description: string;
  sections: string[];
  aiSections: string[];
  isDefault: boolean;
}

export const DocumentManagementEnhanced = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [opportunityFilter, setOpportunityFilter] = useState('all');
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);
  const [activeTab, setActiveTab] = useState('documents');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [generationProgress, setGenerationProgress] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  // Mock data
  const documents: Document[] = [
    {
      id: 'DOC001',
      name: 'TechFlow Investment Memo',
      type: 'Investment Memo',
      format: 'PDF',
      size: '2.4 MB',
      uploadedBy: 'Sarah Chen',
      uploadDate: '2024-01-15',
      opportunityId: 'OP-2025-001',
      opportunityName: 'TechFlow Solutions Series B',
      status: 'Under Review',
      tags: ['SaaS', 'Enterprise', 'Series B'],
      version: 'v2.1',
      approvalFlow: true,
      generatedByAI: true
    },
    {
      id: 'DOC002',
      name: 'GreenTech Financial Model',
      type: 'Financial Model',
      format: 'XLSX',
      size: '5.2 MB',
      uploadedBy: 'Mike Johnson',
      uploadDate: '2024-01-14',
      opportunityId: 'OP-2025-002',
      opportunityName: 'GreenTech Innovations Series A',
      status: 'Approved',
      tags: ['CleanTech', 'Series A', 'Model'],
      version: 'v1.3'
    },
    {
      id: 'DOC003',
      name: 'Q4 IC Meeting Minutes',
      type: 'Meeting Minutes',
      format: 'DOCX',
      size: '1.1 MB',
      uploadedBy: 'Lisa Wang',
      uploadDate: '2024-01-10',
      opportunityId: 'OP-2025-001',
      opportunityName: 'TechFlow Solutions Series B',
      status: 'Final',
      tags: ['IC', 'Q4', 'Decision'],
      version: 'v1.0'
    }
  ];

  const memoTemplates: InvestmentMemoTemplate[] = [
    {
      id: 'TEMPLATE001',
      name: 'Standard Investment Memo',
      description: 'Comprehensive template for all investment opportunities',
      sections: ['Executive Summary', 'Company Overview', 'Market Analysis', 'Financial Review', 'Investment Thesis', 'Risk Assessment', 'Recommendation'],
      aiSections: ['Executive Summary', 'Market Analysis', 'Investment Thesis', 'Risk Assessment'],
      isDefault: true
    },
    {
      id: 'TEMPLATE002',
      name: 'Early Stage Template',
      description: 'Optimized for seed and Series A investments',
      sections: ['Executive Summary', 'Founder Background', 'Market Opportunity', 'Product Analysis', 'Go-to-Market Strategy', 'Financial Projections', 'Investment Rationale'],
      aiSections: ['Executive Summary', 'Market Opportunity', 'Investment Rationale'],
      isDefault: false
    },
    {
      id: 'TEMPLATE003',
      name: 'Growth Stage Template',
      description: 'Designed for Series B+ growth investments',
      sections: ['Executive Summary', 'Business Model', 'Market Position', 'Competitive Analysis', 'Unit Economics', 'Growth Strategy', 'Exit Strategy', 'Recommendation'],
      aiSections: ['Executive Summary', 'Competitive Analysis', 'Growth Strategy', 'Exit Strategy'],
      isDefault: false
    }
  ];

  const opportunities = [
    { id: 'OP-2025-001', name: 'TechFlow Solutions Series B' },
    { id: 'OP-2025-002', name: 'GreenTech Innovations Series A' },
    { id: 'OP-2025-003', name: 'HealthTech Ventures Seed' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft': return 'bg-gray-100 text-gray-800';
      case 'Under Review': return 'bg-yellow-100 text-yellow-800';
      case 'Approved': return 'bg-green-100 text-green-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      case 'Final': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getFileIcon = (format: string) => {
    switch (format) {
      case 'PDF': return <FileText className="h-4 w-4 text-red-500" />;
      case 'DOCX': return <FileText className="h-4 w-4 text-blue-500" />;
      case 'XLSX': return <FileSpreadsheet className="h-4 w-4 text-green-500" />;
      case 'PPTX': return <FileImage className="h-4 w-4 text-orange-500" />;
      default: return <FileText className="h-4 w-4 text-gray-500" />;
    }
  };

  const handleGenerateMemo = async () => {
    if (!selectedTemplate) {
      toast.error('Please select a template');
      return;
    }

    setIsGenerating(true);
    setGenerationProgress(0);

    // Simulate generation progress
    const progressSteps = [10, 25, 45, 65, 85, 100];
    for (const step of progressSteps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setGenerationProgress(step);
    }

    toast.success('Investment memo generated successfully!');
    setIsGenerating(false);
    setShowGenerateDialog(false);
    setGenerationProgress(0);
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.opportunityName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || doc.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
    const matchesOpportunity = opportunityFilter === 'all' || doc.opportunityId === opportunityFilter;
    
    return matchesSearch && matchesType && matchesStatus && matchesOpportunity;
  });

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Document Management</h1>
          <p className="text-muted-foreground">Manage investment documents, memos, and templates</p>
        </div>
        <div className="flex gap-2">

          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Upload Document
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="templates">Memo Templates</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search documents..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Document Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Investment Memo">Investment Memo</SelectItem>
                    <SelectItem value="Financial Model">Financial Model</SelectItem>
                    <SelectItem value="Meeting Minutes">Meeting Minutes</SelectItem>
                    <SelectItem value="Due Diligence">Due Diligence</SelectItem>
                    <SelectItem value="Legal Document">Legal Document</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Under Review">Under Review</SelectItem>
                    <SelectItem value="Approved">Approved</SelectItem>
                    <SelectItem value="Final">Final</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={opportunityFilter} onValueChange={setOpportunityFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Opportunity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Opportunities</SelectItem>
                    {opportunities.map(opp => (
                      <SelectItem key={opp.id} value={opp.id}>
                        {opp.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Document Categories */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { type: 'Investment Memo', count: 12, icon: FileText, color: 'text-blue-500' },
              { type: 'Financial Model', count: 8, icon: FileSpreadsheet, color: 'text-green-500' },
              { type: 'Meeting Minutes', count: 15, icon: MessageSquare, color: 'text-purple-500' },
              { type: 'Due Diligence', count: 6, icon: Shield, color: 'text-orange-500' }
            ].map((category) => (
              <Card key={category.type} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{category.type}</p>
                      <p className="text-2xl font-bold">{category.count}</p>
                    </div>
                    <category.icon className={`h-8 w-8 ${category.color}`} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Documents List */}
          <div className="space-y-4">
            {filteredDocuments.map((doc) => (
              <Card key={doc.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {getFileIcon(doc.format)}
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{doc.name}</h3>
                          {doc.generatedByAI && (
                            <Badge variant="secondary" className="text-purple-600">
                              <Sparkles className="h-3 w-3 mr-1" />
                              AI Generated
                            </Badge>
                          )}
                          {doc.approvalFlow && (
                            <Badge variant="outline" className="text-orange-600">
                              <Clock className="h-3 w-3 mr-1" />
                              Approval Flow
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span>{doc.type}</span>
                          <span>•</span>
                          <span>{doc.format}</span>
                          <span>•</span>
                          <span>{doc.size}</span>
                          <span>•</span>
                          <span>v{doc.version}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {doc.uploadedBy}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {doc.uploadDate}
                          </span>
                          <span className="flex items-center gap-1">
                            <Building className="h-3 w-3" />
                            {doc.opportunityName}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge className={getStatusColor(doc.status)}>
                            {doc.status}
                          </Badge>
                          <div className="flex gap-1">
                            {doc.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                      <Button size="sm" variant="outline">
                        <Share className="h-4 w-4 mr-1" />
                        Share
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Investment Memo Templates</h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Template
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {memoTemplates.map((template) => (
              <Card key={template.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{template.name}</CardTitle>
                    {template.isDefault && (
                      <Badge variant="secondary">
                        <Star className="h-3 w-3 mr-1" />
                        Default
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{template.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Sections ({template.sections.length})</Label>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {template.sections.slice(0, 3).map((section) => (
                          <Badge key={section} variant="outline" className="text-xs">
                            {section}
                          </Badge>
                        ))}
                        {template.sections.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{template.sections.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">AI Sections ({template.aiSections.length})</Label>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {template.aiSections.slice(0, 2).map((section) => (
                          <Badge key={section} variant="outline" className="text-xs text-green-600">
                            <Sparkles className="h-2 w-2 mr-1" />
                            {section}
                          </Badge>
                        ))}
                        {template.aiSections.length > 2 && (
                          <Badge variant="outline" className="text-xs text-green-600">
                            +{template.aiSections.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        Edit
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        Clone
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Document Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Total Documents</span>
                    <span className="font-bold">247</span>
                  </div>
                  <div className="flex justify-between">
                    <span>AI Generated</span>
                    <span className="font-bold text-purple-600">89</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Under Review</span>
                    <span className="font-bold text-yellow-600">15</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Approved This Month</span>
                    <span className="font-bold text-green-600">42</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Template Usage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {memoTemplates.map((template) => (
                    <div key={template.id} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>{template.name}</span>
                        <span>67%</span>
                      </div>
                      <Progress value={67} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { action: 'Generated memo', doc: 'TechFlow Investment Memo', time: '2 hours ago' },
                    { action: 'Approved document', doc: 'GreenTech Financial Model', time: '4 hours ago' },
                    { action: 'Created template', doc: 'Early Stage Template', time: '1 day ago' }
                  ].map((activity, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <div>
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-muted-foreground">{activity.doc}</p>
                      </div>
                      <span className="text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};