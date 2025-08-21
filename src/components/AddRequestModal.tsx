import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

interface AddRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (request: any) => void;
  opportunityId: string;
  requestType: 'client' | 'team';
}

const AddRequestModal = ({ isOpen, onClose, onSave, opportunityId, requestType }: AddRequestModalProps) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requester: '',
    dueDate: '',
    priority: 'Medium',
    status: 'Pending',
    type: requestType === 'client' ? 'Information Request' : 'Support Request',
    assignee: requestType === 'team' ? '' : undefined
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      opportunityId
    });
    setFormData({
      title: '',
      description: '',
      requester: '',
      dueDate: '',
      priority: 'Medium',
      status: 'Pending',
      type: requestType === 'client' ? 'Information Request' : 'Support Request',
      assignee: requestType === 'team' ? '' : undefined
    });
    onClose();
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            Add New {requestType === 'client' ? 'Client' : 'Team'} Request
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Request Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Enter request title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Enter request description"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="requester">
                {requestType === 'client' ? 'Client' : 'Requester'}
              </Label>
              <Input
                id="requester"
                value={formData.requester}
                onChange={(e) => handleChange('requester', e.target.value)}
                placeholder={requestType === 'client' ? 'Client name' : 'Requester name'}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date</Label>
              <Input
                id="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={(e) => handleChange('dueDate', e.target.value)}
                required
              />
            </div>
          </div>

          {requestType === 'team' && (
            <div className="space-y-2">
              <Label htmlFor="assignee">Assign To</Label>
              <Input
                id="assignee"
                value={formData.assignee || ''}
                onChange={(e) => handleChange('assignee', e.target.value)}
                placeholder="Assign to team member"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select value={formData.type} onValueChange={(value) => handleChange('type', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {requestType === 'client' ? (
                    <>
                      <SelectItem value="Information Request">Information Request</SelectItem>
                      <SelectItem value="Meeting Request">Meeting Request</SelectItem>
                      <SelectItem value="Document Request">Document Request</SelectItem>
                    </>
                  ) : (
                    <>
                      <SelectItem value="Support Request">Support Request</SelectItem>
                      <SelectItem value="Review Request">Review Request</SelectItem>
                      <SelectItem value="Analysis Request">Analysis Request</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select value={formData.priority} onValueChange={(value) => handleChange('priority', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="opportunity">Opportunity</Label>
            <Input
              id="opportunity"
              value={opportunityId}
              disabled
              className="bg-muted"
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Add Request</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddRequestModal;