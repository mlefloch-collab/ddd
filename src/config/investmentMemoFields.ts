import { FieldConfig } from '@/types/opportunity';

export const INVESTMENT_MEMO_SECTIONS = {
  EXECUTIVE_SUMMARY: 'Executive Summary',
  INVESTMENT_THESIS: 'Investment Thesis & Strategy',
  OPPORTUNITY_OVERVIEW: 'Opportunity Overview',
  MARKET_ANALYSIS: 'Market Analysis & Competitive Landscape',
  FINANCIAL_ANALYSIS: 'Financial Analysis & Projections',
  RISK_ASSESSMENT: 'Risk Assessment & Mitigation',
  DUE_DILIGENCE: 'Due Diligence Summary',
  TEAM_MANAGEMENT: 'Management Team & Organization',
  PORTFOLIO_FIT: 'Portfolio Fit & Strategic Value',
  TRANSACTION_STRUCTURE: 'Transaction Structure & Terms',
  EXIT_STRATEGY: 'Exit Strategy & Timeline',
  RECOMMENDATION: 'Investment Committee Recommendation',
  APPENDICES: 'Supporting Documentation & Appendices'
};

export interface InvestmentMemoFieldConfig extends Omit<FieldConfig, 'name'> {
  name: string;
  isPrescreeningField?: boolean; // true if this field exists in prescreening
  isMemoSpecific?: boolean; // true if this field is specific to investment memo
  rangeFields?: {
    from: string;
    to: string;
  };
}

export const INVESTMENT_MEMO_FIELDS: InvestmentMemoFieldConfig[] = [
  // 1. Executive Summary
  {
    name: 'executiveSummary',
    label: 'Executive Summary',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.EXECUTIVE_SUMMARY,
    isPrescreeningField: true,
    fullWidth: true,
    tooltip: 'Comprehensive executive summary including key highlights, investment rationale, and recommendation'
  },
  {
    name: 'keyHighlights',
    label: 'Key Investment Highlights',
    type: 'list',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.EXECUTIVE_SUMMARY,
    isMemoSpecific: true,
    fullWidth: true,
    tooltip: 'Top 5-7 compelling reasons to invest'
  },
  {
    name: 'investmentDecision',
    label: 'Investment Committee Decision',
    type: 'select',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.EXECUTIVE_SUMMARY,
    options: ['Proceed', 'Pass', 'Hold', 'Further Review Required'],
    isMemoSpecific: true
  },
  {
    name: 'investmentSizeRecommended',
    label: 'Recommended Investment Size',
    type: 'currency',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.EXECUTIVE_SUMMARY,
    isMemoSpecific: true
  },

  // 2. Investment Thesis & Strategy
  {
    name: 'investmentThesis',
    label: 'Core Investment Thesis',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.INVESTMENT_THESIS,
    isMemoSpecific: true,
    fullWidth: true,
    tooltip: 'Detailed investment thesis explaining the why behind this investment'
  },
  {
    name: 'strategicRationale',
    label: 'Strategic Rationale',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.INVESTMENT_THESIS,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'valueCreationPlan',
    label: 'Value Creation Plan',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.INVESTMENT_THESIS,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'investmentStrategy',
    label: 'Investment Strategy',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.INVESTMENT_THESIS,
    isPrescreeningField: true,
    fullWidth: true
  },

  // 3. Opportunity Overview (Enhanced from Prescreening)
  {
    name: 'opportunityName',
    label: 'Opportunity Name',
    type: 'text',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.OPPORTUNITY_OVERVIEW,
    isPrescreeningField: true
  },
  {
    name: 'description',
    label: 'Opportunity Description',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.OPPORTUNITY_OVERVIEW,
    isPrescreeningField: true,
    fullWidth: true
  },
  {
    name: 'businessModel',
    label: 'Business Model',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.OPPORTUNITY_OVERVIEW,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'revenueModel',
    label: 'Revenue Model',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.OPPORTUNITY_OVERVIEW,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'sector',
    label: 'Sector',
    type: 'select',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.OPPORTUNITY_OVERVIEW,
    options: ['Technology', 'Healthcare', 'Financial Services', 'Consumer', 'Industrial', 'Energy', 'Real Estate'],
    isPrescreeningField: true
  },
  {
    name: 'geography',
    label: 'Geographic Focus',
    type: 'geography',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.OPPORTUNITY_OVERVIEW,
    isPrescreeningField: true
  },

  // 4. Market Analysis & Competitive Landscape
  {
    name: 'marketSizeOverview',
    label: 'Market Size & Growth',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.MARKET_ANALYSIS,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'totalAddressableMarket',
    label: 'Total Addressable Market (TAM)',
    type: 'currency',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.MARKET_ANALYSIS,
    isMemoSpecific: true
  },
  {
    name: 'serviceableAddressableMarket',
    label: 'Serviceable Addressable Market (SAM)',
    type: 'currency',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.MARKET_ANALYSIS,
    isMemoSpecific: true
  },
  {
    name: 'serviceableObtainableMarket',
    label: 'Serviceable Obtainable Market (SOM)',
    type: 'currency',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.MARKET_ANALYSIS,
    isMemoSpecific: true
  },
  {
    name: 'marketTrends',
    label: 'Key Market Trends',
    type: 'list',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.MARKET_ANALYSIS,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'competitiveLandscape',
    label: 'Competitive Landscape Analysis',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.MARKET_ANALYSIS,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'competitiveAdvantages',
    label: 'Competitive Advantages',
    type: 'list',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.MARKET_ANALYSIS,
    isMemoSpecific: true,
    fullWidth: true
  },

  // 5. Financial Analysis & Projections  
  {
    name: 'historicalFinancials',
    label: 'Historical Financial Performance',
    type: 'table',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.FINANCIAL_ANALYSIS,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'financialProjections',
    label: 'Financial Projections (3-5 Years)',
    type: 'table',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.FINANCIAL_ANALYSIS,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'revenueGrowthProjections',
    label: 'Revenue Growth Projections',
    type: 'chart',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.FINANCIAL_ANALYSIS,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'targetIRRGross',
    label: 'Target IRR (%) - Gross',
    type: 'range',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.FINANCIAL_ANALYSIS,
    isPrescreeningField: true,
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
    section: INVESTMENT_MEMO_SECTIONS.FINANCIAL_ANALYSIS,
    isPrescreeningField: true,
    rangeFields: {
      from: 'targetIrrNetFrom',
      to: 'targetIrrNetTo'
    }
  },
  {
    name: 'sensitivityAnalysis',
    label: 'Sensitivity Analysis',
    type: 'table',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.FINANCIAL_ANALYSIS,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'keyFinancialMetrics',
    label: 'Key Financial Metrics',
    type: 'table',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.FINANCIAL_ANALYSIS,
    isMemoSpecific: true,
    fullWidth: true
  },

  // 6. Risk Assessment & Mitigation
  {
    name: 'keyRisks',
    label: 'Key Investment Risks',
    type: 'list',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.RISK_ASSESSMENT,
    isPrescreeningField: true,
    fullWidth: true
  },
  {
    name: 'riskMitigationStrategies',
    label: 'Risk Mitigation Strategies',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.RISK_ASSESSMENT,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'operationalRisks',
    label: 'Operational Risks',
    type: 'list',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.RISK_ASSESSMENT,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'marketRisks',
    label: 'Market & Industry Risks',
    type: 'list',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.RISK_ASSESSMENT,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'regulatoryRisks',
    label: 'Regulatory & Compliance Risks',
    type: 'list',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.RISK_ASSESSMENT,
    isMemoSpecific: true,
    fullWidth: true
  },

  // 7. Due Diligence Summary
  {
    name: 'dueDiligenceSummary',
    label: 'Due Diligence Summary',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.DUE_DILIGENCE,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'financialDueDiligence',
    label: 'Financial Due Diligence Findings',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.DUE_DILIGENCE,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'operationalDueDiligence',
    label: 'Operational Due Diligence Findings',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.DUE_DILIGENCE,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'legalDueDiligence',
    label: 'Legal Due Diligence Findings',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.DUE_DILIGENCE,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'technicalDueDiligence',
    label: 'Technical Due Diligence Findings',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.DUE_DILIGENCE,
    isMemoSpecific: true,
    fullWidth: true
  },

  // 8. Management Team & Organization
  {
    name: 'managementTeamOverview',
    label: 'Management Team Overview',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.TEAM_MANAGEMENT,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'keyPersonnelProfiles',
    label: 'Key Personnel Profiles',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.TEAM_MANAGEMENT,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'organizationalStructure',
    label: 'Organizational Structure',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.TEAM_MANAGEMENT,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'boardComposition',
    label: 'Board Composition & Governance',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.TEAM_MANAGEMENT,
    isMemoSpecific: true,
    fullWidth: true
  },

  // 9. Portfolio Fit & Strategic Value  
  {
    name: 'portfolioAlignment',
    label: 'Portfolio Alignment & Strategic Fit',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.PORTFOLIO_FIT,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'synergiesWithExistingPortfolio',
    label: 'Synergies with Existing Portfolio',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.PORTFOLIO_FIT,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'portfolioDiversification',
    label: 'Portfolio Diversification Impact',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.PORTFOLIO_FIT,
    isMemoSpecific: true,
    fullWidth: true
  },

  // 10. Transaction Structure & Terms
  {
    name: 'transactionStructure',
    label: 'Transaction Structure',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.TRANSACTION_STRUCTURE,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'investmentAmount',
    label: 'Investment Amount',
    type: 'currency',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.TRANSACTION_STRUCTURE,
    isMemoSpecific: true
  },
  {
    name: 'ownershipPercentage',
    label: 'Ownership Percentage',
    type: 'number',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.TRANSACTION_STRUCTURE,
    isMemoSpecific: true
  },
  {
    name: 'liquidityProvisions',
    label: 'Liquidity Provisions',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.TRANSACTION_STRUCTURE,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'protectiveProvisions',
    label: 'Protective Provisions',
    type: 'list',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.TRANSACTION_STRUCTURE,
    isMemoSpecific: true,
    fullWidth: true
  },

  // 11. Exit Strategy & Timeline
  {
    name: 'exitStrategy',
    label: 'Exit Strategy',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.EXIT_STRATEGY,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'expectedHoldingPeriod',
    label: 'Expected Holding Period',
    type: 'text',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.EXIT_STRATEGY,
    isMemoSpecific: true
  },
  {
    name: 'potentialExitChannels',
    label: 'Potential Exit Channels',
    type: 'list',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.EXIT_STRATEGY,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'exitValuationExpectations',
    label: 'Exit Valuation Expectations',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.EXIT_STRATEGY,
    isMemoSpecific: true,
    fullWidth: true
  },

  // 12. Investment Committee Recommendation
  {
    name: 'icRecommendation',
    label: 'Investment Committee Recommendation',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.RECOMMENDATION,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'recommendationRationale',
    label: 'Recommendation Rationale',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.RECOMMENDATION,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'keyConditions',
    label: 'Key Conditions Precedent',
    type: 'list',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.RECOMMENDATION,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'nextSteps',
    label: 'Next Steps & Action Items',
    type: 'list',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.RECOMMENDATION,
    isMemoSpecific: true,
    fullWidth: true
  },

  // 13. Supporting Documentation
  {
    name: 'supportingDocuments',
    label: 'Supporting Documents List',
    type: 'list',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.APPENDICES,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'keyAssumptions',
    label: 'Key Assumptions',
    type: 'list',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.APPENDICES,
    isMemoSpecific: true,
    fullWidth: true
  },
  {
    name: 'dataRoomAccess',
    label: 'Data Room Access Details',
    type: 'richtext',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: INVESTMENT_MEMO_SECTIONS.APPENDICES,
    isMemoSpecific: true,
    fullWidth: true
  }
];