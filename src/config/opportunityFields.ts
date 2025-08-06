import { FieldConfig } from '@/types/opportunity';

export const OPPORTUNITY_SECTIONS = {
  GENERAL: 'General Information',
  INVESTMENT: 'Investment Terms',
  STRUCTURE: 'Fund Structure',
  MANAGER: 'Asset Manager',
  FINANCIALS: 'Financials',
  ANALYSIS: 'Analysis & Scoring',
  TIMELINE: 'Timeline & Process',
  TEAM: 'Team',
  DOCUMENTATION: 'Documentation',
  METADATA: 'Source & Metadata'
};

export const OPPORTUNITY_FIELDS: FieldConfig[] = [
  // General Information (L0/L1)
  {
    name: 'opportunityName',
    label: 'Opportunity Name',
    type: 'text',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.GENERAL,
    tooltip: 'Display as primary title in views; enable search'
  },
  {
    name: 'investmentTargets',
    label: 'Investment Targets',
    type: 'investmentTargetSelect',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.GENERAL,
    tooltip: 'Select one or more investment targets this opportunity aligns with'
  },
  {
    name: 'priority',
    label: 'Priority',
    type: 'select',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.GENERAL,
    options: ['High', 'Medium', 'Low'],
    tooltip: 'Priority level for this opportunity'
  },
  {
    name: 'fullLegalName',
    label: 'Full Legal Name',
    type: 'text',
    visibilityLevel: 'L1',
    required: true,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.GENERAL,
    tooltip: 'Secondary title; show in detail view'
  },
  {
    name: 'opportunityOwner',
    label: 'Opportunity Owner',
    type: 'select',
    visibilityLevel: 'L1',
    required: true,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.GENERAL,
    tooltip: 'Assignable to user groups'
  },
  {
    name: 'dealStatus',
    label: 'Deal Status',
    type: 'select',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.GENERAL,
    options: ['New', 'Pre-Screening', 'Sniff Test', 'Due Diligence', 'IC Review', 'Approved', 'Rejected']
  },
  {
    name: 'assetClass',
    label: 'Asset Class',
    type: 'select',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.GENERAL,
    options: ['Private Equity', 'Real Estate', 'Infrastructure', 'Venture Capital', 'Credit', 'Hedge Funds'],
    tooltip: 'Pre-defined options; used for Fit Score'
  },
  {
    name: 'subAssetClass',
    label: 'Sub-Asset Class',
    type: 'select',
    visibilityLevel: 'L1',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.GENERAL,
    tooltip: 'Dropdown refinement'
  },
  {
    name: 'geography',
    label: 'Geography',
    type: 'geography',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.GENERAL,
    tooltip: 'Geographic allocation with percentages - used in Fit Score',
    fullWidth: true
  },
  {
    name: 'sector',
    label: 'Sector / Industry',
    type: 'select',
    visibilityLevel: 'L1',
    required: true,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.GENERAL,
    options: ['Technology', 'Healthcare', 'Financial Services', 'Consumer', 'Industrial', 'Energy', 'Real Estate'],
    tooltip: 'Used in Fit Score'
  },
  {
    name: 'subSector',
    label: 'Sub Sector / Sub Industry',
    type: 'select',
    visibilityLevel: 'L2',
    required: false,
    stage: 'Screening',
    section: OPPORTUNITY_SECTIONS.GENERAL,
    tooltip: 'Deeper classification'
  },
  {
    name: 'opportunityDescription',
    label: 'Opportunity Description',
    type: 'richtext',
    visibilityLevel: 'L1',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.GENERAL,
    tooltip: 'Expanded view on details page',
    aiPopulate: true,
    fullWidth: true
  },

  // Investment Terms
  {
    name: 'investmentType',
    label: 'Investment Type',
    type: 'select',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.INVESTMENT,
    options: ['Primary', 'Secondary', 'Co-investment', 'Direct'],
    tooltip: 'Used for classification'
  },
  {
    name: 'investmentSize',
    label: 'Investment Size',
    type: 'currency',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.INVESTMENT,
    tooltip: 'Used in Fit Score'
  },
  {
    name: 'targetIRR',
    label: 'Target IRR Range %',
    type: 'range',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.INVESTMENT,
    tooltip: 'Used for pre-evaluation'
  },
  {
    name: 'targetMOICRange',
    label: 'Target MOIC Range',
    type: 'range',
    visibilityLevel: 'L1',
    required: true,
    stage: 'Screening',
    section: OPPORTUNITY_SECTIONS.INVESTMENT,
    tooltip: '2-point input'
  },
  {
    name: 'targetYieldRange',
    label: 'Target Yield Range',
    type: 'range',
    visibilityLevel: 'L2',
    required: false,
    stage: 'Screening',
    section: OPPORTUNITY_SECTIONS.INVESTMENT,
    tooltip: 'Yield expectations'
  },

  // Fund Structure
  {
    name: 'minMaxCommitment',
    label: 'Min/Max Commitment Range',
    type: 'range',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.STRUCTURE,
    tooltip: 'Commitment band'
  },
  {
    name: 'gpInvestmentPercent',
    label: 'GP Investment %',
    type: 'number',
    visibilityLevel: 'L2',
    required: true,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.STRUCTURE,
    tooltip: 'GP commitment'
  },
  {
    name: 'carriedInterest',
    label: 'Carried Interest %',
    type: 'number',
    visibilityLevel: 'L2',
    required: true,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.STRUCTURE,
    tooltip: 'Fee-related'
  },
  {
    name: 'hurdleRate',
    label: 'Hurdle Rate %',
    type: 'number',
    visibilityLevel: 'L2',
    required: true,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.STRUCTURE,
    tooltip: 'Fee-related'
  },
  {
    name: 'fundTerm',
    label: 'Fund Term (years)',
    type: 'number',
    visibilityLevel: 'L1',
    required: true,
    stage: 'Screening',
    section: OPPORTUNITY_SECTIONS.STRUCTURE,
    tooltip: 'Key fund term'
  },

  // Asset Manager (moved to MANAGER section as dropdown with add capability)
  {
    name: 'assetManager',
    label: 'Asset Manager',
    type: 'assetManagerSelect',
    visibilityLevel: 'L0',
    required: true,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.MANAGER,
    tooltip: 'Select existing or add new asset manager'
  },
  {
    name: 'fundSize',
    label: 'Fund Size',
    type: 'currency',
    visibilityLevel: 'L1',
    required: true,
    stage: 'Screening',
    section: OPPORTUNITY_SECTIONS.MANAGER,
    tooltip: 'Total size of fund'
  },
  {
    name: 'vintageYear',
    label: 'Vintage Year',
    type: 'number',
    visibilityLevel: 'L2',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.MANAGER,
    tooltip: 'Year of fund launch'
  },

  // Financials
  {
    name: 'revenue',
    label: 'Revenue',
    type: 'currency',
    visibilityLevel: 'L1',
    required: true,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.FINANCIALS,
    tooltip: 'Display in summary'
  },
  {
    name: 'ebitda',
    label: 'EBITDA',
    type: 'currency',
    visibilityLevel: 'L1',
    required: true,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.FINANCIALS,
    tooltip: 'Key financial metric'
  },
  {
    name: 'growth',
    label: 'Growth %',
    type: 'number',
    visibilityLevel: 'L1',
    required: true,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.FINANCIALS,
    tooltip: 'YoY or CAGR'
  },

  // Analysis & Scoring
  {
    name: 'fitScore',
    label: 'Fit Score',
    type: 'number',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.ANALYSIS,
    autoCalculated: true,
    tooltip: 'Calculated from key inputs'
  },
  {
    name: 'riskProfile',
    label: 'Risk Profile',
    type: 'select',
    visibilityLevel: 'L2',
    required: false,
    stage: 'Screening',
    section: OPPORTUNITY_SECTIONS.ANALYSIS,
    options: ['Low', 'Medium', 'High'],
    tooltip: 'Used in scoring'
  },
  {
    name: 'investmentThesis',
    label: 'Investment Thesis',
    type: 'richtext',
    visibilityLevel: 'L1',
    required: true,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.ANALYSIS,
    tooltip: 'Narrative',
    aiPopulate: true,
    fullWidth: true
  },

  // Timeline & Process
  {
    name: 'receiveDate',
    label: 'Receive Date',
    type: 'date',
    visibilityLevel: 'L1',
    required: true,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.TIMELINE,
    tooltip: 'Deal receipt'
  },
  {
    name: 'expectedICDate',
    label: 'Expected IC Date',
    type: 'date',
    visibilityLevel: 'L0',
    required: true,
    stage: 'IC',
    section: OPPORTUNITY_SECTIONS.TIMELINE,
    tooltip: 'IC session'
  },
  {
    name: 'closingDate',
    label: 'Closing Date',
    type: 'date',
    visibilityLevel: 'L0',
    required: true,
    stage: 'IC',
    section: OPPORTUNITY_SECTIONS.TIMELINE,
    tooltip: 'Expected closing'
  },

  // Team & Documentation
  {
    name: 'keyPersonnel',
    label: 'Key Personnel',
    type: 'richtext',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.TEAM,
    tooltip: 'Key team members and their backgrounds',
    aiPopulate: true,
    fullWidth: true
  },
  {
    name: 'teamSize',
    label: 'Team Size',
    type: 'number',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.TEAM,
    tooltip: 'Total team size'
  },
  {
    name: 'trackRecord',
    label: 'Track Record',
    type: 'richtext',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.TEAM,
    tooltip: 'Historical performance and achievements',
    aiPopulate: true,
    fullWidth: true
  },
  {
    name: 'documentationStatus',
    label: 'Documentation Status',
    type: 'select',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.TEAM,
    options: ['Complete', 'Mostly Complete', 'In Progress', 'Incomplete'],
    tooltip: 'Calculated from predefined checklist',
    autoCalculated: true
  },
  {
    name: 'dueDiligenceReport',
    label: 'Due Diligence Report',
    type: 'boolean',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.TEAM,
    tooltip: 'DD report completed'
  },
  {
    name: 'legalReview',
    label: 'Legal Review',
    type: 'boolean',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.TEAM,
    tooltip: 'Legal review completed'
  },
  {
    name: 'complianceCheck',
    label: 'Compliance Check',
    type: 'boolean',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.TEAM,
    tooltip: 'Compliance review completed'
  },
  {
    name: 'icMeetingScheduled',
    label: 'IC Meeting Scheduled',
    type: 'boolean',
    visibilityLevel: 'L1',
    required: false,
    stage: 'IC',
    section: OPPORTUNITY_SECTIONS.TIMELINE,
    tooltip: 'Investment Committee meeting scheduled'
  },
  {
    name: 'icMeetingDate',
    label: 'IC Meeting Date',
    type: 'date',
    visibilityLevel: 'L1',
    required: false,
    stage: 'IC',
    section: OPPORTUNITY_SECTIONS.TIMELINE,
    tooltip: 'Actual IC meeting date',
    conditionalField: {
      dependsOn: 'icMeetingScheduled',
      showWhen: true
    }
  },

  // Deal Documentation
  {
    name: 'investmentDeck',
    label: 'Investment Deck / Pitch Deck',
    type: 'file',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.DOCUMENTATION,
    tooltip: 'Primary investment presentation document from asset manager',
    acceptedFileTypes: ['.pdf', '.ppt', '.pptx'],
    fullWidth: true
  },
  {
    name: 'financialModel',
    label: 'Financial Model',
    type: 'file',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.DOCUMENTATION,
    tooltip: 'Financial projections and modeling spreadsheet',
    acceptedFileTypes: ['.xlsx', '.xls', '.pdf'],
    fullWidth: true
  },
  {
    name: 'informationMemorandum',
    label: 'Information Memorandum (IM) or Teaser',
    type: 'file',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.DOCUMENTATION,
    tooltip: 'Detailed investment memorandum or preliminary teaser document',
    acceptedFileTypes: ['.pdf', '.doc', '.docx'],
    fullWidth: true
  },
  {
    name: 'capTable',
    label: 'Cap Table',
    type: 'file',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.DOCUMENTATION,
    tooltip: 'Capitalization table showing ownership structure',
    acceptedFileTypes: ['.xlsx', '.xls', '.pdf'],
    fullWidth: true
  },
  {
    name: 'companyProfile',
    label: 'Company Profile',
    type: 'file',
    visibilityLevel: 'L0',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.DOCUMENTATION,
    tooltip: 'Comprehensive company overview and profile document',
    acceptedFileTypes: ['.pdf', '.doc', '.docx'],
    fullWidth: true
  },
  {
    name: 'documentationStatus',
    label: 'Documentation Status',
    type: 'select',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.DOCUMENTATION,
    options: ['Complete', 'Mostly Complete', 'In Progress', 'Incomplete'],
    tooltip: 'Calculated from predefined checklist',
    autoCalculated: true
  },
  {
    name: 'dueDiligenceReport',
    label: 'Due Diligence Report',
    type: 'boolean',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.DOCUMENTATION,
    tooltip: 'DD report completed'
  },
  {
    name: 'legalReview',
    label: 'Legal Review',
    type: 'boolean',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.DOCUMENTATION,
    tooltip: 'Legal review completed'
  },
  {
    name: 'complianceCheck',
    label: 'Compliance Check',
    type: 'boolean',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.DOCUMENTATION,
    tooltip: 'Compliance review completed'
  },

  // Additional Financial Fields
  {
    name: 'netIncome',
    label: 'Net Income',
    type: 'currency',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.FINANCIALS,
    tooltip: 'Net income from operations'
  },
  {
    name: 'cashFlow',
    label: 'Operating Cash Flow',
    type: 'currency',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.FINANCIALS,
    tooltip: 'Operating cash flow'
  },
  {
    name: 'debtToEquity',
    label: 'Debt to Equity Ratio',
    type: 'number',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.FINANCIALS,
    tooltip: 'Debt to equity ratio'
  },
  {
    name: 'returnOnEquity',
    label: 'Return on Equity %',
    type: 'number',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.FINANCIALS,
    tooltip: 'Return on equity percentage'
  },
  {
    name: 'grossMargin',
    label: 'Gross Margin %',
    type: 'number',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.FINANCIALS,
    tooltip: 'Gross profit margin'
  },
  {
    name: 'netMargin',
    label: 'Net Margin %',
    type: 'number',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.FINANCIALS,
    tooltip: 'Net profit margin'
  },
  {
    name: 'workingCapital',
    label: 'Working Capital',
    type: 'currency',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.FINANCIALS,
    tooltip: 'Working capital requirements'
  },
  {
    name: 'burnRate',
    label: 'Monthly Burn Rate',
    type: 'currency',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.FINANCIALS,
    tooltip: 'Monthly cash burn rate'
  },
  {
    name: 'runway',
    label: 'Runway (months)',
    type: 'number',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.FINANCIALS,
    tooltip: 'Financial runway in months'
  },

  // Additional Investment Terms
  {
    name: 'managementFee',
    label: 'Management Fee %',
    type: 'number',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.STRUCTURE,
    tooltip: 'Annual management fee percentage'
  },
  {
    name: 'performanceFee',
    label: 'Performance Fee %',
    type: 'number',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.STRUCTURE,
    tooltip: 'Performance fee percentage'
  },
  {
    name: 'lockupPeriod',
    label: 'Lockup Periods',
    type: 'lockupPeriods',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.STRUCTURE,
    tooltip: 'Structured lockup periods and conditions',
    fullWidth: true
  },
  {
    name: 'distributionPolicy',
    label: 'Distribution Policy',
    type: 'richtext',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.STRUCTURE,
    tooltip: 'Distribution and payout policy',
    aiPopulate: true,
    fullWidth: true
  },
  {
    name: 'liquidityTerms',
    label: 'Liquidity Terms',
    type: 'liquidityTerms',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.STRUCTURE,
    tooltip: 'Structured liquidity and redemption terms',
    fullWidth: true
  },
  {
    name: 'exitStrategy',
    label: 'Exit Strategy',
    type: 'richtext',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.INVESTMENT,
    tooltip: 'Planned exit strategy document',
    aiPopulate: true,
    fullWidth: true
  },
  {
    name: 'investmentHorizon',
    label: 'Investment Horizon (years)',
    type: 'number',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.INVESTMENT,
    tooltip: 'Expected investment holding period'
  },

  // Additional Analysis Fields
  {
    name: 'esgScore',
    label: 'ESG Score',
    type: 'number',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.ANALYSIS,
    tooltip: 'Environmental, Social, Governance score'
  },
  {
    name: 'marketPosition',
    label: 'Market Position',
    type: 'select',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.ANALYSIS,
    options: ['Leader', 'Challenger', 'Follower', 'Niche'],
    tooltip: 'Market position assessment'
  },
  {
    name: 'competitiveAdvantage',
    label: 'Competitive Advantage',
    type: 'richtext',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.ANALYSIS,
    tooltip: 'Key competitive advantages',
    aiPopulate: true,
    fullWidth: true
  },
  {
    name: 'swotAnalysis',
    label: 'SWOT Analysis',
    type: 'richtext',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.ANALYSIS,
    tooltip: 'Strengths, Weaknesses, Opportunities, Threats',
    aiPopulate: true,
    fullWidth: true
  },
  {
    name: 'marketSize',
    label: 'Total Addressable Market',
    type: 'currency',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.ANALYSIS,
    tooltip: 'Total addressable market size'
  },
  {
    name: 'marketGrowthRate',
    label: 'Market Growth Rate %',
    type: 'number',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.ANALYSIS,
    tooltip: 'Annual market growth rate'
  },

  // Additional Manager Fields
  {
    name: 'firmAUM',
    label: 'Firm Assets Under Management',
    type: 'currency',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.MANAGER,
    tooltip: 'Total firm AUM'
  },
  {
    name: 'yearsInBusiness',
    label: 'Years in Business',
    type: 'number',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.MANAGER,
    tooltip: 'Years the firm has been operating'
  },
  {
    name: 'numberOfFunds',
    label: 'Number of Previous Funds',
    type: 'number',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.MANAGER,
    tooltip: 'Number of funds previously raised'
  },
  {
    name: 'investmentTeamSize',
    label: 'Investment Team Size',
    type: 'number',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.MANAGER,
    tooltip: 'Size of investment team'
  },
  {
    name: 'keyPersonRisk',
    label: 'Key Person Risk',
    type: 'select',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.MANAGER,
    options: ['Low', 'Medium', 'High'],
    tooltip: 'Assessment of key person dependency'
  },

  // Additional Timeline Fields
  {
    name: 'firstClose',
    label: 'First Close Date',
    type: 'date',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.TIMELINE,
    tooltip: 'Date of first closing'
  },
  {
    name: 'finalClose',
    label: 'Final Close Date',
    type: 'date',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.TIMELINE,
    tooltip: 'Date of final closing'
  },
  {
    name: 'subscriptionDeadline',
    label: 'Subscription Deadline',
    type: 'date',
    visibilityLevel: 'L1',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.TIMELINE,
    tooltip: 'Deadline for subscription'
  },
  {
    name: 'capitalCallSchedule',
    label: 'Capital Call Schedule',
    type: 'range',
    visibilityLevel: 'L2',
    required: false,
    stage: 'DD',
    section: OPPORTUNITY_SECTIONS.TIMELINE,
    tooltip: 'Capital call date range'
  },

  // Source & Metadata
  {
    name: 'source',
    label: 'Source',
    type: 'select',
    visibilityLevel: 'L1',
    required: true,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.METADATA,
    options: ['AI Sourced', 'Email', 'Manual Entry', 'Web Scraping', 'Referral'],
    tooltip: 'Options: AI Sourced, Referral etc.'
  },
  {
    name: 'referralSource',
    label: 'Referral Source',
    type: 'text',
    visibilityLevel: 'L2',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.METADATA,
    tooltip: 'Name of referring party'
  },
  {
    name: 'confidentialityLevel',
    label: 'Confidentiality Level',
    type: 'select',
    visibilityLevel: 'L1',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.METADATA,
    options: ['Public', 'Confidential', 'Restricted', 'Highly Confidential'],
    tooltip: 'Information classification level'
  },
  {
    name: 'tags',
    label: 'Tags',
    type: 'tags',
    visibilityLevel: 'L1',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.METADATA,
    tooltip: 'Searchable tags for categorization and filtering',
    fullWidth: true
  },
  {
    name: 'notes',
    label: 'Internal Notes',
    type: 'richtext',
    visibilityLevel: 'L2',
    required: false,
    stage: 'New',
    section: OPPORTUNITY_SECTIONS.METADATA,
    tooltip: 'Internal notes and comments',
    aiPopulate: true,
    fullWidth: true
  }
];

export const getFieldsBySection = (section: string) => 
  OPPORTUNITY_FIELDS.filter(field => field.section === section);

export const getFieldsByVisibilityLevel = (level: 'L0' | 'L1' | 'L2') =>
  OPPORTUNITY_FIELDS.filter(field => field.visibilityLevel === level);

export const getRequiredFields = () =>
  OPPORTUNITY_FIELDS.filter(field => field.required);
