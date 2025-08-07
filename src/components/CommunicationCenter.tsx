import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Mail, 
  Send, 
  Inbox, 
  Archive, 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  Reply, 
  Forward, 
  Trash2,
  FileText,
  Building2,
  Calendar,
  Star,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Email {
  id: string;
  subject: string;
  sender: string;
  senderEmail: string;
  content: string;
  timestamp: Date;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high';
  category: 'deal-inquiry' | 'missing-info' | 'memo-feedback' | 'general';
  dealId?: string;
  dealName?: string;
  attachments?: Array<{ name: string; size: string; type: string }>;
  tags: string[];
}

const mockEmails: Email[] = [
  {
    id: '1',
    subject: 'New Deal Opportunity - European Infrastructure Fund',
    sender: 'John Smith',
    senderEmail: 'john.smith@europeinfra.com',
    content: 'Dear Investment Team,\n\nI hope this email finds you well. We have an exciting new opportunity in European infrastructure that I believe would be of great interest to your fund...',
    timestamp: new Date('2025-01-28T09:30:00'),
    isRead: false,
    priority: 'high',
    category: 'deal-inquiry',
    tags: ['new-deal', 'infrastructure', 'europe'],
    attachments: [
      { name: 'Investment_Proposal.pdf', size: '2.3MB', type: 'pdf' },
      { name: 'Financial_Projections.xlsx', size: '1.8MB', type: 'excel' }
    ]
  },
  {
    id: '2',
    subject: 'Re: Missing Information for OpportunityABC Sniff Test',
    sender: 'Sarah Johnson',
    senderEmail: 'sarah.johnson@abcfund.com',
    content: 'Thank you for your request for additional information. Please find attached the requested financial statements and management presentation...',
    timestamp: new Date('2025-01-27T16:45:00'),
    isRead: true,
    priority: 'medium',
    category: 'missing-info',
    dealId: 'OP-2025-001',
    dealName: 'TechStartup Alpha',
    tags: ['missing-info', 'sniff-test', 'financials']
  },
  {
    id: '3',
    subject: 'Investment Memo Review - Tech Growth Fund III',
    sender: 'Michael Chen',
    senderEmail: 'michael.chen@partner.com',
    content: 'I have reviewed the investment memo for Tech Growth Fund III. Overall, the analysis is comprehensive, but I have a few questions regarding the market size assumptions...',
    timestamp: new Date('2025-01-26T11:20:00'),
    isRead: true,
    priority: 'medium',
    category: 'memo-feedback',
    dealId: 'OP-2025-002',
    dealName: 'Tech Growth Fund III',
    tags: ['memo-review', 'tech', 'feedback']
  }
];

export const CommunicationCenter = ({ opportunityId }: { opportunityId?: string }) => {
  const { toast } = useToast();
  
  // Filter emails to only show those associated with the current opportunity
  const filteredEmailsByOpportunity = opportunityId 
    ? mockEmails.filter(email => email.dealId === opportunityId)
    : mockEmails;
  
  const [emails, setEmails] = useState<Email[]>(filteredEmailsByOpportunity);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [showComposeDialog, setShowComposeDialog] = useState(false);
  const [showCreateDealDialog, setShowCreateDealDialog] = useState(false);
  const [selectedEmailForDeal, setSelectedEmailForDeal] = useState<Email | null>(null);

  const filteredEmails = emails.filter(email => {
    const matchesSearch = email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         email.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         email.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || email.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const unreadCount = emails.filter(email => !email.isRead).length;

  const markAsRead = (emailId: string) => {
    setEmails(emails.map(email => 
      email.id === emailId ? { ...email, isRead: true } : email
    ));
  };

  const handleCreateDealFromEmail = (email: Email) => {
    setSelectedEmailForDeal(email);
    setShowCreateDealDialog(true);
  };

  const generateDealFromEmail = () => {
    if (!selectedEmailForDeal) return;
    
    // Mock AI extraction of deal information
    toast({
      title: "Analyzing email content",
      description: "Creating new deal from email...",
    });
    
    // Simulate AI processing delay
    setTimeout(() => {
      toast({
        title: "Success",
        description: "New deal created successfully! Redirecting to opportunity details...",
      });
      setShowCreateDealDialog(false);
      setSelectedEmailForDeal(null);
    }, 2000);
  };

  const getPriorityColor = (priority: Email['priority']) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getCategoryIcon = (category: Email['category']) => {
    switch (category) {
      case 'deal-inquiry': return <TrendingUp className="h-4 w-4" />;
      case 'missing-info': return <AlertCircle className="h-4 w-4" />;
      case 'memo-feedback': return <FileText className="h-4 w-4" />;
      default: return <Mail className="h-4 w-4" />;
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {opportunityId ? 'Opportunity Communications' : 'Communications'}
          </h1>
          <p className="text-gray-600">
            {opportunityId 
              ? `Emails related to ${opportunityId}` 
              : 'Manage deal-related emails and correspondence'
            }
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="px-3 py-1">
            {unreadCount} Unread
          </Badge>
          <Dialog open={showComposeDialog} onOpenChange={setShowComposeDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Compose Email
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Compose New Email</DialogTitle>
                <DialogDescription>
                  Send an email related to a deal or general inquiry
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">To</label>
                    <Input placeholder="recipient@example.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Deal (Optional)</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a deal" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="OP-2025-001">TechStartup Alpha</SelectItem>
                        <SelectItem value="OP-2025-002">Tech Growth Fund III</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Subject</label>
                  <Input placeholder="Email subject" />
                </div>
                <div>
                  <label className="text-sm font-medium">Message</label>
                  <Textarea placeholder="Type your message here..." rows={6} />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setShowComposeDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => {
                    toast({
                      title: "Success",
                      description: "Email sent successfully!",
                    });
                    setShowComposeDialog(false);
                  }}>
                    <Send className="h-4 w-4 mr-2" />
                    Send Email
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search emails by subject, sender, or content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="deal-inquiry">Deal Inquiries</SelectItem>
                <SelectItem value="missing-info">Missing Information</SelectItem>
                <SelectItem value="memo-feedback">Memo Feedback</SelectItem>
                <SelectItem value="general">General</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Email List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Inbox className="h-5 w-5 mr-2" />
                Inbox ({filteredEmails.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-96">
                {filteredEmails.map((email) => (
                  <div
                    key={email.id}
                    className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedEmail?.id === email.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                    } ${!email.isRead ? 'bg-blue-25' : ''}`}
                    onClick={() => {
                      setSelectedEmail(email);
                      markAsRead(email.id);
                    }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getCategoryIcon(email.category)}
                        <span className={`text-sm font-medium ${!email.isRead ? 'font-bold' : ''}`}>
                          {email.sender}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {!email.isRead && <div className="w-2 h-2 bg-blue-500 rounded-full" />}
                        <Badge className={`text-xs ${getPriorityColor(email.priority)}`}>
                          {email.priority}
                        </Badge>
                      </div>
                    </div>
                    <h4 className={`text-sm mb-1 ${!email.isRead ? 'font-semibold' : ''}`}>
                      {email.subject}
                    </h4>
                    <p className="text-xs text-gray-500 mb-2">
                      {email.content.substring(0, 100)}...
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">
                        {email.timestamp.toLocaleDateString()}
                      </span>
                      {email.dealId && (
                        <Badge variant="outline" className="text-xs">
                          {email.dealName}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Email Content */}
        <div className="lg:col-span-2">
          {selectedEmail ? (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      {getCategoryIcon(selectedEmail.category)}
                      <span>{selectedEmail.subject}</span>
                    </CardTitle>
                    <CardDescription>
                      From: {selectedEmail.sender} &lt;{selectedEmail.senderEmail}&gt;
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedEmail.category === 'deal-inquiry' && !selectedEmail.dealId && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleCreateDealFromEmail(selectedEmail)}
                      >
                        <Sparkles className="h-4 w-4 mr-2" />
                        Create Deal
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <Reply className="h-4 w-4 mr-2" />
                      Reply
                    </Button>
                    <Button variant="outline" size="sm">
                      <Forward className="h-4 w-4 mr-2" />
                      Forward
                    </Button>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>{selectedEmail.timestamp.toLocaleString()}</span>
                  <Badge className={getPriorityColor(selectedEmail.priority)}>
                    {selectedEmail.priority} priority
                  </Badge>
                  {selectedEmail.dealId && (
                    <Badge variant="outline">
                      Deal: {selectedEmail.dealName}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="whitespace-pre-wrap text-sm">
                    {selectedEmail.content}
                  </div>
                  
                  {selectedEmail.attachments && selectedEmail.attachments.length > 0 && (
                    <div>
                      <Separator className="my-4" />
                      <h4 className="text-sm font-medium mb-2">Attachments ({selectedEmail.attachments.length})</h4>
                      <div className="space-y-2">
                        {selectedEmail.attachments.map((attachment, index) => (
                          <div key={index} className="flex items-center space-x-3 p-2 border rounded-lg">
                            <FileText className="h-4 w-4 text-gray-500" />
                            <div className="flex-1">
                              <span className="text-sm font-medium">{attachment.name}</span>
                              <span className="text-xs text-gray-500 ml-2">({attachment.size})</span>
                            </div>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedEmail.tags.length > 0 && (
                    <div>
                      <Separator className="my-4" />
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium">Tags:</span>
                        {selectedEmail.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No email selected</h3>
                <p className="text-gray-500">Select an email from the list to view its content</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Create Deal from Email Dialog */}
      <Dialog open={showCreateDealDialog} onOpenChange={setShowCreateDealDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Create Deal from Email</DialogTitle>
            <DialogDescription>
              AI will analyze the email content and create a new deal opportunity
            </DialogDescription>
          </DialogHeader>
          {selectedEmailForDeal && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Email Content Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">From:</span> {selectedEmailForDeal.sender}
                      </div>
                      <div>
                        <span className="font-medium">Subject:</span> {selectedEmailForDeal.subject}
                      </div>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Content Preview:</span>
                      <p className="mt-1 text-gray-600">{selectedEmailForDeal.content.substring(0, 200)}...</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">AI-Extracted Information</h4>
                <div className="space-y-2 text-sm text-blue-800">
                  <div>• <strong>Deal Name:</strong> European Infrastructure Fund</div>
                  <div>• <strong>Asset Class:</strong> Infrastructure</div>
                  <div>• <strong>Geography:</strong> Europe</div>
                  <div>• <strong>Investment Size:</strong> €250M - €500M</div>
                  <div>• <strong>Estimated Fit Score:</strong> 85% (High match)</div>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowCreateDealDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={generateDealFromEmail}>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Create Deal Opportunity
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};