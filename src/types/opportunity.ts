export interface Opportunity {
  // System Fields
  id: string;
  opportunityName: string;
  fullLegalName?: string;
  opportunityOwner: string;
  createdBy: string;
  createdOn: Date;
  
  // Core Deal Info (L0)
  dealStatus: 'New' | 'Pre-Screening' | 'Sniff Test' | 'Due Diligence' | 'IC Review' | 'Approved' | 'Rejected';
  priority?: 'High' | 'Medium' | 'Low';
  dealProgress?: number; // Auto-calculated
  assetClass: string;
  subAssetClass?: string;
  geography: Array<{ region: string; percentage: number }>;
  sector: string;
  subSector?: string;
  
  // Investment Details (L0/L1)
  opportunityDescription?: string;
  investmentType: string;
  investmentSize: number; // Currency
  targetIRR?: { min: number; max: number };
  targetMOICRange?: { min: number; max: number };
  targetYieldRange?: { min: number; max: number };
  targetReturn?: number;
  targetType?: string;
  minMaxCommitment?: { min: number; max: number };
  
  // Fund Structure (L1/L2)
  gpInvestmentPercent?: number;
  carriedInterest?: number;
  hurdleRate?: number;
  fundTerm?: number;
  investingPeriod?: number;
  holdingPeriodType?: string;
  targetHoldingPeriod?: { min: number; max: number };
  distributionPolicy?: string;
  jCurvePeriod?: number;
  
  // Asset Manager (L0/L1)
  assetManager: string;
  fundSize?: number;
  managerFoundedYear?: number;
  vintageYear?: number;
  isManagerFirstFund?: boolean;
  isGPFromTopTierFund?: boolean;
  isPartOfTopTierFund?: boolean;
  fundRaisedTillDate?: number;
  fundClosingTimeline?: Date;
  fundStrategy?: string;
  uspDifferentiator?: string;
  
  // Financials (L1/L2)
  revenue?: number;
  ebitda?: number;
  growth?: number;
  margin?: number;
  customers?: string;
  retention?: number;
  
  // Scoring & Analysis (L0/L1)
  fitScore?: number; // Auto-calculated
  aiGeneratedSummary?: string;
  investmentThesis?: string;
  riskProfile?: 'Low' | 'Medium' | 'High';
  esgRating?: number;
  diversificationScore?: string;
  regulatoryRisk?: string;
  competitionRisk?: string;
  
  // Timeline & Process (L0/L1)
  receiveDate: Date;
  managerDeadline?: Date;
  internalDeadline?: Date;
  diligenceInitiationDate?: Date;
  expectedICDate?: Date;
  closingDate?: Date;
  
  // Team & Documentation (L1/L2)
  managementTeamOverview?: string;
  trackRecordBrief?: string;
  currentPortfolioBrief?: string;
  investmentTeam?: string[];
  managerFees?: string;
  advisorFees?: string;
  keyDocuments?: string[];
  keyPersonnel?: string;
  teamSize?: number;
  trackRecord?: string;
  documentationStatus?: string;
  dueDiligenceReport?: boolean;
  legalReview?: boolean;
  complianceCheck?: boolean;
  
  // IC Meeting Fields
  icMeetingScheduled?: boolean;
  icMeetingDate?: Date;
  
  // Additional Financial Fields
  netIncome?: number;
  cashFlow?: number;
  debtToEquity?: number;
  returnOnEquity?: number;
  grossMargin?: number;
  netMargin?: number;
  workingCapital?: number;
  burnRate?: number;
  runway?: number;
  
  // Additional Investment Terms
  managementFee?: number;
  performanceFee?: number;
  liquidityTerms?: Array<{
    id: string;
    type: 'redemption' | 'withdrawal' | 'transfer' | 'secondary_sale' | 'distribution';
    frequency: 'monthly' | 'quarterly' | 'semi-annually' | 'annually' | 'on-demand' | 'event-driven';
    noticePeriod: number;
    noticePeriodUnit: 'days' | 'months';
    minimumAmount?: number;
    maximumAmount?: number;
    fees?: number;
    restrictions?: string;
    enabled: boolean;
  }>;
  lockupPeriod?: Array<{
    id: string;
    type: 'hard_lockup' | 'soft_lockup' | 'rolling_lockup' | 'staggered_lockup' | 'conditional_lockup';
    duration: number;
    durationUnit: 'months' | 'years';
    startDate?: 'first_close' | 'final_close' | 'investment_date' | 'custom';
    customStartDate?: Date;
    earlyReleaseConditions?: string;
    penaltyRate?: number;
    exemptions?: string;
    minimumRetention?: number;
    enabled: boolean;
  }>;
  exitStrategy?: string;
  investmentHorizon?: number;
  
  // Additional Analysis Fields
  esgScore?: number;
  marketPosition?: string;
  competitiveAdvantage?: string;
  swotAnalysis?: string;
  marketSize?: number;
  marketGrowthRate?: number;
  
  // Additional Manager Fields
  firmAUM?: number;
  yearsInBusiness?: number;
  numberOfFunds?: number;
  investmentTeamSize?: number;
  keyPersonRisk?: string;
  
  // Additional Timeline Fields
  firstClose?: Date;
  finalClose?: Date;
  subscriptionDeadline?: Date;
  capitalCallSchedule?: string;
  
  // Navigation & Source (L0/L1)
  source: 'AI Sourced' | 'Email' | 'Manual Entry' | 'Web Scraping' | 'Referral' | 'Client';
  referralSource?: string;
  confidentialityLevel?: string;
  notes?: string;
  comments?: Array<{
    id: string;
    author: string;
    content: string;
    timestamp: Date;
    section?: string;
  }>;
  
  // Deal Documentation
  investmentDeck?: File | string;
  financialModel?: File | string;
  informationMemorandum?: File | string;
  capTable?: File | string;
  companyProfile?: File | string;
  otherDocuments?: File | string;
  companyLogo?: File | string;
  opportunityLogo?: File | string;
  
  // Tags & Metadata
  tags?: string[];
  customFields?: Record<string, any>;
  
  // Investment Target Association
  investmentTargets?: string[]; // IDs of the associated investment targets
}

export interface OpportunityFormData extends Partial<Opportunity> {}

export type VisibilityLevel = 'L0' | 'L1' | 'L2';

export interface FieldConfig {
  name: keyof Opportunity;
  label: string;
  type: 'text' | 'number' | 'currency' | 'date' | 'select' | 'multiselect' | 'textarea' | 'richtext' | 'boolean' | 'range' | 'upload' | 'file' | 'geography' | 'liquidityTerms' | 'lockupPeriods' | 'tags' | 'assetManagerSelect' | 'investmentTargetSelect' | 'list' | 'table' | 'chart';
  visibilityLevel: VisibilityLevel;
  required: boolean;
  stage: 'New' | 'Screening' | 'DD' | 'IC' | 'All';
  options?: string[];
  tooltip?: string;
  autoCalculated?: boolean;
  section: string;
  conditionalField?: {
    dependsOn: string;
    showWhen: any;
  };
  aiPopulate?: boolean; // Enable AI autopopulation for this field
  fullWidth?: boolean; // Field should take full width
  acceptedFileTypes?: string[]; // Accepted file extensions for file fields
  rangeFields?: {
    from: string;
    to: string;
  };
}