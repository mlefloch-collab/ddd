import React, { useState } from 'react';
import { Plus, Building2, Edit, Trash2, Search, Filter, Calendar, User, FileText, Eye, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
interface AssetManager {
  id: string;
  name: string;
  type: string;
  location: string;
  description: string;

  // Fund Information
  fundSize?: number;
  vintageYear?: number;
  managerFoundedYear?: number;

  // Firm Information  
  firmAUM?: number;
  yearsInBusiness?: number;
  numberOfFunds?: number;
  investmentTeamSize?: number;

  // Flags
  isManagerFirstFund?: boolean;
  isGPFromTopTierFund?: boolean;
  isPartOfTopTierFund?: boolean;

  // Additional fields
  fundRaisedTillDate?: number;
  fundClosingTimeline?: string;
  fundStrategy?: string;
  uspDifferentiator?: string;
  keyPersonRisk?: 'Low' | 'Medium' | 'High';

  // Metadata
  createdDate: string;
  createdBy: string;
  lastModified: string;
  totalOpportunities: number;
}

// Mock data following the comprehensive asset manager fields
const mockAssetManagers: AssetManager[] = [{
  id: '1',
  name: 'BlackRock Private Equity',
  type: 'Private Equity',
  location: 'New York, NY',
  description: 'Leading global investment management corporation with extensive experience in alternative investments',
  fundSize: 850000000,
  vintageYear: 2024,
  managerFoundedYear: 1988,
  firmAUM: 10000000000000,
  yearsInBusiness: 36,
  numberOfFunds: 12,
  investmentTeamSize: 45,
  isManagerFirstFund: false,
  isGPFromTopTierFund: true,
  isPartOfTopTierFund: true,
  fundRaisedTillDate: 650000000,
  fundClosingTimeline: 'Q4 2024',
  fundStrategy: 'Large-cap buyouts and growth equity investments',
  uspDifferentiator: 'Global reach, operational expertise, technology platform',
  keyPersonRisk: 'Low',
  createdDate: '2024-01-15',
  createdBy: 'System Admin',
  lastModified: '2024-01-20',
  totalOpportunities: 8
}, {
  id: '2',
  name: 'Apollo Global Management',
  type: 'Private Equity',
  location: 'New York, NY',
  description: 'Alternative investment manager focused on credit, private equity, and real assets',
  fundSize: 450000000,
  vintageYear: 2023,
  managerFoundedYear: 1990,
  firmAUM: 550000000000,
  yearsInBusiness: 34,
  numberOfFunds: 8,
  investmentTeamSize: 32,
  isManagerFirstFund: false,
  isGPFromTopTierFund: true,
  isPartOfTopTierFund: true,
  fundRaisedTillDate: 380000000,
  fundClosingTimeline: 'Q2 2024',
  fundStrategy: 'Mid-market buyouts and distressed investments',
  uspDifferentiator: 'Credit expertise, value creation capabilities',
  keyPersonRisk: 'Medium',
  createdDate: '2024-02-20',
  createdBy: 'Sarah Chen',
  lastModified: '2024-02-25',
  totalOpportunities: 5
}, {
  id: '3',
  name: 'Emerging Markets Fund LP',
  type: 'Venture Capital',
  location: 'San Francisco, CA',
  description: 'First-time fund focused on emerging market technology investments',
  fundSize: 75000000,
  vintageYear: 2024,
  managerFoundedYear: 2023,
  firmAUM: 75000000,
  yearsInBusiness: 1,
  numberOfFunds: 1,
  investmentTeamSize: 8,
  isManagerFirstFund: true,
  isGPFromTopTierFund: false,
  isPartOfTopTierFund: false,
  fundRaisedTillDate: 45000000,
  fundClosingTimeline: 'Q3 2024',
  fundStrategy: 'Early-stage technology investments in emerging markets',
  uspDifferentiator: 'Regional expertise, strong local networks',
  keyPersonRisk: 'High',
  createdDate: '2024-03-10',
  createdBy: 'Mike Johnson',
  lastModified: '2024-03-15',
  totalOpportunities: 2
}];
export const AssetManagerManagement: React.FC = () => {
  const [assetManagers, setAssetManagers] = useState<AssetManager[]>(mockAssetManagers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedRisk, setSelectedRisk] = useState('all');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingManager, setEditingManager] = useState<AssetManager | null>(null);
  const [viewingManager, setViewingManager] = useState<AssetManager | null>(null);
  const [formData, setFormData] = useState<Partial<AssetManager>>({
    name: '',
    type: '',
    location: '',
    description: '',
    fundSize: undefined,
    vintageYear: undefined,
    managerFoundedYear: undefined,
    firmAUM: undefined,
    yearsInBusiness: undefined,
    numberOfFunds: undefined,
    investmentTeamSize: undefined,
    isManagerFirstFund: false,
    isGPFromTopTierFund: false,
    isPartOfTopTierFund: false,
    fundRaisedTillDate: undefined,
    fundClosingTimeline: '',
    fundStrategy: '',
    uspDifferentiator: '',
    keyPersonRisk: undefined
  });
  const {
    toast
  } = useToast();
  const filteredManagers = assetManagers.filter(manager => {
    const matchesSearch = manager.name.toLowerCase().includes(searchTerm.toLowerCase()) || manager.location.toLowerCase().includes(searchTerm.toLowerCase()) || manager.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || manager.type === selectedType;
    const matchesRisk = selectedRisk === 'all' || manager.keyPersonRisk === selectedRisk;
    return matchesSearch && matchesType && matchesRisk;
  });
  const handleCreate = () => {
    if (!formData.name?.trim()) {
      toast({
        title: "Error",
        description: "Asset manager name is required",
        variant: "destructive"
      });
      return;
    }
    const newManager: AssetManager = {
      id: Date.now().toString(),
      name: formData.name,
      type: formData.type || 'Private Equity',
      location: formData.location || 'Unknown',
      description: formData.description || '',
      fundSize: formData.fundSize,
      vintageYear: formData.vintageYear,
      managerFoundedYear: formData.managerFoundedYear,
      firmAUM: formData.firmAUM,
      yearsInBusiness: formData.yearsInBusiness,
      numberOfFunds: formData.numberOfFunds,
      investmentTeamSize: formData.investmentTeamSize,
      isManagerFirstFund: formData.isManagerFirstFund || false,
      isGPFromTopTierFund: formData.isGPFromTopTierFund || false,
      isPartOfTopTierFund: formData.isPartOfTopTierFund || false,
      fundRaisedTillDate: formData.fundRaisedTillDate,
      fundClosingTimeline: formData.fundClosingTimeline || '',
      fundStrategy: formData.fundStrategy || '',
      uspDifferentiator: formData.uspDifferentiator || '',
      keyPersonRisk: formData.keyPersonRisk,
      createdDate: new Date().toISOString().split('T')[0],
      createdBy: 'Current User',
      lastModified: new Date().toISOString().split('T')[0],
      totalOpportunities: 0
    };
    setAssetManagers(prev => [...prev, newManager]);
    resetForm();
    setIsCreateOpen(false);
    toast({
      title: "Success",
      description: "Asset manager created successfully"
    });
  };
  const resetForm = () => {
    setFormData({
      name: '',
      type: '',
      location: '',
      description: '',
      fundSize: undefined,
      vintageYear: undefined,
      managerFoundedYear: undefined,
      firmAUM: undefined,
      yearsInBusiness: undefined,
      numberOfFunds: undefined,
      investmentTeamSize: undefined,
      isManagerFirstFund: false,
      isGPFromTopTierFund: false,
      isPartOfTopTierFund: false,
      fundRaisedTillDate: undefined,
      fundClosingTimeline: '',
      fundStrategy: '',
      uspDifferentiator: '',
      keyPersonRisk: undefined
    });
  };
  const handleEdit = (manager: AssetManager) => {
    setEditingManager(manager);
    setFormData(manager);
  };
  const handleUpdate = () => {
    if (!editingManager || !formData.name?.trim()) return;
    setAssetManagers(prev => prev.map(manager => manager.id === editingManager.id ? {
      ...manager,
      ...formData,
      lastModified: new Date().toISOString().split('T')[0]
    } : manager));
    setEditingManager(null);
    resetForm();
    toast({
      title: "Success",
      description: "Asset manager updated successfully"
    });
  };
  const handleDelete = (id: string) => {
    setAssetManagers(prev => prev.filter(manager => manager.id !== id));
    toast({
      title: "Success",
      description: "Asset manager deleted successfully"
    });
  };
  const formatCurrency = (amount: number | undefined) => {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(amount);
  };
  const getRiskColor = (risk: string | undefined) => {
    switch (risk) {
      case 'Low':
        return 'bg-green-100 text-green-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'High':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  return <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Asset Managers</h1>
          <p className="text-muted-foreground">Manage comprehensive asset manager profiles and track performance</p>
        </div>
        
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Asset Manager
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create Asset Manager</DialogTitle>
              <DialogDescription>
                Add a comprehensive asset manager profile with all relevant details
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid gap-6 py-4">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Basic Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input id="name" value={formData.name || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    name: e.target.value
                  }))} placeholder="Enter asset manager name..." />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="type">Type</Label>
                    <Select value={formData.type || ''} onValueChange={value => setFormData(prev => ({
                    ...prev,
                    type: value
                  }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Private Equity">Private Equity</SelectItem>
                        <SelectItem value="Real Estate">Real Estate</SelectItem>
                        <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                        <SelectItem value="Venture Capital">Venture Capital</SelectItem>
                        <SelectItem value="Credit">Credit</SelectItem>
                        <SelectItem value="Hedge Fund">Hedge Fund</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" value={formData.location || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    location: e.target.value
                  }))} placeholder="Enter location..." />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="managerFoundedYear">Founded Year</Label>
                    <Input id="managerFoundedYear" type="number" value={formData.managerFoundedYear || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    managerFoundedYear: parseInt(e.target.value) || undefined
                  }))} placeholder="Enter founded year..." />
                  </div>
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" value={formData.description || ''} onChange={e => setFormData(prev => ({
                  ...prev,
                  description: e.target.value
                }))} placeholder="Enter description..." rows={3} />
                </div>
              </div>

              {/* Fund Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Fund Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="fundSize">Fund Size ($)</Label>
                    <Input id="fundSize" type="number" value={formData.fundSize || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    fundSize: parseFloat(e.target.value) || undefined
                  }))} placeholder="Enter fund size..." />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="vintageYear">Vintage Year</Label>
                    <Input id="vintageYear" type="number" value={formData.vintageYear || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    vintageYear: parseInt(e.target.value) || undefined
                  }))} placeholder="Enter vintage year..." />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="fundRaisedTillDate">Fund Raised Till Date ($)</Label>
                    <Input id="fundRaisedTillDate" type="number" value={formData.fundRaisedTillDate || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    fundRaisedTillDate: parseFloat(e.target.value) || undefined
                  }))} placeholder="Enter amount raised..." />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="fundClosingTimeline">Fund Closing Timeline</Label>
                    <Input id="fundClosingTimeline" value={formData.fundClosingTimeline || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    fundClosingTimeline: e.target.value
                  }))} placeholder="e.g., Q4 2024" />
                  </div>
                </div>
              </div>

              {/* Firm Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Firm Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="firmAUM">Firm AUM ($)</Label>
                    <Input id="firmAUM" type="number" value={formData.firmAUM || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    firmAUM: parseFloat(e.target.value) || undefined
                  }))} placeholder="Enter firm AUM..." />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="yearsInBusiness">Years in Business</Label>
                    <Input id="yearsInBusiness" type="number" value={formData.yearsInBusiness || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    yearsInBusiness: parseInt(e.target.value) || undefined
                  }))} placeholder="Enter years in business..." />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="numberOfFunds">Number of Previous Funds</Label>
                    <Input id="numberOfFunds" type="number" value={formData.numberOfFunds || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    numberOfFunds: parseInt(e.target.value) || undefined
                  }))} placeholder="Enter number of funds..." />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="investmentTeamSize">Investment Team Size</Label>
                    <Input id="investmentTeamSize" type="number" value={formData.investmentTeamSize || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    investmentTeamSize: parseInt(e.target.value) || undefined
                  }))} placeholder="Enter team size..." />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="keyPersonRisk">Key Person Risk</Label>
                    <Select value={formData.keyPersonRisk || ''} onValueChange={(value: 'Low' | 'Medium' | 'High') => setFormData(prev => ({
                    ...prev,
                    keyPersonRisk: value
                  }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select risk level..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Strategy & Positioning */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Strategy & Positioning</h3>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="fundStrategy">Fund Strategy</Label>
                    <Textarea id="fundStrategy" value={formData.fundStrategy || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    fundStrategy: e.target.value
                  }))} placeholder="Describe the fund's investment strategy..." rows={2} />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="uspDifferentiator">USP & Differentiator</Label>
                    <Textarea id="uspDifferentiator" value={formData.uspDifferentiator || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    uspDifferentiator: e.target.value
                  }))} placeholder="What sets this manager apart..." rows={2} />
                  </div>
                </div>
              </div>

              {/* Flags */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Manager Characteristics</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="isManagerFirstFund" checked={formData.isManagerFirstFund || false} onCheckedChange={checked => setFormData(prev => ({
                    ...prev,
                    isManagerFirstFund: !!checked
                  }))} />
                    <Label htmlFor="isManagerFirstFund">First-time fund manager</Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox id="isGPFromTopTierFund" checked={formData.isGPFromTopTierFund || false} onCheckedChange={checked => setFormData(prev => ({
                    ...prev,
                    isGPFromTopTierFund: !!checked
                  }))} />
                    <Label htmlFor="isGPFromTopTierFund">GP from top-tier fund</Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox id="isPartOfTopTierFund" checked={formData.isPartOfTopTierFund || false} onCheckedChange={checked => setFormData(prev => ({
                    ...prev,
                    isPartOfTopTierFund: !!checked
                  }))} />
                    <Label htmlFor="isPartOfTopTierFund">Part of top-tier fund</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => {
              setIsCreateOpen(false);
              resetForm();
            }}>
                Cancel
              </Button>
              <Button onClick={handleCreate}>
                Create Asset Manager
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
              <Input placeholder="Search asset managers..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10" />
            </div>
            
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Manager Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Private Equity">Private Equity</SelectItem>
                <SelectItem value="Real Estate">Real Estate</SelectItem>
                <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                <SelectItem value="Venture Capital">Venture Capital</SelectItem>
                <SelectItem value="Credit">Credit</SelectItem>
                <SelectItem value="Hedge Fund">Hedge Fund</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedRisk} onValueChange={setSelectedRisk}>
              <SelectTrigger>
                <SelectValue placeholder="Key Person Risk" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk Levels</SelectItem>
                <SelectItem value="Low">Low Risk</SelectItem>
                <SelectItem value="Medium">Medium Risk</SelectItem>
                <SelectItem value="High">High Risk</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Fund Size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sizes</SelectItem>
                <SelectItem value="small">&lt; $100M</SelectItem>
                <SelectItem value="medium">$100M - $1B</SelectItem>
                <SelectItem value="large">&gt; $1B</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Advanced Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Asset Manager Categories */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[{
        name: 'Private Equity',
        count: filteredManagers.filter(m => m.type === 'Private Equity').length,
        icon: TrendingUp
      }, {
        name: 'Real Estate',
        count: filteredManagers.filter(m => m.type === 'Real Estate').length,
        icon: Building2
      }, {
        name: 'Venture Capital',
        count: filteredManagers.filter(m => m.type === 'Venture Capital').length,
        icon: TrendingUp
      }, {
        name: 'Infrastructure',
        count: filteredManagers.filter(m => m.type === 'Infrastructure').length,
        icon: Building2
      }, {
        name: 'Credit',
        count: filteredManagers.filter(m => m.type === 'Credit').length,
        icon: FileText
      }].map((category, index) => <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <category.icon className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <div className="font-medium">{category.name}</div>
              <div className="text-sm text-slate-600">{category.count} managers</div>
            </CardContent>
          </Card>)}
      </div>

      {/* Asset Managers List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Building2 className="h-5 w-5 mr-2" />
            Asset Managers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredManagers.map(manager => <div key={manager.id} className="border rounded-lg p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="text-2xl">🏢</div>
                    <div className="flex-1">
                      <h3 className="font-medium text-slate-900 mb-1">{manager.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-slate-600 mb-2">
                        <span>{manager.type}</span>
                        <span>•</span>
                        <span>{manager.location}</span>
                        <span>•</span>
                        <span>Founded: {manager.managerFoundedYear || 'N/A'}</span>
                        {manager.fundSize && <>
                            <span>•</span>
                            <span>Fund Size: {formatCurrency(manager.fundSize)}</span>
                          </>}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-slate-500 mb-2">
                        <div className="flex items-center space-x-1">
                          <User size={14} />
                          <span>{manager.createdBy}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar size={14} />
                          <span>Created: {manager.createdDate}</span>
                        </div>
                        <span>•</span>
                        <span>{manager.totalOpportunities} opportunities</span>
                      </div>
                      {manager.description && <p className="text-sm text-slate-600 mb-2 line-clamp-2">{manager.description}</p>}
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary">{manager.type}</Badge>
                        {manager.keyPersonRisk && <Badge className={getRiskColor(manager.keyPersonRisk)}>
                            {manager.keyPersonRisk} Risk
                          </Badge>}
                        {manager.isManagerFirstFund && <Badge variant="outline">First Fund</Badge>}
                        {manager.isGPFromTopTierFund && <Badge variant="outline">Top Tier GP</Badge>}
                        {manager.firmAUM && <Badge variant="outline">
                            AUM: {formatCurrency(manager.firmAUM)}
                          </Badge>}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    <Button size="sm" variant="outline" onClick={() => setViewingManager(manager)}>
                      <Eye size={14} className="mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEdit(manager)}>
                      <Edit size={14} className="mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleDelete(manager.id)} className="text-destructive hover:text-destructive">
                      <Trash2 size={14} className="mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>)}
          </div>
        </CardContent>
      </Card>

      {filteredManagers.length === 0 && <div className="text-center py-12">
          <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium">No asset managers found</h3>
          <p className="text-muted-foreground">
            {searchTerm || selectedType !== 'all' || selectedRisk !== 'all' ? 'Try adjusting your search criteria' : 'Create your first asset manager to get started'}
          </p>
        </div>}

      {/* View Dialog */}
      <Dialog open={!!viewingManager} onOpenChange={() => setViewingManager(null)}>
        <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Asset Manager Details</DialogTitle>
            <DialogDescription>
              View comprehensive asset manager information
            </DialogDescription>
          </DialogHeader>
          
          {viewingManager && (
            <div className="grid gap-6 py-4">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Basic Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Name</Label>
                    <p className="font-medium">{viewingManager.name}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Type</Label>
                    <p>{viewingManager.type}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Location</Label>
                    <p>{viewingManager.location}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Description</Label>
                    <p>{viewingManager.description}</p>
                  </div>
                </div>
              </div>

              {/* Fund Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Fund Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Fund Size</Label>
                    <p>{viewingManager.fundSize ? formatCurrency(viewingManager.fundSize) : 'N/A'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Vintage Year</Label>
                    <p>{viewingManager.vintageYear || 'N/A'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Fund Raised Till Date</Label>
                    <p>{viewingManager.fundRaisedTillDate ? formatCurrency(viewingManager.fundRaisedTillDate) : 'N/A'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Fund Closing Timeline</Label>
                    <p>{viewingManager.fundClosingTimeline || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Firm Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Firm Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Firm AUM</Label>
                    <p>{viewingManager.firmAUM ? formatCurrency(viewingManager.firmAUM) : 'N/A'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Years in Business</Label>
                    <p>{viewingManager.yearsInBusiness || 'N/A'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Number of Previous Funds</Label>
                    <p>{viewingManager.numberOfFunds || 'N/A'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Investment Team Size</Label>
                    <p>{viewingManager.investmentTeamSize || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Strategy & Positioning */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Strategy & Positioning</h3>
                <div className="space-y-3">
                  <div>
                    <Label className="text-muted-foreground">Fund Strategy</Label>
                    <p>{viewingManager.fundStrategy || 'N/A'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">USP & Differentiator</Label>
                    <p>{viewingManager.uspDifferentiator || 'N/A'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Key Person Risk</Label>
                    <Badge variant={
                      viewingManager.keyPersonRisk === 'Low' ? 'default' :
                      viewingManager.keyPersonRisk === 'Medium' ? 'secondary' : 'destructive'
                    }>
                      {viewingManager.keyPersonRisk || 'N/A'}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Manager Characteristics */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Manager Characteristics</h3>
                <div className="flex flex-wrap gap-2">
                  {viewingManager.isManagerFirstFund && <Badge variant="outline">First-time fund manager</Badge>}
                  {viewingManager.isGPFromTopTierFund && <Badge variant="outline">GP from top-tier fund</Badge>}
                  {viewingManager.isPartOfTopTierFund && <Badge variant="outline">Part of top-tier fund</Badge>}
                </div>
              </div>

              {/* Metadata */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Metadata</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Created Date</Label>
                    <p>{viewingManager.createdDate}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Created By</Label>
                    <p>{viewingManager.createdBy}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Last Modified</Label>
                    <p>{viewingManager.lastModified}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Total Opportunities</Label>
                    <p>{viewingManager.totalOpportunities}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewingManager(null)}>
              Close
            </Button>
            {viewingManager && (
              <Button onClick={() => {
                setViewingManager(null);
                handleEdit(viewingManager);
              }}>
                Edit
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={!!editingManager} onOpenChange={() => {
        setEditingManager(null);
        resetForm();
      }}>
        <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Asset Manager</DialogTitle>
            <DialogDescription>
              Update asset manager information and details
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-6 py-4">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Basic Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-name">Name *</Label>
                  <Input id="edit-name" value={formData.name || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    name: e.target.value
                  }))} placeholder="Enter asset manager name..." />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="edit-type">Type</Label>
                  <Select value={formData.type || ''} onValueChange={value => setFormData(prev => ({
                    ...prev,
                    type: value
                  }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Private Equity">Private Equity</SelectItem>
                      <SelectItem value="Real Estate">Real Estate</SelectItem>
                      <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                      <SelectItem value="Venture Capital">Venture Capital</SelectItem>
                      <SelectItem value="Credit">Credit</SelectItem>
                      <SelectItem value="Hedge Fund">Hedge Fund</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="edit-location">Location</Label>
                  <Input id="edit-location" value={formData.location || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    location: e.target.value
                  }))} placeholder="Enter location..." />
                </div>
                
                <div className="grid gap-2 md:col-span-2">
                  <Label htmlFor="edit-description">Description</Label>
                  <Textarea id="edit-description" value={formData.description || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    description: e.target.value
                  }))} placeholder="Enter description..." rows={2} />
                </div>
              </div>
            </div>

            {/* Fund Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Fund Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-fundSize">Fund Size ($)</Label>
                  <Input id="edit-fundSize" type="number" value={formData.fundSize || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    fundSize: parseFloat(e.target.value) || undefined
                  }))} placeholder="Enter fund size..." />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="edit-vintageYear">Vintage Year</Label>
                  <Input id="edit-vintageYear" type="number" value={formData.vintageYear || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    vintageYear: parseInt(e.target.value) || undefined
                  }))} placeholder="Enter vintage year..." />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="edit-fundRaisedTillDate">Fund Raised Till Date ($)</Label>
                  <Input id="edit-fundRaisedTillDate" type="number" value={formData.fundRaisedTillDate || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    fundRaisedTillDate: parseFloat(e.target.value) || undefined
                  }))} placeholder="Enter amount raised..." />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="edit-fundClosingTimeline">Fund Closing Timeline</Label>
                  <Input id="edit-fundClosingTimeline" value={formData.fundClosingTimeline || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    fundClosingTimeline: e.target.value
                  }))} placeholder="e.g., Q4 2024" />
                </div>
              </div>
            </div>

            {/* Firm Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Firm Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-firmAUM">Firm AUM ($)</Label>
                  <Input id="edit-firmAUM" type="number" value={formData.firmAUM || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    firmAUM: parseFloat(e.target.value) || undefined
                  }))} placeholder="Enter firm AUM..." />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="edit-yearsInBusiness">Years in Business</Label>
                  <Input id="edit-yearsInBusiness" type="number" value={formData.yearsInBusiness || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    yearsInBusiness: parseInt(e.target.value) || undefined
                  }))} placeholder="Enter years in business..." />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="edit-numberOfFunds">Number of Previous Funds</Label>
                  <Input id="edit-numberOfFunds" type="number" value={formData.numberOfFunds || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    numberOfFunds: parseInt(e.target.value) || undefined
                  }))} placeholder="Enter number of funds..." />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="edit-investmentTeamSize">Investment Team Size</Label>
                  <Input id="edit-investmentTeamSize" type="number" value={formData.investmentTeamSize || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    investmentTeamSize: parseInt(e.target.value) || undefined
                  }))} placeholder="Enter team size..." />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="edit-keyPersonRisk">Key Person Risk</Label>
                  <Select value={formData.keyPersonRisk || ''} onValueChange={(value: 'Low' | 'Medium' | 'High') => setFormData(prev => ({
                    ...prev,
                    keyPersonRisk: value
                  }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select risk level..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Strategy & Positioning */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Strategy & Positioning</h3>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-fundStrategy">Fund Strategy</Label>
                  <Textarea id="edit-fundStrategy" value={formData.fundStrategy || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    fundStrategy: e.target.value
                  }))} placeholder="Describe the fund's investment strategy..." rows={2} />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="edit-uspDifferentiator">USP & Differentiator</Label>
                  <Textarea id="edit-uspDifferentiator" value={formData.uspDifferentiator || ''} onChange={e => setFormData(prev => ({
                    ...prev,
                    uspDifferentiator: e.target.value
                  }))} placeholder="What sets this manager apart..." rows={2} />
                </div>
              </div>
            </div>

            {/* Flags */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Manager Characteristics</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="edit-isManagerFirstFund" checked={formData.isManagerFirstFund || false} onCheckedChange={checked => setFormData(prev => ({
                    ...prev,
                    isManagerFirstFund: !!checked
                  }))} />
                  <Label htmlFor="edit-isManagerFirstFund">First-time fund manager</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox id="edit-isGPFromTopTierFund" checked={formData.isGPFromTopTierFund || false} onCheckedChange={checked => setFormData(prev => ({
                    ...prev,
                    isGPFromTopTierFund: !!checked
                  }))} />
                  <Label htmlFor="edit-isGPFromTopTierFund">GP from top-tier fund</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox id="edit-isPartOfTopTierFund" checked={formData.isPartOfTopTierFund || false} onCheckedChange={checked => setFormData(prev => ({
                    ...prev,
                    isPartOfTopTierFund: !!checked
                  }))} />
                  <Label htmlFor="edit-isPartOfTopTierFund">Part of top-tier fund</Label>
                </div>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setEditingManager(null);
              resetForm();
            }}>
              Cancel
            </Button>
            <Button onClick={handleUpdate}>
              Update Asset Manager
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};