import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EnhancedReportPreview } from './EnhancedReportPreview';
import { AICopilot } from './AICopilot';
import { SectionCommentSystem } from './SectionCommentSystem';
import { useToast } from "@/hooks/use-toast";
import { INVESTMENT_MEMO_FIELDS } from '@/config/investmentMemoFields';
import { Opportunity } from '@/types/opportunity';
import { 
  ArrowLeft, 
  Save, 
  Settings, 
  X, 
  Edit3, 
  MessageSquare, 
  HelpCircle, 
  Plus, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  FileText, 
  Globe,
  User,
  Sparkles,
  Download
} from 'lucide-react';

interface InvestmentMemoViewerProps {
  initialData?: any;
  opportunityData?: Opportunity;
  onSave?: (data: any) => void;
  onCancel?: () => void;
  onCreateOpportunity?: (data: any) => void;
}

interface Question {
  id: string;
  text: string;
  answered: boolean;
  createdAt: Date;
  priority: 'high' | 'medium' | 'low';
  fieldName?: string;
  sectionName?: string;
}

interface Comment {
  id: string;
  text: string;
  author: string;
  timestamp: Date;
  resolved: boolean;
  sectionName: string;
  fieldName?: string;
}

interface FieldSource {
  type: 'document' | 'website' | 'manual';
  source: string;
  section?: string;
  page?: number;
  confidence?: number;
  extractedAt?: Date;
  extractedBy?: string;
}

export const InvestmentMemoViewer: React.FC<InvestmentMemoViewerProps> = ({
  initialData = {},
  opportunityData,
  onSave,
  onCancel,
  onCreateOpportunity
}) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<any>(() => ({
    // Basic Information
    title: 'Nordic Healthcare Platform Investment Memo',
    dealTeam: 'Sarah Johnson (Lead), Michael Chen (Analyst), Lisa Anderson (Associate)',
    author: 'Investment Committee - Healthcare Sector Team',
    date: '2024-08-21',
    opportunity: 'Nordic Healthcare Platform AB',
    stage: 'Series B',
    investmentAmount: '€25M Series B',
    valuation: '€100M pre-money, €125M post-money',
    ownership: '20% equity stake',
    
    // Executive Summary
    executiveSummary: `Nordic Healthcare Platform represents a compelling investment opportunity in the rapidly expanding digital healthcare sector. The company has developed a comprehensive telehealth platform that connects patients with healthcare providers across the Nordic region, demonstrating strong market traction with over 500,000 registered users and partnerships with major healthcare systems.

Key highlights include 150% year-over-year revenue growth, expansion into three new markets, and a proven management team with extensive healthcare and technology experience. The Series B funding will accelerate market expansion and product development, positioning the company to capture significant market share in the €45B Nordic digital health market.

Our investment thesis centers on the company's differentiated technology platform, strong unit economics with 85% gross margins, and the secular shift toward digital healthcare accelerated by recent global events.`,

    keyHighlights: [
      'Market-leading telehealth platform with 500K+ registered users',
      '150% YoY revenue growth with €12M ARR',
      'Strong unit economics: 85% gross margins, 8:1 LTV/CAC ratio',
      'Proven management team from Novartis and Spotify',
      'Strategic partnerships with major Nordic healthcare systems',
      'Clear path to profitability by Q4 2025'
    ],
    
    // Investment Thesis
    investmentThesis: `1. **Market Leadership in Growing Sector**: Nordic Healthcare Platform operates in the fast-growing digital health market, expected to reach €12B in the Nordic region by 2027, representing a 25% CAGR.

2. **Proven Business Model**: Strong unit economics with 85% gross margins, low customer acquisition costs ($45 LTV/CAC ratio of 8:1), and high customer retention rates (92% annual retention).

3. **Scalable Technology Platform**: Proprietary telehealth infrastructure supports multiple service lines and can rapidly expand to new markets and use cases.

4. **Experienced Management Team**: Led by CEO Anna Lindgren (former VP Digital Health at Novartis) and CTO Erik Johansson (ex-Spotify senior engineer), combining deep healthcare and technology expertise.

5. **Strategic Partnerships**: Established relationships with major healthcare providers including Karolinska University Hospital and Norwegian Health Authority, providing regulatory credibility and distribution channels.`,

    investmentRationale: 'Core thesis investment in digital health transformation with exceptional team, proven product-market fit, and significant market opportunity',
    strategicValue: 'Adds leading Nordic healthcare technology platform to portfolio, complementing existing healthcare investments',
    
    // Opportunity Overview
    companyName: 'Nordic Healthcare Platform AB',
    foundedYear: '2019',
    headquarters: 'Stockholm, Sweden',
    employees: '145 full-time employees',
    businessModel: 'B2B2C telehealth platform with subscription and transaction-based revenue',
    productOffering: 'Comprehensive telehealth platform including video consultations, digital prescriptions, health monitoring, and care coordination',
    targetMarket: 'Nordic healthcare providers, insurance companies, and direct-pay consumers',
    
    // Market Analysis
    marketSize: '€45B Nordic digital health market',
    totalAddressableMarket: '€45B (Nordic digital health market by 2027)',
    serviceableAddressableMarket: '€12B (addressable telehealth segment)',
    serviceableObtainableMarket: '€2.4B (realistic market capture over 5 years)',
    marketGrowth: '25% CAGR through 2027',
    marketTrends: `• Accelerated adoption of digital health solutions post-COVID
• Government initiatives supporting healthcare digitization
• Aging population driving demand for accessible healthcare
• Shift from fee-for-service to value-based care models
• Increased consumer comfort with virtual care delivery`,
    
    competitiveLandscape: `The Nordic digital health market is fragmented with several regional players but no dominant market leader. Key competitors include:

**Direct Competitors:**
- HealthTech Nordic (€15M ARR, focused on Norway)
- Digital Care Solutions (€8M ARR, Denmark-focused)
- Baltic Health Connect (€5M ARR, emerging player)

**Indirect Competitors:**
- Traditional healthcare providers building digital capabilities
- Global telehealth platforms (Teladoc, Amwell) with limited Nordic presence

**Competitive Advantages:**
- First-mover advantage in integrated Nordic approach
- Superior technology platform with AI-powered patient matching
- Strong regulatory compliance across all Nordic countries
- Established payer relationships and reimbursement agreements`,

    competitivePosition: 'Market leader in Nordic integrated telehealth with sustainable competitive advantages',
    barrierToEntry: 'High regulatory barriers, network effects, and established payer relationships create strong moats',
    
    // Financial Analysis
    revenue: '€12M ARR (150% YoY growth)',
    revenueGrowthRate: '150% YoY',
    grossMargin: '85%',
    grossRevenue: '€12M annual recurring revenue',
    netRevenue: '€10.2M (after platform fees and processing)',
    operatingMargin: '-15% (path to profitability Q4 2025)',
    ebitda: '-€1.8M (improving quarterly)',
    burnRate: '€1.2M monthly',
    cashPosition: '€8.5M current cash',
    runway: '18 months with current funding',
    unitEconomics: 'LTV/CAC: 8:1, Payback period: 6 months, Churn rate: 8% annually',
    
    financialProjections: `**Historical Performance:**
- 2022: €3.2M revenue, 65% growth
- 2023: €8M revenue, 150% growth  
- 2024E: €12M revenue, 50% growth

**Forward Projections (Management Case):**
- 2025E: €20M revenue (67% growth)
- 2026E: €35M revenue (75% growth)
- 2027E: €60M revenue (71% growth)

**Key Metrics Trajectory:**
- Gross Margin: Stable at 85%+
- Sales & Marketing: 35% of revenue
- R&D: 25% of revenue
- Path to profitability: Q4 2025`,

    revenueModel: 'Subscription (60%) + Transaction fees (25%) + Premium services (15%)',
    customerAcquisitionCost: '€45 blended CAC',
    lifetimeValue: '€360 customer LTV',
    churnRate: '8% annual churn rate',
    
    // Risk Assessment  
    riskFactors: `**High Risk:**
- Regulatory changes in healthcare digitization policies
- Potential data privacy regulation impacts (GDPR compliance)
- Competition from well-funded global players entering Nordic market

**Medium Risk:**
- Customer concentration (top 5 clients represent 45% of revenue)
- Key person dependency on founder/CEO
- Technology platform scalability challenges with rapid growth

**Low Risk:**
- Currency fluctuation across Nordic markets
- Economic downturn impact on healthcare spending
- Integration complexity with legacy healthcare systems

**Mitigation Strategies:**
- Strong legal and compliance team for regulatory monitoring
- Customer diversification strategy in place
- Comprehensive key person insurance and succession planning
- Proven technology architecture with successful scale testing`,

    regulatoryRisks: 'GDPR compliance, medical device regulations, cross-border healthcare licensing',
    operationalRisks: 'Platform scalability, key person dependency, customer concentration',
    marketRisks: 'Competitive pressure, regulatory changes, economic downturn impact',
    financialRisks: 'Funding requirements, cash flow management, foreign exchange exposure',
    technologyRisks: 'Cybersecurity, data privacy, platform reliability and scalability',
    mitigationStrategies: 'Comprehensive risk management framework with regular monitoring and contingency planning',
    
    // Management Team
    managementTeam: `**CEO - Anna Lindgren**
- Former VP Digital Health at Novartis (5 years)
- 15 years healthcare industry experience
- MD from Karolinska Institute
- Led digital transformation initiatives across Europe

**CTO - Erik Johansson**  
- Former Senior Engineering Manager at Spotify (7 years)
- 12 years technology leadership experience
- MS Computer Science from KTH Royal Institute
- Expert in scalable platform architecture

**CFO - Lars Andersen**
- Former Finance Director at Nordic Capital (6 years)
- 20 years finance and investment experience
- CPA with focus on healthcare and technology sectors
- Led 15+ investment transactions totaling €500M

**Head of Clinical - Dr. Maja Svensson**
- Former Chief Medical Officer at Stockholm Health
- 18 years clinical and administrative experience
- Specialist in digital health policy and implementation
- Strong relationships with Nordic healthcare regulators`,

    boardComposition: '7 members: 3 founders, 2 investors, 2 independent directors',
    keyPersonRisk: 'Medium risk mitigated by strong succession planning and key person insurance',
    organizationalStructure: 'Functional organization with clear reporting lines and accountability',
    advisoryBoard: 'Healthcare industry veterans and technology experts providing strategic guidance',
    
    // Portfolio Fit
    portfolioAlignment: 'Aligns with healthcare transformation thesis and Nordic market focus',
    synergies: 'Potential synergies with existing healthcare and enterprise software investments',
    strategicBenefits: 'Adds leading digital health platform and Nordic market presence',
    
    // Due Diligence
    dueDiligenceStatus: 'Completed - Legal, Financial, Technical, Commercial',
    legalDueDiligence: 'Clean cap table, IP portfolio secured, regulatory compliance verified',
    financialDueDiligence: 'Audited financials, customer contracts reviewed, projections validated',
    technicalDueDiligence: 'Platform architecture assessed, security audit completed, scalability confirmed',
    commercialDueDiligence: 'Market research validated, customer references confirmed, competitive analysis completed',
    regulatoryDueDiligence: 'GDPR compliance verified, medical device certifications in place',
    
    // Investment Structure
    investmentStructure: `**Investment Terms:**
- Series B Preferred Stock
- €25M investment for 20% ownership
- Pre-money valuation: €100M
- Post-money valuation: €125M

**Governance Rights:**
- 2 board seats (of 7 total)
- Board observer rights
- Standard protective provisions
- Tag-along and drag-along rights

**Economic Terms:**
- 1x non-participating liquidation preference
- 8% cumulative dividend
- Weighted average broad-based anti-dilution
- Pro rata participation rights in future rounds`,

    boardSeats: '2 of 7 board seats',
    liquidationPreference: '1x non-participating preferred',
    anteDilution: 'Weighted average broad-based',
    governanceRights: 'Standard protective provisions, information rights, board observer rights',
    
    // Exit Strategy
    exitStrategy: `**Primary Exit Scenarios:**

1. **Strategic Acquisition (60% probability)**
   - Target acquirers: Philips Healthcare, Siemens Healthineers, major Nordic healthcare systems
   - Timeline: 4-6 years
   - Expected valuation: 8-12x revenue multiple (€480M-€720M at €60M run-rate)

2. **IPO Path (25% probability)**
   - Requirements: €50M+ ARR, strong growth trajectory, market leadership
   - Timeline: 5-7 years
   - Comparable public companies trading at 10-15x revenue

3. **Secondary Sale (15% probability)**
   - Later-stage growth equity or private equity acquisition
   - Timeline: 3-5 years
   - Expected valuation: 6-10x revenue multiple

**Value Creation Drivers:**
- Revenue growth to €100M+ ARR
- Geographic expansion beyond Nordics
- Product expansion into adjacent healthcare verticals
- Margin improvement through scale and automation`,

    exitTimeline: '4-6 years target exit timeline',
    expectedReturns: 'Base case: 8-12x, Upside case: 15-20x return over 5 years',
    
    // Investment Committee Recommendation
    recommendation: 'APPROVE - Strong Recommend',
    investmentCommitteeNotes: `Investment Committee unanimously recommends proceeding with this investment based on:

**Strengths:**
✓ Exceptional management team with relevant experience
✓ Strong product-market fit evidenced by growth metrics
✓ Large addressable market with favorable dynamics
✓ Differentiated technology platform and competitive positioning
✓ Clear path to profitability and multiple exit opportunities

**Investment Rationale:**
- Represents core thesis investment in digital health transformation
- Management team has proven execution capability
- Strong unit economics and capital efficiency
- Significant upside potential with manageable risk profile

**Next Steps:**
1. Complete final due diligence items (legal, tech, financial)
2. Negotiate and execute term sheet
3. Coordinate with co-investors for full round
4. Board appointment and governance setup

**Expected Return Profile:**
- Base case: 8-12x return over 5 years
- Upside case: 15-20x return with successful exit
- Downside protection through liquidation preference and board rights`,

    votingRecommendation: 'UNANIMOUS APPROVAL',
    investmentCommitteeDate: '2024-08-21',
    nextSteps: 'Term sheet negotiation, legal documentation, co-investor coordination',
    
    // Additional Fields
    fundingRounds: 'Seed (€2M, 2020), Series A (€8M, 2022), Series B (€25M, 2024)',
    investors: 'Nordic Ventures (Lead), HealthTech Capital, Digital Innovation Fund',
    useOfFunds: 'Market expansion (40%), Product development (30%), Team scaling (20%), Working capital (10%)',
    milestones: 'Geographic expansion, product launches, revenue targets, team growth',
    
    ...initialData
  }));

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [originalFieldValue, setOriginalFieldValue] = useState<string>('');
  const [activeSection, setActiveSection] = useState<'edit' | 'questions' | 'comments'>('edit');
  const [isAICopilotOpen, setIsAICopilotOpen] = useState(false);
  const [newQuestionText, setNewQuestionText] = useState('');
  const [selectedCommentSection, setSelectedCommentSection] = useState<string>('');

  // Sample data for questions and comments
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: '1',
      text: 'What is the exact customer churn rate for enterprise clients?',
      answered: false,
      createdAt: new Date('2024-08-20'),
      priority: 'high',
      fieldName: 'unitEconomics',
      sectionName: 'Financial Analysis'
    },
    {
      id: '2',
      text: 'Are there any pending regulatory investigations or compliance issues?',
      answered: false,
      createdAt: new Date('2024-08-19'),
      priority: 'high',
      fieldName: 'riskFactors',
      sectionName: 'Risk Assessment'
    },
    {
      id: '3',
      text: 'What is the IP protection strategy for core technology?',
      answered: true,
      createdAt: new Date('2024-08-18'),
      priority: 'medium',
      fieldName: 'investmentThesis',
      sectionName: 'Investment Thesis'
    }
  ]);

  const [comments, setComments] = useState<Record<string, Comment[]>>({
    'Financial Analysis': [
      {
        id: '1',
        text: 'Revenue growth assumptions seem aggressive given market conditions',
        author: 'John Smith',
        timestamp: new Date('2024-08-20T10:30:00'),
        resolved: false,
        sectionName: 'Financial Analysis',
        fieldName: 'financialProjections'
      }
    ],
    'Management Team': [
      {
        id: '2',
        text: 'Management team background looks strong, verified references',
        author: 'Sarah Wilson',
        timestamp: new Date('2024-08-19T14:20:00'),
        resolved: true,
        sectionName: 'Management Team',
        fieldName: 'managementTeam'
      }
    ]
  });

  // Sample source information for fields
  const fieldSources: Record<string, FieldSource> = {
    revenue: {
      type: 'document',
      source: 'Financial_Statements_Q2_2024.pdf',
      section: 'Income Statement',
      page: 2,
      confidence: 0.95,
      extractedAt: new Date('2024-08-15'),
      extractedBy: 'AI Document Processor'
    },
    managementTeam: {
      type: 'website',
      source: 'https://nordichealthcare.com/team',
      confidence: 0.90,
      extractedAt: new Date('2024-08-14'),
      extractedBy: 'Web Scraper v2.1'
    },
    marketSize: {
      type: 'document',
      source: 'Nordic_Healthcare_Market_Report_2024.pdf',
      section: 'Market Analysis',
      page: 15,
      confidence: 0.88,
      extractedAt: new Date('2024-08-13'),
      extractedBy: 'Research Team'
    }
  };

  const getSourceInfo = (fieldName: string): FieldSource | null => {
    return fieldSources[fieldName] || null;
  };

  const getQuestionsForField = (fieldName: string): Question[] => {
    return questions.filter(q => q.fieldName === fieldName);
  };

  const handleFieldChange = (fieldName: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const handleSave = () => {
    try {
      onSave?.(formData);
      toast({
        title: "Success",
        description: "Investment memo saved successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save investment memo",
        variant: "destructive",
      });
    }
  };

  const populateFromOpportunity = () => {
    if (!opportunityData) {
      toast({
        title: "No Opportunity Data",
        description: "No opportunity data available to populate from",
        variant: "destructive",
      });
      return;
    }

    const mappedData = {
      // Basic Information
      title: `${opportunityData.opportunityName} - Investment Memo`,
      opportunity: opportunityData.opportunityName || opportunityData.fullLegalName,
      companyName: opportunityData.fullLegalName || opportunityData.opportunityName,
      
      // Investment Details
      investmentAmount: opportunityData.investmentSize ? `€${(opportunityData.investmentSize / 1000000).toFixed(1)}M ${opportunityData.investmentType}` : formData.investmentAmount,
      investmentType: opportunityData.investmentType,
      stage: opportunityData.dealStatus,
      
      // Financial Data
      revenue: opportunityData.revenue ? `€${(opportunityData.revenue / 1000000).toFixed(1)}M ARR` : formData.revenue,
      grossMargin: opportunityData.grossMargin ? `${opportunityData.grossMargin}%` : formData.grossMargin,
      ebitda: opportunityData.ebitda ? `€${(opportunityData.ebitda / 1000000).toFixed(1)}M` : formData.ebitda,
      burnRate: opportunityData.burnRate ? `€${(opportunityData.burnRate / 1000).toFixed(0)}K monthly` : formData.burnRate,
      runway: opportunityData.runway ? `${opportunityData.runway} months` : formData.runway,
      
      // Market & Analysis
      marketSize: opportunityData.marketSize ? `€${(opportunityData.marketSize / 1000000000).toFixed(0)}B market` : formData.marketSize,
      marketGrowth: opportunityData.marketGrowthRate ? `${opportunityData.marketGrowthRate}% CAGR` : formData.marketGrowth,
      geography: opportunityData.geography?.map(g => `${g.region} (${g.percentage}%)`).join(', '),
      sector: opportunityData.sector,
      subSector: opportunityData.subSector,
      
      // Team & Management
      assetManager: opportunityData.assetManager,
      managementTeam: opportunityData.managementTeamOverview || formData.managementTeam,
      trackRecord: opportunityData.trackRecordBrief,
      teamSize: opportunityData.teamSize ? `${opportunityData.teamSize} employees` : formData.employees,
      
      // Opportunity Details
      opportunityDescription: opportunityData.opportunityDescription,
      investmentThesis: opportunityData.investmentThesis || formData.investmentThesis,
      uspDifferentiator: opportunityData.uspDifferentiator,
      fundStrategy: opportunityData.fundStrategy,
      
      // Risk & Analysis
      riskProfile: opportunityData.riskProfile,
      esgRating: opportunityData.esgRating,
      competitiveAdvantage: opportunityData.competitiveAdvantage,
      marketPosition: opportunityData.marketPosition,
      
      // Dates & Timeline
      foundedYear: opportunityData.managerFoundedYear || opportunityData.vintageYear,
      receiveDate: opportunityData.receiveDate?.toISOString().split('T')[0],
      expectedICDate: opportunityData.expectedICDate?.toISOString().split('T')[0],
      closingDate: opportunityData.closingDate?.toISOString().split('T')[0],
      
      // Investment Structure
      targetIRR: opportunityData.targetIRR ? `${opportunityData.targetIRR.min}-${opportunityData.targetIRR.max}%` : formData.targetIRR,
      targetReturn: opportunityData.targetReturn ? `${opportunityData.targetReturn}%` : formData.targetReturn,
      holdingPeriod: opportunityData.targetHoldingPeriod ? `${opportunityData.targetHoldingPeriod.min}-${opportunityData.targetHoldingPeriod.max} years` : formData.exitTimeline,
      
      // Fees & Terms
      managementFee: opportunityData.managementFee ? `${opportunityData.managementFee}%` : formData.managementFee,
      performanceFee: opportunityData.performanceFee ? `${opportunityData.performanceFee}%` : formData.performanceFee,
      carriedInterest: opportunityData.carriedInterest ? `${opportunityData.carriedInterest}%` : formData.carriedInterest,
      
      // Additional Fields
      fundSize: opportunityData.fundSize ? `€${(opportunityData.fundSize / 1000000).toFixed(0)}M` : formData.fundSize,
      source: opportunityData.source,
      priority: opportunityData.priority,
      notes: opportunityData.notes,
      
      // Keep existing data for fields not mapped
      ...formData
    };

    setFormData(mappedData);
    
    toast({
      title: "Data Populated",
      description: "Investment memo populated with opportunity data",
    });
  };

  const handleAddNewQuestion = () => {
    if (!newQuestionText.trim()) return;
    
    const newQuestion: Question = {
      id: Date.now().toString(),
      text: newQuestionText,
      answered: false,
      createdAt: new Date(),
      priority: 'medium',
      fieldName: selectedField || undefined,
      sectionName: selectedField ? INVESTMENT_MEMO_FIELDS.find(f => f.name === selectedField)?.section : undefined
    };
    
    setQuestions(prev => [newQuestion, ...prev]);
    setNewQuestionText('');
    
    toast({
      title: "Question Added",
      description: "New question has been added to the list",
    });
  };

  const toggleQuestionAnswered = (questionId: string) => {
    setQuestions(prev => prev.map(q => 
      q.id === questionId ? { ...q, answered: !q.answered } : q
    ));
  };

  const deleteQuestion = (questionId: string) => {
    setQuestions(prev => prev.filter(q => q.id !== questionId));
  };

  const addComment = (section: string, text: string, field?: string) => {
    const newComment: Comment = {
      id: Date.now().toString(),
      text,
      author: 'Current User',
      timestamp: new Date(),
      resolved: false,
      sectionName: section,
      fieldName: field
    };
    setComments(prev => ({
      ...prev,
      [section]: [...(prev[section] || []), newComment]
    }));
  };

  const toggleCommentResolved = (sectionName: string, commentId: string) => {
    setComments(prev => ({
      ...prev,
      [sectionName]: (prev[sectionName] || []).map(comment => 
        comment.id === commentId 
          ? { ...comment, resolved: !comment.resolved }
          : comment
      )
    }));
  };

  const deleteComment = (sectionName: string, commentId: string) => {
    setComments(prev => ({
      ...prev,
      [sectionName]: (prev[sectionName] || []).filter(comment => comment.id !== commentId)
    }));
  };

  const renderReportPreview = () => {
    return (
      <EnhancedReportPreview 
        formData={formData}
        reportType="investment-memo"
        onFieldClick={(fieldName) => {
          setSelectedField(fieldName);
          setOriginalFieldValue(formData[fieldName] || '');
          setActiveSection('edit');
          setIsPanelOpen(true);
        }}
        onCommentClick={(sectionName) => {
          setSelectedCommentSection(sectionName);
          setActiveSection('comments');
          setIsPanelOpen(true);
        }}
        comments={comments}
      />
    );
  };

  const renderEditPanel = () => {
    if (!selectedField) {
      return (
        <div className="p-4">
          <p className="text-gray-500">Select a field to edit</p>
        </div>
      );
    }

    const field = INVESTMENT_MEMO_FIELDS.find(f => f.name === selectedField);
    const sourceInfo = getSourceInfo(selectedField);
    const fieldQuestions = getQuestionsForField(selectedField);
    
    if (!field) {
      return (
        <div className="p-4">
          <p className="text-gray-500">Field not found</p>
        </div>
      );
    }

    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center space-x-2">
          <Edit3 className="h-4 w-4" />
          <h3 className="font-semibold">{field.label}</h3>
        </div>
        
        <div className="space-y-3">
          <Label htmlFor={field.name}>{field.label}</Label>
          {field.type === 'textarea' || field.type === 'richtext' ? (
            <Textarea
              id={field.name}
              value={formData[field.name] || ''}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              rows={8}
              className="min-h-[200px]"
            />
          ) : field.type === 'select' ? (
            <Select
              value={formData[field.name] || ''}
              onValueChange={(value) => handleFieldChange(field.name, value)}
            >
              <SelectTrigger>
                <SelectValue placeholder={`Select ${field.label}`} />
              </SelectTrigger>
              <SelectContent>
                {(field.options?.map((option) => (
                  <SelectItem key={typeof option === 'string' ? option : (option as any).value} value={typeof option === 'string' ? option : (option as any).value}>
                    {typeof option === 'string' ? option : ((option as any).label || option)}
                  </SelectItem>
                )) || [])}
              </SelectContent>
            </Select>
          ) : (
            <Input
              id={field.name}
              type={field.type === 'number' ? 'number' : 'text'}
              value={formData[field.name] || ''}
              onChange={(e) => handleFieldChange(field.name, field.type === 'number' ? parseFloat(e.target.value) : e.target.value)}
            />
          )}
        </div>

        {/* Source Information */}
        {sourceInfo && (
          <Card className="p-3 bg-blue-50 border-blue-200">
            <div className="flex items-start space-x-2">
              <div className="flex-shrink-0 mt-0.5">
                {sourceInfo.type === 'document' ? <FileText className="h-4 w-4 text-blue-600" /> : 
                 sourceInfo.type === 'website' ? <Globe className="h-4 w-4 text-blue-600" /> : 
                 <User className="h-4 w-4 text-blue-600" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm font-medium text-blue-900">
                    {sourceInfo.type === 'document' ? 'Document' : sourceInfo.type === 'website' ? 'Website' : 'Manual'}
                  </span>
                  {sourceInfo.confidence && (
                    <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                      {Math.round(sourceInfo.confidence * 100)}% confidence
                    </span>
                  )}
                </div>
                <p className="text-sm text-blue-800 truncate">{sourceInfo.source}</p>
                {sourceInfo.section && (
                  <p className="text-xs text-blue-600">Section: {sourceInfo.section}</p>
                )}
                {sourceInfo.page && (
                  <p className="text-xs text-blue-600">Page: {sourceInfo.page}</p>
                )}
                {sourceInfo.extractedAt && (
                  <p className="text-xs text-blue-600 mt-1">
                    Extracted: {sourceInfo.extractedAt.toLocaleDateString()}
                    {sourceInfo.extractedBy && <span> by {sourceInfo.extractedBy}</span>}
                  </p>
                )}
              </div>
            </div>
          </Card>
        )}

        {/* Field Questions */}
        {fieldQuestions.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-900">Outstanding Questions:</h4>
            {fieldQuestions.map((question) => (
              <div key={question.id} className="text-sm p-2 bg-amber-50 border border-amber-200 rounded">
                {question.text}
              </div>
            ))}
          </div>
        )}

        {/* Add Question for Field */}
        <div className="pt-3 border-t">
          <div className="flex space-x-2">
            <Input
              placeholder="Add question about this field..."
              value={newQuestionText}
              onChange={(e) => setNewQuestionText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddNewQuestion()}
            />
            <Button
              size="sm"
              onClick={() => {
                if (selectedField) {
                  handleAddNewQuestion();
                }
              }}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex relative">
      {/* Collapsible Left Panel */}
      <div className={`bg-white shadow-lg transition-all duration-300 ${isPanelOpen ? 'w-96' : 'w-0'} overflow-hidden sticky top-0 h-screen`}>
        <div className="h-full flex flex-col">
          {/* Panel Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center space-x-2">
              <Settings className="h-4 w-4" />
              <h2 className="font-semibold">Panel</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsPanelOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Panel Tabs */}
          <Tabs value={activeSection} onValueChange={(value) => setActiveSection(value as any)} className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-3 mx-2 my-4">
              <TabsTrigger value="edit" className="text-xs px-2">
                <Edit3 className="h-3 w-3 mr-1" />
                Edit
              </TabsTrigger>
              <TabsTrigger value="questions" className="text-xs px-2">
                <HelpCircle className="h-3 w-3 mr-1" />
                Questions
              </TabsTrigger>
              <TabsTrigger value="comments" className="text-xs px-2">
                <MessageSquare className="h-3 w-3 mr-1" />
                Comments
              </TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-auto">
              <TabsContent value="edit" className="m-0">
                {renderEditPanel()}
              </TabsContent>
              
              <TabsContent value="questions" className="m-0">
                <div className="p-4 space-y-4">
                  {/* Add New Question */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="h-4 w-4 text-blue-600" />
                      <h3 className="font-semibold text-gray-900">Questions & Missing Information</h3>
                    </div>
                    <div className="flex space-x-2">
                      <Input
                        placeholder="What information is missing or unclear?"
                        value={newQuestionText}
                        onChange={(e) => setNewQuestionText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddNewQuestion()}
                      />
                      <Button
                        size="sm"
                        onClick={handleAddNewQuestion}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Outstanding Questions */}
                  {questions.length > 0 ? (
                    <div className="space-y-3">
                      <h4 className="text-sm font-medium text-gray-900">Outstanding Questions ({questions.filter(q => !q.answered).length})</h4>
                      {questions.map((question) => (
                        <Card key={question.id} className={`p-3 ${question.answered ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <span className={`text-xs px-2 py-1 rounded font-medium ${
                                  question.priority === 'high' ? 'bg-red-100 text-red-700' :
                                  question.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                  'bg-gray-100 text-gray-700'
                                }`}>
                                  {question.priority}
                                </span>
                                {question.sectionName && (
                                  <span className="text-xs text-gray-600">
                                    {question.sectionName}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center space-x-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => toggleQuestionAnswered(question.id)}
                                  className={`h-6 w-6 p-0 ${question.answered ? 'text-green-600' : 'text-gray-400'}`}
                                >
                                  {question.answered ? (
                                    <CheckCircle2 className="h-4 w-4" />
                                  ) : (
                                    <HelpCircle className="h-4 w-4" />
                                  )}
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => deleteQuestion(question.id)}
                                  className="h-6 w-6 p-0"
                                >
                                  <X className="h-4 w-4 text-red-500" />
                                </Button>
                              </div>
                            </div>
                            <p className="text-sm text-amber-800 mb-2">{question.text}</p>
                            <div className="flex items-center justify-between text-xs text-amber-600">
                              <div className="flex items-center space-x-2">
                                <Clock className="h-3 w-3" />
                                <span>{question.createdAt.toLocaleDateString()}</span>
                              </div>
                              {question.answered && (
                                <span className="text-green-600 font-medium">✓ Answered</span>
                              )}
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <HelpCircle className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-muted-foreground">No outstanding questions</p>
                      <p className="text-xs text-muted-foreground mt-1">Add questions using the input above</p>
                    </div>
                  )}

                  {/* Preview Email Button */}
                  <div className="pt-4 border-t">
                    <Button className="w-full bg-gray-800 hover:bg-gray-900">
                      Preview Email
                    </Button>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="comments" className="m-0">
                <SectionCommentSystem
                  selectedSection={selectedCommentSection}
                  comments={comments}
                  onAddComment={addComment}
                  onToggleResolved={toggleCommentResolved}
                  onDeleteComment={deleteComment}
                  selectedField={selectedField}
                />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={onCancel}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            {!isPanelOpen && (
              <Button
                variant="outline"
                onClick={() => setIsPanelOpen(true)}
              >
                <Settings className="h-4 w-4 mr-2" />
                Open Panel
              </Button>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            {opportunityData && (
              <Button 
                variant="outline"
                onClick={populateFromOpportunity}
                className="border-green-200 text-green-700 hover:bg-green-50"
              >
                <Download className="h-4 w-4 mr-2" />
                Fill from Opportunity
              </Button>
            )}
            <Button 
              variant="outline"
              onClick={() => setIsAICopilotOpen(true)}
              className="border-purple-200 text-purple-700 hover:bg-purple-50"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              AI Copilot
            </Button>
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline">
              Send for Validation
            </Button>
          </div>
        </div>

        {/* Report Preview */}
        <div className="flex-1 overflow-auto p-6">
          {renderReportPreview()}
        </div>
      </div>

      {/* AI Copilot */}
      <AICopilot
        formData={formData}
        onFieldUpdate={handleFieldChange}
        isOpen={isAICopilotOpen}
        onClose={() => setIsAICopilotOpen(false)}
      />
    </div>
  );
};

export default InvestmentMemoViewer;