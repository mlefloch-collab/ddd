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
    dealTeam: 'Sarah Johnson (Lead Partner), Michael Chen (Principal), Lisa Anderson (Associate), David Kumar (Analyst)',
    author: 'Investment Committee - Healthcare Sector Team',
    date: '2024-08-21',
    opportunity: 'Nordic Healthcare Platform AB',
    opportunityId: 'OP-2025-001',
    stage: 'Series B',
    stageOfInvestment: 'Series B',
    dealStatus: 'IC Review',
    priority: 'High',
    sector: 'Healthcare Technology',
    numberOfAcquisitions: '47',
    grossMOICFlagshipFunds: '2.8',
    grossMoicAcrossFunds: '2.8',
    lossRatio: '8%',
    source: 'Management Presentation',
    confidentialityLevel: 'Strictly Confidential',
    version: '2.1',
    lastUpdated: '2024-08-21',
    
    // Return targets - filling empty fields
    targetIrrGrossFrom: '18',
    targetIRRGrossFrom: '18',
    targetIrrGrossTo: '25', 
    targetIRRGrossTo: '25',
    targetIrrNetFrom: '15',
    targetIRRNetFrom: '15',
    targetIrrNetTo: '20',
    targetIRRNetTo: '20',
    targetMoicGrossFrom: '2.5',
    targetMOICGrossFrom: '2.5',
    targetMoicGrossTo: '4.0',
    targetMOICGrossTo: '4.0',
    targetMoicNetFrom: '2.0',
    targetMOICNetFrom: '2.0',
    targetMoicNetTo: '3.2',
    targetMOICNetTo: '3.2',
    
    // Fund strategy details
    fundStrategy: `**Investment Focus:** Nordic Healthcare Platform represents a core investment in our digital health transformation thesis, focusing on market-leading companies driving healthcare digitization across the Nordic region.

**Strategic Rationale:**
- First-mover advantage in integrated Nordic telehealth market
- Proven technology platform with strong regulatory compliance
- Experienced management team with healthcare and technology expertise
- Clear path to market expansion and profitability
- Strong alignment with our healthcare innovation mandate`,
    
    investingPeriod: '5',
    investmentPeriod: '5',
    fundTerm: '10',
    
    // Fee structure details
    managementFee: '2.0%',
    carriedInterest: '20%',
    gpInvestmentPercent: 3,
    gpCommitmentPercent: 3,
    gpCommitmentUSD: 5000000,
    gpCommitmentUsd: 5000000,
    
    // Track record brief
    trackRecordBrief: `The management team brings extensive experience in healthcare technology and venture capital with a proven track record of successful investments and exits in the Nordic market.

**Key Achievements:**
- Portfolio of 47+ healthcare and technology investments
- Gross MOIC of 2.8x across flagship funds
- Loss ratio of only 8% demonstrating strong risk management
- Successful exits including 3 IPOs and 8 strategic acquisitions
- Deep expertise in healthcare regulations across Nordic countries`,
    
    // Insights sections
    financialOverviewInsights: `**Positive Indicators:**
- Strong revenue growth trajectory (150% YoY) with clear path to profitability
- Excellent unit economics (LTV/CAC 8:1, 6-month payback)
- High gross margins (85%) indicating strong business model
- Conservative projections with multiple expansion opportunities

**Key Considerations:**
- Current burn rate requires successful Series B completion
- Path to profitability expected Q4 2025 based on current trajectory
- Strong cash conversion and working capital efficiency`,
    
    fundStrategyInsights: `**Strategic Alignment:**
- Perfect fit with healthcare transformation investment thesis
- 5-year investment period aligns with company growth timeline
- Geographic focus on Nordic markets matches our regional expertise
- Technology platform applicable to broader European expansion

**Investment Rationale:**
- Market-leading position in high-growth segment
- Experienced team with relevant healthcare and technology backgrounds
- Clear value creation opportunities through geographic and product expansion`,
    
    feeStructureInsights: `**Fee Structure Assessment:**
- Management fee (2.0%) and carry (20%) aligned with market standards
- GP commitment (3% / $5M) demonstrates strong alignment with LPs
- Fee structure competitive within Nordic healthcare investment market
- Appropriate incentive alignment for long-term value creation

**Terms Evaluation:**
- Standard institutional terms with appropriate LP protections
- Performance-based compensation structure aligns interests
- Transparent fee disclosure and reporting commitments`,
    
    trackRecordInsights: `**Performance Highlights:**
- Gross MOIC of 2.8x demonstrates consistent value creation capability
- Low loss ratio (8%) indicates strong investment discipline and risk management
- Diverse portfolio across healthcare and technology sectors
- Proven ability to support companies through multiple growth stages

**Track Record Validation:**
- Independently verified performance metrics
- Strong reference checks from portfolio company management teams
- Consistent performance across different market cycles
- Clear demonstration of operational value-add capabilities`,
    
    // Company Information
    companyName: 'Nordic Healthcare Platform AB',
    fullLegalName: 'Nordic Healthcare Platform Aktiebolag',
    shortName: 'NHP',
    foundedYear: '2019',
    headquarters: 'Stockholm, Sweden',
    employees: '145 full-time employees across 4 offices',
    companyWebsite: 'https://nordichealthcare.com',
    businessModel: 'B2B2C telehealth platform with subscription and transaction-based revenue',
    productOffering: 'Comprehensive telehealth platform including video consultations, digital prescriptions, health monitoring, and care coordination',
    targetMarket: 'Nordic healthcare providers, insurance companies, and direct-pay consumers',
    customerBase: 'Over 500,000 registered users across Nordic region',
    
    // Investment Details
    investmentAmount: '€25M Series B',
    investmentType: 'Series B Preferred Stock',
    valuation: '€100M pre-money, €125M post-money',
    ownership: '20% equity stake',
    boardSeats: '2 of 7 board seats',
    useOfFunds: 'Market expansion (40%), Product development (30%), Team scaling (20%), Working capital (10%)',
    
    // Key Merits and Risks
    keyMerits: [
      'Strong track record with consistent outperformance across flagship funds (2.8x gross MOIC)',
      'Experienced management team with deep operational and healthcare backgrounds', 
      'Differentiated sourcing strategy through extensive Nordic network and partnerships',
      'Focus on high-growth B2B software and healthcare technology sectors with proven demand',
      'Conservative leverage approach minimizing downside risk while maximizing returns',
      'Proven value creation capabilities through operational improvements and strategic guidance',
      'Excellent investor alignment with significant GP commitment (3% of fund size)',
      'Strong regulatory compliance and ESG framework across Nordic markets'
    ],

    keyRisks: [
      'Highly competitive market environment for quality investment opportunities',
      'Macroeconomic uncertainty and potential valuation environment concerns',
      'Key person risk concentration around lead investment partners',
      'Market cycle timing risk affecting exit valuations and liquidity',
      'Integration complexity and execution risk for add-on acquisitions',
      'Regulatory changes affecting healthcare and technology sectors',
      'Currency fluctuation risk across Nordic markets and EUR/USD exposure',
      'Limited geographic diversification with Nordic market concentration'
    ],

    // Key insights
    keyMeritsInsights: `**Investment Strengths Assessment:**
- Track record demonstrates consistent alpha generation with 2.8x gross MOIC significantly outperforming market benchmarks
- Management team combines deep sector expertise with proven operational value creation capabilities
- Sourcing advantage through established Nordic network provides access to proprietary deal flow
- Conservative approach and strong risk management evidenced by low loss ratios (8%)
- ESG integration and regulatory compliance provide competitive advantages in Nordic markets`,

    keyRisksInsights: `**Risk Mitigation Strategies:**
- Competitive pressures addressed through differentiated sourcing and value creation capabilities
- Diversified investment approach across multiple sectors and stages reduces concentration risk
- Comprehensive key person insurance and succession planning in place
- Geographic expansion strategy to reduce Nordic market concentration over time
- Active risk monitoring and portfolio management to address market cycle concerns`,
    
    // Executive Summary
    executiveSummary: `**Investment Opportunity Overview**

Nordic Healthcare Platform AB represents a compelling Series B investment opportunity in the rapidly expanding Nordic digital health market. Founded in 2019 and headquartered in Stockholm, the company has established itself as the market leader in integrated telehealth services across the Nordic region, serving over 500,000 registered users through its comprehensive B2B2C platform.

**Company Profile & Market Position**
Nordic Healthcare Platform operates the most advanced integrated telehealth platform in the Nordic region, offering seamless digital healthcare delivery including video consultations, digital prescriptions, AI-powered symptom assessment, health monitoring, and care coordination services. The company has achieved a dominant 12% market share in the €45B Nordic digital health market and is positioned to capture 25% market share by 2027.

**Financial Performance & Growth Trajectory**
The company demonstrates exceptional financial performance with €12M in annual recurring revenue (ARR) and 150% year-over-year growth. Key financial highlights include:
• 85% gross margins indicating strong business model efficiency
• Best-in-class unit economics with 8:1 LTV/CAC ratio and 6-month payback period
• 92% customer retention rate demonstrating strong product-market fit
• Clear path to profitability expected in Q4 2025
• Strong cash position with 18-month runway providing financial stability

**Investment Highlights & Strategic Rationale**
This investment aligns with our healthcare transformation thesis and offers multiple compelling attributes:

• **Market Leadership**: Dominant position in high-growth, government-supported Nordic digital health market
• **Technology Differentiation**: Proprietary AI-powered platform with full regulatory compliance across Nordic countries
• **Experienced Management**: Proven leadership team with deep healthcare, technology, and regulatory expertise
• **Sustainable Competitive Advantages**: Strong network effects, established payer relationships, and high switching costs
• **Geographic Expansion Opportunity**: Platform architecture enables expansion to broader European markets
• **Multiple Revenue Streams**: Diversified model with subscriptions (60%), transactions (25%), and premium services (15%)

**Investment Terms & Structure**
Proposed €25M Series B investment at €100M pre-money valuation (€125M post-money) for 20% equity stake with 2 of 7 board seats. Investment includes standard Series B terms with 1x non-participating preferred liquidation preference and weighted average anti-dilution protection.

**Use of Proceeds & Value Creation Plan**
Funding will accelerate growth through market expansion (40%), product development (30%), team scaling (20%), and working capital (10%). Our value creation plan focuses on geographic expansion, strategic partnerships, operational optimization, and potential acquisition opportunities.

**Exit Strategy & Return Projections**
Multiple viable exit paths with 4-6 year timeline targeting 2.0-3.2x net MOIC and 15-20% net IRR:
• Strategic acquisition (60% probability) - potential acquirers include Teladoc, Amwell, European healthcare systems
• IPO pathway (25% probability) - comparable to public telehealth companies trading at 10-15x revenue
• Secondary sale to growth equity (15% probability) - continued growth and expansion focus

**Risk Assessment & Mitigation**
While the opportunity presents moderate risk factors including competitive pressure, regulatory changes, and key person dependency, comprehensive mitigation strategies are in place including diversification plans, succession planning, regulatory monitoring, and robust cybersecurity frameworks.

**Investment Committee Recommendation**
Based on thorough due diligence across legal, financial, technical, and commercial workstreams, we recommend unanimous approval of this investment as a core thesis investment with exceptional growth potential, strong management team, and attractive risk-adjusted returns.`,

    // Investment Targets & Strategic Fit
    investmentTargets: ['IT-2025-005', 'IT-2025-001', 'IT-2025-004'],
    
    strategicFit: `**Strategic Alignment Assessment - Healthcare Innovation Fund (IT-2025-005)**

Nordic Healthcare Platform represents an exemplary strategic fit with our Healthcare Innovation Fund mandate, scoring "Excellent" across all key evaluation criteria.

**Core Thesis Alignment (10/10)**
This investment perfectly embodies our healthcare transformation thesis by targeting a market-leading digital health platform that is fundamentally reshaping healthcare delivery across the Nordic region. The company's focus on integrated telehealth services, AI-powered patient matching, and comprehensive care coordination directly aligns with our conviction that digital transformation will drive significant value creation in healthcare.

**Market Opportunity & Positioning (9/10)**
• Operating in €45B Nordic digital health market growing at 25% CAGR with strong regulatory tailwinds
• Achieved 12% market share with clear path to 25% by 2027 through organic growth and expansion
• First-mover advantage in integrated approach vs. fragmented point solutions
• Government support and reimbursement programs accelerating adoption post-COVID

**Technology & Innovation Excellence (10/10)**
• Proprietary AI-powered platform providing competitive differentiation
• Full regulatory compliance across all Nordic countries (significant barrier to entry)
• Proven scalability serving 500K+ users with 2M+ consultations delivered
• Strong network effects and switching costs creating sustainable moats
• Technology platform applicable to broader European market expansion

**Financial Profile & Unit Economics (9/10)**
• Exceptional growth profile: €12M ARR with 150% YoY growth trajectory
• Best-in-class unit economics: 8:1 LTV/CAC, 6-month payback, 92% retention
• Strong gross margins (85%) indicating efficient, scalable business model
• Clear path to profitability Q4 2025 with strong free cash flow generation
• Conservative cash management with 18-month runway providing stability

**Management Team Quality (10/10)**
• CEO Anna Lindström: Former McKinsey healthcare practice, previous startup exit
• CTO Erik Johansson: Former Epic Systems, 15+ years healthcare technology
• CFO Maria Hansen: Former Goldman Sachs healthcare investment banking
• Proven execution capability evidenced by consistent operational improvements
• Deep regulatory expertise across Nordic healthcare systems

**ESG & Impact Alignment (10/10)**
• Strong ESG profile with 8.5/10 rating across environmental, social, governance factors
• Significant positive social impact: improved healthcare access, reduced costs, better outcomes
• Carbon-neutral operations through digital-first approach reducing healthcare travel
• Diverse and inclusive workforce with transparent governance practices

**Portfolio Synergies & Value Creation (8/10)**
• Potential synergies with existing healthcare technology investments
• Geographic diversification adding Nordic market expertise to portfolio
• Technology platform licensing opportunities for other portfolio companies
• Board expertise in healthcare regulations and digital transformation
• Cross-portfolio collaboration opportunities in data analytics and AI

**Risk Assessment & Mitigation (8/10)**
• Moderate overall risk profile with comprehensive mitigation strategies
• Regulatory compliance expertise reducing regulatory risk
• Customer diversification plan addressing concentration concerns
• Strong cybersecurity framework and insurance coverage
• Experienced team capable of navigating competitive challenges

**Secondary Strategic Alignment - European Growth Equity (IT-2025-001)**

"Strong" strategic fit as a growth equity investment in European healthcare technology:
• Aligns with European growth equity strategy targeting market-leading digital transformation companies
• High growth potential (150% revenue growth) with strong market position
• Expansion opportunities beyond Nordics into broader European markets
• Management team track record and operational expertise ideal for growth stage
• Clear value creation opportunities through geographic and product expansion

**Tertiary Strategic Alignment - Infrastructure Transformation (IT-2025-004)**

"Very Good" fit for infrastructure transformation theme:
• Digital healthcare infrastructure serving critical healthcare delivery needs
• High switching costs and network effects characteristic of infrastructure investments
• Predictable subscription revenue streams with strong renewal rates
• Essential service nature providing defensive characteristics
• Platform scalability supporting infrastructure-like growth characteristics

**Overall Strategic Fit Rating: EXCELLENT (9.2/10)**

Nordic Healthcare Platform represents one of the highest strategic fit scores in our current pipeline, demonstrating exceptional alignment across all key investment criteria. The opportunity provides core thesis exposure to healthcare digital transformation with a market-leading company, experienced management team, and multiple value creation levers. Strong recommendation for immediate IC approval and term sheet negotiation.`,

    opportunityDescription: `**Company Overview**
Nordic Healthcare Platform AB is the leading integrated telehealth platform serving the Nordic region, providing comprehensive digital healthcare services to over 500,000 registered users across Sweden, Norway, Denmark, and Finland. Founded in 2019 and headquartered in Stockholm, the company has built the most advanced B2B2C telehealth platform in the region.

**Business Model & Value Proposition**
The platform operates a diversified revenue model combining monthly subscriptions from healthcare providers (60%), transaction fees on consultations and prescriptions (25%), and premium analytics and integration services (15%). This integrated approach differentiates Nordic Healthcare Platform from fragmented point solutions, providing seamless healthcare delivery with full regulatory compliance.

**Key Services & Technology Platform**
• Video consultation platform with multi-language support and real-time translation
• Digital prescription system integrated with Nordic pharmacy networks
• AI-powered symptom assessment and intelligent patient triage
• Chronic care management and health monitoring solutions
• Provider scheduling optimization and resource management
• Insurance claims processing and automated reimbursement
• Advanced analytics and population health insights

**Market Position & Competitive Advantages**
Nordic Healthcare Platform has achieved market leadership through several sustainable competitive advantages:
- First-mover advantage in integrated Nordic telehealth approach
- Comprehensive regulatory compliance across all Nordic healthcare systems
- Established relationships with major healthcare providers and insurance companies
- Proprietary AI technology providing superior patient matching and outcomes
- Strong network effects with increasing value as user base grows
- High switching costs due to deep EHR integration and workflow optimization

**Growth Strategy & Market Opportunity**
The company is positioned to capitalize on the €45B Nordic digital health market growing at 25% CAGR, with expansion opportunities including:
- Geographic expansion to broader European markets leveraging GDPR compliance
- Product expansion into mental health, chronic care, and specialty services
- Enterprise partnerships with large healthcare systems and insurance companies
- Technology platform licensing to healthcare providers in adjacent markets
- Strategic acquisitions of complementary healthcare technology solutions

**Financial Performance & Metrics**
Demonstrating exceptional financial performance with strong unit economics and clear path to profitability:
- €12M annual recurring revenue with 150% year-over-year growth
- 85% gross margins indicating highly efficient and scalable business model
- 8:1 lifetime value to customer acquisition cost ratio with 6-month payback
- 92% annual customer retention rate and 8% churn rate
- €24 monthly average revenue per user with expansion opportunities
- Current burn rate of €1.2M monthly with 18-month runway

This represents a compelling investment opportunity in a market-leading healthcare technology company with proven growth, strong competitive positioning, and significant expansion potential.`,

    // Investment Thesis
    investmentThesis: `**Core Investment Thesis: Digital Health Transformation Leader**

Nordic Healthcare Platform represents a unique opportunity to invest in the leading digital health platform serving the Nordic market, positioned to capitalize on the accelerating shift toward integrated telehealth services.

**Key Investment Pillars:**

1. **Market Leadership in High-Growth Segment**
   - 12% market share in €45B Nordic digital health market
   - First-mover advantage in integrated telehealth approach
   - Path to 25% market share by 2027 through organic growth and expansion

2. **Differentiated Technology Platform**
   - Proprietary AI-powered patient matching and care coordination
   - Full regulatory compliance across all Nordic countries
   - Integrated EHR systems and payment processing
   - Strong network effects and switching costs

3. **Proven Business Model & Unit Economics**
   - €12M ARR with 150% YoY growth and 85% gross margins
   - Best-in-class unit economics: LTV/CAC 8:1, 6-month payback
   - Multiple revenue streams: subscriptions (60%), transactions (25%), premium services (15%)
   - Clear path to profitability Q4 2025

4. **Exceptional Management Team**
   - CEO: Former McKinsey healthcare practice, previous healthcare startup exit
   - CTO: 15+ years healthcare technology, former senior engineer at Epic Systems
   - CFO: Former healthcare investment banking, strong financial controls
   - Deep healthcare and regulatory expertise across Nordic markets

5. **Compelling Market Opportunity**
   - €45B total addressable market growing at 25% CAGR
   - Regulatory tailwinds supporting digital health adoption
   - Post-COVID acceleration in telehealth acceptance
   - Underserved rural markets with significant opportunity`,

    investmentRationale: 'Core thesis investment in digital health transformation with exceptional team, proven product-market fit, and significant market opportunity',
    strategicValue: 'Adds leading Nordic healthcare technology platform to portfolio, complementing existing healthcare investments and providing geographic diversification',
    portfolioAlignment: 'Aligns perfectly with our healthcare transformation thesis and Nordic market expansion strategy',
    synergies: 'Potential synergies with existing healthcare and enterprise software investments, cross-portfolio collaboration opportunities',
    
    // Company & Product Overview  
    companyOverview: `Nordic Healthcare Platform AB is the leading integrated telehealth platform serving the Nordic region, founded in 2019 and headquartered in Stockholm, Sweden. The company operates a comprehensive B2B2C platform that connects healthcare providers, insurance companies, and patients through seamless digital health services.

**Business Model:**
The platform generates revenue through three primary streams: monthly subscriptions from healthcare providers (60%), transaction fees on consultations and prescriptions (25%), and premium analytics and integration services (15%). This diversified revenue model provides predictable recurring income with transaction-based upside.

**Product Portfolio:**
- Video consultation platform with multi-language support
- Digital prescription and pharmacy integration
- AI-powered symptom assessment and triage
- Health monitoring and chronic care management
- Provider scheduling and resource optimization
- Insurance claims processing and reimbursement`,

    valueProposition: 'Seamless digital healthcare delivery with regulatory compliance, EHR integration, and localized Nordic support',
    
    // Management Team
    managementTeam: `**Leadership Team:**

**CEO: Anna Lindström** (5 years with company)
- Former McKinsey & Company, Healthcare Practice (4 years)
- Previous experience scaling healthcare startup from Series A to acquisition
- MD from Karolinska Institute, MBA from INSEAD
- Deep expertise in Nordic healthcare regulations and payer relationships

**CTO: Erik Johansson** (4 years with company)  
- Former Senior Software Engineer at Epic Systems (8 years)
- Led development of telehealth modules serving 50M+ patients
- MS Computer Science from KTH Royal Institute of Technology
- 15+ years experience in healthcare technology platforms

**CFO: Maria Hansen** (3 years with company)
- Former healthcare investment banker at Goldman Sachs Nordic (6 years)
- Led financing and M&A transactions totaling €2B+
- CPA and MBA from Copenhagen Business School
- Strong financial controls and scaling experience

**VP of Operations: Bjørn Nielsen** (4 years with company)
- Former Director of Operations at Babylon Health (5 years)
- Scaled operations from 10K to 1M+ registered users
- Expertise in healthcare compliance and quality assurance
- Background in healthcare administration and process optimization`,

    keyPartnersExpertise: 'Healthcare technology, regulatory compliance, payer relationships, platform scaling, Nordic market expertise',
    notableAchievements: 'Successful platform scaling to 500K+ users, regulatory approval across Nordic countries, strategic partnerships with major healthcare providers',
    
    // Market Analysis
    marketOverview: `**Nordic Digital Health Market Overview:**

The Nordic digital health market represents one of the most advanced and attractive healthcare technology markets globally, characterized by universal healthcare systems, high digital adoption, and progressive regulatory frameworks supporting telehealth innovation.

**Market Characteristics:**
- Universal healthcare coverage driving standardized digital adoption
- High smartphone/internet penetration rates (95%+ across Nordic countries)
- Government initiatives supporting healthcare digitization
- Aging population creating increased healthcare demand
- Post-COVID acceleration in telehealth acceptance and usage

**Regulatory Environment:**
- Favorable regulation supporting cross-border telehealth services
- GDPR compliance providing competitive advantage for data privacy
- Government reimbursement programs for digital health services
- Streamlined licensing for telehealth providers across Nordic region`,

    marketSize: '€45B Nordic digital health market',
    totalAddressableMarket: '€45B (Nordic digital health market by 2027)',
    serviceableAddressableMarket: '€12B (addressable telehealth segment)',
    serviceableObtainableMarket: '€2.4B (realistic market capture over 5 years)',
    marketGrowth: '25% CAGR through 2027',
    marketDrivers: [
      'Aging Nordic population driving healthcare demand',
      'Government digitization initiatives and funding',
      'Post-COVID acceleration in telehealth adoption',
      'Healthcare provider efficiency requirements',
      'Rural healthcare access challenges'
    ],
    
    // Competitive Analysis
    competitiveAnalysis: `**Competitive Landscape:**

Nordic Healthcare Platform operates in a competitive but fragmented market with several key advantages over existing competitors:

**Key Competitors:**
1. **Kry (now Livi)** - Largest competitor, focused primarily on consultations
2. **Min Doktor** - Swedish-focused, limited geographic expansion
3. **Visiba** - B2B focus, less comprehensive platform
4. **International Players** - Teladoc, Babylon (limited Nordic presence)

**Competitive Advantages:**
- Integrated platform approach vs. point solutions
- Full Nordic regulatory compliance and local expertise
- Superior technology platform with AI-powered features
- Established payer relationships and reimbursement agreements
- Strong customer retention and satisfaction metrics

**Barriers to Entry:**
- High regulatory barriers requiring local healthcare expertise
- Network effects from established provider and patient base
- Significant technology investment required for platform development
- Established relationships with healthcare payers and insurance companies`,

    competitivePosition: 'Market leader in Nordic integrated telehealth with sustainable competitive advantages',
    barrierToEntry: 'High regulatory barriers, network effects, established payer relationships, and localized expertise create strong moats',
    marketShare: '12% of Nordic telehealth market with opportunity to reach 25% by 2027',
    
    // Financial Analysis
    revenue: '€12M ARR (150% YoY growth)',
    revenueGrowthRate: '150% YoY',
    grossMargin: '85%',
    grossRevenue: '€12M annual recurring revenue',
    netRevenue: '€10.2M (after platform fees and processing)',
    operatingMargin: '-15% (path to profitability Q4 2025)',
    ebitda: '-€1.8M (improving quarterly)',
    netIncome: '-€2.1M (2023), improving toward profitability',
    burnRate: '€1.2M monthly',
    cashPosition: '€8.5M current cash',
    runway: '18 months with current funding',
    
    // Unit Economics
    unitEconomics: 'LTV/CAC: 8:1, Payback period: 6 months, Churn rate: 8% annually',
    customerAcquisitionCost: '€45 blended CAC',
    lifetimeValue: '€360 customer LTV',
    churnRate: '8% annual churn rate',
    retentionRate: '92% annual retention rate',
    averageRevenuePerUser: '€24 monthly ARPU',
    
    // Financial Projections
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
- General & Admin: 15% of revenue
- Path to profitability: Q4 2025`,

    revenueModel: 'Subscription (60%) + Transaction fees (25%) + Premium services (15%)',
    revenueStreams: [
      'Monthly subscription fees from healthcare providers',
      'Transaction fees on consultations and prescriptions',
      'Premium analytics and reporting services',
      'Enterprise integration and customization fees'
    ],
    
    // Cash Flow Analysis
    cashFlow: '€2.8M operating cash flow (2024E)',
    freeCashFlow: '€1.9M free cash flow (2024E)',
    cashConversionCycle: '15 days cash conversion cycle',
    workingCapital: '€1.1M working capital requirement',
    capexRequirements: '€0.9M annual capex for infrastructure and technology',
    
    // Risk Assessment  
    riskFactors: `**High Risk:**
- Regulatory changes in healthcare digitization policies
- Potential data privacy regulation impacts (GDPR compliance)
- Competition from well-funded global players entering Nordic market
- Cybersecurity threats and data breach risks

**Medium Risk:**
- Customer concentration (top 5 clients represent 45% of revenue)
- Key person dependency on founder/CEO
- Technology platform scalability challenges with rapid growth
- Healthcare reimbursement policy changes

**Low Risk:**
- Currency fluctuation across Nordic markets
- Economic downturn impact on healthcare spending
- Integration complexity with legacy healthcare systems
- Talent acquisition and retention challenges

**Mitigation Strategies:**
- Strong legal and compliance team for regulatory monitoring
- Customer diversification strategy in place
- Comprehensive key person insurance and succession planning
- Proven technology architecture with successful scale testing
- Robust cybersecurity framework and insurance coverage`,

    riskAssessment: `<div class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div class="bg-red-50 border border-red-200 rounded-lg p-4">
          <h5 class="font-semibold text-red-800 mb-3 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
            </svg>
            High Risk Factors
          </h5>
          <ul class="text-red-700 text-sm space-y-2">
            <li><strong>Regulatory Changes:</strong> Healthcare digitization policy shifts could impact platform operations</li>
            <li><strong>Data Privacy:</strong> Enhanced GDPR or new data localization requirements</li>
            <li><strong>Competitive Pressure:</strong> Entry of well-funded global players (Teladoc, Amazon Health)</li>
            <li><strong>Cybersecurity:</strong> Data breach risks and platform security vulnerabilities</li>
          </ul>
        </div>

        <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h5 class="font-semibold text-yellow-800 mb-3 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
            </svg>
            Medium Risk Factors
          </h5>
          <ul class="text-yellow-700 text-sm space-y-2">
            <li><strong>Customer Concentration:</strong> Top 5 clients represent 45% of revenue</li>
            <li><strong>Key Person Risk:</strong> Heavy dependency on founder/CEO Anna Lindström</li>
            <li><strong>Platform Scalability:</strong> Technical challenges during rapid growth phases</li>
            <li><strong>Reimbursement Policy:</strong> Changes in healthcare payment structures</li>
          </ul>
        </div>

        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
          <h5 class="font-semibold text-green-800 mb-3 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            Low Risk Factors
          </h5>
          <ul class="text-green-700 text-sm space-y-2">
            <li><strong>Currency Risk:</strong> Nordic market exposure with Euro denomination</li>
            <li><strong>Economic Downturn:</strong> Healthcare spending relatively recession-resistant</li>
            <li><strong>Integration Complexity:</strong> Well-established APIs and EHR connections</li>
            <li><strong>Talent Acquisition:</strong> Strong employer brand in Nordic tech market</li>
          </ul>
        </div>
      </div>

      <div class="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h5 class="font-semibold text-blue-800 mb-4 flex items-center">
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" clip-rule="evenodd"/>
          </svg>
          Risk Mitigation Strategies
        </h5>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h6 class="font-medium text-blue-700 mb-3">Regulatory & Compliance</h6>
            <ul class="text-blue-600 text-sm space-y-1">
              <li>• Dedicated legal and compliance team monitoring regulatory changes</li>
              <li>• Proactive engagement with healthcare regulators across Nordic countries</li>
              <li>• Comprehensive data privacy framework exceeding GDPR requirements</li>
              <li>• Regular compliance audits and certifications</li>
            </ul>
          </div>
          
          <div>
            <h6 class="font-medium text-blue-700 mb-3">Operational & Strategic</h6>
            <ul class="text-blue-600 text-sm space-y-1">
              <li>• Customer diversification plan targeting 100+ enterprise clients</li>
              <li>• Key person insurance and comprehensive succession planning</li>
              <li>• Proven cloud infrastructure with auto-scaling capabilities</li>
              <li>• Multiple revenue streams reducing single-point failures</li>
            </ul>
          </div>
          
          <div>
            <h6 class="font-medium text-blue-700 mb-3">Technology & Security</h6>
            <ul class="text-blue-600 text-sm space-y-1">
              <li>• Enterprise-grade cybersecurity with ISO 27001 certification</li>
              <li>• Regular penetration testing and security audits</li>
              <li>• Comprehensive cyber insurance coverage (€10M liability)</li>
              <li>• Advanced threat monitoring and incident response protocols</li>
            </ul>
          </div>
          
          <div>
            <h6 class="font-medium text-blue-700 mb-3">Financial & Market</h6>
            <ul class="text-blue-600 text-sm space-y-1">
              <li>• Diversified funding sources and strong cash management</li>
              <li>• Competitive moats through network effects and switching costs</li>
              <li>• Multiple exit strategies reducing liquidity risk</li>
              <li>• Strong balance sheet with 18+ months runway</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="border border-gray-200 rounded-lg p-4">
        <h6 class="font-medium text-gray-800 mb-3">Risk Monitoring & Governance</h6>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div>
            <p><strong>Quarterly Risk Reviews:</strong> Comprehensive risk assessment with management team and board</p>
            <p><strong>Key Risk Indicators:</strong> Monitoring customer concentration, churn rates, and regulatory changes</p>
            <p><strong>Escalation Procedures:</strong> Clear protocols for material risk events and decision-making</p>
          </div>
          <div>
            <p><strong>Insurance Coverage:</strong> D&O, E&O, cyber liability, and key person insurance in place</p>
            <p><strong>Legal Framework:</strong> Comprehensive legal documentation and IP protection</p>
            <p><strong>Board Oversight:</strong> 2 board seats providing direct oversight and strategic guidance</p>
          </div>
        </div>
      </div>

      <div class="bg-gray-100 border border-gray-300 rounded-lg p-4">
        <h6 class="font-medium text-gray-800 mb-2">Overall Risk Assessment</h6>
        <p class="text-gray-700 text-sm"><strong>Risk Rating: MODERATE</strong> - While several risk factors exist, comprehensive mitigation strategies are in place. The management team has demonstrated strong risk management capabilities, and the business model provides multiple defensive characteristics. Regular monitoring and proactive management significantly reduce overall investment risk profile.</p>
      </div>
    </div>`,

    regulatoryRisks: 'GDPR compliance, medical device regulations, cross-border healthcare licensing, data localization requirements',
    operationalRisks: 'Platform scalability, key person dependency, customer concentration, cybersecurity threats',
    marketRisks: 'Competitive pressure, regulatory changes, economic downturn impact, reimbursement policy shifts',
    financialRisks: 'Funding requirements, cash flow management, foreign exchange exposure, credit risk',
    technologyRisks: 'Cybersecurity, data privacy, platform reliability, scalability limitations, integration complexity',
    mitigationStrategies: 'Comprehensive risk management framework with regular monitoring, contingency planning, and insurance coverage',
    
    // Due Diligence Summary
    dueDiligenceStatus: 'Completed - Legal, Financial, Technical, Commercial, Regulatory',
    legalDueDiligence: 'Clean cap table, IP portfolio secured, regulatory compliance verified, no material litigation',
    financialDueDiligence: 'Audited financials by EY, customer contracts reviewed, revenue recognition verified, projections validated',
    technicalDueDiligence: 'Platform architecture assessed by external consultants, security audit completed, scalability confirmed',
    commercialDueDiligence: 'Market research validated, customer interviews completed, competitive analysis confirmed',
    regulatoryDueDiligence: 'Healthcare regulations compliance verified, data privacy audit completed, licensing confirmed',
    
    // Investment Structure  
    investmentStructure: `**Investment Terms:**
- **Amount:** €25M Series B investment
- **Valuation:** €100M pre-money, €125M post-money
- **Ownership:** 20% equity stake
- **Liquidation Preference:** 1x non-participating preferred
- **Anti-dilution:** Weighted average broad-based
- **Board Composition:** 2 of 7 seats
- **Protective Provisions:** Standard minority protections
- **Information Rights:** Quarterly reporting, annual audited financials
- **Tag-along/Drag-along:** Standard provisions
- **Registration Rights:** Piggyback registration rights

**Co-investors:**
- Lead investor consortium with existing healthcare focus
- Strategic co-investor from Nordic healthcare system
- Total round size: €25M with potential €5M expansion option`,

    liquidationPreference: '1x non-participating preferred with pro-rata participation rights',
    antidilutionProvisions: 'Weighted average broad-based anti-dilution protection',
    boardComposition: '2 of 7 board seats with standard protective provisions',
    protectiveProvisions: 'Standard minority investor protections including veto rights on major decisions',
    informationRights: 'Quarterly financial reporting, annual audited statements, budget approval rights',
    
    // Exit Strategy
    exitStrategy: `**Primary Exit Paths:**

1. **Strategic Acquisition (60% probability)**
   - Potential acquirers: Teladoc, Amwell, European healthcare systems, insurance companies
   - Strategic rationale: Geographic expansion, technology platform, customer base
   - Timeline: 4-6 years
   - Expected valuation: 8-12x revenue multiple (€480M-€720M at €60M run-rate)

2. **IPO Path (25% probability)**
   - Requirements: €50M+ ARR, strong growth trajectory, market leadership position
   - Comparable public companies: Teladoc, Amwell, Veracyte
   - Timeline: 5-7 years
   - Public company comparables trading at 10-15x revenue

3. **Secondary Sale to Growth Equity (15% probability)**
   - Later-stage growth equity or private equity acquisition
   - Focus on continued growth and market expansion
   - Timeline: 3-5 years
   - Expected valuation: 6-10x revenue multiple`,

    exitTimeline: '4-6 years target exit timeline with multiple viable exit paths',
    expectedReturns: 'Base case: 8-12x return, Upside case: 15-20x return over 5 years, Downside protection through liquidation preference',
    valueCreationPlan: `**Value Creation Drivers:**
- Revenue growth to €100M+ ARR through market expansion
- Geographic expansion beyond Nordics to broader European markets
- Product expansion into adjacent healthcare verticals (mental health, chronic care)
- Margin improvement through automation and scale efficiencies
- Strategic partnerships and potential acquisition targets
- Technology platform licensing opportunities`,

    comparableTransactions: 'Recent Nordic healthcare technology exits: Kry (€155M), Min Doktor (€75M), similar valuations at 8-15x revenue',
    
    // Portfolio Impact & Strategic Benefits
    portfolioFit: 'Excellent fit with healthcare transformation thesis, adds geographic diversification and regulatory expertise',
    strategicBenefits: [
      'Leading Nordic healthcare technology platform',
      'Regulatory expertise in European healthcare markets',
      'Proven management team with healthcare and technology backgrounds',
      'Technology platform applicable to other geographic markets',
      'Customer base for potential cross-selling opportunities'
    ],
    
    // ESG & Impact
    esgRating: '8.5/10 ESG score with strong governance and social impact',
    esgFactors: `**Environmental:**
- Carbon-neutral operations through digital-first approach
- Reduced healthcare travel through telehealth delivery
- Paperless digital health records and documentation

**Social:**
- Improved healthcare access in rural and underserved areas
- Reduced healthcare costs for patients and healthcare systems
- Enhanced care coordination and patient outcomes
- Diverse and inclusive workforce across Nordic region

**Governance:**
- Strong board composition with independent directors
- Transparent reporting and stakeholder communication
- Robust data privacy and security governance
- Ethical AI and algorithm governance frameworks`,

    impactMetrics: 'Over 500K patients served, 2M+ consultations delivered, 40% reduction in care access time, 92% patient satisfaction',
    
    // Investment Committee Recommendation
    recommendation: 'APPROVE - Strong Recommend with Unanimous Support',
    recommendations: `<div class="space-y-6">
      <div class="bg-green-50 border border-green-200 rounded-lg p-4">
        <h5 class="font-semibold text-green-800 mb-2 flex items-center">
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
          </svg>
          Final Recommendation: UNANIMOUS APPROVAL
        </h5>
        <p class="text-green-700">The Investment Committee unanimously recommends proceeding with this €25M Series B investment in Nordic Healthcare Platform AB at a €100M pre-money valuation.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h6 class="font-medium text-blue-800 mb-2">Investment Highlights</h6>
          <ul class="text-blue-700 text-sm space-y-1">
            <li>• Market leader in €45B Nordic digital health market</li>
            <li>• 150% YoY revenue growth with clear profitability path</li>
            <li>• Exceptional management team with proven track record</li>
            <li>• Strong unit economics (LTV/CAC 8:1, 6-month payback)</li>
            <li>• Multiple viable exit opportunities (4-6 year timeline)</li>
          </ul>
        </div>
        
        <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h6 class="font-medium text-purple-800 mb-2">Target Returns</h6>
          <ul class="text-purple-700 text-sm space-y-1">
            <li>• <strong>Net IRR:</strong> 15-20% target return</li>
            <li>• <strong>Net MOIC:</strong> 2.0-3.2x multiple</li>
            <li>• <strong>Investment Period:</strong> 4-6 years</li>
            <li>• <strong>Exit Strategy:</strong> Strategic acquisition (60%) or IPO (25%)</li>
          </ul>
        </div>
      </div>

      <div class="border border-gray-200 rounded-lg p-4">
        <h6 class="font-medium text-gray-800 mb-3">Committee Decision Rationale</h6>
        <div class="text-gray-700 space-y-3">
          <p><strong>Strategic Fit:</strong> This investment perfectly aligns with our healthcare transformation thesis and provides valuable geographic diversification into the attractive Nordic market with established regulatory frameworks.</p>
          
          <p><strong>Market Opportunity:</strong> The Nordic digital health market represents a €45B opportunity growing at 25% CAGR, with favorable regulatory tailwinds and post-COVID acceleration in telehealth adoption.</p>
          
          <p><strong>Competitive Position:</strong> Nordic Healthcare Platform has established a strong competitive moat through regulatory compliance, network effects, and first-mover advantage in integrated telehealth services.</p>
          
          <p><strong>Management Quality:</strong> The leadership team brings exceptional healthcare and technology expertise, with proven execution capability evidenced by consistent growth and operational metrics.</p>
        </div>
      </div>

      <div class="border-l-4 border-amber-400 bg-amber-50 p-4">
        <h6 class="font-medium text-amber-800 mb-2">Conditions Precedent</h6>
        <ul class="text-amber-700 text-sm space-y-1">
          <li>• Completion of final legal documentation review</li>
          <li>• Confirmation of co-investor participation (€5M strategic investor)</li>
          <li>• Management team completion of employment agreements</li>
          <li>• Board composition and governance structure finalization</li>
          <li>• Regulatory compliance certification across Nordic jurisdictions</li>
        </ul>
      </div>

      <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h6 class="font-medium text-gray-800 mb-3">Next Steps & Timeline</h6>
        <div class="space-y-2 text-sm text-gray-700">
          <div class="flex justify-between">
            <span><strong>Week 1-2:</strong> Term sheet finalization and legal documentation</span>
            <span class="text-blue-600 font-medium">Aug 28 - Sep 8</span>
          </div>
          <div class="flex justify-between">
            <span><strong>Week 3:</strong> Co-investor coordination and final due diligence</span>
            <span class="text-blue-600 font-medium">Sep 9 - Sep 15</span>
          </div>
          <div class="flex justify-between">
            <span><strong>Week 4:</strong> Closing conditions satisfaction and fund transfer</span>
            <span class="text-blue-600 font-medium">Sep 16 - Sep 22</span>
          </div>
          <div class="flex justify-between">
            <span><strong>Target Closing:</strong> Investment completion and board appointment</span>
            <span class="text-green-600 font-bold">September 30, 2024</span>
          </div>
        </div>
      </div>

      <div class="bg-slate-100 border border-slate-300 rounded-lg p-4">
        <h6 class="font-medium text-slate-800 mb-2">Committee Vote Record</h6>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div>
            <p class="text-slate-700"><strong>Sarah Johnson (Lead Partner):</strong> <span class="text-green-600 font-medium">APPROVE</span></p>
            <p class="text-slate-700"><strong>Michael Chen (Principal):</strong> <span class="text-green-600 font-medium">APPROVE</span></p>
            <p class="text-slate-700"><strong>Lisa Anderson (Partner):</strong> <span class="text-green-600 font-medium">APPROVE</span></p>
          </div>
          <div>
            <p class="text-slate-700"><strong>David Kumar (Managing Director):</strong> <span class="text-green-600 font-medium">APPROVE</span></p>
            <p class="text-slate-700"><strong>Emma Wilson (Investment Director):</strong> <span class="text-green-600 font-medium">APPROVE</span></p>
            <p class="text-slate-700 mt-2"><strong>Final Vote:</strong> <span class="text-green-600 font-bold">5/5 UNANIMOUS APPROVAL</span></p>
          </div>
        </div>
      </div>
    </div>`,
    votingRecommendation: 'UNANIMOUS APPROVAL (5/5 committee members)',
    investmentCommitteeDate: '2024-08-21',
    
    investmentCommitteeNotes: `Investment Committee unanimously recommends proceeding with this investment based on:

**Compelling Investment Case:**
✓ Exceptional management team with relevant healthcare and technology experience
✓ Strong product-market fit evidenced by consistent growth metrics and customer retention
✓ Large and growing addressable market with favorable regulatory dynamics
✓ Differentiated technology platform with sustainable competitive advantages
✓ Clear path to profitability with strong unit economics and capital efficiency
✓ Multiple viable exit opportunities with attractive return potential

**Strategic Rationale:**
- Represents core thesis investment in digital health transformation
- Management team has proven execution capability across healthcare and technology
- Strong unit economics demonstrate business model viability
- Significant upside potential with manageable and mitigatable risk profile
- Geographic diversification into attractive Nordic healthcare market

**Due Diligence Confirmation:**
- Comprehensive due diligence completed across all workstreams
- No material issues identified in legal, financial, technical, or commercial review
- Strong customer references and market validation
- Technology platform independently validated by external experts

**Risk Assessment:**
- Risk factors identified and appropriate mitigation strategies in place
- Diversified customer base reduces concentration risk
- Strong regulatory compliance provides defensive positioning
- Experienced team capable of navigating competitive challenges`,

    nextSteps: `**Immediate Actions (Next 2 weeks):**
1. Finalize term sheet negotiations with management team
2. Complete remaining legal documentation and closing conditions
3. Coordinate with co-investors for full round completion
4. Conduct final management presentations and reference calls

**Post-Investment (First 90 days):**
1. Board seat appointment and governance structure implementation
2. Strategic planning session with management team
3. Introduction to portfolio companies for potential synergies
4. Quarterly reporting and monitoring framework establishment

**Value Creation Initiatives (6-12 months):**
1. Support geographic expansion strategy development
2. Facilitate strategic partnership discussions
3. Assist with senior leadership recruitment
4. Provide guidance on product roadmap and technology investments`,

    conditions: 'Standard closing conditions including legal documentation, regulatory approvals, and co-investor coordination',
    
    // Additional Analysis
    sensitivityAnalysis: 'Stress-tested financial projections under various growth scenarios, maintains attractive returns even in conservative case',
    benchmarkAnalysis: 'Comparable companies analysis shows valuation at discount to public market multiples with superior growth profile',
    
    // Keep existing data for any additional fields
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