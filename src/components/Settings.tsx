import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FieldManagement } from '@/components/FieldManagement';
import { PrescreeningTemplateManager } from '@/components/PrescreeningTemplateManager';
import { Settings as SettingsIcon, Users, Bell, Database, Shield, Mail, Globe, Zap, Save, FileText, Plus, Edit, Trash2 } from 'lucide-react';
export const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  return <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <Button>
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-9">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="fields">Fields</TabsTrigger>
          <TabsTrigger value="prescreening">Prescreening</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="memos">Memo Templates</TabsTrigger>
          <TabsTrigger value="automation">Automation</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <SettingsIcon className="h-5 w-5 mr-2" />
                General Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="firmName">Firm Name</Label>
                  <Input id="firmName" defaultValue="Invictus Capital" />
                </div>
                <div>
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select defaultValue="est">
                    <SelectTrigger>
                      <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="est">Eastern Standard Time</SelectItem>
                      <SelectItem value="pst">Pacific Standard Time</SelectItem>
                      <SelectItem value="gmt">Greenwich Mean Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="defaultCurrency">Default Currency</Label>
                <Select defaultValue="usd">
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usd">USD - US Dollar</SelectItem>
                    <SelectItem value="eur">EUR - Euro</SelectItem>
                    <SelectItem value="gbp">GBP - British Pound</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium">Module Configuration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="autoSourcing">Auto Opportunity Sourcing</Label>
                    <Switch id="autoSourcing" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="aiAnalysis">AI-Powered Analysis</Label>
                    <Switch id="aiAnalysis" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="autoCapitalCalls">Auto Capital Call Generation</Label>
                    <Switch id="autoCapitalCalls" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="newsAggregation">News Aggregation</Label>
                    <Switch id="newsAggregation" defaultChecked />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fields" className="space-y-6">
          <FieldManagement />
        </TabsContent>

        <TabsContent value="prescreening" className="space-y-6">
          <PrescreeningTemplateManager />
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                User Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">Team Members</h3>
                  <Button>Add New User</Button>
                </div>
                
                <div className="space-y-3">
                  {[{
                  name: 'Sarah Chen',
                  role: 'Investment Analyst',
                  email: 'sarah.chen@invictus.com',
                  status: 'Active'
                }, {
                  name: 'Mike Johnson',
                  role: 'Senior Associate',
                  email: 'mike.johnson@invictus.com',
                  status: 'Active'
                }, {
                  name: 'Lisa Wang',
                  role: 'Investment Director',
                  email: 'lisa.wang@invictus.com',
                  status: 'Active'
                }, {
                  name: 'David Kim',
                  role: 'Partner',
                  email: 'david.kim@invictus.com',
                  status: 'Active'
                }].map((user, index) => <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-slate-600">{user.email}</div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-sm">{user.role}</span>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          {user.status}
                        </span>
                        <Button size="sm" variant="outline">Edit</Button>
                      </div>
                    </div>)}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="h-5 w-5 mr-2" />
                Notification Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Email Notifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="newOpportunities">New Opportunities</Label>
                    <Switch id="newOpportunities" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="approvalRequests">Approval Requests</Label>
                    <Switch id="approvalRequests" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="taskReminders">Task Reminders</Label>
                    <Switch id="taskReminders" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="systemAlerts">System Alerts</Label>
                    <Switch id="systemAlerts" defaultChecked />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Push Notifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="icMeetings">IC Meetings</Label>
                    <Switch id="icMeetings" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="deadlines">Approaching Deadlines</Label>
                    <Switch id="deadlines" defaultChecked />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="h-5 w-5 mr-2" />
                System Integrations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">CRM Integration</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Salesforce</div>
                        <div className="text-sm text-slate-600">Contact and deal synchronization</div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Email Integration</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Microsoft Outlook</div>
                        <div className="text-sm text-slate-600">Email parsing and archiving</div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Data Sources</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">PitchBook</div>
                      <div className="text-sm text-slate-600">Market data and analytics</div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Bloomberg Terminal</div>
                      <div className="text-sm text-slate-600">Financial data feeds</div>
                    </div>
                    <Switch />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Security Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Access Control</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="twoFactor">Two-Factor Authentication</Label>
                    <Switch id="twoFactor" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="ssoEnabled">Single Sign-On (SSO)</Label>
                    <Switch id="ssoEnabled" defaultChecked />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Data Protection</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="encryption">End-to-End Encryption</Label>
                    <Switch id="encryption" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="auditLog">Audit Logging</Label>
                    <Switch id="auditLog" defaultChecked />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="memos" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Investment Memo Templates
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Template
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Standard Private Equity</CardTitle>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Comprehensive PE investment memo template with 7 key sections
                    </p>
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Sections:</div>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <div>• Executive Summary</div>
                        <div>• Investment Thesis</div>
                        <div>• Market Analysis</div>
                        <div>• Company Overview</div>
                        <div>• Financial Analysis</div>
                        <div>• Risk Assessment</div>
                        <div>• Investment Recommendation</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Venture Capital</CardTitle>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      VC-focused memo for early-stage investments with startup-specific sections
                    </p>
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Sections:</div>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <div>• Executive Summary</div>
                        <div>• Problem & Solution</div>
                        <div>• Market Opportunity</div>
                        <div>• Team Assessment</div>
                        <div>• Traction & Metrics</div>
                        <div>• Competitive Advantage</div>
                        <div>• Investment Terms</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-dashed border-gray-300">
                  <CardContent className="flex items-center justify-center h-48">
                    <div className="text-center">
                      <Plus className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                      <div className="text-sm text-gray-500">Create Custom Template</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium">Template Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="autoSave">Auto-save drafts</Label>
                    <Switch id="autoSave" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="aiAssist">AI assistance by default</Label>
                    <Switch id="aiAssist" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="versionControl">Version control</Label>
                    <Switch id="versionControl" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="shareTracking">Share tracking</Label>
                    <Switch id="shareTracking" defaultChecked />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="automation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="h-5 w-5 mr-2" />
                Automation Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">AI Agent Configuration</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Email Parsing Agent</div>
                      <div className="text-sm text-slate-600">Automatically process incoming emails</div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">KPI Extraction Agent</div>
                      <div className="text-sm text-slate-600">Extract metrics from documents</div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Fit Scoring Agent</div>
                      <div className="text-sm text-slate-600">Calculate opportunity fit scores</div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Workflow Automation</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Auto Task Assignment</div>
                      <div className="text-sm text-slate-600">Automatically assign tasks based on rules</div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Document Generation</div>
                      <div className="text-sm text-slate-600">Auto-generate reports and memos</div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>;
};