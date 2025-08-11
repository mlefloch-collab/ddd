import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ReportChart } from '@/components/ui/report-chart';
import { ReportMetricCard } from '@/components/ui/report-metric-card';
import { ReportSectionCard } from '@/components/ui/report-section-card';
import { PRESCREENING_FIELDS, PRESCREENING_SECTIONS } from '@/config/prescreeningFields';
import { 
  TrendingUp, 
  Users, 
  MapPin, 
  Building, 
  DollarSign,
  Target,
  Calendar,
  Award,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface EnhancedReportPreviewProps {
  formData: any;
  onFieldClick: (fieldName: string) => void;
}

export const EnhancedReportPreview: React.FC<EnhancedReportPreviewProps> = ({
  formData,
  onFieldClick
}) => {
  const formatCurrency = (value: number) => {
    if (!value) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    if (!value) return 'N/A';
    return `${value}%`;
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white p-8">
        <div className="absolute inset-0 bg-opacity-30"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 
                className="text-4xl font-bold mb-2 cursor-pointer hover:bg-white/10 rounded px-2 py-1 transition-colors"
                onClick={() => onFieldClick('title')}
                title="Click to edit title"
              >
                {formData.title || formData.opportunityName || 'Investment Opportunity'}
              </h1>
              <p className="text-xl opacity-90">Pre-Screening Analysis Report</p>
            </div>
            <div className="text-right">
              <Badge 
                variant="secondary" 
                className="mb-2 text-blue-900 bg-white/20 cursor-pointer hover:bg-white/30 transition-colors"
                onClick={() => onFieldClick('prescreeningRecordType')}
                title="Click to edit asset class"
              >
                {formData.prescreeningRecordType || formData.assetClass || 'Private Equity'}
              </Badge>
              <p className="text-sm opacity-75">Generated: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
          
          {/* Key Metrics Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div 
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center cursor-pointer hover:bg-white/20 transition-colors"
              onClick={() => onFieldClick('fundSize')}
              title="Click to edit fund size"
            >
              <DollarSign className="h-6 w-6 mx-auto mb-2 opacity-75" />
              <p className="text-2xl font-bold">{formatCurrency(formData.fundSize)}</p>
              <p className="text-xs opacity-75">Fund Size</p>
            </div>
            <div 
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center cursor-pointer hover:bg-white/20 transition-colors"
              onClick={() => onFieldClick('targetIRRNet')}
              title="Click to edit target IRR"
            >
              <TrendingUp className="h-6 w-6 mx-auto mb-2 opacity-75" />
              <p className="text-2xl font-bold">{formatPercentage(formData.targetIRRNetFrom || formData.targetIrrNetFrom)}</p>
              <p className="text-xs opacity-75">Target IRR</p>
            </div>
            <div 
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center cursor-pointer hover:bg-white/20 transition-colors"
              onClick={() => onFieldClick('fundTerm')}
              title="Click to edit fund term"
            >
              <Calendar className="h-6 w-6 mx-auto mb-2 opacity-75" />
              <p className="text-2xl font-bold">{formData.fundTerm || 'N/A'}</p>
              <p className="text-xs opacity-75">Fund Term (Years)</p>
            </div>
            <div 
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center cursor-pointer hover:bg-white/20 transition-colors"
              onClick={() => onFieldClick('numberOfAcquisitions')}
              title="Click to edit number of acquisitions"
            >
              <Target className="h-6 w-6 mx-auto mb-2 opacity-75" />
              <p className="text-2xl font-bold">{formData.numberOfAcquisitions || 'N/A'}</p>
              <p className="text-xs opacity-75">Portfolio Companies</p>
            </div>
          </div>
        </div>
      </div>

      {/* Executive Summary */}
      <ReportSectionCard 
        title="Executive Summary" 
        badge="Key Highlights"
        onEdit={() => onFieldClick('opportunityDescription')}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <p 
              className="text-gray-700 leading-relaxed cursor-pointer hover:bg-muted/20 rounded p-2 transition-colors"
              onClick={() => onFieldClick('opportunityDescription')}
              title="Click to edit opportunity description"
            >
              {formData.opportunityDescription || 'No description available'}
            </p>
            <div 
              className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors"
              onClick={() => onFieldClick('strategicFit')}
              title="Click to edit strategic fit"
            >
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900">Strategic Fit</h4>
                <p className="text-sm text-gray-600 mt-1">
                  {formData.strategicFit || 'Strategic alignment assessment pending'}
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <ReportMetricCard
              title="Investment Stage"
              value={formData.stageOfInvestment || 'TBD'}
              onClick={() => onFieldClick('stageOfInvestment')}
            />
            <ReportMetricCard
              title="Sector Focus"
              value={formData.sectorFocus || 'Multi-Sector'}
              onClick={() => onFieldClick('sectorFocus')}
            />
          </div>
        </div>
      </ReportSectionCard>

      {/* Financial Overview */}
      <ReportSectionCard 
        title="Financial Overview" 
        badge="Performance Targets"
        onEdit={() => onFieldClick('targetIrrGrossFrom')}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 
              className="font-medium text-gray-900 mb-4 cursor-pointer hover:text-primary transition-colors p-2 hover:bg-muted/20 rounded"
              onClick={() => onFieldClick('performanceTargetsSection')}
              title="Click to edit performance targets section"
            >
              Return Targets
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <ReportMetricCard
                title="Gross IRR"
                value={`${formData.targetIrrGrossFrom || formData.targetIRRGrossFrom || 0}% - ${formData.targetIrrGrossTo || formData.targetIRRGrossTo || 0}%`}
                onClick={() => onFieldClick('targetIRRGross')}
              />
              <ReportMetricCard
                title="Net IRR"
                value={`${formData.targetIrrNetFrom || formData.targetIRRNetFrom || 0}% - ${formData.targetIrrNetTo || formData.targetIRRNetTo || 0}%`}
                onClick={() => onFieldClick('targetIRRNet')}
              />
              <ReportMetricCard
                title="Gross MOIC"
                value={`${formData.targetMoicGrossFrom || formData.targetMOICGrossFrom || 0}x - ${formData.targetMoicGrossTo || formData.targetMOICGrossTo || 0}x`}
                onClick={() => onFieldClick('targetMOICGross')}
              />
              <ReportMetricCard
                title="Net MOIC"
                value={`${formData.targetMoicNetFrom || formData.targetMOICNetFrom || 0}x - ${formData.targetMoicNetTo || formData.targetMOICNetTo || 0}x`}
                onClick={() => onFieldClick('targetMOICNet')}
              />
            </div>
          </div>
          <div>
            <h4 
              className="font-medium text-gray-900 mb-4 cursor-pointer hover:text-primary transition-colors p-2 hover:bg-muted/20 rounded"
              onClick={() => onFieldClick('performanceScenario')}
              title="Click to edit performance scenarios chart"
            >
              Performance Scenarios
            </h4>
            <div 
              className="cursor-pointer hover:bg-muted/10 rounded-lg transition-colors p-2"
              onClick={() => onFieldClick('performanceScenario')}
              title="Click to edit performance chart"
            >
              <ReportChart title="TVPI Scenarios" type="bar" />
            </div>
          </div>
        </div>
      </ReportSectionCard>

      {/* Fund Strategy & Structure */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReportSectionCard 
          title="Fund Strategy" 
          onEdit={() => onFieldClick('fundStrategy')}
        >
          <div className="space-y-4">
            <p 
              className="text-gray-700 cursor-pointer hover:bg-muted/20 rounded p-2 transition-colors"
              onClick={() => onFieldClick('fundStrategy')}
              title="Click to edit fund strategy"
            >
              {formData.fundStrategy || 'Fund strategy details to be provided'}
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div 
                className="text-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-muted/30 transition-colors"
                onClick={() => onFieldClick('investmentPeriod')}
                title="Click to edit investment period"
              >
                <p className="text-2xl font-bold text-blue-600">{formData.investmentPeriod || 'N/A'}</p>
                <p className="text-xs text-gray-600">Investment Period (Years)</p>
              </div>
              <div 
                className="text-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-muted/30 transition-colors"
                onClick={() => onFieldClick('fundTerm')}
                title="Click to edit fund term"
              >
                <p className="text-2xl font-bold text-blue-600">{formData.fundTerm || 'N/A'}</p>
                <p className="text-xs text-gray-600">Fund Term (Years)</p>
              </div>
            </div>
          </div>
        </ReportSectionCard>

        <ReportSectionCard 
          title="Fee Structure" 
          onEdit={() => onFieldClick('managementFee')}
        >
          <div className="space-y-4">
            <div className="space-y-3">
              <div 
                className="flex justify-between items-center p-3 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors"
                onClick={() => onFieldClick('managementFee')}
                title="Click to edit management fee"
              >
                <span className="text-sm font-medium">Management Fee</span>
                <span className="text-sm">{formData.managementFee || 'TBD'}</span>
              </div>
              <div 
                className="flex justify-between items-center p-3 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors"
                onClick={() => onFieldClick('carriedInterest')}
                title="Click to edit carried interest"
              >
                <span className="text-sm font-medium">Carried Interest</span>
                <span className="text-sm">{formData.carriedInterest || 'TBD'}</span>
              </div>
              <div 
                className="flex justify-between items-center p-3 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors"
                onClick={() => onFieldClick('gpCommitmentPercent')}
                title="Click to edit GP commitment"
              >
                <span className="text-sm font-medium">GP Commitment</span>
                <span className="text-sm font-bold text-green-700">
                  {formatPercentage(formData.gpCommitmentPercent)} ({formatCurrency(formData.gpCommitmentUsd)})
                </span>
              </div>
            </div>
          </div>
        </ReportSectionCard>
      </div>

      {/* Track Record */}
      <ReportSectionCard 
        title="Track Record & Performance" 
        badge="Historical Performance"
        onEdit={() => onFieldClick('trackRecordBrief')}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <p 
              className="text-gray-700 mb-4 cursor-pointer hover:bg-muted/20 rounded p-2 transition-colors"
              onClick={() => onFieldClick('trackRecordBrief')}
              title="Click to edit track record"
            >
              {formData.trackRecordBrief || 'Track record information to be provided'}
            </p>
            <div className="grid grid-cols-3 gap-4">
              <ReportMetricCard
                title="Total Acquisitions"
                value={formData.numberOfAcquisitions || 'N/A'}
                onClick={() => onFieldClick('numberOfAcquisitions')}
              />
              <ReportMetricCard
                title="Gross MOIC"
                value={`${formData.grossMoicAcrossFunds || 'N/A'}x`}
                trend="up"
                onClick={() => onFieldClick('grossMoicAcrossFunds')}
              />
              <ReportMetricCard
                title="Loss Ratio"
                value={formData.lossRatio || 'N/A'}
                onClick={() => onFieldClick('lossRatio')}
              />
            </div>
          </div>
          <div>
            <div 
              className="cursor-pointer hover:bg-muted/10 rounded-lg transition-colors p-2"
              onClick={() => onFieldClick('performanceHistory')}
              title="Click to edit performance history chart"
            >
              <ReportChart title="Performance History" type="line" />
            </div>
          </div>
        </div>
      </ReportSectionCard>

      {/* Team & Portfolio */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReportSectionCard 
          title="Team Overview" 
          onEdit={() => onFieldClick('managementTeamOverview')}
        >
          <div className="space-y-4">
            <p 
              className="text-gray-700 text-sm cursor-pointer hover:bg-muted/20 rounded p-2 transition-colors"
              onClick={() => onFieldClick('managementTeamOverview')}
              title="Click to edit team overview"
            >
              {formData.managementTeamOverview || 'Team information to be provided'}
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium">Key Expertise</span>
              </div>
              <p 
                className="text-sm text-gray-600 ml-6 cursor-pointer hover:bg-muted/20 rounded p-1 transition-colors"
                onClick={() => onFieldClick('keyPartnersExpertise')}
                title="Click to edit key expertise"
              >
                {formData.keyPartnersExpertise || 'Partner expertise details pending'}
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Award className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Notable Achievements</span>
              </div>
              <p 
                className="text-sm text-gray-600 ml-6 cursor-pointer hover:bg-muted/20 rounded p-1 transition-colors"
                onClick={() => onFieldClick('notableAchievements')}
                title="Click to edit achievements"
              >
                {formData.notableAchievements || 'Achievement details pending'}
              </p>
            </div>
          </div>
        </ReportSectionCard>

        <ReportSectionCard 
          title="Current Portfolio" 
          onEdit={() => onFieldClick('currentPortfolioBrief')}
        >
          <div className="space-y-4">
            <div 
              className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg cursor-pointer hover:from-blue-100 hover:to-indigo-200 transition-colors"
              onClick={() => onFieldClick('numberOfActiveCompanies')}
              title="Click to edit number of active companies"
            >
              <p className="text-3xl font-bold text-blue-600">{formData.numberOfActiveCompanies || 'N/A'}</p>
              <p className="text-sm text-gray-600">Active Portfolio Companies</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Building className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium">Sector Distribution</span>
              </div>
              <p 
                className="text-sm text-gray-600 ml-6 cursor-pointer hover:bg-muted/20 rounded p-1 transition-colors"
                onClick={() => onFieldClick('sectorsInPortfolio')}
                title="Click to edit sector distribution"
              >
                {formData.sectorsInPortfolio || 'Sector breakdown pending'}
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Geographic Spread</span>
              </div>
              <p 
                className="text-sm text-gray-600 ml-6 cursor-pointer hover:bg-muted/20 rounded p-1 transition-colors"
                onClick={() => onFieldClick('geographicSpreadPortfolio')}
                title="Click to edit geographic spread"
              >
                {formData.geographicSpreadPortfolio || 'Geographic details pending'}
              </p>
            </div>
          </div>
        </ReportSectionCard>
      </div>

      {/* Risk & Merits Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReportSectionCard 
          title="Key Merits" 
          badge="Investment Strengths"
          onEdit={() => onFieldClick('keyMerits')}
        >
          <div className="space-y-3">
            {(formData.keyMerits || '').split('\n').filter(Boolean).map((merit: string, index: number) => (
              <div 
                key={index} 
                className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors"
                onClick={() => onFieldClick('keyMerits')}
                title="Click to edit key merits"
              >
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-700">{merit.replace('•', '').trim()}</span>
              </div>
            ))}
            {!(formData.keyMerits || '').trim() && (
              <p 
                className="text-gray-500 text-sm cursor-pointer hover:bg-muted/20 rounded p-2 transition-colors"
                onClick={() => onFieldClick('keyMerits')}
                title="Click to add key merits"
              >
                Key merits to be identified
              </p>
            )}
          </div>
        </ReportSectionCard>

        <ReportSectionCard 
          title="Key Risks" 
          badge="Risk Assessment"
          onEdit={() => onFieldClick('keyRisks')}
        >
          <div className="space-y-3">
            {(formData.keyRisks || '').split('\n').filter(Boolean).map((risk: string, index: number) => (
              <div 
                key={index} 
                className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg cursor-pointer hover:bg-red-100 transition-colors"
                onClick={() => onFieldClick('keyRisks')}
                title="Click to edit key risks"
              >
                <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-700">{risk.replace('•', '').trim()}</span>
              </div>
            ))}
            {!(formData.keyRisks || '').trim() && (
              <p 
                className="text-gray-500 text-sm cursor-pointer hover:bg-muted/20 rounded p-2 transition-colors"
                onClick={() => onFieldClick('keyRisks')}
                title="Click to add key risks"
              >
                Risk assessment to be completed
              </p>
            )}
          </div>
        </ReportSectionCard>
      </div>

      {/* Additional Considerations */}
      <ReportSectionCard 
        title="Additional Considerations" 
        onEdit={() => onFieldClick('specialConditions')}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 
              className="font-medium text-gray-900 mb-3 cursor-pointer hover:text-primary transition-colors p-1 hover:bg-muted/20 rounded"
              onClick={() => onFieldClick('specialConditions')}
              title="Click to edit special conditions"
            >
              Special Conditions
            </h4>
            <p 
              className="text-sm text-gray-600 cursor-pointer hover:bg-muted/20 rounded p-2 transition-colors"
              onClick={() => onFieldClick('specialConditions')}
              title="Click to edit special conditions"
            >
              {formData.specialConditions || 'No special conditions identified'}
            </p>
          </div>
          <div>
            <h4 
              className="font-medium text-gray-900 mb-3 cursor-pointer hover:text-primary transition-colors p-1 hover:bg-muted/20 rounded"
              onClick={() => onFieldClick('regulatoryConcerns')}
              title="Click to edit regulatory considerations"
            >
              Regulatory Considerations
            </h4>
            <p 
              className="text-sm text-gray-600 cursor-pointer hover:bg-muted/20 rounded p-2 transition-colors"
              onClick={() => onFieldClick('regulatoryConcerns')}
              title="Click to edit regulatory considerations"
            >
              {formData.regulatoryConcerns || 'Standard regulatory framework applies'}
            </p>
          </div>
          <div>
            <h4 
              className="font-medium text-gray-900 mb-3 cursor-pointer hover:text-primary transition-colors p-1 hover:bg-muted/20 rounded"
              onClick={() => onFieldClick('operationalConsiderations')}
              title="Click to edit operational notes"
            >
              Operational Notes
            </h4>
            <p 
              className="text-sm text-gray-600 cursor-pointer hover:bg-muted/20 rounded p-2 transition-colors"
              onClick={() => onFieldClick('operationalConsiderations')}
              title="Click to edit operational notes"
            >
              {formData.operationalConsiderations || 'Standard operational procedures'}
            </p>
          </div>
        </div>
      </ReportSectionCard>

      {/* Footer */}
      <div className="text-center py-8 border-t border-gray-200">
        <p className="text-sm text-gray-500">
          This pre-screening report is confidential and intended for internal use only.
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Generated on {new Date().toLocaleDateString()} • Status: {formData.reportStatus || 'Draft'}
        </p>
      </div>
    </div>
  );
};