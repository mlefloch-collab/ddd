import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FieldManagement } from '@/components/FieldManagement';
import { DDQTemplateManager } from '@/components/DDQTemplateManager';
import { PrescreeningTemplateManager } from '@/components/PrescreeningTemplateManager';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Settings as SettingsIcon, Users, Bell, Database, Shield, Zap, Save, Plus, Edit } from 'lucide-react';
export const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [showTemplateManager, setShowTemplateManager] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isEditUserOpen, setIsEditUserOpen] = useState(false);
  const [editUserData, setEditUserData] = useState({
    name: '',
    email: '',
    role: '',
    department: '',
    status: ''
  });
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: '',
    department: ''
  });
  const [users, setUsers] = useState([
    {
      name: 'Sarah Chen',
      role: 'Investment Analyst',
      email: 'sarah.chen@invictus.com',
      status: 'Active',
      department: 'Investments',
      lastLogin: '2 hours ago'
    },
    {
      name: 'Mike Johnson',
      role: 'Manager',
      email: 'mike.johnson@invictus.com',
      status: 'Active',
      department: 'Research',
      lastLogin: '1 day ago'
    },
    {
      name: 'Lisa Wang',
      role: 'Manager',
      email: 'lisa.wang@invictus.com',
      status: 'Active',
      department: 'Investments',
      lastLogin: '3 hours ago'
    },
    {
      name: 'David Kim',
      role: 'Admin',
      email: 'david.kim@invictus.com',
      status: 'Active',
      department: 'Investments',
      lastLogin: '30 minutes ago'
    }
  ]);

  const handleAddUser = () => {
    if (newUser.name && newUser.email && newUser.role && newUser.department) {
      const user = {
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        department: newUser.department,
        status: 'Active',
        lastLogin: 'Just now'
      };
      setUsers([...users, user]);
      setNewUser({ name: '', email: '', role: '', department: '' });
      setIsAddUserOpen(false);
    }
  };

  const handleEditUser = (userIndex) => {
    const user = users[userIndex];
    setEditingUser(userIndex);
    setEditUserData({
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      status: user.status
    });
    setIsEditUserOpen(true);
  };

  const handleSaveUser = () => {
    if (editUserData.name && editUserData.email && editUserData.role && editUserData.department) {
      const updatedUsers = [...users];
      updatedUsers[editingUser] = {
        ...updatedUsers[editingUser],
        name: editUserData.name,
        email: editUserData.email,
        role: editUserData.role,
        department: editUserData.department,
        status: editUserData.status
      };
      setUsers(updatedUsers);
      setIsEditUserOpen(false);
      setEditingUser(null);
      setEditUserData({ name: '', email: '', role: '', department: '', status: '' });
    }
  };

  const handleCancelEdit = () => {
    setIsEditUserOpen(false);
    setEditingUser(null);
    setEditUserData({ name: '', email: '', role: '', department: '', status: '' });
  };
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
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="fields">Field Management</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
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

        <TabsContent value="templates" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Template Management</CardTitle>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setShowTemplateManager(true)}>
                Open Template Manager
              </Button>
            </CardContent>
          </Card>
          <DDQTemplateManager 
            open={showTemplateManager} 
            onOpenChange={setShowTemplateManager} 
          />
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
                      <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
                        <DialogTrigger asChild>
                          <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Add New User
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Add New User</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="userName">Full Name</Label>
                              <Input 
                                id="userName" 
                                placeholder="Enter full name" 
                                value={newUser.name}
                                onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                              />
                            </div>
                            <div>
                              <Label htmlFor="userEmail">Email Address</Label>
                              <Input 
                                id="userEmail" 
                                type="email" 
                                placeholder="Enter email address" 
                                value={newUser.email}
                                onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                              />
                            </div>
                            <div>
                              <Label htmlFor="userRole">Role</Label>
                              <Select value={newUser.role} onValueChange={(value) => setNewUser({...newUser, role: value})}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select role" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Investment Analyst">Investment Analyst</SelectItem>
                                  <SelectItem value="Admin">Admin</SelectItem>
                                  <SelectItem value="Manager">Manager</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label htmlFor="userDepartment">Department</Label>
                              <Select value={newUser.department} onValueChange={(value) => setNewUser({...newUser, department: value})}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select department" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Investments">Investments</SelectItem>
                                  <SelectItem value="Research">Research</SelectItem>
                                  <SelectItem value="Operations">Operations</SelectItem>
                                  <SelectItem value="Compliance">Compliance</SelectItem>
                                  <SelectItem value="Finance">Finance</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="flex justify-end space-x-2 pt-4">
                              <Button variant="outline" onClick={() => setIsAddUserOpen(false)}>Cancel</Button>
                              <Button onClick={handleAddUser}>Add User</Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                </div>
                
                <div className="space-y-3">
                  {users.map((user, index) =>
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-slate-600">{user.email}</div>
                        <div className="text-xs text-slate-500">Last login: {user.lastLogin}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="text-sm font-medium">{user.role}</div>
                        <div className="text-xs text-slate-500">{user.department}</div>
                      </div>
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        {user.status}
                      </span>
                      <Dialog open={isEditUserOpen && editingUser === index} onOpenChange={setIsEditUserOpen}>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline" onClick={() => handleEditUser(index)}>
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Edit User - {user.name}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="editUserName">Full Name</Label>
                              <Input 
                                id="editUserName" 
                                value={editUserData.name}
                                onChange={(e) => setEditUserData({...editUserData, name: e.target.value})}
                              />
                            </div>
                            <div>
                              <Label htmlFor="editUserEmail">Email Address</Label>
                              <Input 
                                id="editUserEmail" 
                                type="email" 
                                value={editUserData.email}
                                onChange={(e) => setEditUserData({...editUserData, email: e.target.value})}
                              />
                            </div>
                            <div>
                              <Label htmlFor="editUserRole">Role</Label>
                              <Select value={editUserData.role} onValueChange={(value) => setEditUserData({...editUserData, role: value})}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Investment Analyst">Investment Analyst</SelectItem>
                                  <SelectItem value="Admin">Admin</SelectItem>
                                  <SelectItem value="Manager">Manager</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label htmlFor="editUserDepartment">Department</Label>
                              <Select value={editUserData.department} onValueChange={(value) => setEditUserData({...editUserData, department: value})}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Investments">Investments</SelectItem>
                                  <SelectItem value="Research">Research</SelectItem>
                                  <SelectItem value="Operations">Operations</SelectItem>
                                  <SelectItem value="Compliance">Compliance</SelectItem>
                                  <SelectItem value="Finance">Finance</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label htmlFor="editUserStatus">Status</Label>
                              <Select value={editUserData.status} onValueChange={(value) => setEditUserData({...editUserData, status: value})}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Active">Active</SelectItem>
                                  <SelectItem value="Inactive">Inactive</SelectItem>
                                  <SelectItem value="Suspended">Suspended</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="flex justify-end space-x-2 pt-4">
                              <Button variant="outline" onClick={handleCancelEdit}>Cancel</Button>
                              <Button onClick={handleSaveUser}>Save Changes</Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                )}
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
                  <h3 className="text-lg font-medium">Cloud Storage</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Google Drive</div>
                        <div className="text-sm text-slate-600">Document storage and synchronization</div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Microsoft OneDrive</div>
                        <div className="text-sm text-slate-600">File sharing and collaboration</div>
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
                        <div className="font-medium">Gmail</div>
                        <div className="text-sm text-slate-600">Email parsing and archiving</div>
                      </div>
                      <Switch defaultChecked />
                    </div>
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
      </Tabs>
    </div>;
};