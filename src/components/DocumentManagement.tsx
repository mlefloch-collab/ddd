
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  FileText, 
  Upload, 
  Search, 
  Filter,
  Download,
  Eye,
  Calendar,
  User,
  Folder
} from 'lucide-react';

export const DocumentManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const documents = [
    {
      id: 'DOC-001',
      name: 'TechCorp Investment Memo v2.1',
      type: 'Investment Memo',
      format: 'PDF',
      size: '2.4 MB',
      uploadedBy: 'Sarah Chen',
      uploadDate: '2024-01-20',
      opportunity: 'OP-2024-001',
      status: 'Final',
      tags: ['Healthcare', 'SaaS', 'Growth']
    },
    {
      id: 'DOC-002',
      name: 'Financial Model - TechCorp',
      type: 'Financial Model',
      format: 'XLSX',
      size: '1.8 MB',
      uploadedBy: 'Mike Johnson',
      uploadDate: '2024-01-19',
      opportunity: 'OP-2024-001',
      status: 'Draft',
      tags: ['Financial', 'Model', 'Analysis']
    },
    {
      id: 'DOC-003',
      name: 'Due Diligence Questionnaire',
      type: 'DDQ',
      format: 'PDF',
      size: '3.2 MB',
      uploadedBy: 'Lisa Wang',
      uploadDate: '2024-01-18',
      opportunity: 'OP-2024-002',
      status: 'In Review',
      tags: ['Due Diligence', 'Questionnaire']
    },
    {
      id: 'DOC-004',
      name: 'Legal Due Diligence Report',
      type: 'Legal DD',
      format: 'PDF',
      size: '5.1 MB',
      uploadedBy: 'David Kim',
      uploadDate: '2024-01-17',
      opportunity: 'OP-2024-003',
      status: 'Final',
      tags: ['Legal', 'Due Diligence', 'Report']
    },
    {
      id: 'DOC-005',
      name: 'IC Presentation - Healthcare REIT',
      type: 'IC Document',
      format: 'PPTX',
      size: '4.3 MB',
      uploadedBy: 'Emma Rodriguez',
      uploadDate: '2024-01-16',
      opportunity: 'OP-2024-003',
      status: 'Final',
      tags: ['IC', 'Presentation', 'Real Estate']
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft': return 'bg-yellow-100 text-yellow-800';
      case 'In Review': return 'bg-blue-100 text-blue-800';
      case 'Final': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getFileIcon = (format: string) => {
    switch (format) {
      case 'PDF': return '📄';
      case 'XLSX': return '📊';
      case 'PPTX': return '📋';
      default: return '📄';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Document Management</h1>
        <Button>
          <Upload className="h-4 w-4 mr-2" />
          Upload Document
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
              <Input
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Document Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="investment-memo">Investment Memo</SelectItem>
                <SelectItem value="financial-model">Financial Model</SelectItem>
                <SelectItem value="ddq">DDQ</SelectItem>
                <SelectItem value="legal-dd">Legal DD</SelectItem>
                <SelectItem value="ic-document">IC Document</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Opportunity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Opportunities</SelectItem>
                <SelectItem value="op-2024-001">TechCorp Acquisition</SelectItem>
                <SelectItem value="op-2024-002">Green Energy Fund</SelectItem>
                <SelectItem value="op-2024-003">Healthcare REIT</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Advanced Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Document Categories */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { name: 'Investment Memos', count: 12, icon: FileText },
          { name: 'Financial Models', count: 8, icon: FileText },
          { name: 'DDQ Documents', count: 15, icon: FileText },
          { name: 'Legal DD', count: 6, icon: FileText },
          { name: 'IC Documents', count: 9, icon: FileText }
        ].map((category, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <category.icon className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <div className="font-medium">{category.name}</div>
              <div className="text-sm text-slate-600">{category.count} files</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Documents List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Folder className="h-5 w-5 mr-2" />
            Documents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {documents.map((doc) => (
              <div key={doc.id} className="border rounded-lg p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="text-2xl">{getFileIcon(doc.format)}</div>
                    <div className="flex-1">
                      <h3 className="font-medium text-slate-900 mb-1">{doc.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-slate-600 mb-2">
                        <span>{doc.type}</span>
                        <span>•</span>
                        <span>{doc.format}</span>
                        <span>•</span>
                        <span>{doc.size}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-slate-500">
                        <div className="flex items-center space-x-1">
                          <User size={14} />
                          <span>{doc.uploadedBy}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar size={14} />
                          <span>{doc.uploadDate}</span>
                        </div>
                        <span>•</span>
                        <span>{doc.opportunity}</span>
                      </div>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge className={getStatusColor(doc.status)}>
                          {doc.status}
                        </Badge>
                        {doc.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    <Button size="sm" variant="outline">
                      <Eye size={14} className="mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline">
                      <Download size={14} className="mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
