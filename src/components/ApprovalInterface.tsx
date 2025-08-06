
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { 
  CheckCircle, 
  X, 
  Clock,
  User,
  Calendar,
  FileText,
  AlertTriangle,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';

export const ApprovalInterface = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [approvalComments, setApprovalComments] = useState('');
  const [decision, setDecision] = useState<'approve' | 'reject' | null>(null);

  const sniffTestReport = {
    opportunityId: 'OP-2024-001',
    opportunityName: 'TechCorp Acquisition',
    analyst: 'Sarah Chen',
    reviewDate: '2024-01-20',
    recommendation: 'proceed',
    analystComments: 'Strong opportunity with excellent fit to our healthcare tech mandate. Company shows robust growth metrics and market leadership position. Recommend proceeding to full due diligence.',
    fitScore: 92,
    keyHighlights: [
      'Market-leading SaaS platform in healthcare workflow automation',
      'Strong recurring revenue model with 95% net retention',
      '45% YoY growth with expanding margins',
      'Experienced management team with proven track record'
    ],
    keyRisks: [
      'Increasing competition from large tech companies',
      'Regulatory changes in healthcare sector',
      'Customer concentration risk (top 10 = 40% of revenue)'
    ],
    financialSummary: {
      revenue: '$12M ARR',
      growth: '45% YoY',
      ebitda: '$3.2M',
      margin: '26.7%'
    }
  };

  const handleApprovalDecision = () => {
    if (decision) {
      // In real app, would submit to API
      console.log('Approval decision submitted:', { decision, approvalComments });
      if (decision === 'approve') {
        navigate(`/opportunities/${id}`);
      } else {
        navigate('/opportunities');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Approval Review</h1>
          <p className="text-slate-600">{sniffTestReport.opportunityName}</p>
          <div className="flex items-center space-x-4 mt-2">
            <Badge className="bg-orange-100 text-orange-800">Awaiting Approval</Badge>
            <Badge variant="outline">Fit Score: {sniffTestReport.fitScore}%</Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Sniff Test Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Sniff Test Report Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-slate-400" />
                  <div>
                    <div className="text-sm text-slate-500">Analyst</div>
                    <div className="font-medium">{sniffTestReport.analyst}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  <div>
                    <div className="text-sm text-slate-500">Review Date</div>
                    <div className="font-medium">{sniffTestReport.reviewDate}</div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {sniffTestReport.recommendation === 'proceed' ? (
                  <ThumbsUp className="h-5 w-5 text-green-600" />
                ) : (
                  <ThumbsDown className="h-5 w-5 text-red-600" />
                )}
                <Badge 
                  className={sniffTestReport.recommendation === 'proceed' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                  }
                >
                  Analyst Recommends: {sniffTestReport.recommendation === 'proceed' ? 'Proceed' : 'Reject'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Financial Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Financial Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(sniffTestReport.financialSummary).map(([key, value]) => (
                  <div key={key} className="text-center p-3 bg-slate-50 rounded-lg">
                    <div className="text-xl font-bold text-slate-900">{value}</div>
                    <div className="text-sm text-slate-600 capitalize">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Key Highlights & Risks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-green-700">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Key Highlights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {sniffTestReport.keyHighlights.map((highlight, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-orange-700">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Key Risks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {sniffTestReport.keyRisks.map((risk, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm">{risk}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Analyst Comments */}
          <Card>
            <CardHeader>
              <CardTitle>Analyst Comments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="text-slate-700">{sniffTestReport.analystComments}</p>
              </div>
            </CardContent>
          </Card>

          {/* Approval Decision */}
          <Card>
            <CardHeader>
              <CardTitle>Investment Lead Decision</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Add your approval comments and rationale..."
                value={approvalComments}
                onChange={(e) => setApprovalComments(e.target.value)}
                rows={4}
              />
              
              <div className="space-y-3">
                <div className="text-sm font-medium">Decision:</div>
                <div className="flex space-x-4">
                  <Button
                    variant={decision === 'approve' ? 'default' : 'outline'}
                    onClick={() => setDecision('approve')}
                    className="flex items-center space-x-2"
                  >
                    <CheckCircle size={16} />
                    <span>Approve for Due Diligence</span>
                  </Button>
                  <Button
                    variant={decision === 'reject' ? 'destructive' : 'outline'}
                    onClick={() => setDecision('reject')}
                    className="flex items-center space-x-2"
                  >
                    <X size={16} />
                    <span>Reject Opportunity</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Approval Workflow */}
          <Card>
            <CardHeader>
              <CardTitle>Approval Workflow</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle size={16} className="text-white" />
                </div>
                <div>
                  <div className="font-medium">Analyst Review</div>
                  <div className="text-sm text-slate-600">Completed</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <Clock size={16} className="text-white" />
                </div>
                <div>
                  <div className="font-medium">Investment Lead Approval</div>
                  <div className="text-sm text-slate-600">In Progress</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
                  <span className="text-xs text-slate-500">3</span>
                </div>
                <div>
                  <div className="font-medium text-slate-500">Due Diligence</div>
                  <div className="text-sm text-slate-400">Pending</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                className="w-full" 
                onClick={handleApprovalDecision}
                disabled={!decision}
              >
                Submit Decision
              </Button>
              <Button variant="outline" className="w-full">
                Request More Information
              </Button>
              <Button variant="ghost" className="w-full">
                Schedule Discussion
              </Button>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Time in Review</span>
                <span className="font-medium">2 days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Total Time</span>
                <span className="font-medium">5 days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Similar Deals Approved</span>
                <span className="font-medium">85%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
