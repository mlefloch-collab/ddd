import { FieldConfig } from '@/types/opportunity';

export const PRESCREENING_SECTIONS = {
  OPPORTUNITY_OVERVIEW: 'Opportunity Overview (Quick Screening Essentials)',
  FUND_STRATEGY: 'Fund Strategy & Structure',
  PERFORMANCE_TARGETS: 'Key Performance Targets',
  FEES_ALIGNMENT: 'Fees & Alignment',
  TRACK_RECORD: 'Track Record & Performance History',
  TEAM_ANALYSIS: 'Team Analysis',
  CURRENT_PORTFOLIO: 'Current Portfolio',
  MERITS_RISKS: 'Key Merits & Key Risks',
  ADDITIONAL_NOTES: 'Additional Notes'
};

export interface PrescreeningFieldConfig extends Omit<FieldConfig, 'name'> {
  name: string;
  isOpportunityField?: boolean; // true if this field exists in opportunity fields
  isReportSpecific?: boolean; // true if this field is specific to prescreening report
  rangeFields?: {
    from: string;
    to: string;
  };
}

export const PRESCREENING_FIELDS: PrescreeningFieldConfig[] = [
  // 1. Opportunity Overview (Quick Screening Essentials)
  {
    name: 'title',
    label: 'Title',
    type: 'text',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true
  },
  {
    name: 'opportunityName',
    label: 'Opportunity Name',
    type: 'text',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true
  },
  {
    name: 'description',
    label: 'Description',
    type: 'textarea',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true,
    fullWidth: true
  },
  {
    name: 'executiveSummary',
    label: 'Executive Summary',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true,
    fullWidth: true
  },
  {
    name: 'proposedInvestmentTarget',
    label: 'Proposed Investment Target / Strategy',
    type: 'text',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isReportSpecific: true,
    tooltip: 'New field specific to prescreening report'
  },
  {
    name: 'strategicFit',
    label: 'Strategic Fit',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isReportSpecific: true,
    tooltip: 'Alignment with IC / portfolio strategy',
   fullWidth: true
  },
  {
    name: 'strategicFitAssessment',
    label: 'Strategic Fit Assessment Details',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isReportSpecific: true,
    tooltip: 'Detailed assessment of strategic alignment',
    fullWidth: true
  },
  {
    name: 'strategicFitRating',
    label: 'Strategic Fit Rating',
    type: 'select',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    options: ['Excellent', 'Very Good', 'Good', 'Fair', 'Poor'],
    isReportSpecific: true,
    tooltip: 'Overall strategic fit rating'
  },
  {
    name: 'investmentTargets',
    label: 'Investment Targets',
    type: 'investmentTargetSelect',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true,
    tooltip: 'Select one or more investment targets this opportunity aligns with'
  },
  {
    name: 'prescreeningRecordType',
    label: 'Pre-Screening Record Type',
    type: 'select',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    options: ['VC', 'PE', 'Fund', 'Direct Investment', 'Co-Investment'],
    isReportSpecific: true
  },
  {
    name: 'stageOfInvestment',
    label: 'Stage of Investment',
    type: 'select',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    options: ['Seed', 'Series A', 'Series B', 'Series C+', 'Late Stage', 'Pre-IPO', 'Growth', 'Buyout'],
    isReportSpecific: true
  },
  {
    name: 'sector',
    label: 'Sector Focus',
    type: 'select',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    options: ['Technology', 'Healthcare', 'Financial Services', 'Consumer', 'Industrial', 'Energy', 'Real Estate'],
    isOpportunityField: true
  },
  {
    name: 'geography',
    label: 'Geography',
    type: 'geography',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true,
    fullWidth: true
  },
  {
    name: 'fundClosingTimeline',
    label: 'Fund Closing Timeline',
    type: 'date',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true
  },
  {
    name: 'fundSize',
    label: 'Fund Size',
    type: 'currency',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true
  },
  {
    name: 'fundRaisedTillDate',
    label: 'Funds Raised to Date',
    type: 'currency',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true
  },
  {
    name: 'capitalDeployedToDate',
    label: 'Capital Deployed to Date',
    type: 'currency',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isReportSpecific: true
  },
  {
    name: 'managerFoundedYear',
    label: 'Manager Founded Year',
    type: 'number',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true
  },
  {
    name: 'vintageYear',
    label: 'Vintage Year',
    type: 'number',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true
  },
  {
    name: 'isManagerFirstFund',
    label: 'Manager\'s First Fund?',
    type: 'boolean',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true
  },
  {
    name: 'isGPFromTopTierFund',
    label: 'GP From Top-Tier Fund?',
    type: 'boolean',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true
  },
  {
    name: 'isPartOfTopTierFund',
    label: 'Part of Top-Tier Fund?',
    type: 'boolean',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isOpportunityField: true
  },

  // 2. Fund Strategy & Structure
  {
    name: 'fundStrategy',
    label: 'Fund Strategy',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FUND_STRATEGY,
    isOpportunityField: true,
    fullWidth: true
  },
  {
    name: 'investingPeriod',
    label: 'Investment Period (years)',
    type: 'number',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FUND_STRATEGY,
    isOpportunityField: true
  },
  {
    name: 'fundTerm',
    label: 'Fund Term (years)',
    type: 'number',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FUND_STRATEGY,
    isOpportunityField: true
  },
  {
    name: 'holdingPeriodType',
    label: 'Holding Period Type',
    type: 'select',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FUND_STRATEGY,
    options: ['Months', 'Years'],
    isOpportunityField: true
  },
  {
    name: 'targetHoldingPeriod',
    label: 'Target Holding Period',
    type: 'range',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FUND_STRATEGY,
    isOpportunityField: true
  },
  {
    name: 'uspDifferentiator',
    label: 'USP / Differentiator',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FUND_STRATEGY,
    isOpportunityField: true,
    fullWidth: true
  },
  {
    name: 'targetIndustries',
    label: 'Target Industries',
    type: 'multiselect',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FUND_STRATEGY,
    isReportSpecific: true,
    tooltip: 'More granular than Sector Focus'
  },

  // 3. Key Performance Targets
  {
    name: 'targetIRRGross',
    label: 'Target IRR (%) - Gross',
    type: 'range',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.PERFORMANCE_TARGETS,
    isReportSpecific: true,
    rangeFields: {
      from: 'targetIrrGrossFrom',
      to: 'targetIrrGrossTo'
    }
  },
  {
    name: 'targetIRRNet',
    label: 'Target IRR (%) - Net',
    type: 'range',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.PERFORMANCE_TARGETS,
    isReportSpecific: true,
    rangeFields: {
      from: 'targetIrrNetFrom',
      to: 'targetIrrNetTo'
    }
  },
  {
    name: 'targetMOICGross',
    label: 'Target MOIC (x) - Gross',
    type: 'range',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.PERFORMANCE_TARGETS,
    isReportSpecific: true,
    rangeFields: {
      from: 'targetMoicGrossFrom',
      to: 'targetMoicGrossTo'
    }
  },
  {
    name: 'targetMOICNet',
    label: 'Target MOIC (x) - Net',
    type: 'range',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.PERFORMANCE_TARGETS,
    isReportSpecific: true,
    rangeFields: {
      from: 'targetMoicNetFrom',
      to: 'targetMoicNetTo'
    }
  },
  {
    name: 'targetYieldRange',
    label: 'Target Yield (%)',
    type: 'range',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.PERFORMANCE_TARGETS,
    isOpportunityField: true
  },
  {
    name: 'goodCaseTVPI',
    label: 'Good Case TVPI',
    type: 'number',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.PERFORMANCE_TARGETS,
    isReportSpecific: true
  },
  {
    name: 'baseCaseTVPI',
    label: 'Base Case TVPI',
    type: 'number',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.PERFORMANCE_TARGETS,
    isReportSpecific: true
  },
  {
    name: 'badCaseTVPI',
    label: 'Bad Case TVPI',
    type: 'number',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.PERFORMANCE_TARGETS,
    isReportSpecific: true
  },

  // 4. Fees & Alignment
  {
    name: 'managementFee',
    label: 'Management Fee (%)',
    type: 'number',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FEES_ALIGNMENT,
    isOpportunityField: true
  },
  {
    name: 'carriedInterest',
    label: 'Carried Interest (% and hurdle rate)',
    type: 'text',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FEES_ALIGNMENT,
    isOpportunityField: true
  },
  {
    name: 'managerFees',
    label: 'Manager Fees',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FEES_ALIGNMENT,
    isOpportunityField: true,
    fullWidth: true
  },
  {
    name: 'advisorFees',
    label: 'Advisor Fees',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FEES_ALIGNMENT,
    isOpportunityField: true,
    fullWidth: true
  },
  {
    name: 'gpInvestmentPercent',
    label: 'GP Commitment (%)',
    type: 'number',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FEES_ALIGNMENT,
    isOpportunityField: true
  },
  {
    name: 'gpCommitmentUSD',
    label: 'GP Commitment (USD)',
    type: 'currency',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FEES_ALIGNMENT,
    isReportSpecific: true
  },

  // 5. Track Record & Performance History
  {
    name: 'trackRecordBrief',
    label: 'Track Record Brief',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TRACK_RECORD,
    isOpportunityField: true,
    fullWidth: true
  },
  {
    name: 'numberOfAcquisitions',
    label: 'Number of Acquisitions / Deals',
    type: 'number',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TRACK_RECORD,
    isReportSpecific: true
  },
  {
    name: 'totalEVAtEntry',
    label: 'Total EV at Entry',
    type: 'currency',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TRACK_RECORD,
    isReportSpecific: true
  },
  {
    name: 'grossMOICFlagshipFunds',
    label: 'Gross MOIC Across Flagship Funds',
    type: 'number',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TRACK_RECORD,
    isReportSpecific: true
  },
  {
    name: 'netMOICFlagshipFunds',
    label: 'Net MOIC Across Flagship Funds',
    type: 'number',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TRACK_RECORD,
    isReportSpecific: true
  },
  {
    name: 'grossIRRFlagshipFunds',
    label: 'Gross IRR Across Flagship Funds',
    type: 'number',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TRACK_RECORD,
    isReportSpecific: true
  },
  {
    name: 'netIRRFlagshipFunds',
    label: 'Net IRR Across Flagship Funds',
    type: 'number',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TRACK_RECORD,
    isReportSpecific: true
  },
  {
    name: 'lossRatio',
    label: 'Loss Ratio (% and notable losses)',
    type: 'text',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TRACK_RECORD,
    isReportSpecific: true
  },

  // 6. Team Analysis
  {
    name: 'managementTeamOverview',
    label: 'Management Team / Firm Overview',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TEAM_ANALYSIS,
    isOpportunityField: true,
    fullWidth: true
  },
  {
    name: 'keyPartnersExpertise',
    label: 'Key Partners and Their Expertise',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TEAM_ANALYSIS,
    isReportSpecific: true,
    fullWidth: true
  },
  {
    name: 'notableAchievements',
    label: 'Notable Achievements / Rankings',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TEAM_ANALYSIS,
    isReportSpecific: true,
    fullWidth: true
  },
  {
    name: 'ownershipStructure',
    label: 'Ownership Structure / External Stakes',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TEAM_ANALYSIS,
    isReportSpecific: true,
    fullWidth: true
  },

  // 7. Current Portfolio
  {
    name: 'currentPortfolioBrief',
    label: 'Current Portfolio Brief',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.CURRENT_PORTFOLIO,
    isOpportunityField: true,
    fullWidth: true
  },
  {
    name: 'numberOfActivePortfolioCompanies',
    label: 'Number of Active Portfolio Companies',
    type: 'number',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.CURRENT_PORTFOLIO,
    isReportSpecific: true
  },
  {
    name: 'sectorsInCurrentPortfolio',
    label: 'Sectors Represented in Current Portfolio',
    type: 'multiselect',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.CURRENT_PORTFOLIO,
    isReportSpecific: true
  },
  {
    name: 'geographicSpreadCurrentPortfolio',
    label: 'Geographic Spread in Current Portfolio',
    type: 'geography',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.CURRENT_PORTFOLIO,
    isReportSpecific: true
  },

  // 8. Key Merits & Key Risks
  {
    name: 'keyMerits',
    label: 'Key Merits',
    type: 'list',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.MERITS_RISKS,
    isReportSpecific: true,
    fullWidth: true,
    tooltip: 'List of key advantages and merits'
  },
  {
    name: 'keyRisks',
    label: 'Key Risks',
    type: 'list',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: PRESCREENING_SECTIONS.MERITS_RISKS,
    isReportSpecific: true,
    fullWidth: true,
    tooltip: 'List of key risks and concerns'
  },

  // 9. Additional Notes
  {
    name: 'specialConditions',
    label: 'Special Conditions / Restrictions',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.ADDITIONAL_NOTES,
    isReportSpecific: true,
    fullWidth: true
  },
  {
    name: 'regulatoryConstraints',
    label: 'Regulatory or Legal Constraints',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.ADDITIONAL_NOTES,
    isReportSpecific: true,
    fullWidth: true
  },
  {
    name: 'regulatoryConcerns',
    label: 'Regulatory Considerations',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.ADDITIONAL_NOTES,
    isReportSpecific: true,
    fullWidth: true
  },
  {
    name: 'operationalConsiderations',
    label: 'Operational Considerations',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.ADDITIONAL_NOTES,
    isReportSpecific: true,
    fullWidth: true
  },
  {
    name: 'fundStrategyInsights',
    label: 'AI Insights - Fund Strategy',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FUND_STRATEGY,
    isReportSpecific: true,
    fullWidth: true
  },
  {
    name: 'feeStructureInsights',
    label: 'AI Insights - Fee Structure',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.FEES_ALIGNMENT,
    isReportSpecific: true,
    fullWidth: true
  },
  {
    name: 'trackRecordInsights',
    label: 'AI Insights - Track Record & Performance',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TRACK_RECORD,
    isReportSpecific: true,
    fullWidth: true
  },
  {
    name: 'currentPortfolioInsights',
    label: 'AI Insights - Current Portfolio',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.CURRENT_PORTFOLIO,
    isReportSpecific: true,
    fullWidth: true
  },
  {
    name: 'keyMeritsInsights',
    label: 'AI Insights - Key Merits',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.MERITS_RISKS,
    isReportSpecific: true,
    fullWidth: true
  },
  {
    name: 'keyRisksInsights',
    label: 'AI Insights - Key Risks',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.MERITS_RISKS,
    isReportSpecific: true,
    fullWidth: true
  },
  // Performance scenario chart field
  {
    name: 'performanceScenario',
    label: 'Performance Scenario',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.PERFORMANCE_TARGETS,
    isReportSpecific: true,
    fullWidth: true,
    tooltip: 'Interactive chart showing performance scenarios'
  },
  {
    name: 'financialOverviewInsights',
    label: 'Financial Overview Insights & Recommendations',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.PERFORMANCE_TARGETS,
    isReportSpecific: true,
    fullWidth: true,
    tooltip: 'Insights and recommendations for Financial Overview section'
  },
  {
    name: 'trackRecordChart',
    label: 'Track Record Performance Chart',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TRACK_RECORD,
    isReportSpecific: true,
    fullWidth: true,
    tooltip: 'Interactive chart showing performance history'
  },
  {
    name: 'teamOverviewInsights',
    label: 'Team Overview Insights & Recommendations',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.TEAM_ANALYSIS,
    isReportSpecific: true,
    fullWidth: true,
    tooltip: 'Insights and recommendations for Team Overview section'
  },
  {
    name: 'companyLogo',
    label: 'Company Logo',
    type: 'file',
    acceptedFileTypes: ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/svg+xml'],
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isReportSpecific: true,
    tooltip: 'Upload company logo for the report header (left side)'
  },
  {
    name: 'opportunityLogo',
    label: 'Opportunity Logo', 
    type: 'file',
    acceptedFileTypes: ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/svg+xml'],
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: PRESCREENING_SECTIONS.OPPORTUNITY_OVERVIEW,
    isReportSpecific: true,
    tooltip: 'Upload opportunity logo for the report header (right side)'
  }
];