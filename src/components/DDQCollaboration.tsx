import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Users, 
  Plus, 
  Mail, 
  Send, 
  Eye, 
  Edit3, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  UserPlus,
  Share2,
  MessageSquare
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DDQCollaborationProps {
  ddqId: string | null;
  collaborators: Array<{
    id: string;
    name: string;
    email: string;
    role: string;
    status: 'invited' | 'active' | 'completed';
    sectionsAssigned: string[];
  }>;
}

interface Invitation {
  email: string;
  role: string;
  sections: string[];
  permissions: 'view' | 'edit';
  message?: string;
}

export const DDQCollaboration: React.FC<DDQCollaborationProps> = ({
  ddqId,
  collaborators
}) => {
  const { toast } = useToast();
  const [newInvitation, setNewInvitation] = useState<Invitation>({
    email: '',
    role: '',
    sections: [],
    permissions: 'edit'
  });
  const [showInviteForm, setShowInviteForm] = useState(false);

  const sections = [
    { id: 'legal', name: 'Legal & Compliance' },
    { id: 'financial', name: 'Financial Analysis' },
    { id: 'technical', name: 'Technical Assessment' },
    { id: 'commercial', name: 'Commercial Due Diligence' },
    { id: 'esg', name: 'ESG Assessment' }
  ];

  const roles = [
    { value: 'external_cfo', label: 'External - CFO' },
    { value: 'external_legal', label: 'External - Legal Counsel' },
    { value: 'external_cto', label: 'External - CTO' },
    { value: 'external_founder', label: 'External - Founder/CEO' },
    { value: 'internal_analyst', label: 'Internal - Analyst' },
    { value: 'internal_associate', label: 'Internal - Associate' },
    { value: 'internal_vp', label: 'Internal - VP' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'invited': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="h-4 w-4" />;
      case 'active': return <Clock className="h-4 w-4" />;
      case 'invited': return <Mail className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const sendInvitation = () => {
    if (!newInvitation.email || !newInvitation.role || newInvitation.sections.length === 0) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Send invitation logic here
    toast({
      title: "Invitation Sent",
      description: `DDQ collaboration invitation sent to ${newInvitation.email}.`
    });

    setNewInvitation({
      email: '',
      role: '',
      sections: [],
      permissions: 'edit'
    });
    setShowInviteForm(false);
  };

  const resendInvitation = (collaboratorId: string) => {
    const collaborator = collaborators.find(c => c.id === collaboratorId);
    toast({
      title: "Invitation Resent",
      description: `Resent invitation to ${collaborator?.name}.`
    });
  };

  const revokeAccess = (collaboratorId: string) => {
    const collaborator = collaborators.find(c => c.id === collaboratorId);
    toast({
      title: "Access Revoked",
      description: `Revoked access for ${collaborator?.name}.`
    });
  };

  const getCollaboratorProgress = (collaborator: any) => {
    // Mock progress calculation
    return Math.floor(Math.random() * 100);
  };

  if (!ddqId) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No DDQ Selected</h3>
          <p className="text-gray-600">Please select a DDQ to manage collaborators.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">DDQ Collaboration</h3>
          <p className="text-sm text-gray-600">
            Manage external and internal contributors to the due diligence process
          </p>
        </div>
        <Button onClick={() => setShowInviteForm(!showInviteForm)}>
          <UserPlus className="h-4 w-4 mr-2" />
          Invite Collaborator
        </Button>
      </div>

      {/* Invitation Form */}
      {showInviteForm && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Invite New Collaborator</CardTitle>
            <CardDescription>
              Send a secure invitation to contribute to specific sections of the DDQ
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Email Address</label>
                <Input
                  type="email"
                  value={newInvitation.email}
                  onChange={(e) => setNewInvitation(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="collaborator@company.com"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Role</label>
                <Select
                  value={newInvitation.role}
                  onValueChange={(value) => setNewInvitation(prev => ({ ...prev, role: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select role..." />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map(role => (
                      <SelectItem key={role.value} value={role.value}>
                        {role.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Assigned Sections</label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {sections.map(section => (
                  <label key={section.id} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={newInvitation.sections.includes(section.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setNewInvitation(prev => ({
                            ...prev,
                            sections: [...prev.sections, section.id]
                          }));
                        } else {
                          setNewInvitation(prev => ({
                            ...prev,
                            sections: prev.sections.filter(s => s !== section.id)
                          }));
                        }
                      }}
                      className="rounded"
                    />
                    <span className="text-sm">{section.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Permissions</label>
              <Select
                value={newInvitation.permissions}
                onValueChange={(value) => setNewInvitation(prev => ({ ...prev, permissions: value as 'view' | 'edit' }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="view">View Only</SelectItem>
                  <SelectItem value="edit">View & Edit</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium">Custom Message (Optional)</label>
              <Input
                value={newInvitation.message || ''}
                onChange={(e) => setNewInvitation(prev => ({ ...prev, message: e.target.value }))}
                placeholder="Add a personal message to the invitation..."
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={sendInvitation}>
                <Send className="h-4 w-4 mr-2" />
                Send Invitation
              </Button>
              <Button variant="outline" onClick={() => setShowInviteForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Current Collaborators */}
      <div>
        <h4 className="font-medium mb-4">Current Collaborators ({collaborators.length})</h4>
        <div className="grid gap-4">
          {collaborators.map(collaborator => (
            <Card key={collaborator.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>
                        {collaborator.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{collaborator.name}</div>
                      <div className="text-sm text-gray-600">{collaborator.email}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">{collaborator.role}</Badge>
                        <Badge className={`text-xs ${getStatusColor(collaborator.status)}`}>
                          {getStatusIcon(collaborator.status)}
                          <span className="ml-1">{collaborator.status}</span>
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-medium mb-1">
                      Progress: {getCollaboratorProgress(collaborator)}%
                    </div>
                    <Progress value={getCollaboratorProgress(collaborator)} className="w-32 h-2" />
                    <div className="text-xs text-gray-500 mt-1">
                      {collaborator.sectionsAssigned.length} sections assigned
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    {collaborator.status === 'invited' && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => resendInvitation(collaborator.id)}
                      >
                        <Mail className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t">
                  <div className="text-sm text-gray-600 mb-2">Assigned Sections:</div>
                  <div className="flex flex-wrap gap-1">
                    {collaborator.sectionsAssigned.map(sectionId => {
                      const section = sections.find(s => s.id === sectionId);
                      return (
                        <Badge key={sectionId} variant="secondary" className="text-xs">
                          {section?.name}
                        </Badge>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Collaboration Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Collaboration Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Email Notifications</div>
              <div className="text-sm text-gray-600">Send updates when questions are answered</div>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Deadline Reminders</div>
              <div className="text-sm text-gray-600">Automatic reminders for pending responses</div>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Allow Comments</div>
              <div className="text-sm text-gray-600">Enable threaded discussions on questions</div>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};