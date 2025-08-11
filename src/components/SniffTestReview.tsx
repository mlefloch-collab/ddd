import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { CheckCircle, X, Eye, EyeOff, Target, TrendingUp, DollarSign, Calendar, ArrowLeft } from 'lucide-react';

// Small sentiment badge used in sections
type Sentiment = 'positive' | 'neutral' | 'negative';
const SentimentBadge: React.FC<{ sentiment: Sentiment }> = ({ sentiment }) => {
  const map = {
    positive: { label: 'Positive', dot: 'bg-green-500', text: 'text-green-700', border: 'border-green-200' },
    neutral: { label: 'Neutral', dot: 'bg-slate-400', text: 'text-slate-700', border: 'border-slate-200' },
    negative: { label: 'Negative', dot: 'bg-red-500', text: 'text-red-700', border: 'border-red-200' },
  } as const;
  const m = map[sentiment];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs border ${m.border} ${m.text}`}>
      <span className={`h-2 w-2 rounded-full ${m.dot}`} />
      {m.label}
    </span>
  );
};

export const SniffTestReview = () => {
  const {
    id
  } = useParams();
  const navigate = useNavigate();
  const [comments, setComments] = useState('');
  const [recommendation, setRecommendation] = useState<'proceed' | 'reject' | null>(null);
  const [hiddenFields, setHiddenFields] = useState<string[]>([]);

  // AI analysis state (simple client-side generation for now)
  const [analysis, setAnalysis] = useState<{ summary: string; financial: string; fit: string}>({ summary: '', financial: '', fit: '' });
  const [analysisLoading, setAnalysisLoading] = useState<boolean>(false);

  const pretty = (s: string) => s.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());
  const parsePercent = (str?: string) => {
    if (!str) return 0;
    const m = String(str).match(/-?\d+(\.\d+)?/);
    return m ? parseFloat(m[0]) : 0;
  };

  const computeSummarySentiment = (): Sentiment => {
    const s = opportunity.fitScore;
    if (s >= 85) return 'positive';
    if (s >= 70) return 'neutral';
    return 'negative';
  };
  const computeFinancialSentiment = (): Sentiment => {
    const growth = parsePercent(opportunity.keyMetrics.growth);
    const margin = parsePercent(opportunity.keyMetrics.margin);
    const retention = parsePercent(opportunity.keyMetrics.retention);
    let score = 0;
    if (growth >= 30) score++;
    if (margin >= 20) score++;
    if (retention >= 90) score++;
    if (score >= 2) return 'positive';
    if (score === 1) return 'neutral';
    return 'negative';
  };
  const computeFitSentiment = (): Sentiment => {
    const values = Object.values(opportunity.fitAnalysis) as number[];
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    if (avg >= 85) return 'positive';
    if (avg >= 70) return 'neutral';
    return 'negative';
  };

  React.useEffect(() => {
    setAnalysisLoading(true);
    const growth = parsePercent(opportunity.keyMetrics.growth);
    const margin = parsePercent(opportunity.keyMetrics.margin);
    const retention = parsePercent(opportunity.keyMetrics.retention);

    const fitEntries = Object.entries(opportunity.fitAnalysis) as [string, number][];
    const topArea = [...fitEntries].sort((a, b) => b[1] - a[1])[0]?.[0] || 'fit';
    const lowArea = [...fitEntries].sort((a, b) => a[1] - b[1])[0]?.[0] || 'fit';

    const summarySent = computeSummarySentiment();
    const summaryLabel = summarySent === 'positive' ? 'strong' : summarySent === 'neutral' ? 'moderate' : 'weak';

    const summaryText = `Overall fit score of ${opportunity.fitScore}% indicates ${summaryLabel} alignment with the mandate. Prioritize ${pretty(lowArea)} in next steps while preserving strengths in ${pretty(topArea)}.`;

    const finSent = computeFinancialSentiment();
    const finReco = finSent === 'positive'
      ? 'Outlook is favorable; consider accelerating go-to-market and pricing optimization.'
      : finSent === 'neutral'
      ? 'Mixed signals; validate unit economics and cohort stability before scaling.'
      : 'Caution; focus on margin improvement and churn mitigation before proceeding.';
    const financialText = `Financial profile shows ${growth}% YoY growth, ${margin}% EBITDA margin and ${retention}% retention. ${finReco}`;

    const fitSent = computeFitSentiment();
    const fitReco = fitSent === 'positive'
      ? 'Advance to diligence with emphasis on sustaining competitive advantages.'
      : fitSent === 'neutral'
      ? 'Targeted diligence recommended around weaker alignment areas.'
      : 'Reassess strategic rationale; mitigate weakest-fit categories before moving forward.';
    const fitText = `Strategic fit is strongest in ${pretty(topArea)} and weakest in ${pretty(lowArea)}. ${fitReco}`;

    setTimeout(() => {
      setAnalysis({ summary: summaryText, financial: financialText, fit: fitText });
      setAnalysisLoading(false);
    }, 400);
  }, []);

  const opportunity = {
    id: 'OP-2025-001',
    name: 'Nordic Healthcare Platform',
    description: 'Digital healthcare solutions serving 2M+ patients across Scandinavia',
    fitScore: 94,
    value: '$85M',
    assetClass: 'Private Equity',
    analyst: 'Sarah Chen',
    dateAdded: '2025-01-20',
    source: 'AI Sourced',
    aiSummary: 'High-growth healthcare technology platform with strong recurring revenue model and market-leading position in digital patient care. Strong financials with 40% YoY growth and expanding margins across Nordic markets.',
    keyMetrics: {
      revenue: '$18M ARR',
      growth: '45% YoY',
      ebitda: '$3.2M',
      margin: '26.7%',
      customers: '850+',
      retention: '95%'
    },
    fitAnalysis: {
      assetClassMatch: 95,
      sizeMatch: 90,
      sectorMatch: 88,
      geographyMatch: 100,
      riskProfile: 85
    }
  };
  const configurableFields = ['AI Summary', 'Key Metrics', 'Fit Analysis', 'Source Information', 'Date Added'];
  const toggleFieldVisibility = (field: string) => {
    setHiddenFields(prev => prev.includes(field) ? prev.filter(f => f !== field) : [...prev, field]);
  };
  const handleSubmit = () => {
    if (recommendation) {
      // In real app, would submit to API
      console.log('Sniff test submitted:', {
        recommendation,
        comments
      });
      navigate(`/approval/${id}`);
    }
  };
  return <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => navigate('/opportunities')} className="p-2">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Sniff Test Review</h1>
            <p className="text-slate-600">{opportunity.name}</p>
            <div className="flex items-center space-x-4 mt-2">
              <Badge className="bg-blue-100 text-blue-800">Sniff Test</Badge>
              <Badge variant="outline">Fit Score: {opportunity.fitScore}%</Badge>
            </div>
          </div>
        </div>
        
        {/* Field Visibility Controls */}
        <Card className="w-64">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Configure View</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {configurableFields.map(field => <div key={field} className="flex items-center space-x-2">
                <Checkbox id={field} checked={!hiddenFields.includes(field)} onCheckedChange={() => toggleFieldVisibility(field)} />
                <label htmlFor={field} className="text-sm cursor-pointer">
                  {field}
                </label>
                {hiddenFields.includes(field) ? <EyeOff size={14} className="text-slate-400" /> : <Eye size={14} className="text-slate-400" />}
              </div>)}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Summary */}
          {!hiddenFields.includes('AI Summary') && <Card>
              <CardHeader>
                <CardTitle>AI-Generated Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">{opportunity.aiSummary}</p>
                <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-sm font-medium">AI Insights</div>
                    <SentimentBadge sentiment={computeSummarySentiment()} />
                  </div>
                  <p className="text-sm text-slate-700">{analysis.summary || 'Generating insights...'}</p>
                </div>
              </CardContent>
            </Card>}

          {/* Key Metrics */}
          {!hiddenFields.includes('Key Metrics') && <Card>
              <CardHeader>
                <CardTitle>Key Performance Indicators</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Object.entries(opportunity.keyMetrics).map(([key, value]) => <div key={key} className="text-center p-3 bg-slate-50 rounded-lg">
                      <div className="text-xl font-bold text-slate-900">{value}</div>
                      <div className="text-sm text-slate-600 capitalize">
                        {key.replace(/([A-Z])/g, ' $1')}
                      </div>
                    </div>)}
                </div>
                <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-sm font-medium">Financial Overview - AI Analysis & Recommendations</div>
                    <SentimentBadge sentiment={computeFinancialSentiment()} />
                  </div>
                  <p className="text-sm text-slate-700">{analysis.financial || 'Generating insights...'}</p>
                </div>
              </CardContent>
            </Card>}

          {/* Fit Analysis */}
          {!hiddenFields.includes('Fit Analysis') && <Card>
              <CardHeader>
                <CardTitle>Strategic Fit Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(opportunity.fitAnalysis).map(([key, score]) => <div key={key}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                        <span className="font-medium">{score}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className={`h-2 rounded-full ${score >= 90 ? 'bg-green-500' : score >= 80 ? 'bg-yellow-500' : score >= 70 ? 'bg-orange-500' : 'bg-red-500'}`} style={{
                    width: `${score}%`
                  }} />
                      </div>
                    </div>)}
                </div>
                <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-sm font-medium">AI Analysis & Direction</div>
                    <SentimentBadge sentiment={computeFitSentiment()} />
                  </div>
                  <p className="text-sm text-slate-700">{analysis.fit || 'Generating insights...'}</p>
                </div>
              </CardContent>
            </Card>}

          {/* Comments Section */}
          <Card>
            <CardHeader>
              <CardTitle>Analyst Comments & Recommendation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea placeholder="Add your comments and analysis..." value={comments} onChange={e => setComments(e.target.value)} rows={4} />
              
              <div className="space-y-3">
                <div className="text-sm font-medium">Recommendation:</div>
                <div className="flex space-x-4">
                  <Button variant={recommendation === 'proceed' ? 'default' : 'outline'} onClick={() => setRecommendation('proceed')} className="flex items-center space-x-2">
                    <CheckCircle size={16} />
                    <span>Proceed to Due Diligence</span>
                  </Button>
                  <Button variant={recommendation === 'reject' ? 'destructive' : 'outline'} onClick={() => setRecommendation('reject')} className="flex items-center space-x-2">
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
          {/* Opportunity Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Opportunity Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Target className="h-4 w-4 text-slate-400" />
                <div>
                  <div className="text-sm text-slate-500">Asset Class</div>
                  <div className="font-medium">{opportunity.assetClass}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4 text-slate-400" />
                <div>
                  <div className="text-sm text-slate-500">Investment Size</div>
                  <div className="font-medium">{opportunity.value}</div>
                </div>
              </div>
              
              {!hiddenFields.includes('Source Information') && <div className="flex items-center space-x-2">
                  <TrendingUp className="h-4 w-4 text-slate-400" />
                  <div>
                    <div className="text-sm text-slate-500">Source</div>
                    <div className="font-medium">{opportunity.source}</div>
                  </div>
                </div>}
              
              {!hiddenFields.includes('Date Added') && <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  <div>
                    <div className="text-sm text-slate-500">Date Added</div>
                    <div className="font-medium">{opportunity.dateAdded}</div>
                  </div>
                </div>}
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full" onClick={handleSubmit} disabled={!recommendation}>
                Submit Review
              </Button>
              <Button variant="outline" className="w-full">
                Save Draft
              </Button>
              <Button variant="ghost" className="w-full">
                Request Additional Info
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>;
};