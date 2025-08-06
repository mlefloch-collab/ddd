
import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { TasksAndRequests } from '@/components/TasksAndRequests';
import { 
  ArrowLeft, 
  Building, 
  Calendar, 
  DollarSign, 
  MapPin, 
  TrendingUp, 
  User, 
  FileText, 
  MessageSquare, 
  Clock,
  BarChart3,
  Target,
  CheckCircle2,
  AlertCircle,
  Plus,
  Edit
} from 'lucide-react';

export const OpportunityDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock opportunity data
  const opportunity = {
    id: 'OP-2025-001',
    name: 'Nordic Healthcare Platform',
    description: 'Digital healthcare solutions serving 2M+ patients across Scandinavia with AI-powered diagnostics and telemedicine capabilities',
    status: 'Due Diligence',
    assetClass: 'Private Equity',
    value: '$85M',
    analyst: 'Sarah Chen',
    dateAdded: '2025-01-15',
    source: 'AI Sourced',
    priority: 'High',
    fitScore: 94,
    strategicFit: 'excellent',
    stage: 'Growth',
    geography: 'Europe',
    sector: 'Healthcare Technology',
    
    // Detailed information
    companyDetails: {
      founded: '2018',
      employees: '450+',
      headquarters: 'Stockholm, Sweden',
      website: 'www.nordichealthcare.com',
      ceo: 'Dr. Erik Andersson'
    },
    
    financials: {
      revenue: '$42M',
      ebitda: '$12M',
      growth: '35%',
      margins: '28%'
    },
    
    keyMetrics: {
      patients: '2.1M',
      providers: '850+',
      retention: '94%',
      nps: '72'
    }
  };

  // Handle navigation state from opportunity list
  useEffect(() => {
    const state = location.state;
    if (state?.activeTab) {
      setActiveTab(state.activeTab.toLowerCase());
    }
  }, [location.state]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pre-Screening': return 'bg-yellow-100 text-yellow-800';
      case 'Due Diligence': return 'bg-purple-100 text-purple-800';
      case 'IC Review': return 'bg-blue-100 text-blue-800';
      case 'Approved': return 'bg-green-100 text-green-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getFitScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  const getStrategicFitColor = (fit: string) => {
    switch (fit.toLowerCase()) {
      case 'excellent': return 'bg-green-500';
      case 'good': return 'bg-yellow-500';
      case 'poor': return 'bg-red-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/opportunities">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Opportunities
          </Link>
        </Button>
      </div>

      {/* Opportunity Header */}
      <div className="bg-white rounded-lg shadow-sm border mb-6">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-2xl font-bold text-slate-900">{opportunity.name}</h1>
                <Badge className={getStatusColor(opportunity.status)}>
                  {opportunity.status}
                </Badge>
                <Badge variant="outline">{opportunity.source}</Badge>
              </div>
              <p className="text-slate-600 mb-4 max-w-3xl">{opportunity.description}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Note
              </Button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 text-sm">
            <div>
              <div className="text-slate-500 mb-1">Strategic Fit</div>
              <div className="flex items-center space-x-2">
                <div className={`h-2 w-16 rounded-full ${getStrategicFitColor(opportunity.strategicFit)}`}></div>
                <span className="font-medium capitalize">{opportunity.strategicFit}</span>
              </div>
            </div>
            
            <div>
              <div className="text-slate-500 mb-1">Investment Value</div>
              <div className="font-semibold text-lg">{opportunity.value}</div>
            </div>
            
            <div>
              <div className="text-slate-500 mb-1">Asset Class</div>
              <div className="font-medium">{opportunity.assetClass}</div>
            </div>
            
            <div>
              <div className="text-slate-500 mb-1">Lead Analyst</div>
              <div className="font-medium">{opportunity.analyst}</div>
            </div>
            
            <div>
              <div className="text-slate-500 mb-1">Geography</div>
              <div className="font-medium">{opportunity.geography}</div>
            </div>
            
            <div>
              <div className="text-slate-500 mb-1">Sector</div>
              <div className="font-medium">{opportunity.sector}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="financials">Financials</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Overview Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building className="h-5 w-5 mr-2" />
                  Company Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-slate-500">Founded:</span>
                    <div className="font-medium">{opportunity.companyDetails.founded}</div>
                  </div>
                  <div>
                    <span className="text-slate-500">Employees:</span>
                    <div className="font-medium">{opportunity.companyDetails.employees}</div>
                  </div>
                  <div>
                    <span className="text-slate-500">HQ:</span>
                    <div className="font-medium">{opportunity.companyDetails.headquarters}</div>
                  </div>
                  <div>
                    <span className="text-slate-500">CEO:</span>
                    <div className="font-medium">{opportunity.companyDetails.ceo}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Key Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-slate-500">Patients Served:</span>
                    <div className="font-medium">{opportunity.keyMetrics.patients}</div>
                  </div>
                  <div>
                    <span className="text-slate-500">Healthcare Providers:</span>
                    <div className="font-medium">{opportunity.keyMetrics.providers}</div>
                  </div>
                  <div>
                    <span className="text-slate-500">Retention Rate:</span>
                    <div className="font-medium">{opportunity.keyMetrics.retention}</div>
                  </div>
                  <div>
                    <span className="text-slate-500">NPS Score:</span>
                    <div className="font-medium">{opportunity.keyMetrics.nps}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="financials" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Financial Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">{opportunity.financials.revenue}</div>
                  <div className="text-sm text-slate-500">Revenue</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">{opportunity.financials.ebitda}</div>
                  <div className="text-sm text-slate-500">EBITDA</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{opportunity.financials.growth}</div>
                  <div className="text-sm text-slate-500">Growth Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">{opportunity.financials.margins}</div>
                  <div className="text-sm text-slate-500">EBITDA Margin</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          {/* Activity Sections */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Navigation Sidebar */}
            <div className="space-y-2">
              <h3 className="font-semibold text-slate-700 mb-3">Activity Sections</h3>
              <div className="space-y-1">
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Dashboard
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Deliverables
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start bg-slate-100">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  To-Do
                </Button>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="md:col-span-3">
              <div className="bg-white rounded-lg border p-6">
                <h2 className="text-xl font-semibold mb-6">To-Do</h2>
                <TasksAndRequests />
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="documents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center text-slate-500 py-8">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No documents uploaded yet.</p>
                <Button className="mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Upload Documents
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
