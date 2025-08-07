import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { InvestmentTermsTable } from './memo-table';
import { 
  Building2, 
  Target, 
  BarChart3, 
  Users, 
  Lightbulb, 
  Award, 
  DollarSign, 
  TrendingUp, 
  PieChart, 
  LineChart, 
  CheckCircle2,
  AlertTriangle,
  Zap,
  Shield
} from 'lucide-react';

interface MemoData {
  keyInvestmentTerms: string;
  investmentOverview: string;
  assetManager: string;
  marketCompetition: string;
  foundersManagement: string;
  uspDifferentiator: string;
  productMarketFit: string;
  financials: string;
  businessPlan: string;
  valuation: string;
  metrics: string;
  swotAnalysis: string;
  keyMerits: string;
  keyRisks: string;
  investmentDecision: string;
  sources: Record<string, string>;
}

interface MemoPreviewProps {
  memoData: MemoData;
}

export function MemoPreview({ memoData }: MemoPreviewProps) {
  const sections = [
    {
      id: 'investmentOverview',
      title: 'Investment Overview',
      icon: <Target className="h-5 w-5 text-purple-600" />,
      color: 'border-purple-500',
      content: memoData.investmentOverview
    },
    {
      id: 'keyInvestmentTerms',
      title: 'Key Investment Terms',
      icon: <DollarSign className="h-5 w-5 text-emerald-600" />,
      color: 'border-emerald-500',
      component: <InvestmentTermsTable terms={memoData.keyInvestmentTerms} />
    },
    {
      id: 'assetManager',
      title: 'Asset Manager',
      icon: <Building2 className="h-5 w-5 text-green-600" />,
      color: 'border-green-500',
      content: memoData.assetManager
    },
    {
      id: 'marketCompetition',
      title: 'Market & Competition',
      icon: <BarChart3 className="h-5 w-5 text-orange-600" />,
      color: 'border-orange-500',
      content: memoData.marketCompetition
    },
    {
      id: 'uspDifferentiator',
      title: 'USP/Differentiator',
      icon: <Lightbulb className="h-5 w-5 text-yellow-600" />,
      color: 'border-yellow-500',
      content: memoData.uspDifferentiator
    },
    {
      id: 'productMarketFit',
      title: 'Product Market Fit',
      icon: <Award className="h-5 w-5 text-pink-600" />,
      color: 'border-pink-500',
      content: memoData.productMarketFit
    },
    {
      id: 'metrics',
      title: 'Metrics',
      icon: <LineChart className="h-5 w-5 text-teal-600" />,
      color: 'border-teal-500',
      content: memoData.metrics
    },
    {
      id: 'financials',
      title: 'Financials',
      icon: <DollarSign className="h-5 w-5 text-emerald-600" />,
      color: 'border-emerald-500',
      content: memoData.financials
    },
    {
      id: 'valuation',
      title: 'Valuation',
      icon: <PieChart className="h-5 w-5 text-red-600" />,
      color: 'border-red-500',
      content: memoData.valuation
    },
    {
      id: 'businessPlan',
      title: 'Business Plan & Use of Proceeds',
      icon: <TrendingUp className="h-5 w-5 text-blue-500" />,
      color: 'border-blue-500',
      content: memoData.businessPlan
    },
    {
      id: 'swotAnalysis',
      title: 'SWOT Analysis',
      icon: <Zap className="h-5 w-5 text-blue-600" />,
      color: 'border-blue-500',
      content: memoData.swotAnalysis
    },
    {
      id: 'keyMerits',
      title: 'Key Merits',
      icon: <CheckCircle2 className="h-5 w-5 text-green-600" />,
      color: 'border-green-500',
      content: memoData.keyMerits
    },
    {
      id: 'keyRisks',
      title: 'Key Risks',
      icon: <AlertTriangle className="h-5 w-5 text-red-600" />,
      color: 'border-red-500',
      content: memoData.keyRisks
    },
    {
      id: 'investmentDecision',
      title: 'Investment Decision',
      icon: <CheckCircle2 className="h-5 w-5 text-green-600" />,
      color: 'border-green-500',
      content: memoData.investmentDecision
    },
    {
      id: 'foundersManagement',
      title: 'Founder & Team',
      icon: <Users className="h-5 w-5 text-indigo-600" />,
      color: 'border-indigo-500',
      content: memoData.foundersManagement
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 p-6">
      {/* Header */}
      <div className="text-center border-b pb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Investment Committee Memo
        </h1>
        <p className="text-lg text-gray-600">Nordic Digital Health Solutions</p>
        <div className="flex justify-center space-x-4 mt-4">
          <Badge className="bg-blue-100 text-blue-800">Series B</Badge>
          <Badge className="bg-green-100 text-green-800">€25M Investment</Badge>
          <Badge className="bg-purple-100 text-purple-800">Healthcare Technology</Badge>
        </div>
      </div>

      {/* Executive Summary */}
      <Card className="border-l-4 border-blue-600 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center text-xl">
            <Target className="h-6 w-6 mr-3 text-blue-600" />
            Executive Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">
            Nordic Digital Health Solutions represents a compelling investment opportunity in the rapidly 
            growing digital health sector. The company has established a market-leading position with 65% 
            market share in the Nordic region, demonstrating strong competitive advantages through proprietary 
            technology and deep customer relationships.
          </p>
        </CardContent>
      </Card>

      {/* Main Sections */}
      {sections.map((section) => (
        <Card key={section.id} className={`border-l-4 ${section.color} shadow-sm hover:shadow-md transition-shadow`}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              {section.icon}
              <span className="ml-3">{section.title}</span>
              {memoData.sources[section.id] && (
                <Badge variant="outline" className="ml-auto text-xs">
                  Sources: {memoData.sources[section.id]?.split(',').length || 0}
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {section.component ? (
              section.component
            ) : (
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {section.content}
                </p>
              </div>
            )}
            {memoData.sources[section.id] && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  <strong>Sources:</strong> {memoData.sources[section.id]}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      {/* Investment Decision */}
      <Card className="border-l-4 border-green-600 shadow-lg bg-green-50">
        <CardHeader>
          <CardTitle className="flex items-center text-xl text-green-800">
            <CheckCircle2 className="h-6 w-6 mr-3" />
            Investment Decision
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose max-w-none">
            <p className="text-green-800 font-medium leading-relaxed">
              {memoData.investmentDecision}
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-white rounded-lg border">
              <div className="text-2xl font-bold text-green-600">€25M</div>
              <div className="text-sm text-gray-600">Investment Amount</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border">
              <div className="text-2xl font-bold text-blue-600">25-30%</div>
              <div className="text-sm text-gray-600">Expected IRR</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border">
              <div className="text-2xl font-bold text-purple-600">5-7 Years</div>
              <div className="text-sm text-gray-600">Investment Horizon</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center pt-6 border-t">
        <p className="text-sm text-gray-500">
          This document contains confidential and proprietary information. 
          Distribution is restricted to authorized investment committee members only.
        </p>
        <p className="text-xs text-gray-400 mt-2">
          Generated on {new Date().toLocaleDateString()} • Investment Committee Review
        </p>
      </div>
    </div>
  );
}