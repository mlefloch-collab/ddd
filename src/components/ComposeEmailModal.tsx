import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Send, Plus, X, Paperclip } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ComposeEmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (emailData: any) => void;
  opportunityId: string;
  opportunityName?: string;
}

const ComposeEmailModal = ({ isOpen, onClose, onSave, opportunityId, opportunityName }: ComposeEmailModalProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    to: '',
    cc: '',
    bcc: '',
    subject: '',
    message: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    category: 'general' as 'deal-inquiry' | 'missing-info' | 'memo-feedback' | 'general'
  });
  const [attachments, setAttachments] = useState<File[]>([]);
  const [ccVisible, setCcVisible] = useState(false);
  const [bccVisible, setBccVisible] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save email to parent component
    onSave(formData);
    
    // Show success toast
    toast({
      title: "Email Sent",
      description: `Email sent successfully to ${formData.to}`,
    });

    // Reset form
    setFormData({
      to: '',
      cc: '',
      bcc: '',
      subject: '',
      message: '',
      priority: 'medium',
      category: 'general'
    });
    setAttachments([]);
    setCcVisible(false);
    setBccVisible(false);
    onClose();
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setAttachments(prev => [...prev, ...files]);
  };

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'outline';
      case 'low': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Compose New Email</DialogTitle>
          <DialogDescription>
            Send an email related to {opportunityName || opportunityId}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Recipients */}
          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="to">To *</Label>
              <Input
                id="to"
                value={formData.to}
                onChange={(e) => handleChange('to', e.target.value)}
                placeholder="recipient@example.com"
                required
              />
            </div>

            {/* CC/BCC Toggle */}
            <div className="flex gap-2">
              {!ccVisible && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setCcVisible(true)}
                >
                  + CC
                </Button>
              )}
              {!bccVisible && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setBccVisible(true)}
                >
                  + BCC
                </Button>
              )}
            </div>

            {ccVisible && (
              <div className="space-y-2">
                <Label htmlFor="cc">CC</Label>
                <Input
                  id="cc"
                  value={formData.cc}
                  onChange={(e) => handleChange('cc', e.target.value)}
                  placeholder="cc@example.com"
                />
              </div>
            )}

            {bccVisible && (
              <div className="space-y-2">
                <Label htmlFor="bcc">BCC</Label>
                <Input
                  id="bcc"
                  value={formData.bcc}
                  onChange={(e) => handleChange('bcc', e.target.value)}
                  placeholder="bcc@example.com"
                />
              </div>
            )}
          </div>

          {/* Subject */}
          <div className="space-y-2">
            <Label htmlFor="subject">Subject *</Label>
            <Input
              id="subject"
              value={formData.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              placeholder="Email subject"
              required
            />
          </div>

          {/* Email Settings */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select value={formData.priority} onValueChange={(value) => handleChange('priority', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(value) => handleChange('category', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="deal-inquiry">Deal Inquiry</SelectItem>
                  <SelectItem value="missing-info">Missing Information</SelectItem>
                  <SelectItem value="memo-feedback">Memo Feedback</SelectItem>
                  <SelectItem value="general">General</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Opportunity (Read-only) */}
          <div className="space-y-2">
            <Label htmlFor="opportunity">Opportunity</Label>
            <div className="flex items-center gap-2">
              <Input
                id="opportunity"
                value={`${opportunityId}${opportunityName ? ` - ${opportunityName}` : ''}`}
                disabled
                className="bg-muted"
              />
              <Badge variant="outline">Auto-linked</Badge>
            </div>
          </div>

          {/* Attachments */}
          <div className="space-y-2">
            <Label>Attachments</Label>
            <div className="flex items-center gap-2">
              <input
                type="file"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <Label htmlFor="file-upload" className="cursor-pointer">
                <Button type="button" variant="outline" size="sm" asChild>
                  <span>
                    <Paperclip className="h-4 w-4 mr-2" />
                    Attach Files
                  </span>
                </Button>
              </Label>
            </div>
            
            {attachments.length > 0 && (
              <div className="space-y-2">
                {attachments.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded">
                    <span className="text-sm">{file.name} ({(file.size / 1024).toFixed(1)} KB)</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAttachment(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Type your message here..."
              rows={8}
              required
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between">
            <div className="flex items-center gap-2">
              <Badge variant={getPriorityColor(formData.priority)}>
                {formData.priority} priority
              </Badge>
              <Badge variant="outline">
                {formData.category}
              </Badge>
            </div>
            
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">
                <Send className="h-4 w-4 mr-2" />
                Send Email
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ComposeEmailModal;