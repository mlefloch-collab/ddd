import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TableEditor } from '@/components/ui/table-editor';
import { ListEditor } from '@/components/ui/list-editor';
import { ChartEditor, ChartData } from '@/components/ui/chart-editor';
import { InvestmentTargetSelector } from '@/components/ui/investment-target-selector';
import { useToast } from '@/components/ui/use-toast';
import { EnhancedReportPreview } from '@/components/EnhancedReportPreview';
import { RichTextEditor } from '@/components/ui/rich-text-editor';
import { SectionCommentSystem, Comment } from '@/components/SectionCommentSystem';
import { AICopilot } from '@/components/AICopilot';
import { 
  FileText, 
  Edit3, 
  Wand2, 
  Save, 
  ArrowLeft,
  Settings,
  Plus,
  Sparkles,
  Upload,
  X,
  Lightbulb,
  ChevronRight,
  ChevronLeft,
  MessageSquare,
  HelpCircle,
  Zap,
  Shield,
  Check,
  TrendingUp,
  Target,
  Users,
  PieChart,
  BarChart3,
  FileCheck,
  User,
  Clock,
  CheckCircle,
  Circle
} from 'lucide-react';
import { INVESTMENT_MEMO_FIELDS, INVESTMENT_MEMO_SECTIONS, InvestmentMemoFieldConfig } from '@/config/investmentMemoFields';
import { OpportunityFormData } from '@/types/opportunity';

interface InvestmentMemoViewerProps {
  initialData?: Partial<OpportunityFormData>;
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
  onCreateOpportunity?: (data: OpportunityFormData) => Promise<void>;
}

interface Question {
  id: string;
  text: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
  answered: boolean;
  fieldName?: string;
  sectionName?: string;
  createdAt: Date;
}

interface SourceInfo {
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
  onSave,
  onCancel,
  onCreateOpportunity
}) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<any>(() => ({
    // Basic Information
    title: 'Nordic Healthcare Platform Investment Memo',
    opportunityName: 'Nordic Healthcare Platform',
    sector: 'Healthcare Technology',
    geography: [{ region: 'Nordic Region', percentage: 80 }, { region: 'European Union', percentage: 20 }],
    investmentAmount: '$45,000,000',
    assetClass: 'Growth Equity',
    prescreeningRecordType: 'Growth Equity',
    stageOfInvestment: 'Series B',
    companyLogo: '/lovable-uploads/d41d50c5-ea9d-46c6-b1af-903845b046c1.png',
    
    // Fund Metrics
    fundSize: 750000000,
    targetIrrNetFrom: 25,
    targetIrrNetTo: 35,
    targetIrrGrossFrom: 28,
    targetIrrGrossTo: 38,
    targetMoicNetFrom: 2.5,
    targetMoicNetTo: 4.0,
    targetMoicGrossFrom: 3.0,
    targetMoicGrossTo: 4.5,
    fundTerm: 10,
    investingPeriod: 5,
    numberOfAcquisitions: 12,
    
    // Investment Decision
    investmentDecision: 'PROCEED',
    investmentSizeRecommended: '$45,000,000',
    
    // Executive Summary & Description
    opportunityDescription: `<div class="space-y-4">
      <p><strong>Nordic Healthcare Platform</strong> represents a compelling investment opportunity in the rapidly growing digital healthcare sector. The company has established itself as the market-leading healthcare technology platform serving over 2.5 million patients across the Nordic region.</p>
      
      <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
        <h4 class="font-semibold text-blue-900 mb-2">Key Investment Highlights:</h4>
        <ul class="space-y-1 text-blue-800">
          <li>• Market-leading position with 65% market share in Nordic healthcare technology</li>
          <li>• Strong recurring revenue model with 92% customer retention rate</li>
          <li>• Proven management team with deep healthcare and technology expertise</li>
          <li>• Clear expansion opportunities across European markets</li>
          <li>• Attractive unit economics with strong cash generation</li>
        </ul>
      </div>
      
      <p>The investment aligns perfectly with our healthcare technology investment thesis and target return profile of 25-35% IRR.</p>
    </div>`,

    // Investment Thesis
    investmentThesis: `<div class="space-y-6">
      <h3 class="text-lg font-semibold text-gray-900 border-b pb-2">Core Investment Thesis</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-green-50 p-4 rounded-lg">
          <h4 class="font-semibold text-green-900 mb-3">Market Leadership</h4>
          <p class="text-green-800">Nordic Healthcare Platform has achieved dominant market position through superior technology platform and deep customer relationships. The company's solutions are mission-critical for healthcare providers, resulting in high switching costs and exceptional customer loyalty.</p>
        </div>
        
        <div class="bg-blue-50 p-4 rounded-lg">
          <h4 class="font-semibold text-blue-900 mb-3">Scalable Technology</h4>
          <p class="text-blue-800">SaaS-based platform with advanced AI/ML capabilities provides significant competitive advantages. The architecture supports rapid scaling with minimal incremental costs, enabling strong unit economics and margin expansion.</p>
        </div>
        
        <div class="bg-purple-50 p-4 rounded-lg">
          <h4 class="font-semibold text-purple-900 mb-3">Expansion Opportunity</h4>
          <p class="text-purple-800">Clear pathway for European expansion with total addressable market of €8.5B. Management team has identified key target markets and established preliminary partnerships for market entry.</p>
        </div>
        
        <div class="bg-orange-50 p-4 rounded-lg">
          <h4 class="font-semibold text-orange-900 mb-3">Value Creation</h4>
          <p class="text-orange-800">Multiple value creation levers including geographic expansion, product enhancement, strategic acquisitions, and operational improvements. Management has clear 3-year plan to achieve 3-4x revenue growth.</p>
        </div>
      </div>
      
      <div class="bg-gray-50 p-4 rounded-lg">
        <h4 class="font-semibold text-gray-900 mb-2">Investment Strategy</h4>
        <p class="text-gray-700">This investment represents a core holding in our healthcare technology portfolio, leveraging our sector expertise and network to accelerate company growth and market expansion.</p>
      </div>
    </div>`,

    // Market Analysis
    marketSizeOverview: `<div class="space-y-6">
      <h3 class="text-lg font-semibold text-gray-900 border-b pb-2">Market Size & Growth Analysis</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="bg-blue-100 p-4 rounded-lg text-center">
          <div class="text-2xl font-bold text-blue-900">€25B</div>
          <div class="text-sm text-blue-700">Total Addressable Market (TAM)</div>
        </div>
        <div class="bg-green-100 p-4 rounded-lg text-center">
          <div class="text-2xl font-bold text-green-900">€8.5B</div>
          <div class="text-sm text-green-700">Serviceable Addressable Market (SAM)</div>
        </div>
        <div class="bg-purple-100 p-4 rounded-lg text-center">
          <div class="text-2xl font-bold text-purple-900">€1.2B</div>
          <div class="text-sm text-purple-700">Serviceable Obtainable Market (SOM)</div>
        </div>
      </div>
      
      <div class="bg-gray-50 p-4 rounded-lg">
        <h4 class="font-semibold text-gray-900 mb-3">Market Growth Drivers</h4>
        <ul class="space-y-2 text-gray-700">
          <li>• <strong>Digital Transformation:</strong> Healthcare sector undergoing rapid digitization driven by COVID-19 acceleration</li>
          <li>• <strong>Regulatory Support:</strong> Government initiatives promoting digital health solutions and interoperability</li>
          <li>• <strong>Cost Pressures:</strong> Healthcare systems seeking efficiency gains through technology adoption</li>
          <li>• <strong>Patient Expectations:</strong> Growing demand for digital health services and remote care capabilities</li>
        </ul>
      </div>
      
      <p class="text-gray-700">The healthcare technology market is expected to grow at 15% CAGR over the next 5 years, with Nordic markets showing above-average adoption rates due to progressive healthcare policies and high digital literacy.</p>
    </div>`,

    competitiveLandscape: `<div class="space-y-6">
      <h3 class="text-lg font-semibold text-gray-900 border-b pb-2">Competitive Landscape Analysis</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-4">
          <h4 class="font-semibold text-gray-900">Key Competitors</h4>
          <div class="space-y-3">
            <div class="border rounded-lg p-3">
              <div class="font-medium text-red-700">HealthTech Europe - 25% market share</div>
              <div class="text-sm text-gray-600">Legacy technology platform, slower innovation cycle</div>
            </div>
            <div class="border rounded-lg p-3">
              <div class="font-medium text-orange-700">MedConnect Solutions - 20% market share</div>
              <div class="text-sm text-gray-600">Strong in SMB segment, limited enterprise capabilities</div>
            </div>
            <div class="border rounded-lg p-3">
              <div class="font-medium text-yellow-700">CareCloud Nordic - 15% market share</div>
              <div class="text-sm text-gray-600">Focused on specific verticals, narrower product suite</div>
            </div>
          </div>
        </div>
        
        <div class="space-y-4">
          <h4 class="font-semibold text-gray-900">Competitive Advantages</h4>
          <div class="space-y-3">
            <div class="bg-green-50 p-3 rounded-lg">
              <div class="font-medium text-green-800">Technology Leadership</div>
              <div class="text-sm text-green-700">Advanced AI/ML capabilities and modern cloud architecture</div>
            </div>
            <div class="bg-blue-50 p-3 rounded-lg">
              <div class="font-medium text-blue-800">Market Position</div>
              <div class="text-sm text-blue-700">65% market share with strong customer relationships</div>
            </div>
            <div class="bg-purple-50 p-3 rounded-lg">
              <div class="font-medium text-purple-800">Comprehensive Platform</div>
              <div class="text-sm text-purple-700">End-to-end solution vs. competitors' point solutions</div>
            </div>
          </div>
        </div>
      </div>
    </div>`,

    // Financial Analysis
    financialSummary: `<div class="space-y-6">
      <h3 class="text-lg font-semibold text-gray-900 border-b pb-2">Financial Performance Summary</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-4">
          <h4 class="font-semibold text-gray-900">Revenue Growth</h4>
          <div class="space-y-2">
            <div class="flex justify-between items-center bg-gray-50 p-2 rounded">
              <span class="text-gray-700">2021:</span>
              <span class="font-semibold">€45M (+32% YoY)</span>
            </div>
            <div class="flex justify-between items-center bg-gray-50 p-2 rounded">
              <span class="text-gray-700">2022:</span>
              <span class="font-semibold">€62M (+38% YoY)</span>
            </div>
            <div class="flex justify-between items-center bg-gray-50 p-2 rounded">
              <span class="text-gray-700">2023:</span>
              <span class="font-semibold">€85M (+37% YoY)</span>
            </div>
            <div class="flex justify-between items-center bg-blue-50 p-2 rounded border border-blue-200">
              <span class="text-blue-700 font-medium">2024E:</span>
              <span class="font-bold text-blue-900">€115M (+35% YoY)</span>
            </div>
          </div>
        </div>
        
        <div class="space-y-4">
          <h4 class="font-semibold text-gray-900">Key Metrics</h4>
          <div class="grid grid-cols-2 gap-3">
            <div class="bg-green-100 p-3 rounded-lg text-center">
              <div class="text-xl font-bold text-green-900">92%</div>
              <div class="text-xs text-green-700">Gross Margin</div>
            </div>
            <div class="bg-blue-100 p-3 rounded-lg text-center">
              <div class="text-xl font-bold text-blue-900">45%</div>
              <div class="text-xs text-blue-700">EBITDA Margin</div>
            </div>
            <div class="bg-purple-100 p-3 rounded-lg text-center">
              <div class="text-xl font-bold text-purple-900">€38M</div>
              <div class="text-xs text-purple-700">ARR</div>
            </div>
            <div class="bg-orange-100 p-3 rounded-lg text-center">
              <div class="text-xl font-bold text-orange-900">125%</div>
              <div class="text-xs text-orange-700">Net Revenue Retention</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="bg-gray-50 p-4 rounded-lg">
        <h4 class="font-semibold text-gray-900 mb-3">Financial Highlights</h4>
        <ul class="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-700">
          <li>• Annual Recurring Revenue: €68M (80% of total revenue)</li>
          <li>• Customer Acquisition Cost: €4,200</li>
          <li>• Customer Lifetime Value: €45,000</li>
          <li>• Payback Period: 8 months</li>
          <li>• Free Cash Flow Margin: 38%</li>
          <li>• Revenue per Employee: €425K</li>
        </ul>
      </div>
    </div>`,

    // Risk Assessment
    riskAssessment: `<div class="space-y-6">
      <h3 class="text-lg font-semibold text-gray-900 border-b pb-2">Comprehensive Risk Assessment</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-4">
          <h4 class="font-semibold text-red-800">High Priority Risks</h4>
          <div class="space-y-3">
            <div class="bg-red-50 border-l-4 border-red-500 p-3">
              <div class="font-medium text-red-800">Market Concentration Risk</div>
              <div class="text-sm text-red-700">Top 10 customers represent 45% of revenue. Loss of major customer could significantly impact performance.</div>
              <div class="text-xs text-red-600 mt-1"><strong>Mitigation:</strong> Customer diversification strategy, enhanced customer success programs</div>
            </div>
            <div class="bg-red-50 border-l-4 border-red-500 p-3">
              <div class="font-medium text-red-800">Competitive Pressure</div>
              <div class="text-sm text-red-700">Well-funded competitors entering Nordic market could pressure pricing and market share.</div>
              <div class="text-xs text-red-600 mt-1"><strong>Mitigation:</strong> Continuous innovation, patent protection, customer lock-in strategies</div>
            </div>
          </div>
        </div>
        
        <div class="space-y-4">
          <h4 class="font-semibold text-orange-800">Medium Priority Risks</h4>
          <div class="space-y-3">
            <div class="bg-orange-50 border-l-4 border-orange-500 p-3">
              <div class="font-medium text-orange-800">Technology Disruption</div>
              <div class="text-sm text-orange-700">Rapid evolution of AI/ML and blockchain could impact competitive position.</div>
              <div class="text-xs text-orange-600 mt-1"><strong>Mitigation:</strong> R&D investment (15% of revenue), technology partnerships</div>
            </div>
            <div class="bg-orange-50 border-l-4 border-orange-500 p-3">
              <div class="font-medium text-orange-800">Talent Retention</div>
              <div class="text-sm text-orange-700">High demand for technical talent could lead to increased costs and turnover.</div>
              <div class="text-xs text-orange-600 mt-1"><strong>Mitigation:</strong> Competitive compensation, equity programs, strong culture</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="bg-blue-50 p-4 rounded-lg">
        <h4 class="font-semibold text-blue-900 mb-3">Risk Management Framework</h4>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="text-center">
            <div class="font-medium text-blue-800">Operational Controls</div>
            <div class="text-sm text-blue-700">Process improvements, quality assurance, compliance monitoring</div>
          </div>
          <div class="text-center">
            <div class="font-medium text-blue-800">Financial Hedging</div>
            <div class="text-sm text-blue-700">Currency hedging, insurance coverage, cash management</div>
          </div>
          <div class="text-center">
            <div class="font-medium text-blue-800">Strategic Planning</div>
            <div class="text-sm text-blue-700">Scenario planning, contingency preparation, market monitoring</div>
          </div>
        </div>
      </div>
    </div>`,

    // Management Team
    managementTeam: `<div class="space-y-6">
      <h3 class="text-lg font-semibold text-gray-900 border-b pb-2">Management Team Assessment</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-4">
          <h4 class="font-semibold text-gray-900">Executive Leadership</h4>
          
          <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div class="flex items-center space-x-3 mb-3">
              <div class="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
                <span class="text-purple-800 font-bold">JS</span>
              </div>
              <div>
                <div class="font-semibold text-purple-900">John Smith</div>
                <div class="text-sm text-purple-700">Chief Executive Officer</div>
              </div>
            </div>
            <div class="text-sm text-purple-800">
              <p>15+ years in healthcare technology. Former VP of Product at major healthcare platform (€2B revenue). Successfully scaled previous company from €10M to €500M revenue. Strong track record of product innovation and international expansion.</p>
            </div>
          </div>
          
          <div class="bg-green-50 border border-green-200 rounded-lg p-4">
            <div class="flex items-center space-x-3 mb-3">
              <div class="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center">
                <span class="text-green-800 font-bold">SJ</span>
              </div>
              <div>
                <div class="font-semibold text-green-900">Sarah Johnson</div>
                <div class="text-sm text-green-700">Chief Financial Officer</div>
              </div>
            </div>
            <div class="text-sm text-green-800">
              <p>CPA with 12+ years in SaaS finance. Former Finance Director at public healthcare company. Led successful Series B fundraising and profitability initiatives. Strong financial planning and capital markets experience.</p>
            </div>
          </div>
        </div>
        
        <div class="space-y-4">
          <h4 class="font-semibold text-gray-900">Technical & Operations</h4>
          
          <div class="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div class="flex items-center space-x-3 mb-3">
              <div class="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center">
                <span class="text-orange-800 font-bold">MC</span>
              </div>
              <div>
                <div class="font-semibold text-orange-900">Mike Chen</div>
                <div class="text-sm text-orange-700">Chief Technology Officer</div>
              </div>
            </div>
            <div class="text-sm text-orange-800">
              <p>PhD Computer Science from Stanford. Co-founder and technical architect of core platform. 20+ patents in healthcare AI/ML. Deep expertise in scalable cloud architecture and data security.</p>
            </div>
          </div>
          
          <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div class="flex items-center space-x-3 mb-3">
              <div class="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                <span class="text-blue-800 font-bold">LW</span>
              </div>
              <div>
                <div class="font-semibold text-blue-900">Lisa Wang</div>
                <div class="text-sm text-blue-700">Chief Operating Officer</div>
              </div>
            </div>
            <div class="text-sm text-blue-800">
              <p>MBA from INSEAD with 14+ years in healthcare operations. Former VP Operations at leading Nordic healthcare provider. Expert in healthcare compliance, process optimization, and international expansion.</p>
            </div>
          </div>
        </div>
      </div>
      
      <div class="bg-gray-50 p-4 rounded-lg">
        <h4 class="font-semibold text-gray-900 mb-3">Team Strengths & Assessment</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h5 class="font-medium text-gray-800 mb-2">Key Strengths</h5>
            <ul class="text-sm text-gray-700 space-y-1">
              <li>• Complementary skill sets across technology, healthcare, and finance</li>
              <li>• Proven track record of scaling technology companies</li>
              <li>• Deep domain expertise in healthcare sector</li>
              <li>• Strong execution capabilities and cultural alignment</li>
            </ul>
          </div>
          <div>
            <h5 class="font-medium text-gray-800 mb-2">Succession Planning</h5>
            <ul class="text-sm text-gray-700 space-y-1">
              <li>• Strong bench strength in senior management roles</li>
              <li>• Clear development paths for key personnel</li>
              <li>• Retention agreements for critical executives</li>
              <li>• External advisory board with industry experts</li>
            </ul>
          </div>
        </div>
      </div>
    </div>`,

    // Investment Structure
    investmentStructure: `<div class="space-y-6">
      <h3 class="text-lg font-semibold text-gray-900 border-b pb-2">Investment Structure & Terms</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 class="font-semibold text-blue-900 mb-3">Transaction Overview</h4>
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span class="text-blue-700">Investment Amount:</span>
              <span class="font-semibold text-blue-900">€45M</span>
            </div>
            <div class="flex justify-between">
              <span class="text-blue-700">Pre-money Valuation:</span>
              <span class="font-semibold text-blue-900">€180M</span>
            </div>
            <div class="flex justify-between">
              <span class="text-blue-700">Post-money Valuation:</span>
              <span class="font-semibold text-blue-900">€225M</span>
            </div>
            <div class="flex justify-between">
              <span class="text-blue-700">Ownership:</span>
              <span class="font-semibold text-blue-900">20.0%</span>
            </div>
            <div class="flex justify-between">
              <span class="text-blue-700">Security Type:</span>
              <span class="font-semibold text-blue-900">Series B Preferred</span>
            </div>
          </div>
        </div>
        
        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 class="font-semibold text-green-900 mb-3">Investment Terms</h4>
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span class="text-green-700">Dividend Rate:</span>
              <span class="font-semibold text-green-900">8% Non-cumulative</span>
            </div>
            <div class="flex justify-between">
              <span class="text-green-700">Liquidation Preference:</span>
              <span class="font-semibold text-green-900">1x Non-participating</span>
            </div>
            <div class="flex justify-between">
              <span class="text-green-700">Anti-dilution:</span>
              <span class="font-semibold text-green-900">Weighted Average</span>
            </div>
            <div class="flex justify-between">
              <span class="text-green-700">Board Representation:</span>
              <span class="font-semibold text-green-900">2 of 7 seats</span>
            </div>
            <div class="flex justify-between">
              <span class="text-green-700">Protective Provisions:</span>
              <span class="font-semibold text-green-900">Standard</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <h4 class="font-semibold text-purple-900 mb-3">Use of Proceeds</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-purple-700">Sales & Marketing:</span>
              <span class="font-semibold text-purple-900">€22.5M (50%)</span>
            </div>
            <div class="text-xs text-purple-600">Geographic expansion, customer acquisition, brand building</div>
            
            <div class="flex items-center justify-between">
              <span class="text-purple-700">Product Development:</span>
              <span class="font-semibold text-purple-900">€13.5M (30%)</span>
            </div>
            <div class="text-xs text-purple-600">R&D, platform enhancements, AI/ML capabilities</div>
          </div>
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-purple-700">Working Capital:</span>
              <span class="font-semibold text-purple-900">€6.75M (15%)</span>
            </div>
            <div class="text-xs text-purple-600">General corporate purposes, operational scaling</div>
            
            <div class="flex items-center justify-between">
              <span class="text-purple-700">Strategic Acquisitions:</span>
              <span class="font-semibold text-purple-900">€2.25M (5%)</span>
            </div>
            <div class="text-xs text-purple-600">Opportunistic acquisitions, technology integration</div>
          </div>
        </div>
      </div>
      
      <div class="bg-gray-50 p-4 rounded-lg">
        <h4 class="font-semibold text-gray-900 mb-3">Key Covenants & Restrictions</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div>
            <h5 class="font-medium text-gray-800 mb-1">Affirmative Covenants</h5>
            <ul class="space-y-1">
              <li>• Monthly financial reporting</li>
              <li>• Annual business plan approval</li>
              <li>• Board meeting attendance</li>
              <li>• Insurance maintenance</li>
            </ul>
          </div>
          <div>
            <h5 class="font-medium text-gray-800 mb-1">Negative Covenants</h5>
            <ul class="space-y-1">
              <li>• No material acquisitions without approval</li>
              <li>• Management compensation limits</li>
              <li>• Restricted dividend payments</li>
              <li>• Change of control restrictions</li>
            </ul>
          </div>
        </div>
      </div>
    </div>`,

    // Exit Strategy
    exitStrategy: `<div class="space-y-6">
      <h3 class="text-lg font-semibold text-gray-900 border-b pb-2">Exit Strategy & Valuation Analysis</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="bg-blue-100 p-4 rounded-lg text-center">
          <div class="text-2xl font-bold text-blue-900">3-5 Years</div>
          <div class="text-sm text-blue-700">Target Exit Timeline</div>
        </div>
        <div class="bg-green-100 p-4 rounded-lg text-center">
          <div class="text-2xl font-bold text-green-900">3-5x</div>
          <div class="text-sm text-green-700">Target Multiple</div>
        </div>
        <div class="bg-purple-100 p-4 rounded-lg text-center">
          <div class="text-2xl font-bold text-purple-900">28% IRR</div>
          <div class="text-sm text-purple-700">Projected IRR</div>
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-4">
          <h4 class="font-semibold text-gray-900">Exit Options Analysis</h4>
          
          <div class="bg-green-50 border border-green-200 rounded-lg p-4">
            <div class="font-semibold text-green-900 mb-2">Strategic Acquisition (Primary)</div>
            <div class="text-sm text-green-800 space-y-2">
              <p><strong>Potential Acquirers:</strong> Epic Systems, Allscripts, Cerner, Philips Healthcare</p>
              <p><strong>Valuation Multiple:</strong> 12-15x revenue</p>
              <p><strong>Strategic Value:</strong> Platform integration, market expansion, technology enhancement</p>
              <p><strong>Probability:</strong> High (75%)</p>
            </div>
          </div>
          
          <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div class="font-semibold text-blue-900 mb-2">Financial Sponsor Exit (Secondary)</div>
            <div class="text-sm text-blue-800 space-y-2">
              <p><strong>Potential Buyers:</strong> Larger growth equity firms, healthcare-focused PE</p>
              <p><strong>Valuation Multiple:</strong> 10-12x EBITDA</p>
              <p><strong>Strategic Value:</strong> Continued growth trajectory under new ownership</p>
              <p><strong>Probability:</strong> Medium (20%)</p>
            </div>
          </div>
        </div>
        
        <div class="space-y-4">
          <h4 class="font-semibold text-gray-900">Exit Valuation Scenarios</h4>
          
          <div class="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div class="font-semibold text-orange-900 mb-2">IPO (Upside)</div>
            <div class="text-sm text-orange-800 space-y-2">
              <p><strong>Revenue Requirement:</strong> €200M+ annual revenue</p>
              <p><strong>Valuation Multiple:</strong> 8-12x revenue</p>
              <p><strong>Market Conditions:</strong> Strong public market appetite for profitable SaaS</p>
              <p><strong>Probability:</strong> Low (5%)</p>
            </div>
          </div>
          
          <div class="bg-gray-100 border border-gray-300 rounded-lg p-4">
            <h5 class="font-medium text-gray-800 mb-2">Exit Readiness Factors</h5>
            <ul class="text-sm text-gray-700 space-y-1">
              <li>• Strong financial performance and growth</li>
              <li>• Market leadership position</li>
              <li>• Scalable business model</li>
              <li>• Professional management team</li>
              <li>• Clean cap table and governance</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div class="bg-gray-50 p-4 rounded-lg">
        <h4 class="font-semibold text-gray-900 mb-3">Financial Projections (Exit Scenarios)</h4>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead class="bg-gray-200">
              <tr>
                <th class="text-left p-2">Scenario</th>
                <th class="text-left p-2">Year 5 Revenue</th>
                <th class="text-left p-2">Exit Multiple</th>
                <th class="text-left p-2">Enterprise Value</th>
                <th class="text-left p-2">Our Return</th>
                <th class="text-left p-2">IRR</th>
              </tr>
            </thead>
            <tbody class="text-gray-700">
              <tr class="border-b">
                <td class="p-2 font-medium">Base Case</td>
                <td class="p-2">€250M</td>
                <td class="p-2">10x</td>
                <td class="p-2">€2.5B</td>
                <td class="p-2">€500M</td>
                <td class="p-2 font-semibold text-green-700">28% IRR</td>
              </tr>
              <tr class="border-b">
                <td class="p-2 font-medium">Upside Case</td>
                <td class="p-2">€350M</td>
                <td class="p-2">12x</td>
                <td class="p-2">€4.2B</td>
                <td class="p-2">€840M</td>
                <td class="p-2 font-semibold text-green-700">42% IRR</td>
              </tr>
              <tr>
                <td class="p-2 font-medium">Downside Case</td>
                <td class="p-2">€180M</td>
                <td class="p-2">8x</td>
                <td class="p-2">€1.44B</td>
                <td class="p-2">€288M</td>
                <td class="p-2 font-semibold text-orange-700">18% IRR</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>`,

    // Recommendations
    recommendations: `<div class="space-y-6">
      <h3 class="text-lg font-semibold text-gray-900 border-b pb-2">Investment Committee Recommendations</h3>
      
      <div class="bg-green-50 border-l-4 border-green-500 p-4">
        <div class="flex items-center space-x-2 mb-3">
          <div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <span class="text-white font-bold text-sm">✓</span>
          </div>
          <h4 class="font-bold text-green-900 text-lg">RECOMMENDATION: PROCEED WITH INVESTMENT</h4>
        </div>
        <p class="text-green-800">The Investment Committee unanimously recommends proceeding with the €45M Series B investment in Nordic Healthcare Platform. This opportunity aligns perfectly with our healthcare technology investment thesis and offers attractive risk-adjusted returns.</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-4">
          <h4 class="font-semibold text-gray-900">Key Supporting Factors</h4>
          <div class="space-y-3">
            <div class="bg-blue-50 p-3 rounded-lg">
              <div class="font-medium text-blue-900">Market Leadership</div>
              <div class="text-sm text-blue-800">Dominant 65% market share with strong competitive moats</div>
            </div>
            <div class="bg-green-50 p-3 rounded-lg">
              <div class="font-medium text-green-900">Strong Financials</div>
              <div class="text-sm text-green-800">92% gross margins, 45% EBITDA margins, strong cash generation</div>
            </div>
            <div class="bg-purple-50 p-3 rounded-lg">
              <div class="font-medium text-purple-900">Experienced Team</div>
              <div class="text-sm text-purple-800">Proven management with relevant experience and track record</div>
            </div>
            <div class="bg-orange-50 p-3 rounded-lg">
              <div class="font-medium text-orange-900">Clear Growth Path</div>
              <div class="text-sm text-orange-800">European expansion opportunity with €8.5B addressable market</div>
            </div>
          </div>
        </div>
        
        <div class="space-y-4">
          <h4 class="font-semibold text-gray-900">Conditions Precedent</h4>
          <div class="space-y-2">
            <div class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
              <div class="text-sm text-gray-700">Satisfactory completion of financial, legal, and technical due diligence</div>
            </div>
            <div class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
              <div class="text-sm text-gray-700">Management reference checks and background verification</div>
            </div>
            <div class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
              <div class="text-sm text-gray-700">Customer reference calls and commercial validation</div>
            </div>
            <div class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
              <div class="text-sm text-gray-700">Technology architecture review and security assessment</div>
            </div>
            <div class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
              <div class="text-sm text-gray-700">Negotiation of definitive investment agreements</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 class="font-semibold text-blue-900 mb-3">Next Steps & Timeline</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-2">
            <div class="font-medium text-blue-800">Immediate Actions (1-2 weeks)</div>
            <ul class="text-sm text-blue-700 space-y-1">
              <li>• Execute Letter of Intent (LOI)</li>
              <li>• Assemble due diligence team</li>
              <li>• Begin preliminary legal review</li>
              <li>• Schedule management presentations</li>
            </ul>
          </div>
          <div class="space-y-2">
            <div class="font-medium text-blue-800">Due Diligence Phase (6-8 weeks)</div>
            <ul class="text-sm text-blue-700 space-y-1">
              <li>• Financial and operational due diligence</li>
              <li>• Legal and regulatory compliance review</li>
              <li>• Technology and security assessment</li>
              <li>• Customer and market validation</li>
            </ul>
          </div>
        </div>
        <div class="mt-4 p-3 bg-blue-100 rounded-lg">
          <div class="font-medium text-blue-900">Target Closing: 12 weeks from LOI execution</div>
          <div class="text-sm text-blue-800">Final Investment Committee approval targeted for Week 10, with closing by Week 12</div>
        </div>
      </div>
    </div>`,

    // Fund context data
    managementTeamOverview: `Exceptional leadership team with complementary skills across healthcare, technology, and finance. CEO John Smith brings 15+ years of healthcare technology experience with proven track record of scaling companies from €10M to €500M revenue. Strong technical leadership under CTO Mike Chen (PhD, 20+ patents) with deep expertise in healthcare AI/ML and scalable cloud architecture.`,
    
    fundStrategy: `Our healthcare technology investment strategy focuses on market-leading platforms serving mission-critical functions in the healthcare ecosystem. We target companies with strong recurring revenue models, proven management teams, and clear expansion opportunities in the rapidly growing digital health market.`,
    
    keyMerits: [
      'Market-leading position with 65% market share in Nordic healthcare technology',
      'Strong recurring revenue model with 92% customer retention and €68M ARR',
      'Exceptional management team with proven track record in healthcare technology',
      'Advanced AI/ML technology platform with significant competitive advantages',
      'Clear European expansion opportunity with €8.5B addressable market',
      'Strong unit economics with 92% gross margins and 45% EBITDA margins',
      'Mission-critical platform with high switching costs and customer loyalty'
    ],
    
    keyRisks: [
      'Customer concentration risk with top 10 customers representing 45% of revenue',
      'Competitive pressure from well-funded technology companies entering Nordic market',
      'Technology disruption risk from rapid evolution of AI/ML and healthcare technologies',
      'Talent retention challenges in competitive Nordic technology market',
      'Regulatory changes in healthcare data privacy and security requirements'
    ],

    // Investment targets
    investmentTargets: ['IT-2025-005', 'IT-2025-006'],
    
    // Track record metrics
    grossMOICFlagshipFunds: 3.2,
    lossRatio: 15,
    numberOfActiveCompanies: 24,
    sectorsInPortfolio: 'Healthcare Technology, Financial Services, Enterprise Software',
    yearsOfExperience: 15,
    numberOfPartners: 8,
    notableAchievements: `Led €500M+ in successful healthcare technology investments across Nordic region. Portfolio includes 3 successful exits generating 4x+ returns. Recognized as "Healthcare Technology Investor of the Year" by Nordic Private Equity Association.`,
    keyPartnersExpertise: `Deep domain expertise in healthcare technology, regulatory compliance, and international expansion. Strong network of healthcare executives, technology leaders, and strategic acquirers across European markets.`,
    
    // Performance scenarios
    performanceScenario: {
      type: 'bar',
      data: [
        { name: 'Downside', value: 1.8 },
        { name: 'Base', value: 3.2 },
        { name: 'Upside', value: 4.8 }
      ]
    },
    
    
    // Insights and recommendations for each section
    investmentThesisInsights: 'This investment thesis demonstrates exceptional strategic alignment with our healthcare technology focus. The four-pillar approach (market leadership, scalable technology, expansion opportunity, value creation) provides a robust foundation for achieving target returns. Recommend proceeding with conviction given the compelling investment rationale and clear value creation pathways.',
    
    marketAnalysisInsights: 'The healthcare technology market presents exceptional growth potential with 15% CAGR and strong regulatory tailwinds. Nordic Healthcare Platform is well-positioned to capitalize on digital transformation trends. The competitive landscape favors established players with deep customer relationships and comprehensive platforms. Recommend leveraging market leadership position for aggressive European expansion.',
    
    financialAnalysisInsights: 'Outstanding financial performance with 92% gross margins and 45% EBITDA margins demonstrating exceptional operational efficiency. Strong unit economics with 8-month payback period and 125% net revenue retention indicate healthy business fundamentals. The 37% revenue growth trajectory supports premium valuation. Recommend monitoring customer concentration risk while accelerating growth investments.',
    
    riskAssessmentInsights: 'Risk profile is manageable with well-defined mitigation strategies in place. High-priority risks (customer concentration, competitive pressure) are offset by strong market position and customer loyalty. Technology disruption risk is mitigated through continuous R&D investment. Overall risk-return profile supports investment recommendation with appropriate monitoring protocols.',
    
    managementTeamInsights: 'Exceptional management team with perfect complementary skill sets across healthcare, technology, and finance. CEO John Smith brings proven scaling experience (€10M to €500M), while CTO Mike Chen provides deep technical expertise (PhD, 20+ patents). Strong succession planning and retention strategies in place. This leadership team significantly de-risks the investment and enhances execution probability.',
    
    investmentStructureInsights: 'Investment structure is market-standard for Series B with appropriate investor protections. 20% ownership stake provides meaningful influence while allowing management retention of control. Use of proceeds allocation is well-balanced between growth initiatives (50% sales/marketing) and product development (30%). Board representation (2/7 seats) ensures adequate oversight without excessive control. Terms align investor and management interests effectively.',
    
    exitStrategyInsights: 'Multiple high-probability exit pathways provide excellent optionality. Strategic acquisition (75% probability) offers premium valuation of 12-15x revenue due to platform synergies with major healthcare technology companies. The 3-5 year timeline aligns with optimal market positioning and scale achievement. Base case projections of 28% IRR with 3-5x multiple exceed target return thresholds significantly.',

    ...initialData
  }));
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'edit' | 'questions' | 'comments'>('edit');
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [originalFieldValue, setOriginalFieldValue] = useState<any>(null);
  const [isAICopilotOpen, setIsAICopilotOpen] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: '1',
      text: 'What is the minimum investment amount?',
      category: 'Investment Terms',
      priority: 'high',
      answered: false,
      fieldName: 'investmentAmount',
      sectionName: 'Investment Structure',
      createdAt: new Date('2025-01-15T10:30:00')
    },
    {
      id: '2', 
      text: 'Are there any geographic restrictions?',
      category: 'Investment Terms',
      priority: 'medium',
      answered: false,
      fieldName: 'geography',
      sectionName: 'Opportunity Overview',
      createdAt: new Date('2025-01-15T11:15:00')
    },
    {
      id: '3',
      text: 'What is the expected time to first close?',
      category: 'Timeline',
      priority: 'medium', 
      answered: false,
      fieldName: 'exitStrategy',
      sectionName: 'Exit Strategy',
      createdAt: new Date('2025-01-15T14:20:00')
    }
  ]);
  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [selectedCommentSection, setSelectedCommentSection] = useState<string | null>(null);
  const [newQuestionText, setNewQuestionText] = useState('');
  
  // Source information for fields
  const [fieldSources, setFieldSources] = useState<Record<string, SourceInfo>>({
    fundSize: {
      type: 'document',
      source: 'Investment_Deck.pdf',
      section: 'Fund Overview',
      page: 3,
      confidence: 98,
      extractedAt: new Date('2025-01-15T09:00:00'),
      extractedBy: 'AI Document Parser'
    },
    financialSummary: {
      type: 'document', 
      source: 'Financial_Statements_2023.pdf',
      section: 'Income Statement',
      page: 1,
      confidence: 95,
      extractedAt: new Date('2025-01-15T09:30:00'),
      extractedBy: 'AI Document Parser'
    },
    managementTeam: {
      type: 'website',
      source: 'company-website.com/about-us',
      confidence: 90,
      extractedAt: new Date('2025-01-15T10:00:00'),
      extractedBy: 'Web Scraper'
    }
  });

  
  // Initialize with sample comment
  React.useEffect(() => {
    setComments({
      'Executive Summary': [
        {
          id: '1',
          text: 'Investment memo comment',
          author: 'Current User',
          timestamp: new Date('2025-08-21T21:24:00'),
          resolved: false,
          sectionName: 'Executive Summary',
          fieldName: 'executiveSummary'
        }
      ]
    });
  }, []);

  // Comment management functions
  const getCommentsForSection = (sectionName: string) => {
    return comments[sectionName] || [];
  };

  const getCommentCount = (sectionName: string) => {
    const sectionComments = getCommentsForSection(sectionName);
    return sectionComments.length;
  };

  const getUnresolvedCommentCount = (sectionName: string) => {
    const sectionComments = getCommentsForSection(sectionName);
    return sectionComments.filter(comment => !comment.resolved).length;
  };

  const addComment = (sectionName: string, text: string, fieldName?: string) => {
    const newComment: Comment = {
      id: Date.now().toString(),
      text,
      author: 'Current User',
      timestamp: new Date(),
      resolved: false,
      sectionName,
      fieldName
    };

    setComments(prev => ({
      ...prev,
      [sectionName]: [...(prev[sectionName] || []), newComment]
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

  
  // Question management functions
  const addQuestion = (text: string, fieldName?: string, sectionName?: string, priority: 'high' | 'medium' | 'low' = 'medium') => {
    const newQuestion: Question = {
      id: Date.now().toString(),
      text,
      category: sectionName || 'General',
      priority,
      answered: false,
      fieldName,
      sectionName,
      createdAt: new Date()
    };
    
    setQuestions(prev => [...prev, newQuestion]);
  };

  const toggleQuestionAnswered = (questionId: string) => {
    setQuestions(prev => prev.map(q => 
      q.id === questionId ? { ...q, answered: !q.answered } : q
    ));
  };

  const deleteQuestion = (questionId: string) => {
    setQuestions(prev => prev.filter(q => q.id !== questionId));
  };

  const editQuestion = (questionId: string, newText: string) => {
    setQuestions(prev => prev.map(q =>
      q.id === questionId ? { ...q, text: newText } : q
    ));
  };

  const handleAddNewQuestion = () => {
    if (newQuestionText.trim()) {
      addQuestion(newQuestionText, selectedField || undefined, selectedCommentSection || undefined);
      setNewQuestionText('');
    }
  };

  const getQuestionsForField = (fieldName: string) => {
    return questions.filter(q => q.fieldName === fieldName);
  };

  const getSourceInfo = (fieldName: string): SourceInfo | null => {
    return fieldSources[fieldName] || null;
  };
    setComments(prev => ({
      ...prev,
      [sectionName]: (prev[sectionName] || []).filter(comment => comment.id !== commentId)
    }));
  };

  const handleFieldChange = (fieldName: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [fieldName]: value
    }));
    
    // Dispatch event for logo updates so EnhancedReportPreview can listen
    if (fieldName === 'companyLogo' || fieldName === 'opportunityLogo') {
      const event = new CustomEvent('setFieldValue', {
        detail: {
          fieldName: fieldName,
          value: value
        }
      });
      window.dispatchEvent(event);
    }
  };

  const handleSave = async () => {
    try {
      await onSave(formData);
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
        onCommentClick={(sectionName, fieldName) => {
          setSelectedCommentSection(sectionName);
          setSelectedField(fieldName || null);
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
              placeholder=""
              className="min-h-[200px]"
            />
          ) : field.type === 'select' && field.options ? (
            <Select
              value={formData[field.name] || ''}
              onValueChange={(value) => handleFieldChange(field.name, value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="" />
              </SelectTrigger>
              <SelectContent>
                {(field.options as any[])?.map((option: any, index: number) => (
                  <SelectItem key={typeof option === 'string' ? option : (option.value || index)} value={typeof option === 'string' ? option : (option.value || option)}>
                    {typeof option === 'string' ? option : (option.label || option)}
                  </SelectItem>
                )) || []}
              </SelectContent>
            </Select>
          ) : (
            <Input
              id={field.name}
              type={field.type === 'number' ? 'number' : 'text'}
              value={formData[field.name] || ''}
              onChange={(e) => handleFieldChange(field.name, field.type === 'number' ? parseFloat(e.target.value) : e.target.value)}
              placeholder=""
            />
          )}
        </div>

        {/* Source Information */}
        {sourceInfo && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <FileText className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-900">Source Information</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="text-xs">
                  {sourceInfo.type === 'document' ? 'Document' : sourceInfo.type === 'website' ? 'Website' : 'Manual'}
                </Badge>
                {sourceInfo.confidence && (
                  <span className="text-green-600 font-medium">{sourceInfo.confidence}% confidence</span>
                )}
              </div>
              <div>
                <span className="text-gray-600">Source: </span>
                <span className="text-blue-600 underline">{sourceInfo.source}</span>
              </div>
              {sourceInfo.section && (
                <div>
                  <span className="text-gray-600">Section: </span>
                  <span className="text-gray-900">{sourceInfo.section} {sourceInfo.page && `(Page ${sourceInfo.page})`}</span>
                </div>
              )}
              {sourceInfo.extractedAt && (
                <div className="flex items-center space-x-1 text-gray-500">
                  <Clock className="h-3 w-3" />
                  <span>Extracted: {sourceInfo.extractedAt.toLocaleDateString()}</span>
                  {sourceInfo.extractedBy && <span>by {sourceInfo.extractedBy}</span>}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Field Questions */}
        {fieldQuestions.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <HelpCircle className="h-4 w-4 text-amber-600" />
              <span className="text-sm font-medium text-amber-900">Outstanding Questions ({fieldQuestions.length})</span>
            </div>
            <div className="space-y-2">
              {fieldQuestions.map((question) => (
                <div key={question.id} className="text-sm text-amber-800 bg-amber-100 p-2 rounded">
                  {question.text}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add Question for Field */}
        <div className="border-t pt-3">
          <Label className="text-sm font-medium text-gray-700 mb-2 block">Ask Question About This Field</Label>
          <div className="flex space-x-2">
            <Input
              placeholder="What information is missing or unclear?"
              value={newQuestionText}
              onChange={(e) => setNewQuestionText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddNewQuestion()}
              className="flex-1"
            />
            <Button 
              onClick={() => {
                if (newQuestionText.trim()) {
                  addQuestion(newQuestionText, selectedField, field.section, 'medium');
                  setNewQuestionText('');
                }
              }}
              size="sm"
              variant="outline"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Collapsible Left Panel */}
      <div className={`bg-white shadow-lg transition-all duration-300 ${isPanelOpen ? 'w-96' : 'w-0'} overflow-hidden`}>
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
                          className="flex-1"
                        />
                        <Button 
                          onClick={handleAddNewQuestion}
                          size="sm"
                          className="bg-gray-600 hover:bg-gray-700"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <Separator />

                    {/* Outstanding Questions */}
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-gray-900">Outstanding Questions ({questions.filter(q => !q.answered).length})</h4>
                      <Badge variant="outline">{questions.length}</Badge>
                    </div>
                    
                    {questions.length > 0 ? (
                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        {questions.map((question) => (
                          <Card key={question.id} className="p-3 border border-amber-200 bg-amber-50">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <Badge 
                                  variant={
                                    question.priority === 'high' ? 'destructive' : 
                                    question.priority === 'medium' ? 'default' : 'secondary'
                                  }
                                  className="text-xs"
                                >
                                  {question.priority}
                                </Badge>
                                {question.fieldName && (
                                  <Badge variant="outline" className="text-xs">
                                    {question.sectionName}
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center space-x-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => toggleQuestionAnswered(question.id)}
                                  className="h-6 w-6 p-0"
                                >
                                  {question.answered ? 
                                    <CheckCircle className="h-4 w-4 text-green-600" /> : 
                                    <Circle className="h-4 w-4 text-gray-400" />
                                  }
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