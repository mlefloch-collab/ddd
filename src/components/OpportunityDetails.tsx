import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form } from '@/components/ui/form';
import { OpportunityForm } from '@/components/OpportunityForm';
import { OpportunityScoring } from '@/components/OpportunityScoring';
import { MemoWizard } from '@/components/MemoWizard';
import { TasksAndRequests } from '@/components/TasksAndRequests';
import { SniffTestReview } from '@/components/SniffTestReview';
import { SniffTestWizard } from '@/components/SniffTestWizard';
import { InvestmentMemoWizard } from '@/components/InvestmentMemoWizard';
import { DeliverablesViewer } from '@/components/DeliverablesViewer';
import { DDQManagement } from '@/components/DDQManagement';
import { CommunicationCenter } from '@/components/CommunicationCenter';
import { FieldRenderer } from '@/components/ui/field-renderer';
import { CommentingSystem } from '@/components/CommentingSystem';
import { AIService } from '@/services/aiService';
import { InvestmentTargetSelector } from '@/components/ui/investment-target-selector';
import { getAISuggestedPrompts } from '@/utils/aiPrompts';
import { Opportunity, OpportunityFormData, VisibilityLevel } from '@/types/opportunity';
import { OPPORTUNITY_FIELDS, getFieldsBySection, OPPORTUNITY_SECTIONS } from '@/config/opportunityFields';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { exportToPDF, exportToWord } from '@/utils/documentExport';
import { 
  ArrowLeft,
  ArrowRight,
  Edit,
  Archive,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Info,
  Banknote,
  Building2,
  Clock,
  Shield,
  TrendingUp,
  TrendingDown,
  Target,
  Users,
  FileText,
  Calendar,
  DollarSign,
  AlertTriangle,
  Eye,
  Settings,
  Save,
  X,
  MessageSquare,
  MessageCircle,
  Plus,
  Wand2,
  Send,
  BarChart3,
  CheckCircle,
  CheckSquare,
  Sparkles,
  Upload,
  Download,
  MoreHorizontal,
  Activity,
  StickyNote,
  Search,
  FolderOpen,
  Calculator,
  Scale,
  Gavel,
  Contact,
  UserCheck,
  MapPin,
  Phone,
  Briefcase,
  PieChart,
  ShieldCheck,
  Globe,
  Crown,
  Zap,
  PiggyBank,
  Mail,
  Layers,
  FileCheck,
  Database,
  Megaphone,
  Reply,
  Share2
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

// Form schema for editing
const opportunitySchema = z.object({
  opportunityName: z.string().min(1, 'Opportunity name is required'),
  dealStatus: z.enum(['New', 'Pre-Screening', 'Sniff Test', 'Due Diligence', 'IC Review', 'Approved', 'Rejected']),
  assetClass: z.string().min(1, 'Asset class is required'),
  investmentSize: z.number().min(0, 'Investment size must be positive'),
}).passthrough();

// Mock data - replace with actual data fetching
const MOCK_OPPORTUNITY: Opportunity = {
  id: 'OP-2025-001',
  opportunityName: 'Nordic Healthcare Platform',
  fullLegalName: 'Nordic Healthcare Digital Solutions AB',
  opportunityOwner: 'sarah.johnson@firm.com',
  createdBy: 'john.doe@firm.com',
  createdOn: new Date('2025-01-15'),
  dealStatus: 'Due Diligence',
  assetClass: 'Private Equity',
  subAssetClass: 'Healthcare Technology',
  geography: [
    { region: 'Nordic Region', percentage: 60 },
    { region: 'DACH', percentage: 40 }
  ],
  sector: 'Healthcare',
  subSector: 'Digital Health',
  opportunityDescription: `<h2>Platform Overview</h2>
<p>Nordic Healthcare Platform represents a leading digital healthcare ecosystem serving over <strong>2M+ patients</strong> across Scandinavia with integrated telemedicine, electronic health records (EHR), and patient management solutions.</p>

<h3>Market Position</h3>
<ul>
<li><strong>Market Leadership</strong> in Sweden and Norway with 35% market share</li>
<li><strong>Expanding Presence</strong> in Denmark and Finland targeting 15% market penetration by 2026</li>
<li><strong>Strategic Partnerships</strong> with 150+ healthcare providers and 25 hospital networks</li>
</ul>

<h3>Technology Stack</h3>
<p>The platform leverages cutting-edge AI/ML capabilities for predictive analytics, automated diagnosis support, and personalized treatment recommendations, positioning it as a next-generation healthcare solution.</p>`,
  investmentType: 'Primary',
  investmentSize: 85000000,
  targetIRR: { min: 15, max: 20 },
  targetMOICRange: { min: 2.0, max: 2.5 },
  targetYieldRange: { min: 6, max: 8 },
  minMaxCommitment: { min: 10000000, max: 50000000 },
  gpInvestmentPercent: 2.5,
  carriedInterest: 20,
  hurdleRate: 8,
  fundTerm: 10,
  investingPeriod: 5,
  assetManager: 'Nordic Capital Partners',
  fundSize: 500000000,
  vintageYear: 2025,
  revenue: 45000000,
  ebitda: 12000000,
  growth: 35,
  fitScore: 94,
  riskProfile: 'Medium',
  investmentThesis: "Nordic Healthcare Platform represents a compelling investment opportunity at the intersection of healthcare digitization and demographic tailwinds across the Nordic region. The company has established itself as the leading digital health platform with 35% market share in Sweden and Norway, serving over 2 million patients and 500+ healthcare providers. The investment thesis centers on three key pillars: 1) Market Leadership in a fragmented but rapidly consolidating healthcare IT market, 2) Technology Differentiation through proprietary AI-powered diagnostic tools with 94% accuracy rates, and 3) Demographic and Regulatory Tailwinds including aging populations driving healthcare demand and supportive regulatory frameworks promoting digital health adoption. The platform's network effects create a defensible moat, with integration complexity and switching costs providing customer retention advantages. Management has a proven track record with previous successful exits totaling over €500M in aggregate value creation. The investment offers an attractive risk-adjusted return profile in a defensive healthcare sector with secular growth drivers.",
  swotAnalysis: `
    <div class="space-y-6">
      <h2 class="text-xl font-bold text-primary mb-4">SWOT Analysis</h2>
      
      <div class="grid grid-cols-2 gap-6">
        <!-- Strengths -->
        <div class="bg-green-50 p-4 rounded-lg border border-green-200">
          <h3 class="font-semibold text-green-800 mb-3 flex items-center">
            <div class="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-2">
              <span class="text-white text-sm font-bold">S</span>
            </div>
            Strengths
          </h3>
          <ul class="space-y-2 text-sm">
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
              <span>Market-leading AI diagnostic platform (94% accuracy)</span>
            </li>
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
              <span>Strong regulatory compliance across Nordic region</span>
            </li>
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
              <span>Proven management team with healthcare exits</span>
            </li>
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
              <span>Network effects with 500+ healthcare providers</span>
            </li>
          </ul>
        </div>

        <!-- Weaknesses -->
        <div class="bg-red-50 p-4 rounded-lg border border-red-200">
          <h3 class="font-semibold text-red-800 mb-3 flex items-center">
            <div class="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mr-2">
              <span class="text-white text-sm font-bold">W</span>
            </div>
            Weaknesses
          </h3>
          <ul class="space-y-2 text-sm">
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-red-500 rounded-full mt-1.5"></div>
              <span>Limited geographic presence outside Nordics</span>
            </li>
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-red-500 rounded-full mt-1.5"></div>
              <span>High customer concentration (top 5 = 45% revenue)</span>
            </li>
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-red-500 rounded-full mt-1.5"></div>
              <span>Technology infrastructure requires modernization</span>
            </li>
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-red-500 rounded-full mt-1.5"></div>
              <span>Dependency on key technical personnel</span>
            </li>
          </ul>
        </div>

        <!-- Opportunities -->
        <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h3 class="font-semibold text-blue-800 mb-3 flex items-center">
            <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-2">
              <span class="text-white text-sm font-bold">O</span>
            </div>
            Opportunities
          </h3>
          <ul class="space-y-2 text-sm">
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
              <span>Market consolidation through strategic acquisitions</span>
            </li>
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
              <span>EU expansion driven by digital health regulations</span>
            </li>
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
              <span>AI/ML advancements in predictive healthcare</span>
            </li>
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
              <span>Value-based care model adoption</span>
            </li>
          </ul>
        </div>

        <!-- Threats -->
        <div class="bg-amber-50 p-4 rounded-lg border border-amber-200">
          <h3 class="font-semibold text-amber-800 mb-3 flex items-center">
            <div class="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mr-2">
              <span class="text-white text-sm font-bold">T</span>
            </div>
            Threats
          </h3>
          <ul class="space-y-2 text-sm">
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-amber-500 rounded-full mt-1.5"></div>
              <span>Big Tech entry (Google Health, Amazon Healthcare)</span>
            </li>
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-amber-500 rounded-full mt-1.5"></div>
              <span>Regulatory changes affecting data privacy</span>
            </li>
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-amber-500 rounded-full mt-1.5"></div>
              <span>Economic downturn reducing healthcare IT spending</span>
            </li>
            <li class="flex items-start space-x-2">
              <div class="w-2 h-2 bg-amber-500 rounded-full mt-1.5"></div>
              <span>Cybersecurity threats in healthcare sector</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Strategic Implications -->
      <div class="bg-slate-50 p-4 rounded-lg border-l-4 border-purple-500">
        <h3 class="font-semibold text-slate-800 mb-3">Strategic Implications</h3>
        <div class="grid grid-cols-3 gap-4 text-sm">
          <div class="bg-white p-3 rounded border border-slate-200">
            <div class="font-medium text-green-700 mb-1">Leverage S+O</div>
            <div class="text-xs">Use AI leadership to drive EU expansion</div>
          </div>
          <div class="bg-white p-3 rounded border border-slate-200">
            <div class="font-medium text-blue-700 mb-1">Improve W+O</div>
            <div class="text-xs">Acquisitions to expand geography and reduce concentration</div>
          </div>
          <div class="bg-white p-3 rounded border border-slate-200">
            <div class="font-medium text-amber-700 mb-1">Defend S+T</div>
            <div class="text-xs">Strengthen cybersecurity and build competitive moats</div>
          </div>
        </div>
      </div>
    </div>
  `,
  receiveDate: new Date('2025-01-10'),
  expectedICDate: new Date('2025-03-15'),
  closingDate: new Date('2025-04-30'),
  keyPersonnel: `
    <div style="space-y: 6px;">
      <h3 style="color: #1f2937; font-weight: 700; font-size: 1.125rem; margin-bottom: 16px;">Executive Leadership Team</h3>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px;">
        
        <div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); padding: 16px; border-radius: 8px; color: white;">
          <div style="display: flex; align-items: center; margin-bottom: 8px;">
            <div style="width: 40px; height: 40px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 12px;">
              <span style="font-weight: 700;">AL</span>
            </div>
            <div>
              <div style="font-weight: 600;">Dr. Anna Lindqvist</div>
              <div style="font-size: 0.875rem; opacity: 0.9;">Chief Executive Officer</div>
            </div>
          </div>
          <div style="font-size: 0.875rem; line-height: 1.4;">Former McKinsey Partner and ex-VP Digital Health at Philips Healthcare. 15 years healthcare technology experience.</div>
        </div>
        
        <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 16px; border-radius: 8px; color: white;">
          <div style="display: flex; align-items: center; margin-bottom: 8px;">
            <div style="width: 40px; height: 40px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 12px;">
              <span style="font-weight: 700;">EJ</span>
            </div>
            <div>
              <div style="font-weight: 600;">Erik Johansson</div>
              <div style="font-size: 0.875rem; opacity: 0.9;">Chief Technology Officer</div>
            </div>
          </div>
          <div style="font-size: 0.875rem; line-height: 1.4;">Former Chief Architect at Spotify, led digital transformation at Karolinska Institute. MIT Computer Science PhD.</div>
        </div>
        
        <div style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); padding: 16px; border-radius: 8px; color: white;">
          <div style="display: flex; align-items: center; margin-bottom: 8px;">
            <div style="width: 40px; height: 40px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 12px;">
              <span style="font-weight: 700;">MS</span>
            </div>
            <div>
              <div style="font-weight: 600;">Maria Svensson</div>
              <div style="font-size: 0.875rem; opacity: 0.9;">Chief Financial Officer</div>
            </div>
          </div>
          <div style="font-size: 0.875rem; line-height: 1.4;">Former CFO at King Digital Entertainment, 20+ years finance experience in high-growth tech companies.</div>
        </div>
        
        <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 16px; border-radius: 8px; color: white;">
          <div style="display: flex; align-items: center; margin-bottom: 8px;">
            <div style="width: 40px; height: 40px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 12px;">
              <span style="font-weight: 700;">LN</span>
            </div>
            <div>
              <div style="font-weight: 600;">Dr. Lars Nielsen</div>
              <div style="font-size: 0.875rem; opacity: 0.9;">Chief Medical Officer</div>
            </div>
          </div>
          <div style="font-size: 0.875rem; line-height: 1.4;">Practicing physician and digital health pioneer, advisor to EU Digital Health Initiative.</div>
        </div>
      </div>
      
      <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0;">
        <h4 style="font-weight: 600; margin-bottom: 12px; color: #374151;">Team Statistics</h4>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">
          <div style="text-align: center;">
            <div style="font-size: 1.5rem; font-weight: 700; color: #3b82f6;">145</div>
            <div style="font-size: 0.875rem; color: #6b7280;">Total Team Size</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 1.5rem; font-weight: 700; color: #10b981;">25+</div>
            <div style="font-size: 0.875rem; color: #6b7280;">Years Avg Experience</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 1.5rem; font-weight: 700; color: #8b5cf6;">4</div>
            <div style="font-size: 0.875rem; color: #6b7280;">Previous Exits</div>
          </div>
        </div>
      </div>
    </div>
  `,
  teamSize: 145,
  trackRecord: `
    <div style="space-y: 6px;">
      <h3 style="color: #1f2937; font-weight: 700; font-size: 1.125rem; margin-bottom: 16px;">Management Track Record</h3>
      
      <div style="background: linear-gradient(135deg, #059669 0%, #047857 100%); padding: 20px; border-radius: 12px; color: white; margin-bottom: 20px;">
        <h4 style="font-weight: 600; margin-bottom: 16px; font-size: 1.1rem;">Portfolio Performance Overview</h4>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
          <div style="text-align: center;">
            <div style="font-size: 2rem; font-weight: 700;">3.2x</div>
            <div style="font-size: 0.875rem; opacity: 0.9;">Average MOIC</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 2rem; font-weight: 700;">28%</div>
            <div style="font-size: 0.875rem; opacity: 0.9;">Average IRR</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 2rem; font-weight: 700;">€1.2B+</div>
            <div style="font-size: 0.875rem; opacity: 0.9;">Total Value Created</div>
          </div>
        </div>
      </div>
      
      <h4 style="font-weight: 600; margin-bottom: 12px; color: #374151;">Previous Successful Exits</h4>
      
      <div style="display: grid; gap: 12px;">
        <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 16px;">
          <div style="display: flex; justify-between; align-items: start; margin-bottom: 8px;">
            <div>
              <div style="font-weight: 600; color: #166534;">MedTech Solutions (2019-2022)</div>
              <div style="font-size: 0.875rem; color: #16a34a; margin-top: 4px;">Digital diagnostics platform → Siemens Healthineers</div>
            </div>
            <div style="text-align: right;">
              <div style="font-weight: 700; color: #059669;">3.2x MOIC</div>
              <div style="font-size: 0.875rem; color: #16a34a;">28% IRR</div>
            </div>
          </div>
          <div style="background: #22c55e; height: 4px; border-radius: 2px; width: 85%;"></div>
        </div>
        
        <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 16px;">
          <div style="display: flex; justify-between; align-items: start; margin-bottom: 8px;">
            <div>
              <div style="font-weight: 600; color: #1e40af;">HealthCare Innovations (2017-2021)</div>
              <div style="font-size: 0.875rem; color: #2563eb; margin-top: 4px;">Telemedicine platform → Teladoc</div>
            </div>
            <div style="text-align: right;">
              <div style="font-weight: 700; color: #2563eb;">2.8x MOIC</div>
              <div style="font-size: 0.875rem; color: #3b82f6;">24% IRR</div>
            </div>
          </div>
          <div style="background: #3b82f6; height: 4px; border-radius: 2px; width: 75%;"></div>
        </div>
        
        <div style="background: #fef3c7; border: 1px solid #fcd34d; border-radius: 8px; padding: 16px;">
          <div style="display: flex; justify-between; align-items: start; margin-bottom: 8px;">
            <div>
              <div style="font-weight: 600; color: #92400e;">Nordic Pharma Tech (2015-2020)</div>
              <div style="font-size: 0.875rem; color: #d97706; margin-top: 4px;">Drug discovery platform → Roche</div>
            </div>
            <div style="text-align: right;">
              <div style="font-weight: 700; color: #d97706;">4.1x MOIC</div>
              <div style="font-size: 0.875rem; color: #f59e0b;">32% IRR</div>
            </div>
          </div>
          <div style="background: #f59e0b; height: 4px; border-radius: 2px; width: 95%;"></div>
        </div>
      </div>
      
      <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0; margin-top: 16px;">
        <h4 style="font-weight: 600; margin-bottom: 8px; color: #374151;">Key Achievements & Expertise</h4>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
          <div style="display: flex; align-items: start; gap: 8px;">
            <div style="width: 6px; height: 6px; background: #10b981; border-radius: 50%; margin-top: 6px;"></div>
            <span style="font-size: 0.875rem;">Led 5 successful healthcare technology exits</span>
          </div>
          <div style="display: flex; align-items: start; gap: 8px;">
            <div style="width: 6px; height: 6px; background: #10b981; border-radius: 50%; margin-top: 6px;"></div>
            <span style="font-size: 0.875rem;">Strong regulatory compliance expertise</span>
          </div>
          <div style="display: flex; align-items: start; gap: 8px;">
            <div style="width: 6px; height: 6px; background: #10b981; border-radius: 50%; margin-top: 6px;"></div>
            <span style="font-size: 0.875rem;">Scalable technology platform development</span>
          </div>
          <div style="display: flex; align-items: start; gap: 8px;">
            <div style="width: 6px; height: 6px; background: #10b981; border-radius: 50%; margin-top: 6px;"></div>
            <span style="font-size: 0.875rem;">Nordic market specialization</span>
          </div>
        </div>
      </div>
    </div>
  `,
  documentationStatus: 'Mostly Complete',
  dueDiligenceReport: true,
  legalReview: false,
  complianceCheck: true,
  icMeetingScheduled: true,
  icMeetingDate: new Date('2025-03-15'),
  
  // Additional Financial Fields
  netIncome: 8500000,
  cashFlow: 15200000,
  debtToEquity: 0.25,
  returnOnEquity: 18.5,
  grossMargin: 72,
  netMargin: 19,
  workingCapital: 12000000,
  burnRate: 2800000,
  runway: 18,
  
  // Additional Investment Terms
  managementFee: 2.0,
  performanceFee: 20,
  distributionPolicy: `<h3>Distribution Policy</h3>
<p>The fund follows a <strong>modified waterfall structure</strong> with European-style carry distribution:</p>
<ul>
<li><strong>Priority Return:</strong> 8% preferred return to LPs</li>
<li><strong>Catch-up:</strong> Next 12.5% to GP until 20% carry achieved</li>
<li><strong>Carried Interest:</strong> 80/20 split thereafter</li>
<li><strong>Distribution Frequency:</strong> Quarterly distributions subject to available cash</li>
<li><strong>Reinvestment:</strong> Up to 25% of distributions may be reinvested during investment period</li>
</ul>`,
  liquidityTerms: [
    {
      id: '1',
      type: 'redemption',
      frequency: 'quarterly',
      noticePeriod: 90,
      noticePeriodUnit: 'days',
      fees: 1.0,
      enabled: true
    },
    {
      id: '2',
      type: 'secondary_sale',
      frequency: 'annually',
      noticePeriod: 180,
      noticePeriodUnit: 'days',
      fees: 2.0,
      enabled: true
    }
  ],
  lockupPeriod: [
    {
      id: '1',
      type: 'hard_lockup',
      duration: 3,
      durationUnit: 'years',
      startDate: 'first_close',
      enabled: true
    },
    {
      id: '2',
      type: 'soft_lockup',
      duration: 2,
      durationUnit: 'years',
      startDate: 'custom',
      enabled: true
    }
  ],
  exitStrategy: `<h2>Exit Strategy</h2>
<p>Multi-path exit strategy leveraging platform's strategic value and market consolidation trends:</p>

<h3>Primary Exit Routes (Years 4-6)</h3>
<ol>
<li><strong>Strategic Acquisition (Probability: 60%)</strong>
   <ul>
   <li>Target acquirers: Philips Healthcare, Siemens Healthineers, Epic Systems</li>
   <li>Rationale: Platform complements existing healthcare IT suites</li>
   <li>Expected valuation: 12-15x revenue multiple</li>
   </ul>
</li>
<li><strong>IPO (Probability: 25%)</strong>
   <ul>
   <li>Target: NASDAQ listing with €500M+ market cap</li>
   <li>Benchmark: Veeva Systems, Teladoc Health trading multiples</li>
   <li>Prerequisites: €75M+ ARR, 30%+ growth rate</li>
   </ul>
</li>
<li><strong>Private Equity Sale (Probability: 15%)</strong>
   <ul>
   <li>Secondary buyout to larger PE firm or sovereign wealth fund</li>
   <li>Continuation vehicle for further growth and expansion</li>
   </ul>
</li>
</ol>

<h3>Value Creation Drivers</h3>
<ul>
<li><strong>Market Expansion:</strong> Geographic expansion to DACH region</li>
<li><strong>Product Innovation:</strong> AI/ML capabilities and predictive analytics</li>
<li><strong>M&A Strategy:</strong> Roll-up of complementary healthtech companies</li>
</ul>`,
  investmentHorizon: 5,
  
  // Additional Analysis Fields
  esgScore: 85,
  marketPosition: 'Leader',
  competitiveAdvantage: `<h2>Competitive Advantages</h2>

<h3>1. Technology Moat</h3>
<ul>
<li><strong>Proprietary AI Engine:</strong> 7 years of R&D investment in machine learning algorithms</li>
<li><strong>Data Network Effects:</strong> 2M+ patient interactions create training data competitive advantage</li>
<li><strong>Integration Capabilities:</strong> 200+ healthcare system integrations vs. 50 for nearest competitor</li>
</ul>

<h3>2. Regulatory & Compliance Leadership</h3>
<ul>
<li><strong>CE-MDR Certification:</strong> First platform to achieve full compliance with new EU medical device regulations</li>
<li><strong>GDPR Excellence:</strong> Privacy-by-design architecture with zero data breaches</li>
<li><strong>Clinical Evidence:</strong> 15 peer-reviewed studies demonstrating clinical efficacy</li>
</ul>

<h3>3. Market Position & Brand</h3>
<ul>
<li><strong>Provider Relationships:</strong> Exclusive partnerships with 3 of top 5 Nordic hospital networks</li>
<li><strong>Patient Trust:</strong> 94% patient satisfaction score, 85% physician recommendation rate</li>
<li><strong>Switching Costs:</strong> Average implementation takes 18 months, creating high barriers to exit</li>
</ul>`,
  marketSize: 2800000000,
  marketGrowthRate: 12.5,
  
  // Additional Manager Fields
  firmAUM: 2500000000,
  yearsInBusiness: 15,
  numberOfFunds: 4,
  investmentTeamSize: 12,
  keyPersonRisk: 'Low',
  
  // Additional Timeline Fields
  firstClose: new Date('2025-02-15'),
  finalClose: new Date('2025-06-30'),
  subscriptionDeadline: new Date('2025-04-15'),
  capitalCallSchedule: '6-24 months',
  
  // Source & Metadata
  source: 'Client',
  referralSource: 'Blackstone Healthcare Partners - Marcus Thompson, Managing Director',
  confidentialityLevel: 'Confidential',
  tags: ['healthcare', 'nordic', 'digital-health', 'platform', 'ai-powered', 'telemedicine'],
  notes: `<h3>Internal Notes & Key Observations</h3>
<ul>
<li><strong>Strategic Priority:</strong> Highest priority opportunity in Q1 2025 pipeline</li>
<li><strong>Management Quality:</strong> Exceptional leadership team with complementary skills and proven execution</li>
<li><strong>Market Timing:</strong> Perfect timing with regulatory tailwinds and post-COVID digital adoption</li>
<li><strong>Competitive Positioning:</strong> Clear market leader with defensible moats</li>
<li><strong>Risk Mitigation:</strong> Diversified revenue streams and strong balance sheet</li>
<li><strong>Next Steps:</strong> Schedule management presentation and site visit to Stockholm HQ</li>
</ul>`,
  
  // Comments system (new addition)
  comments: [
    {
      id: '1',
      author: 'Sarah Johnson',
      content: 'Exceptional opportunity - management team presentation was outstanding. Strong conviction on this investment.',
      timestamp: new Date('2025-01-20T10:30:00'),
      section: 'general'
    },
    {
      id: '2', 
      author: 'Michael Chen',
      content: 'Technology stack review completed. AI capabilities are genuinely differentiated vs competitors.',
      timestamp: new Date('2025-01-22T14:15:00'),
      section: 'due_diligence'
    },
    {
      id: '3',
      author: 'Lisa Anderson',
      content: 'Legal review in progress. Some concerns around data privacy regulations in new markets.',
      timestamp: new Date('2025-01-23T09:45:00'),
      section: 'legal'
    }
  ],
  
  // Priority field (L0)
  priority: 'High'
};

export const OpportunityDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState<'view' | 'edit'>('view');
  const [visibilityLevel, setVisibilityLevel] = useState<VisibilityLevel>('L2');
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [showAIDialog, setShowAIDialog] = useState(false);
  const [aiField, setAIField] = useState<string>('');
  const [aiPrompt, setAIPrompt] = useState('');
  const [newComment, setNewComment] = useState('');
  const [showMemoWizard, setShowMemoWizard] = useState(false);
  const [showTasksAndRequests, setShowTasksAndRequests] = useState(false);
  const [showSniffTest, setShowSniffTest] = useState(false);
  const [showDDQ, setShowDDQ] = useState(false);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [showTemplateDialog, setShowTemplateDialog] = useState(false);
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [memoStatus, setMemoStatus] = useState<'none' | 'draft' | 'review' | 'approved' | 'final'>('draft');
  const [activeTab, setActiveTab] = useState<'information' | 'activity'>('information');
  const [activitySidebarCollapsed, setActivitySidebarCollapsed] = useState(false);
  const [activeActivityTab, setActiveActivityTab] = useState('deliverables');

  // Handle navigation from To-Do button
  useEffect(() => {
    const state = location.state as any;
    if (state?.activeTab === 'activity' && state?.activeActivityTab === 'todo') {
      setActiveTab('activity');
      setActiveActivityTab('todo');
      
      // Clear the navigation state to prevent issues on refresh
      navigate(location.pathname, { replace: true });
    }
  }, [location.state, navigate, location.pathname]);

  // Listen for custom navigation events from sidebar
  useEffect(() => {
    const handleNavigateToTodo = () => {
      setActiveTab('activity');
      setActiveActivityTab('todo');
    };

    window.addEventListener('navigateToTodo', handleNavigateToTodo);
    return () => window.removeEventListener('navigateToTodo', handleNavigateToTodo);
  }, []);
  const [generatedMemos, setGeneratedMemos] = useState<Array<{
    id: string;
    title: string;
    status: 'draft' | 'review' | 'approved' | 'final';
    createdAt: Date;
    version: number;
  }>>([
    {
      id: 'memo-001',
      title: 'Nordic Healthcare Platform - Investment Memo v1.0',
      status: 'draft',
      createdAt: new Date('2025-01-20T14:30:00'),
      version: 1
    }
  ]);
  const [selectedInvestmentTargets, setSelectedInvestmentTargets] = useState<string[]>(['IT-2025-004']);
  const [activeDialog, setActiveDialog] = useState<string | null>(null);
  const [sniffTestWizardOpen, setSniffTestWizardOpen] = useState(false);
  const [investmentMemoWizardOpen, setInvestmentMemoWizardOpen] = useState(false);
  const [deliverablesViewerOpen, setDeliverablesViewerOpen] = useState(false);
  const [selectedDeliverable, setSelectedDeliverable] = useState<any>(null);

  // Handler functions for deliverables
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      // Here you would typically upload the file to your storage service
      toast.success(`File "${file.name}" uploaded successfully`);
      setShowUploadDialog(false);
    }
  };

  const handleGenerateDeliverable = () => {
    if (!selectedTemplate) {
      toast.error('Please select a template');
      return;
    }
    // Here you would generate the deliverable based on the selected template
    toast.success(`Generating ${selectedTemplate} deliverable...`);
    setShowGenerateDialog(false);
    setSelectedTemplate('');
  };

  const handleMemoGenerated = (memo: any) => {
    const newMemo = {
      id: `memo-${Date.now()}`,
      title: `${opportunityData.opportunityName} - Investment Memo v${generatedMemos.length + 1}.0`,
      status: 'draft' as const,
      createdAt: new Date(),
      version: generatedMemos.length + 1
    };
    setGeneratedMemos(prev => [...prev, newMemo]);
    setMemoStatus('draft');
    setShowMemoWizard(false);
    toast.success("Investment memo generated successfully!");
  };
  // Mock opportunities data - in a real app, this would come from an API
  const MOCK_OPPORTUNITIES: Opportunity[] = [
    {
      id: 'OP-2025-001',
      opportunityName: 'Nordic Healthcare Platform',
      fullLegalName: 'Nordic Healthcare Digital Solutions AB',
      opportunityOwner: 'sarah.johnson@firm.com',
      createdBy: 'john.doe@firm.com',
      createdOn: new Date('2024-12-10'),
      receiveDate: new Date('2024-12-15'),
      expectedICDate: new Date('2025-02-15'),
      dealStatus: 'Due Diligence',
      assetClass: 'Private Equity',
      geography: [
        { region: 'Nordic Region', percentage: 60 },
        { region: 'DACH', percentage: 40 }
      ],
      sector: 'Healthcare',
      subSector: 'Digital Health',
      opportunityDescription: `<h2>Company Overview</h2>
<p>Nordic Healthcare Platform is a leading digital healthcare ecosystem serving over <strong>2M+ patients</strong> across Scandinavia with integrated telemedicine, electronic health records (EHR), and patient management solutions.</p>`,
      assetManager: 'Nordic Ventures',
      vintageYear: 2024,
      investmentType: 'Growth Equity',
      investmentSize: 45000000,
      targetIRR: { min: 18, max: 25 },
      targetHoldingPeriod: { min: 4, max: 7 },
      fitScore: 94,
      riskProfile: 'Medium',
      investmentThesis: "Leading digital health platform with strong market position.",
      swotAnalysis: '',
      tags: ['1', '2', '7'],
      investmentTargets: ['IT-2025-001', 'IT-2025-004', 'IT-2025-005'],
      investmentTeam: ['sarah.johnson@firm.com', 'michael.chen@firm.com', 'david.kim@firm.com'],
      priority: 'High',
      source: 'Manual Entry'
    },
    {
      id: 'OP-2025-002',
      opportunityName: 'MedTech Solutions',
      fullLegalName: 'MedTech Solutions Europe Ltd.',
      opportunityOwner: 'michael.chen@firm.com',
      createdBy: 'michael.chen@firm.com',
      createdOn: new Date('2024-11-15'),
      receiveDate: new Date('2024-11-20'),
      expectedICDate: new Date('2025-01-30'),
      dealStatus: 'IC Review',
      assetClass: 'Private Equity',
      geography: [
        { region: 'Europe', percentage: 80 },
        { region: 'North America', percentage: 20 }
      ],
      sector: 'Healthcare',
      subSector: 'Healthcare Services',
      opportunityDescription: `<h2>Company Overview</h2>
<p>MedTech Solutions is a leading medical technology company specializing in innovative healthcare devices and digital health solutions across Europe.</p>`,
      assetManager: 'EQT Partners',
      vintageYear: 2024,
      investmentType: 'Private Equity',
      investmentSize: 75000000,
      targetIRR: { min: 12, max: 18 },
      targetHoldingPeriod: { min: 4, max: 6 },
      fitScore: 92,
      riskProfile: 'Medium',
      investmentThesis: 'Strong healthcare services platform with expansion opportunities.',
      swotAnalysis: '',
      tags: ['4', '8'],
      investmentTargets: ['IT-2025-002'],
      priority: 'High',
      source: 'Referral'
    },
    {
      id: 'OP-2025-003',
      opportunityName: 'InfraCorp Asia',
      fullLegalName: 'InfraCorp Asia Pte Ltd.',
      opportunityOwner: 'lisa.wang@firm.com',
      createdBy: 'lisa.wang@firm.com',
      createdOn: new Date('2024-11-25'),
      receiveDate: new Date('2024-12-01'),
      expectedICDate: new Date('2025-03-15'),
      dealStatus: 'Sniff Test',
      assetClass: 'Infrastructure',
      geography: [
        { region: 'Asia-Pacific', percentage: 100 }
      ],
      sector: 'Infrastructure',
      subSector: 'Transportation',
      opportunityDescription: `<h2>Company Overview</h2>
<p>InfraCorp Asia is a leading infrastructure development company focused on transportation and logistics projects across Asia-Pacific.</p>`,
      assetManager: 'Macquarie Infrastructure',
      vintageYear: 2024,
      investmentType: 'Infrastructure Debt',
      investmentSize: 25000000,
      targetIRR: { min: 8, max: 12 },
      targetHoldingPeriod: { min: 7, max: 10 },
      fitScore: 78,
      riskProfile: 'Low',
      investmentThesis: 'Defensive infrastructure debt with stable returns.',
      swotAnalysis: '',
      tags: ['5', '9'],
      investmentTargets: ['IT-2025-003'],
      priority: 'Medium',
      source: 'AI Sourced'
    },
    {
      id: 'OP-2025-004',
      opportunityName: 'Global Manufacturing Corp',
      fullLegalName: 'Global Manufacturing Corp Ltd.',
      opportunityOwner: 'david.kim@firm.com',
      createdBy: 'david.kim@firm.com',
      createdOn: new Date('2024-12-05'),
      receiveDate: new Date('2024-12-08'),
      expectedICDate: new Date('2025-02-20'),
      dealStatus: 'IC Review',
      assetClass: 'Private Equity',
      geography: [
        { region: 'Europe', percentage: 60 },
        { region: 'North America', percentage: 40 }
      ],
      sector: 'Technology',
      subSector: 'Industrial Automation',
      opportunityDescription: `<h2>Company Overview</h2>
<p>Global Manufacturing Corp is a leading industrial automation and robotics company serving clients across EMEA markets.</p>`,
      assetManager: 'Apax Partners',
      vintageYear: 2024,
      investmentType: 'Private Equity',
      investmentSize: 275000000,
      targetIRR: { min: 20, max: 25 },
      targetHoldingPeriod: { min: 4, max: 6 },
      fitScore: 82,
      riskProfile: 'Medium',
      investmentThesis: 'Market-leading industrial automation platform with strong growth prospects.',
      swotAnalysis: '',
      tags: ['1', '3'],
      investmentTargets: ['IT-2025-001'],
      priority: 'High',
      source: 'Web Scraping'
    },
    {
      id: 'OP-2025-005',
      opportunityName: 'FinTech Innovations Ltd',
      fullLegalName: 'FinTech Innovations Ltd.',
      opportunityOwner: 'emma.rodriguez@firm.com',
      createdBy: 'emma.rodriguez@firm.com',
      createdOn: new Date('2024-12-01'),
      receiveDate: new Date('2024-12-03'),
      expectedICDate: new Date('2025-04-10'),
      dealStatus: 'Due Diligence',
      assetClass: 'Venture Capital',
      geography: [
        { region: 'North America', percentage: 70 },
        { region: 'Europe', percentage: 30 }
      ],
      sector: 'FinTech',
      subSector: 'Payments',
      opportunityDescription: `<h2>Company Overview</h2>
<p>FinTech Innovations Ltd is a financial technology company specializing in embedded finance solutions for emerging markets.</p>`,
      assetManager: 'Andreessen Horowitz',
      vintageYear: 2024,
      investmentType: 'Growth Equity',
      investmentSize: 45000000,
      targetIRR: { min: 25, max: 35 },
      targetHoldingPeriod: { min: 3, max: 5 },
      fitScore: 96,
      riskProfile: 'Medium',
      investmentThesis: 'High-growth fintech company with innovative embedded finance platform.',
      swotAnalysis: '',
      tags: ['6', '10'],
      investmentTargets: ['IT-2025-004'],
      priority: 'High',
      source: 'AI Sourced'
    }
  ];

  // Find the opportunity by ID or show not found
  const opportunityData = MOCK_OPPORTUNITIES.find(opp => opp.id === id);
  
  if (!opportunityData) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Opportunity Not Found</h1>
          <p className="text-muted-foreground mb-4">The opportunity with ID "{id}" could not be found.</p>
          <Button onClick={() => navigate('/opportunities')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Opportunities
          </Button>
        </div>
      </div>
    );
  }

  const form = useForm({
    resolver: zodResolver(opportunitySchema),
    defaultValues: opportunityData,
  });

  const toggleSectionExpansion = (section: string) => {
    setExpandedSection(prev => prev === section ? null : section);
  };

  const getFitScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  const handleSave = async (data: any) => {
    console.log('Saving opportunity:', data);
    setMode('view');
    // Here you would typically call an API to update the opportunity
  };

  const handleEditOpportunity = async (data: OpportunityFormData) => {
    console.log('Updating opportunity:', data);
    setShowEditDialog(false);
    // Here you would typically call an API to update the opportunity
  };


  const handleAIPopulate = async () => {
    if (!aiPrompt.trim()) return;
    
    try {
      console.log('Generating AI content for:', aiField, 'with prompt:', aiPrompt);
      
      const aiContent = await AIService.populateField({
        fieldName: aiField,
        opportunityData: form.getValues(),
        existingContent: aiPrompt
      });

      if (aiField === 'comment') {
        setNewComment(aiContent);
      } else {
        // Update the form field with AI generated content
        form.setValue(aiField as any, aiContent);
      }
      
      setShowAIDialog(false);
      setAIPrompt('');
    } catch (error) {
      console.error('AI generation failed:', error);
      alert('AI generation failed: ' + (error as Error).message);
    }
  };

  // Get fields based on visibility level
  const getVisibleFields = () => {
    return OPPORTUNITY_FIELDS.filter(field => {
      const levelOrder = { 'L0': 0, 'L1': 1, 'L2': 2 };
      return levelOrder[field.visibilityLevel] <= levelOrder[visibilityLevel];
    });
  };

  const formatCurrency = (amount: number | undefined) => {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatGeography = (geography: Array<{ region: string; percentage: number }>) => {
    return geography
      .map(g => `${g.region} (${g.percentage}%)`)
      .join(', ');
  };

  // Strategic fit assessment functions
  const getStrategicFitAssessment = (targetId: string): string => {
    const assessments: Record<string, string> = {
      'IT-2025-001': 'Strong alignment with European Growth Equity strategy. The Nordic Healthcare Platform represents an ideal fit with our thesis of investing in market-leading digital transformation companies in the European healthcare sector. High growth potential (35% revenue growth), strong market position (35% market share), and expansion opportunities align perfectly with our 15-20% IRR target and growth equity mandate.',
      'IT-2025-004': 'Excellent strategic fit for Infrastructure Transformation theme. This digital healthcare infrastructure investment aligns with our focus on essential digital services with predictable revenue streams. The platform serves critical healthcare infrastructure with high switching costs and network effects, matching our infrastructure investment criteria and target returns.',
      'IT-2025-005': 'Perfect match for Healthcare Innovation Fund focus. Nordic Healthcare Platform exemplifies our investment thesis in healthcare technology companies driving digital transformation. Strong AI/ML capabilities, proven management team, and clear value creation opportunities align with our healthcare innovation mandate and return expectations.',
      'default': 'Please select an investment target to assess strategic fit with this opportunity.'
    };
    return assessments[targetId] || assessments['default'];
  };

  const getQualitativeRating = (targetId: string): string => {
    const ratings: Record<string, string> = {
      'IT-2025-001': 'Excellent',
      'IT-2025-004': 'Very Good', 
      'IT-2025-005': 'Excellent',
      'default': 'TBD'
    };
    return ratings[targetId] || ratings['default'];
  };

  const getQualitativeRatingColor = (targetId: string): string => {
    const rating = getQualitativeRating(targetId);
    switch (rating) {
      case 'Excellent': return 'text-green-700 bg-green-50';
      case 'Very Good': return 'text-blue-700 bg-blue-50';
      case 'Good': return 'text-yellow-700 bg-yellow-50';
      case 'Poor': return 'text-red-700 bg-red-50';
      default: return 'text-gray-700 bg-gray-50';
    }
  };

  const updateStrategicFitAssessment = (targetIds: string[]) => {
    setSelectedInvestmentTargets(targetIds);
    // In a real implementation, this could trigger API calls to update the assessment
  };

  const MetricCard = ({ title, value, subtitle, trend, icon: Icon, tooltip, visibilityLevel }: {
    title: string;
    value: string | number;
    subtitle?: string;
    trend?: 'up' | 'down' | 'neutral';
    icon: any;
    tooltip?: string;
    visibilityLevel: 'L0' | 'L1' | 'L2';
  }) => {
    // Check if card should be visible based on current visibility level
    const levelOrder = { 'L0': 0, 'L1': 1, 'L2': 2 };
    const shouldShow = levelOrder[visibilityLevel] <= levelOrder[visibilityLevel];
    
    if (!shouldShow) return null;
    
    
    return (
      <Card className="p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${
              trend === 'up' ? 'bg-green-100 text-green-600' :
              trend === 'down' ? 'bg-red-100 text-red-600' :
              'bg-blue-100 text-blue-600'
            }`}>
              <Icon className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-sm font-medium text-muted-foreground">{title}</span>
                {tooltip && (
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-3 w-3 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">{tooltip}</p>
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
              <div className="text-xl font-bold">{value}</div>
              {subtitle && <div className="text-xs text-muted-foreground">{subtitle}</div>}
            </div>
          </div>
          <Badge 
            variant="outline" 
            className={`text-xs ${
              visibilityLevel === 'L0' ? 'bg-green-50 text-green-700 border-green-200' :
              visibilityLevel === 'L1' ? 'bg-blue-50 text-blue-700 border-blue-200' :
              'bg-purple-50 text-purple-700 border-purple-200'
            }`}
          >
            {visibilityLevel}
          </Badge>
        </div>
      </Card>
    );
  };

  const SectionHeader = ({ title, subtitle, isExpanded, onToggle, count, hasVisibleFields, icon: Icon }: {
    title: string;
    subtitle?: string;
    isExpanded: boolean;
    onToggle: () => void;
    count?: number;
    hasVisibleFields: boolean;
    icon?: React.ComponentType<any>;
  }) => {
    if (!hasVisibleFields) return null;
    
    return (
      <div 
        className="flex items-center justify-between p-4 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted/70 transition-colors relative z-0"
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
      >
        <div>
          <div className="flex items-center space-x-3">
            {Icon && <Icon className="h-5 w-5 text-muted-foreground" />}
            <h3 className="text-lg font-semibold">{title}</h3>
            {count && <Badge variant="secondary">{count} fields</Badge>}
          </div>
          {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
        </div>
        {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
      </div>
    );
  };

  // Helper function to get icons for sections
  const getSectionIcon = (sectionName: string) => {
    switch (sectionName.toLowerCase()) {
      case 'team & contacts':
      case 'team':
        return Users;
      case 'legal and compliance':
        return Scale;
      case 'investment details':
        return Banknote;
      case 'contact information':
        return Phone;
      case 'additional information':
        return FileText;
      case 'geography':
        return Globe;
      case 'fund structure':
        return Building2;
      case 'asset manager':
        return UserCheck;
      case 'analysis & scoring':
        return TrendingUp;
      case 'timeline & process':
        return Clock;
      case 'financials':
        return Calculator;
      case 'general information':
        return FileText;
      case 'investment terms':
        return Target;
      case 'deal documentation':
        return FileCheck;
      case 'documentation & checklist':
        return CheckSquare;
      case 'source & metadata':
        return Database;
      default:
        return Info;
    }
  };

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/opportunities')}
              className="p-2"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold mb-2">{opportunityData.opportunityName}</h1>
              <div className="flex items-center space-x-4">
                <Badge className="bg-blue-100 text-blue-800">{opportunityData.dealStatus}</Badge>
                <Badge variant="outline">{opportunityData.assetClass}</Badge>
                <Badge variant="outline">{opportunityData.source}</Badge>
                <Badge variant="outline">Created: {format(opportunityData.createdOn, 'dd/MM/yyyy, HH:mm')}</Badge>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">

            {/* Memo Status Indicator */}
            {/* Information and Activity Tabs */}
            <div className="flex-1 max-w-md">
              <div className="flex bg-gray-100 p-1 rounded-lg border">
                <button 
                  className={cn(
                    "flex-1 px-6 py-3 text-base font-semibold rounded-md transition-all",
                    activeTab === "information" 
                      ? "bg-white text-black shadow-md border" 
                      : "text-black hover:bg-gray-50"
                  )}
                  onClick={() => setActiveTab("information")}
                >
                  Information
                </button>
                <button 
                  className={cn(
                    "flex-1 px-6 py-3 text-base font-semibold rounded-md transition-all",
                    activeTab === "activity" 
                      ? "bg-white text-black shadow-md border" 
                      : "text-black hover:bg-gray-50"
                  )}
                  onClick={() => setActiveTab("activity")}
                >
                  Activity
                </button>
              </div>
            </div>

            {/* Actions Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Settings className="h-4 w-4 mr-2" />
                  Actions
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={() => setShowMemoWizard(true)}>
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Investment Memo
                </DropdownMenuItem>
                {generatedMemos.length > 0 && (
                  <DropdownMenuItem onClick={() => {
                    // View latest memo
                    toast.success("Opening latest memo...");
                  }}>
                    <Eye className="h-4 w-4 mr-2" />
                    View Latest Memo
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setShowSniffTest(true)}>
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Sniff Test Report
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setShowDDQ(true)}>
                  <FileText className="h-4 w-4 mr-2" />
                  Due Diligence Questionnaire
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setShowTasksAndRequests(true)}>
                  <CheckSquare className="h-4 w-4 mr-2" />
                  Tasks & Requests
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setShowEditDialog(true)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Opportunity
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setMode('edit')}>
                  <Settings className="h-4 w-4 mr-2" />
                  Quick Edit
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Archive className="h-4 w-4 mr-2" />
                  Archive Opportunity
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {mode !== 'view' && (
              <>
                <Button onClick={() => handleSave(form.getValues())}>
                  <Save className="h-4 w-4 mr-2" />
                  Save
                </Button>
                <Button variant="outline" onClick={() => setMode('view')}>
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "information" && (
          <div className="space-y-6 mt-6">
            {/* Visibility Level Filter */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Eye className="h-4 w-4 text-muted-foreground" />
                <Label htmlFor="visibility-level" className="text-sm text-muted-foreground">
                  Detail Level:
                </Label>
                <Select value={visibilityLevel} onValueChange={(value: VisibilityLevel) => setVisibilityLevel(value)}>
                  <SelectTrigger id="visibility-level" className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="L0">L0 Basic</SelectItem>
                    <SelectItem value="L1">L1 Standard</SelectItem>
                    <SelectItem value="L2">L2 Detailed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Key Metrics Overview */}
            <div className="space-y-4">
          <h2 className="text-xl font-semibold">Key Investment Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Investment Size"
              value={formatCurrency(opportunityData.investmentSize)}
              subtitle="Available allocation"
              icon={Banknote}
              trend="neutral"
              tooltip="Total available allocation amount for this opportunity"
              visibilityLevel="L0"
            />
            <MetricCard
              title="Target Return"
              value={opportunityData.targetIRR ? `${opportunityData.targetIRR.min}-${opportunityData.targetIRR.max}%` : 'TBD'}
              subtitle="IRR projection"
              icon={TrendingUp}
              trend="up"
              tooltip="Expected internal rate of return based on fund projections"
              visibilityLevel="L0"
            />
            <MetricCard
              title="Investment Type"
              value={opportunityData.investmentType || 'TBD'}
              subtitle="Deal structure"
              icon={Shield}
              trend="neutral"
              tooltip="Type of investment structure (Co-investment, Fund, Direct)"
              visibilityLevel="L0"
            />
            <MetricCard
              title="Investment Period"
              value={opportunityData.investingPeriod ? `${opportunityData.investingPeriod} years` : 'TBD'}
              subtitle="Investment period"
              icon={Clock}
              trend="neutral"
              tooltip="Active investment period for deploying capital"
              visibilityLevel="L0"
            />
          </div>
        </div>

        {/* Strategic Fit Section - L1 Level */}
        {(visibilityLevel === 'L1' || visibilityLevel === 'L2') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="text-xl font-semibold">Strategic Fit Assessment</h2>
                  <Badge 
                    variant="outline" 
                    className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                  >
                    L1
                  </Badge>
                </div>
                <p className="text-muted-foreground">Alignment with investment target criteria and portfolio strategy</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Investment Target */}
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle className="text-lg">Investment Target <span className="text-red-500">*</span></CardTitle>
                </CardHeader>
              <CardContent>
                <InvestmentTargetSelector
                  value={selectedInvestmentTargets}
                  onChange={setSelectedInvestmentTargets}
                  placeholder="Select investment targets..."
                />
              </CardContent>
            </Card>

            {/* Strategic Fit Assessment */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">Fit Assessment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Fit Description */}
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm leading-relaxed">
                    {selectedInvestmentTargets.length > 0 
                      ? getStrategicFitAssessment(selectedInvestmentTargets[0])
                      : "Please select at least one investment target to see the strategic fit assessment."
                    }
                  </p>
                </div>

                {/* Qualitative Rating */}
                <div className="flex items-center justify-between">
                  <Label className="font-medium">Qualitative Rating:</Label>
                  <Badge 
                    variant="secondary" 
                    className={cn(
                      "text-sm font-medium",
                      selectedInvestmentTargets.length > 0 && getQualitativeRating(selectedInvestmentTargets[0]) === "Excellent" && "bg-green-100 text-green-800",
                      selectedInvestmentTargets.length > 0 && getQualitativeRating(selectedInvestmentTargets[0]) === "Very Good" && "bg-blue-100 text-blue-800",
                      selectedInvestmentTargets.length > 0 && getQualitativeRating(selectedInvestmentTargets[0]) === "Good" && "bg-amber-100 text-amber-800"
                    )}
                  >
                    {selectedInvestmentTargets.length > 0 
                      ? getQualitativeRating(selectedInvestmentTargets[0])
                      : "Not Available"
                    }
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        )}

        {/* Content Sections */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSave)} className="space-y-6">
            {/* Overview Section */}
            <div className="space-y-4">
              <SectionHeader
                title="Opportunity Overview"
                subtitle="Core investment details and thesis"
                isExpanded={expandedSection === 'overview'}
                onToggle={() => toggleSectionExpansion('overview')}
                count={6}
                hasVisibleFields={true}
                icon={Briefcase}
              />
              
              <Collapsible open={expandedSection === 'overview'}>
                <CollapsibleContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* L0 fields */}
                    <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <Label className="text-sm font-medium text-muted-foreground">Asset Manager</Label>
                          <div className="flex items-center space-x-2 mt-1">
                            <Building2 className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{opportunityData.assetManager}</span>
                          </div>
                        </div>
                        <Badge 
                          variant="outline" 
                          className="text-xs bg-green-50 text-green-700 border-green-200"
                        >
                          L0
                        </Badge>
                      </div>
                    </Card>
                    
                    <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <Label className="text-sm font-medium text-muted-foreground">Geography</Label>
                          <div className="font-medium mt-1">{formatGeography(opportunityData.geography)}</div>
                        </div>
                        <Badge 
                          variant="outline" 
                          className="text-xs bg-green-50 text-green-700 border-green-200"
                        >
                          L0
                        </Badge>
                      </div>
                    </Card>
                    
                    <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <Label className="text-sm font-medium text-muted-foreground">Sector Focus</Label>
                          <div className="font-medium mt-1">{opportunityData.sector}</div>
                        </div>
                        <Badge 
                          variant="outline" 
                          className="text-xs bg-green-50 text-green-700 border-green-200"
                        >
                          L0
                        </Badge>
                      </div>
                    </Card>
                    
                    <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <Label className="text-sm font-medium text-muted-foreground">Investment Type</Label>
                          <div className="font-medium mt-1">{opportunityData.investmentType}</div>
                        </div>
                        <Badge 
                          variant="outline" 
                          className="text-xs bg-green-50 text-green-700 border-green-200"
                        >
                          L0
                        </Badge>
                      </div>
                    </Card>
                    
                    {/* L1+ fields */}
                    {(visibilityLevel === 'L1' || visibilityLevel === 'L2') && (
                      <>
                        <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <Label className="text-sm font-medium text-muted-foreground">Closing Date</Label>
                              <div className="font-medium mt-1">
                                {opportunityData.closingDate ? format(opportunityData.closingDate, "dd/MM/yyyy") : 'TBD'}
                              </div>
                            </div>
                            <Badge 
                              variant="outline" 
                              className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                            >
                              L1
                            </Badge>
                          </div>
                        </Card>
                        
                        <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <Label className="text-sm font-medium text-muted-foreground">Min/Max Commitment</Label>
                              <div className="font-medium mt-1">
                                {opportunityData.minMaxCommitment ? 
                                  `${formatCurrency(opportunityData.minMaxCommitment.min)} - ${formatCurrency(opportunityData.minMaxCommitment.max)}` : 
                                  'TBD'}
                              </div>
                            </div>
                            <Badge 
                              variant="outline" 
                              className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                            >
                              L1
                            </Badge>
                          </div>
                        </Card>
                      </>
                    )}
                  </div>
                  
                  <Card className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <Label className="text-sm font-medium text-muted-foreground">Investment Thesis</Label>
                      <Button
                        onClick={() => {
                          setAIField('investmentThesis');
                          setShowAIDialog(true);
                        }}
                        variant="outline"
                        size="sm"
                      >
                        <Wand2 className="h-4 w-4 mr-2" />
                        AI Enhance
                      </Button>
                    </div>
                    <div className="mt-2 text-sm leading-relaxed">
                      {opportunityData.investmentThesis || 'Platform consolidation opportunity in fragmented healthcare IT market with strong regulatory tailwinds and demographic drivers. The Nordic region offers stable regulatory environment and high digital adoption rates.'}
                    </div>
                  </Card>

                  {/* Additional configurable fields for overview section based on visibility level */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {getFieldsBySection(OPPORTUNITY_SECTIONS.GENERAL)
                      .filter(field => {
                        const levelOrder = { 'L0': 0, 'L1': 1, 'L2': 2 };
                        // Exclude fields that are already displayed in the hardcoded layout above
                        const excludedFields = [
                          'opportunityName', 'dealStatus', 'assetClass', 'geography', 
                          'sector', 'investmentType', 'closingDate', 'minMaxCommitment',
                          'assetManager', 'investmentThesis', 'source', 'investmentTargets'
                        ];
                        return levelOrder[field.visibilityLevel] <= levelOrder[visibilityLevel] && 
                               !excludedFields.includes(field.name);
                      })
                      .map((field) => (
                        <Card key={field.name} className={cn("p-4 hover:shadow-lg transition-shadow duration-200", field.fullWidth && "md:col-span-2 lg:col-span-3")}>
                          <FieldRenderer 
                            field={field} 
                            form={form as any} 
                            mode={mode}
                          />
                        </Card>
                      ))}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>


            {/* Financial Terms Section */}
            <div className="space-y-4">
              <SectionHeader
                title="Financial Terms"
                subtitle="Fee structure and return projections"
                isExpanded={expandedSection === 'financials'}
                onToggle={() => toggleSectionExpansion('financials')}
                count={8}
                hasVisibleFields={true}
                icon={PieChart}
              />
              
              <Collapsible open={expandedSection === 'financials'}>
                <CollapsibleContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* L0 fields - always visible */}
                    <Card className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <Label className="text-sm font-medium text-muted-foreground">Management Fee</Label>
                          <div className="text-lg font-bold text-green-600 mt-1">{opportunityData.managementFee ? `${opportunityData.managementFee}%` : 'TBD'}</div>
                          <div className="text-xs text-muted-foreground">Annual fee</div>
                        </div>
                        <Badge 
                          variant="outline" 
                          className="text-xs bg-green-50 text-green-700 border-green-200"
                        >
                          L0
                        </Badge>
                      </div>
                    </Card>
                    
                    <Card className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <Label className="text-sm font-medium text-muted-foreground">Carried Interest</Label>
                          <div className="text-lg font-bold text-blue-600 mt-1">{opportunityData.carriedInterest ? `${opportunityData.carriedInterest}%` : 'TBD'}</div>
                          <div className="text-xs text-muted-foreground">Above {opportunityData.hurdleRate || 8}% hurdle</div>
                        </div>
                        <Badge 
                          variant="outline" 
                          className="text-xs bg-green-50 text-green-700 border-green-200"
                        >
                          L0
                        </Badge>
                      </div>
                    </Card>
                    
                    {/* L1+ fields */}
                    {(visibilityLevel === 'L1' || visibilityLevel === 'L2') && (
                      <>
                        <Card className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <Label className="text-sm font-medium text-muted-foreground">Hurdle Rate</Label>
                              <div className="text-lg font-bold mt-1">{opportunityData.hurdleRate ? `${opportunityData.hurdleRate}%` : 'TBD'}</div>
                              <div className="text-xs text-muted-foreground">Preferred return</div>
                            </div>
                            <Badge 
                              variant="outline" 
                              className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                            >
                              L1
                            </Badge>
                          </div>
                        </Card>
                        
                        <Card className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <Label className="text-sm font-medium text-muted-foreground">Target IRR</Label>
                              <div className="text-lg font-bold text-green-600 mt-1">
                                {opportunityData.targetIRR ? `${opportunityData.targetIRR.min}-${opportunityData.targetIRR.max}%` : 'TBD'}
                              </div>
                              <div className="text-xs text-muted-foreground">Net to investors</div>
                            </div>
                            <Badge 
                              variant="outline" 
                              className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                            >
                              L1
                            </Badge>
                          </div>
                        </Card>
                        
                        <Card className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <Label className="text-sm font-medium text-muted-foreground">Target Multiple</Label>
                              <div className="text-lg font-bold text-green-600 mt-1">
                                {opportunityData.targetMOICRange ? `${opportunityData.targetMOICRange.min}-${opportunityData.targetMOICRange.max}x` : 'TBD'}
                              </div>
                              <div className="text-xs text-muted-foreground">MOIC projection</div>
                            </div>
                            <Badge 
                              variant="outline" 
                              className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                            >
                              L1
                            </Badge>
                          </div>
                        </Card>
                      </>
                    )}
                    
                    {/* L2 fields */}
                    {visibilityLevel === 'L2' && (
                      <Card className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <Label className="text-sm font-medium text-muted-foreground">Fund Term</Label>
                            <div className="text-lg font-bold mt-1">{opportunityData.fundTerm ? `${opportunityData.fundTerm} years` : 'TBD'}</div>
                            <div className="text-xs text-muted-foreground">+2 extensions</div>
                          </div>
                          <Badge 
                            variant="outline" 
                            className="text-xs bg-purple-50 text-purple-700 border-purple-200"
                          >
                            L2
                          </Badge>
                        </div>
                      </Card>
                     )}
                     
                     {/* L1+ additional fields */}
                     {(visibilityLevel === 'L1' || visibilityLevel === 'L2') && (
                       <>
                         <Card className="p-4">
                           <div className="flex items-start justify-between">
                             <div className="flex-1">
                               <Label className="text-sm font-medium text-muted-foreground">Revenue</Label>
                               <div className="text-lg font-bold mt-1">{formatCurrency(opportunityData.revenue)}</div>
                               <div className="text-xs text-muted-foreground">Annual revenue</div>
                             </div>
                             <Badge 
                               variant="outline" 
                               className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                             >
                               L1
                             </Badge>
                           </div>
                         </Card>
                         
                         <Card className="p-4">
                           <div className="flex items-start justify-between">
                             <div className="flex-1">
                               <Label className="text-sm font-medium text-muted-foreground">EBITDA</Label>
                               <div className="text-lg font-bold mt-1">{formatCurrency(opportunityData.ebitda)}</div>
                               <div className="text-xs text-muted-foreground">Annual EBITDA</div>
                             </div>
                             <Badge 
                               variant="outline" 
                               className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                             >
                               L1
                             </Badge>
                           </div>
                         </Card>
                       </>
                     )}
                  </div>

                  {/* Additional configurable fields for financial section based on visibility level */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {getFieldsBySection(OPPORTUNITY_SECTIONS.FINANCIALS)
                      .filter(field => {
                        const levelOrder = { 'L0': 0, 'L1': 1, 'L2': 2 };
                        // Exclude fields that are already displayed in the hardcoded layout above
                        const excludedFields = [
                          'managementFee', 'carriedInterest', 'hurdleRate', 'fundTerm',
                          'targetIRR', 'targetMOICRange', 'revenue', 'ebitda'
                        ];
                        return levelOrder[field.visibilityLevel] <= levelOrder[visibilityLevel] && 
                               !excludedFields.includes(field.name);
                      })
                      .map((field) => (
                        <Card key={field.name} className={cn("p-4 hover:shadow-lg transition-shadow duration-200", field.fullWidth && "md:col-span-2 lg:col-span-3")}>
                          <FieldRenderer 
                            field={field} 
                            form={form as any} 
                            mode={mode}
                          />
                        </Card>
                      ))}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>

            {/* Risk Assessment Section */}
            <div className="space-y-4">
              <SectionHeader
                title="Risk Assessment"
                subtitle="Key risks and mitigation strategies"
                isExpanded={expandedSection === 'risks'}
                onToggle={() => toggleSectionExpansion('risks')}
                count={4}
                hasVisibleFields={true}
                icon={AlertTriangle}
              />
              
              <Collapsible open={expandedSection === 'risks'}>
                <CollapsibleContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="p-4 border-amber-200 bg-amber-50">
                      <div className="flex items-start space-x-3">
                        <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-amber-900">Regulatory Risk</h4>
                          <p className="text-sm text-amber-700 mt-1">
                            Changes in healthcare regulations across Nordic markets could impact growth.
                          </p>
                        </div>
                      </div>
                    </Card>
                    
                    <Card className="p-4 border-orange-200 bg-orange-50">
                      <div className="flex items-start space-x-3">
                        <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-orange-900">Competition Risk</h4>
                          <p className="text-sm text-orange-700 mt-1">
                            Large tech companies entering healthcare space could increase competition.
                          </p>
                        </div>
                      </div>
                    </Card>
                    
                    <Card className="p-4 border-blue-200 bg-blue-50">
                      <div className="flex items-start space-x-3">
                        <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-blue-900">ESG Rating</h4>
                          <p className="text-sm text-blue-700 mt-1">A+ rating with strong sustainability practices</p>
                        </div>
                      </div>
                    </Card>
                    
                    <Card className="p-4 border-green-200 bg-green-50">
                      <div className="flex items-start space-x-3">
                        <Target className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-green-900">Diversification</h4>
                          <p className="text-sm text-green-700 mt-1">High diversification benefit for portfolio</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>


            {/* Additional Sections based on visibility level */}
            {Object.values(OPPORTUNITY_SECTIONS)
              .filter(section => !['General Information', 'Investment Terms', 'Financials'].includes(section))
              .map((sectionName) => {
                const sectionFields = getFieldsBySection(sectionName).filter(field => {
                  const levelOrder = { 'L0': 0, 'L1': 1, 'L2': 2 };
                  
                  // Define fields that are already displayed in hardcoded sections
                  const alreadyDisplayedFields = [
                    // Header fields
                    'opportunityName', 'dealStatus', 'assetClass', 'source',
                    // Key metrics fields  
                    'investmentSize', 'targetIRR', 'riskProfile', 'fundTerm',
                    // Overview section fields
                    'assetManager', 'geography', 'sector', 'investmentType', 'closingDate', 
                    'minMaxCommitment', 'investmentThesis',
                    // Financial section fields
                    'managementFee', 'carriedInterest', 'hurdleRate', 'targetMOICRange', 'revenue', 'ebitda'
                  ];
                  
                  return levelOrder[field.visibilityLevel] <= levelOrder[visibilityLevel] &&
                         !alreadyDisplayedFields.includes(field.name);
                });
                
                if (sectionFields.length === 0) return null;

                return (
                  <div key={sectionName} className="space-y-4">
                     <SectionHeader
                       title={sectionName}
                       subtitle={`Additional ${sectionName.toLowerCase()} information`}
                       isExpanded={expandedSection === sectionName}
                       onToggle={() => toggleSectionExpansion(sectionName)}
                       count={sectionFields.length}
                       hasVisibleFields={sectionFields.length > 0}
                       icon={getSectionIcon(sectionName)}
                     />
                    
                    <Collapsible open={expandedSection === sectionName}>
                       <CollapsibleContent className="space-y-4">
                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                           {sectionFields.map((field) => (
                             <Card key={field.name} className={cn("p-4 hover:shadow-lg transition-shadow duration-200", field.fullWidth && "md:col-span-2 lg:col-span-3")}>
                               <FieldRenderer 
                                 field={field} 
                                 form={form as any} 
                                 mode={mode}
                               />
                             </Card>
                           ))}
                         </div>
                       </CollapsibleContent>
                    </Collapsible>
                  </div>
                );
              })}
          </form>
        </Form>

            {/* Commenting System - Distinct Jira-like Feature */}
            <div className="mt-8">
              <CommentingSystem 
                opportunityId={opportunityData.id || 'new'} 
                mode={mode}
              />
            </div>
          </div>
        )}

        {/* Tab Content for Activity */}
        {activeTab === "activity" && (
          <div className="space-y-4 mt-6">

            {/* Activity Content with Sidebar */}
            <div className="flex gap-4">
              {/* Left Sidebar */}
              <div className={cn(
                "transition-all duration-300 bg-white border rounded-lg",
                activitySidebarCollapsed ? "w-12" : "w-64"
              )}>
                <div className="p-4">
                  {/* Collapse Toggle */}
                  <div className="flex items-center justify-between mb-4">
                    {!activitySidebarCollapsed && (
                      <h3 className="font-semibold text-sm">Activity Sections</h3>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setActivitySidebarCollapsed(!activitySidebarCollapsed)}
                      className="h-8 w-8 p-0"
                    >
                      {activitySidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                    </Button>
                  </div>

                  {/* Navigation Items */}
                  <div className="space-y-1">
                     {[
                       { id: 'dashboard', label: 'Dashboard', icon: Activity },
                       { id: 'deliverables', label: 'Deliverables', icon: FileText },
                       { id: 'todo', label: 'To-Do', icon: CheckSquare },
                       { id: 'communication', label: 'Communication', icon: MessageCircle },
                       { id: 'meetings', label: 'Meetings', icon: Calendar },
                       { id: 'notes', label: 'Notes', icon: StickyNote },
                       { id: 'team', label: 'Team', icon: Users }
                     ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setActiveActivityTab(item.id)}
                          className={cn(
                            "w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors",
                            activitySidebarCollapsed ? "justify-center" : "",
                            activeActivityTab === item.id 
                              ? "bg-gray-100 text-black font-medium" 
                              : "text-gray-600 hover:bg-gray-50 hover:text-black"
                          )}
                        >
                          <Icon className="h-4 w-4 flex-shrink-0" />
                          {!activitySidebarCollapsed && <span>{item.label}</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1">
                {activeActivityTab === 'dashboard' && (
                  <div className="space-y-6">
                    {/* Activity Stream Header */}
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-semibold">Activity Stream</h2>
                        <p className="text-sm text-muted-foreground">Complete timeline of opportunity lifecycle</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Select defaultValue="all">
                          <SelectTrigger className="w-40">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Activities</SelectItem>
                            <SelectItem value="status">Status Changes</SelectItem>
                            <SelectItem value="reports">Reports</SelectItem>
                            <SelectItem value="edits">Field Edits</SelectItem>
                            <SelectItem value="meetings">Meetings</SelectItem>
                            <SelectItem value="documents">Documents</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button variant="outline" size="sm">
                          <Calendar className="h-4 w-4 mr-2" />
                          Filter by Date
                        </Button>
                      </div>
                    </div>

                    {/* Activity Timeline */}
                    <Card>
                      <CardContent className="p-6">
                        <div className="relative">
                          {/* Vertical Timeline Line */}
                          <div className="absolute left-8 top-0 bottom-0 w-px bg-border"></div>
                          
                          {/* Activity Items */}
                          <div className="space-y-8">
                            {/* Today */}
                            <div className="relative">
                              <div className="sticky top-0 bg-background py-2 mb-4">
                                <Badge variant="outline" className="text-xs">Today - December 15, 2024</Badge>
                              </div>
                              
                              {/* Field Edit Activity */}
                              <div className="flex gap-4 pb-6">
                                <div className="relative flex-shrink-0">
                                  <div className="w-4 h-4 bg-blue-500 rounded-full ring-4 ring-blue-100"></div>
                                </div>
                                <div className="flex-1 space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Edit className="h-4 w-4 text-blue-500" />
                                    <span className="font-medium">Field Updated</span>
                                    <Badge variant="outline" className="text-xs">15:30</Badge>
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    <span className="font-medium">Sarah Lee</span> updated the Investment Thesis field
                                  </div>
                                  <div className="bg-muted/50 p-3 rounded-lg text-sm">
                                    <div className="font-medium mb-1">Investment Thesis</div>
                                    <div className="text-muted-foreground line-through">Leading digital health platform with strong market position.</div>
                                    <div className="text-foreground">Leading digital health platform with strong market position and proven scalability across Nordic markets with expansion potential.</div>
                                  </div>
                                </div>
                              </div>

                              {/* Document Upload */}
                              <div className="flex gap-4 pb-6">
                                <div className="relative flex-shrink-0">
                                  <div className="w-4 h-4 bg-green-500 rounded-full ring-4 ring-green-100"></div>
                                </div>
                                <div className="flex-1 space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Upload className="h-4 w-4 text-green-500" />
                                    <span className="font-medium">Document Uploaded</span>
                                    <Badge variant="outline" className="text-xs">14:15</Badge>
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    <span className="font-medium">Michael Chen</span> uploaded financial statements
                                  </div>
                                  <div className="flex items-center gap-2 bg-muted/50 p-3 rounded-lg">
                                    <FileText className="h-4 w-4" />
                                    <span className="text-sm font-medium">Nordic_Healthcare_Financials_Q3_2024.pdf</span>
                                    <Badge variant="outline" className="text-xs">2.3 MB</Badge>
                                  </div>
                                </div>
                              </div>

                              {/* Comment Added */}
                              <div className="flex gap-4 pb-6">
                                <div className="relative flex-shrink-0">
                                  <div className="w-4 h-4 bg-purple-500 rounded-full ring-4 ring-purple-100"></div>
                                </div>
                                <div className="flex-1 space-y-2">
                                  <div className="flex items-center gap-2">
                                    <MessageCircle className="h-4 w-4 text-purple-500" />
                                    <span className="font-medium">Comment Added</span>
                                    <Badge variant="outline" className="text-xs">11:45</Badge>
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    <span className="font-medium">Anna Larsson</span> commented on Due Diligence section
                                  </div>
                                  <div className="bg-muted/50 p-3 rounded-lg text-sm">
                                    "The market analysis looks comprehensive. Need to verify the TAM calculations for DACH region expansion."
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Yesterday */}
                            <div className="relative">
                              <div className="sticky top-0 bg-background py-2 mb-4">
                                <Badge variant="outline" className="text-xs">Yesterday - December 14, 2024</Badge>
                              </div>

                              {/* Status Change */}
                              <div className="flex gap-4 pb-6">
                                <div className="relative flex-shrink-0">
                                  <div className="w-4 h-4 bg-orange-500 rounded-full ring-4 ring-orange-100"></div>
                                </div>
                                <div className="flex-1 space-y-2">
                                  <div className="flex items-center gap-2">
                                    <TrendingUp className="h-4 w-4 text-orange-500" />
                                    <span className="font-medium">Status Changed</span>
                                    <Badge variant="outline" className="text-xs">16:22</Badge>
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    <span className="font-medium">System</span> moved opportunity from Pre-screening to Due Diligence
                                  </div>
                                  <div className="flex items-center gap-4 bg-muted/50 p-3 rounded-lg">
                                    <div className="flex items-center gap-2">
                                      <Badge variant="outline">Pre-screening</Badge>
                                      <ArrowRight className="h-4 w-4" />
                                      <Badge variant="default">Due Diligence</Badge>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Report Generated */}
                              <div className="flex gap-4 pb-6">
                                <div className="relative flex-shrink-0">
                                  <div className="w-4 h-4 bg-indigo-500 rounded-full ring-4 ring-indigo-100"></div>
                                </div>
                                <div className="flex-1 space-y-2">
                                  <div className="flex items-center gap-2">
                                    <FileCheck className="h-4 w-4 text-indigo-500" />
                                    <span className="font-medium">Report Generated</span>
                                    <Badge variant="outline" className="text-xs">15:45</Badge>
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    <span className="font-medium">AI System</span> generated Prescreening Report
                                  </div>
                                  <div className="bg-muted/50 p-3 rounded-lg">
                                    <div className="flex items-center gap-2 mb-2">
                                      <FileText className="h-4 w-4" />
                                      <span className="text-sm font-medium">Prescreening Report - Nordic Healthcare Platform</span>
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                      Generated using AI analysis of opportunity data • 12 pages • PDF format
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Meeting Scheduled */}
                              <div className="flex gap-4 pb-6">
                                <div className="relative flex-shrink-0">
                                  <div className="w-4 h-4 bg-teal-500 rounded-full ring-4 ring-teal-100"></div>
                                </div>
                                <div className="flex-1 space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-teal-500" />
                                    <span className="font-medium">Meeting Scheduled</span>
                                    <Badge variant="outline" className="text-xs">09:30</Badge>
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    <span className="font-medium">Sarah Lee</span> scheduled Due Diligence kickoff meeting
                                  </div>
                                  <div className="bg-muted/50 p-3 rounded-lg text-sm">
                                    <div className="font-medium">Due Diligence Kickoff</div>
                                    <div className="text-muted-foreground">December 18, 2024 at 2:00 PM</div>
                                    <div className="text-muted-foreground">Attendees: Sarah Lee, Michael Chen, Anna Larsson, John Doe</div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Last Week */}
                            <div className="relative">
                              <div className="sticky top-0 bg-background py-2 mb-4">
                                <Badge variant="outline" className="text-xs">December 12, 2024</Badge>
                              </div>

                              {/* Task Completed */}
                              <div className="flex gap-4 pb-6">
                                <div className="relative flex-shrink-0">
                                  <div className="w-4 h-4 bg-green-500 rounded-full ring-4 ring-green-100"></div>
                                </div>
                                <div className="flex-1 space-y-2">
                                  <div className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    <span className="font-medium">Task Completed</span>
                                    <Badge variant="outline" className="text-xs">17:15</Badge>
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    <span className="font-medium">Michael Chen</span> completed market research task
                                  </div>
                                  <div className="bg-muted/50 p-3 rounded-lg text-sm">
                                    <div className="font-medium">Complete Nordic healthcare market analysis</div>
                                    <div className="text-muted-foreground">Research market size, key players, and growth projections for the Nordic healthcare technology sector</div>
                                  </div>
                                </div>
                              </div>

                              {/* Multiple Field Updates */}
                              <div className="flex gap-4 pb-6">
                                <div className="relative flex-shrink-0">
                                  <div className="w-4 h-4 bg-blue-500 rounded-full ring-4 ring-blue-100"></div>
                                </div>
                                <div className="flex-1 space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Edit className="h-4 w-4 text-blue-500" />
                                    <span className="font-medium">Multiple Fields Updated</span>
                                    <Badge variant="outline" className="text-xs">14:20</Badge>
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    <span className="font-medium">Sarah Lee</span> updated investment details
                                  </div>
                                  <div className="bg-muted/50 p-3 rounded-lg text-sm space-y-2">
                                    <div className="grid grid-cols-2 gap-4">
                                      <div>
                                        <span className="font-medium">Investment Size:</span> $45,000,000
                                      </div>
                                      <div>
                                        <span className="font-medium">Target Return:</span> 18-25%
                                      </div>
                                      <div>
                                        <span className="font-medium">Geography:</span> Nordic Region (60%), DACH (40%)
                                      </div>
                                      <div>
                                        <span className="font-medium">Asset Manager:</span> Nordic Ventures
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Creation */}
                            <div className="relative">
                              <div className="sticky top-0 bg-background py-2 mb-4">
                                <Badge variant="outline" className="text-xs">October 12, 2024</Badge>
                              </div>

                              {/* Opportunity Created */}
                              <div className="flex gap-4 pb-6">
                                <div className="relative flex-shrink-0">
                                  <div className="w-4 h-4 bg-primary rounded-full ring-4 ring-primary/20"></div>
                                </div>
                                <div className="flex-1 space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Plus className="h-4 w-4 text-primary" />
                                    <span className="font-medium">Opportunity Created</span>
                                    <Badge variant="outline" className="text-xs">04:00</Badge>
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    <span className="font-medium">Sarah Lee</span> created this opportunity via manual entry
                                  </div>
                                  <div className="bg-muted/50 p-3 rounded-lg text-sm">
                                    <div className="font-medium mb-2">Nordic Healthcare Platform</div>
                                    <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                                      <div>Asset Class: Private Equity</div>
                                      <div>Sector: Healthcare</div>
                                      <div>Source: Manual Entry</div>
                                      <div>Initial Status: New</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Load More */}
                    <div className="text-center">
                      <Button variant="outline">
                        Load Earlier Activities
                        <ChevronDown className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {activeActivityTab === 'deliverables' && (
                  <Card>
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">Deliverables</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      {/* Due Diligence Documents */}
                      <div>
                        <div className="flex items-center space-x-2 mb-4">
                          <ShieldCheck className="h-5 w-5 text-primary" />
                          <h3 className="text-lg font-semibold">Due Diligence Documents</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Sniff Test Report */}
                          <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
                            <CardHeader className="pb-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div className="p-2 bg-primary/10 rounded-lg">
                                    <Target className="h-5 w-5 text-primary" />
                                  </div>
                                  <div>
                                    <CardTitle className="text-lg">Sniff Test Report</CardTitle>
                                  </div>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Status</span>
                                <span className="font-medium">Approved</span>
                              </div>
                              
                              {/* Generated, Reviewed, Approved Progress */}
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                                    <span className="text-sm font-medium">Generated</span>
                                  </div>
                                  <span className="text-xs text-muted-foreground">Completed</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                                    <span className="text-sm font-medium">Reviewed</span>
                                  </div>
                                  <span className="text-xs text-muted-foreground">Completed</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                                    <span className="text-sm font-medium">Approved</span>
                                  </div>
                                  <span className="text-xs text-muted-foreground">Completed</span>
                                </div>
                              </div>
                              
                              {/* Progress Bar */}
                              <Progress value={100} className="h-2" />
                              
                              <div className="flex space-x-2 pt-2">
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="flex-1"
                                  onClick={() => setSniffTestWizardOpen(true)}
                                >
                                  <Edit className="h-4 w-4 mr-2" />
                                  Edit
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="flex-1"
                                  onClick={() => {
                                    setSelectedDeliverable({
                                      id: 'sniff-test-001',
                                      title: 'Sniff Test Report - Nordic Digital Health Solutions',
                                      type: 'sniff-test'
                                    });
                                    setDeliverablesViewerOpen(true);
                                  }}
                                >
                                  <Eye className="h-4 w-4 mr-2" />
                                  View
                                </Button>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button size="sm" variant="outline" className="px-2">
                                      <Download className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem 
                                      onClick={() => exportToPDF({
                                        title: 'Sniff Test Report - Nordic Digital Health Solutions',
                                        type: 'sniff-test',
                                        status: 'final', // Automatically determined from 100% completion
                                        opportunityName: 'Nordic Digital Health Solutions',
                                        createdBy: 'Sarah Johnson',
                                        createdDate: new Date('2025-01-20'),
                                        version: 'v1.0',
                                        content: {
                                          executiveSummary: 'Nordic Healthcare Platform represents a compelling investment opportunity in the rapidly growing digital health sector across the Nordic region. The company has established itself as the market leader with a 35% market share in Sweden and Norway, serving over 2 million patients through its integrated telemedicine and EHR platform.',
                                          keyMerits: '• Market-leading position with 35% market share in core Nordic markets\n• Proprietary AI diagnostic platform with 94% accuracy rate\n• Strong network effects with 500+ healthcare providers integrated\n• Experienced management team with proven track record in healthcare exits\n• Defensive healthcare sector with secular growth drivers',
                                          keyRisks: '• High customer concentration with top 5 clients representing 45% of revenue\n• Limited geographic presence outside Nordic region\n• Technology infrastructure requires modernization investment\n• Competitive threat from Big Tech players entering healthcare\n• Regulatory changes affecting data privacy and healthcare IT',
                                          recommendation: 'PROCEED TO DUE DILIGENCE - The investment opportunity presents attractive risk-adjusted returns in a defensive sector with strong secular tailwinds. Recommend proceeding to formal due diligence phase with focus on customer concentration risk mitigation and technology modernization roadmap.'
                                        }
                                      })}
                                    >
                                      <Download className="h-4 w-4 mr-2" />
                                      Export as PDF
                                    </DropdownMenuItem>
                                    <DropdownMenuItem 
                                      onClick={() => exportToWord({
                                        title: 'Sniff Test Report - Nordic Digital Health Solutions',
                                        type: 'sniff-test',
                                        status: 'final', // Automatically determined from 100% completion
                                        opportunityName: 'Nordic Digital Health Solutions',
                                        createdBy: 'Sarah Johnson',
                                        createdDate: new Date('2025-01-20'),
                                        version: 'v1.0',
                                        content: {
                                          executiveSummary: 'Nordic Healthcare Platform represents a compelling investment opportunity in the rapidly growing digital health sector across the Nordic region. The company has established itself as the market leader with a 35% market share in Sweden and Norway, serving over 2 million patients through its integrated telemedicine and EHR platform.',
                                          keyMerits: '• Market-leading position with 35% market share in core Nordic markets\n• Proprietary AI diagnostic platform with 94% accuracy rate\n• Strong network effects with 500+ healthcare providers integrated\n• Experienced management team with proven track record in healthcare exits\n• Defensive healthcare sector with secular growth drivers',
                                          keyRisks: '• High customer concentration with top 5 clients representing 45% of revenue\n• Limited geographic presence outside Nordic region\n• Technology infrastructure requires modernization investment\n• Competitive threat from Big Tech players entering healthcare\n• Regulatory changes affecting data privacy and healthcare IT',
                                          recommendation: 'PROCEED TO DUE DILIGENCE - The investment opportunity presents attractive risk-adjusted returns in a defensive sector with strong secular tailwinds. Recommend proceeding to formal due diligence phase with focus on customer concentration risk mitigation and technology modernization roadmap.'
                                        }
                                      })}
                                    >
                                      <Download className="h-4 w-4 mr-2" />
                                      Export as Word
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Investment Memo */}
                          <Card className="border-2 border-blue-200 hover:border-blue-300 transition-colors">
                            <CardHeader className="pb-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div className="p-2 bg-blue-100 rounded-lg">
                                    <FileText className="h-5 w-5 text-blue-600" />
                                  </div>
                                  <div>
                                    <CardTitle className="text-lg">IC Investment Memo</CardTitle>
                                  </div>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Status</span>
                                <span className="font-medium">Ready for Review</span>
                              </div>
                              
                              {/* Generated, Reviewed, Approved, Submit to IC Progress */}
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                                    <span className="text-sm font-medium">Generated</span>
                                  </div>
                                  <span className="text-xs text-muted-foreground">Completed</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <div className="w-4 h-4 border-2 border-blue-500 rounded-full bg-blue-500 flex items-center justify-center">
                                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                                    </div>
                                    <span className="text-sm font-medium">Reviewed</span>
                                  </div>
                                  <span className="text-xs text-blue-600">In Progress</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <div className="w-4 h-4 border-2 border-muted rounded-full"></div>
                                    <span className="text-sm text-muted-foreground">Approved</span>
                                  </div>
                                  <span className="text-xs text-muted-foreground">Pending</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <div className="w-4 h-4 border-2 border-muted rounded-full"></div>
                                    <span className="text-sm text-muted-foreground">Submit to IC</span>
                                  </div>
                                  <span className="text-xs text-muted-foreground">Pending</span>
                                </div>
                              </div>
                              
                              {/* Progress Bar */}
                              <Progress value={25} className="h-2" />
                              
                              <div className="flex space-x-2 pt-2">
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="flex-1"
                                  onClick={() => setInvestmentMemoWizardOpen(true)}
                                >
                                  <Edit className="h-4 w-4 mr-2" />
                                  Edit
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="flex-1"
                                  onClick={() => {
                                    setSelectedDeliverable({
                                      id: 'investment-memo-001',
                                      title: 'IC Investment Memo - Nordic Digital Health Solutions',
                                      type: 'investment-memo'
                                    });
                                    setDeliverablesViewerOpen(true);
                                  }}
                                >
                                  <Eye className="h-4 w-4 mr-2" />
                                  View
                                </Button>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button size="sm" variant="outline" className="px-2">
                                      <Download className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem 
                                      onClick={() => exportToPDF({
                                        title: 'IC Investment Memo - Nordic Digital Health Solutions',
                                        type: 'investment-memo',
                                        status: 'draft', // Automatically determined from 25% completion
                                        opportunityName: 'Nordic Digital Health Solutions',
                                        createdBy: 'Sarah Johnson',
                                        createdDate: new Date('2025-01-22'),
                                        version: 'v1.0',
                                        content: {
                                          investmentOverview: 'Nordic Healthcare Platform is a comprehensive digital health ecosystem serving over 2M+ patients across Scandinavia. The platform integrates telemedicine, electronic health records (EHR), and patient management solutions with cutting-edge AI/ML capabilities for predictive analytics and automated diagnosis support.\n\nThe company has established market leadership in Sweden and Norway with 35% market share and is expanding into Denmark and Finland. Strategic partnerships with 150+ healthcare providers and 25 hospital networks provide strong network effects and competitive moats.',
                                          keyInvestmentTerms: {
                                            'Investment Size': '€85M',
                                            'Ownership %': '25%',
                                            'Target IRR': '18-22%',
                                            'Target Multiple': '2.2x-2.8x',
                                            'Investment Type': 'Primary Growth',
                                            'Valuation': '€340M pre-money',
                                            'Board Seats': '2 of 7 seats',
                                            'Anti-dilution': 'Weighted average',
                                            'Liquidation Preference': '1x non-participating preferred'
                                          },
                                          financialMetrics: {
                                            'Revenue (2024E)': '€45M',
                                            'EBITDA (2024E)': '€12M',
                                            'Revenue Growth': '35% CAGR',
                                            'EBITDA Margin': '27%',
                                            'ARR': '€38M',
                                            'Net Revenue Retention': '118%'
                                          }
                                        }
                                      })}
                                    >
                                      <Download className="h-4 w-4 mr-2" />
                                      Export as PDF
                                    </DropdownMenuItem>
                                    <DropdownMenuItem 
                                      onClick={() => exportToWord({
                                        title: 'IC Investment Memo - Nordic Digital Health Solutions',
                                        type: 'investment-memo',
                                        status: 'draft', // Automatically determined from 25% completion
                                        opportunityName: 'Nordic Digital Health Solutions',
                                        createdBy: 'Sarah Johnson',
                                        createdDate: new Date('2025-01-22'),
                                        version: 'v1.0',
                                        content: {
                                          investmentOverview: 'Nordic Healthcare Platform is a comprehensive digital health ecosystem serving over 2M+ patients across Scandinavia. The platform integrates telemedicine, electronic health records (EHR), and patient management solutions with cutting-edge AI/ML capabilities for predictive analytics and automated diagnosis support.\n\nThe company has established market leadership in Sweden and Norway with 35% market share and is expanding into Denmark and Finland. Strategic partnerships with 150+ healthcare providers and 25 hospital networks provide strong network effects and competitive moats.',
                                          keyInvestmentTerms: {
                                            'Investment Size': '€85M',
                                            'Ownership %': '25%',
                                            'Target IRR': '18-22%',
                                            'Target Multiple': '2.2x-2.8x',
                                            'Investment Type': 'Primary Growth',
                                            'Valuation': '€340M pre-money',
                                            'Board Seats': '2 of 7 seats',
                                            'Anti-dilution': 'Weighted average',
                                            'Liquidation Preference': '1x non-participating preferred'
                                          },
                                          financialMetrics: {
                                            'Revenue (2024E)': '€45M',
                                            'EBITDA (2024E)': '€12M',
                                            'Revenue Growth': '35% CAGR',
                                            'EBITDA Margin': '27%',
                                            'ARR': '€38M',
                                            'Net Revenue Retention': '118%'
                                          }
                                        }
                                      })}
                                    >
                                      <Download className="h-4 w-4 mr-2" />
                                      Export as Word
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>

                      {/* Other Supporting Documents */}
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-2">
                            <Upload className="h-5 w-5 text-muted-foreground" />
                            <h3 className="text-lg font-semibold">Other Supporting Documents</h3>
                          </div>
                          <Button size="sm" variant="outline">
                            <Upload className="h-4 w-4 mr-2" />
                            Upload Document
                          </Button>
                        </div>
                        
                        <Card>
                          <CardContent className="p-6">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <FileText className="h-4 w-4 text-gray-500" />
                                  <div>
                                    <span className="font-medium">Financial Statements Q3 2024.pdf</span>
                                    <p className="text-sm text-muted-foreground">Uploaded 2 days ago</p>
                                  </div>
                                </div>
                                <Button size="sm" variant="ghost">
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </div>
                              
                              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <FileText className="h-4 w-4 text-gray-500" />
                                  <div>
                                    <span className="font-medium">Management Presentation.pptx</span>
                                    <p className="text-sm text-muted-foreground">Uploaded 1 week ago</p>
                                  </div>
                                </div>
                                <Button size="sm" variant="ghost">
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </div>
                              
                              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <FileText className="h-4 w-4 text-gray-500" />
                                  <div>
                                    <span className="font-medium">Legal Structure Overview.docx</span>
                                    <p className="text-sm text-muted-foreground">Uploaded 1 week ago</p>
                                  </div>
                                </div>
                                <Button size="sm" variant="ghost">
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Marketing Documents */}
                      <div>
                        <div className="flex items-center space-x-2 mb-4">
                          <Megaphone className="h-5 w-5 text-purple-600" />
                          <h3 className="text-lg font-semibold">Marketing Documents</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Investor Memo */}
                          <Card className="border-2 border-purple-200 hover:border-purple-300 transition-colors">
                            <CardHeader className="pb-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div className="p-2 bg-purple-100 rounded-lg">
                                    <Users className="h-5 w-5 text-purple-600" />
                                  </div>
                                  <div>
                                    <CardTitle className="text-lg">Investor Memo</CardTitle>
                                    <p className="text-sm text-muted-foreground">LP presentation document</p>
                                  </div>
                                </div>
                                <Badge variant="outline" className="bg-gray-50 text-gray-600 border-gray-200">
                                  Not Started
                                </Badge>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Progress</span>
                                <span className="font-medium">0%</span>
                              </div>
                              <Progress value={0} className="h-2" />
                              
                              <div className="space-y-2">
                                <div className="flex items-center space-x-2 text-sm">
                                  <Clock className="h-4 w-4 text-gray-400" />
                                  <span className="text-muted-foreground">Pending IC approval</span>
                                </div>
                              </div>
                              
                              <div className="flex space-x-2 pt-2">
                                <Button size="sm" variant="outline" className="flex-1" disabled>
                                  <Wand2 className="h-4 w-4 mr-2" />
                                  Generate
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="flex-1" 
                                  disabled
                                  onClick={() => {
                                    setSelectedDeliverable({
                                      id: 'investor-memo-001',
                                      title: 'Investor Memo - Nordic Digital Health Solutions',
                                      type: 'investor-memo'
                                    });
                                    setDeliverablesViewerOpen(true);
                                  }}
                                >
                                  <Eye className="h-4 w-4 mr-2" />
                                  View
                                </Button>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Teaser */}
                          <Card className="border-2 border-orange-200 hover:border-orange-300 transition-colors">
                            <CardHeader className="pb-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div className="p-2 bg-orange-100 rounded-lg">
                                    <Sparkles className="h-5 w-5 text-orange-600" />
                                  </div>
                                  <div>
                                    <CardTitle className="text-lg">Teaser</CardTitle>
                                    <p className="text-sm text-muted-foreground">Marketing overview document</p>
                                  </div>
                                </div>
                                <Badge variant="outline" className="bg-gray-50 text-gray-600 border-gray-200">
                                  Not Started
                                </Badge>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Progress</span>
                                <span className="font-medium">0%</span>
                              </div>
                              <Progress value={0} className="h-2" />
                              
                              <div className="space-y-2">
                                <div className="flex items-center space-x-2 text-sm">
                                  <Clock className="h-4 w-4 text-gray-400" />
                                  <span className="text-muted-foreground">Pending IC approval</span>
                                </div>
                              </div>
                              
                              <div className="flex space-x-2 pt-2">
                                <Button size="sm" variant="outline" className="flex-1" disabled>
                                  <Wand2 className="h-4 w-4 mr-2" />
                                  Generate
                                </Button>
                                <Button size="sm" variant="outline" className="flex-1" disabled>
                                  <Eye className="h-4 w-4 mr-2" />
                                  Review
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {activeActivityTab === 'todo' && (
                  <div className="h-[600px]">
                    <TasksAndRequests />
                  </div>
                )}

                {activeActivityTab === 'communication' && (
                  <div className="h-[600px]">
                    <CommunicationCenter />
                  </div>
                )}

                {activeActivityTab === 'meetings' && (
                  <OpportunityMeetings opportunityId={opportunityData?.id || 'OP-2025-001'} opportunityName="Nordic Digital Health Solutions" />
                )}

                {activeActivityTab === 'notes' && (
                  <OpportunityNotes opportunityId={opportunityData?.id || 'OP-2025-001'} opportunityName="Nordic Digital Health Solutions" />
                )}

                {activeActivityTab === 'team' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Team</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-8 text-muted-foreground">
                        <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No team members assigned</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        )}

        {/* AI Populate Dialog */}
        <Dialog open={showAIDialog} onOpenChange={setShowAIDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>AI Content Generation</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Field: {aiField}</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Generate content for this field using AI assistance
                </p>
              </div>
              
              <div className="space-y-3">
                <Label className="text-sm font-medium">Suggested Prompts</Label>
                <div className="grid grid-cols-1 gap-2">
                  {getAISuggestedPrompts(aiField).map((prompt, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="text-left justify-start h-auto p-3"
                      onClick={() => setAIPrompt(prompt)}
                    >
                      <div>
                        <div className="font-medium">{prompt.split(':')[0]}:</div>
                        <div className="text-sm text-muted-foreground">
                          {prompt.split(':').slice(1).join(':')}
        </div>

        {/* IC Meeting Outcomes */}
        <div className="space-y-4">
          <SectionHeader
            title="IC Meeting Outcomes"
            subtitle="Investment Committee decisions and discussions for this opportunity"
            isExpanded={expandedSection === 'ic_outcomes'}
            onToggle={() => toggleSectionExpansion('ic_outcomes')}
            count={2}
            hasVisibleFields={true}
            icon={Crown}
          />
          
          <Collapsible open={expandedSection === 'ic_outcomes'}>
            <CollapsibleContent className="space-y-4">
              <div className="space-y-4">
                {/* IC Meeting #1 */}
                <Card className="border-l-4 border-l-blue-500">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-semibold text-lg">Weekly IC Meeting - Q1 Review</h4>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>January 22, 2024 at 14:00</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>5 attendees</span>
                          </div>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        Approved for Due Diligence
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <h5 className="font-medium mb-2">Key Discussion Points:</h5>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>Strong market position in Nordic healthcare sector</li>
                          <li>Impressive team with proven track record</li>
                          <li>Questions raised about competitive moat sustainability</li>
                          <li>Need for deeper legal due diligence on IP portfolio</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h5 className="font-medium mb-2">Decision & Next Steps:</h5>
                        <p className="text-sm text-muted-foreground">
                          Committee approved progression to full due diligence phase. Assigned legal team 
                          to conduct comprehensive IP review. Management presentation scheduled for next IC meeting.
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-2 pt-2 border-t">
                        <span className="text-sm font-medium">Meeting Minutes:</span>
                        <Button size="sm" variant="outline">
                          <FileText className="h-3 w-3 mr-1" />
                          View Full Minutes
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* IC Meeting #2 */}
                <Card className="border-l-4 border-l-amber-500">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-semibold text-lg">Special IC Session - Management Presentation</h4>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>February 5, 2024 at 15:30</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>6 attendees</span>
                          </div>
                        </div>
                      </div>
                      <Badge className="bg-amber-100 text-amber-800">
                        Under Review
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <h5 className="font-medium mb-2">Management Presentation Highlights:</h5>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>Demonstrated strong technology platform and data analytics capabilities</li>
                          <li>Presented 5-year growth strategy with clear KPIs</li>
                          <li>Addressed previous IP concerns with detailed patent portfolio review</li>
                          <li>Financial projections show path to profitability within 18 months</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h5 className="font-medium mb-2">Outstanding Items:</h5>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <AlertTriangle className="h-4 w-4 text-amber-500" />
                            <span>Regulatory approval timeline for new markets</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <AlertTriangle className="h-4 w-4 text-amber-500" />
                            <span>Customer concentration risk assessment</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span>Technical due diligence completed</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 pt-2 border-t">
                        <span className="text-sm font-medium">Meeting Materials:</span>
                        <Button size="sm" variant="outline">
                          <FileText className="h-3 w-3 mr-1" />
                          View Presentation
                        </Button>
                        <Button size="sm" variant="outline">
                          <FileText className="h-3 w-3 mr-1" />
                          Meeting Minutes
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Custom Prompt</Label>
                <Textarea
                  placeholder="Enter your custom prompt for AI generation..."
                  value={aiPrompt}
                  onChange={(e) => setAIPrompt(e.target.value)}
                  className="mt-2"
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowAIDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={() => handleAIPopulate()}>
                  <Wand2 className="h-4 w-4 mr-2" />
                  Generate Content
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
            </DialogHeader>
            <OpportunityForm
              mode="edit"
              initialData={opportunityData as any}
              onSubmit={handleEditOpportunity}
              onCancel={() => setShowEditDialog(false)}
            />
          </DialogContent>
        </Dialog>

        {/* Memo Wizard Dialog */}
        <Dialog open={showMemoWizard} onOpenChange={setShowMemoWizard}>
          <DialogContent className="max-w-7xl max-h-[95vh] overflow-hidden">
            <DialogHeader>
              <DialogTitle>Investment Memo Wizard</DialogTitle>
            </DialogHeader>
            <div className="h-[80vh] overflow-y-auto">
              <MemoWizard
                opportunityId={opportunityData.id}
                opportunityName={opportunityData.opportunityName}
                onClose={() => setShowMemoWizard(false)}
                onMemoGenerated={handleMemoGenerated}
              />
            </div>
          </DialogContent>
        </Dialog>

        {/* Tasks and Requests Dialog */}
        <Dialog open={showTasksAndRequests} onOpenChange={setShowTasksAndRequests}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <TasksAndRequests />
          </DialogContent>
        </Dialog>

        {/* Sniff Test Wizard Dialog */}
        {activeDialog === 'sniffTestWizard' && (
          <SniffTestWizard
            isOpen={true}
            onClose={() => setActiveDialog(null)}
            opportunityId={opportunityData.id}
            opportunityName={opportunityData.opportunityName}
          />
        )}

        {/* Sniff Test Report Dialog */}
        <Dialog open={showSniffTest} onOpenChange={setShowSniffTest}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <SniffTestReview />
          </DialogContent>
        </Dialog>

        {/* Upload Deliverable Dialog */}
        <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Upload Deliverable</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="deliverable-upload" className="text-sm font-medium">
                  Select File
                </Label>
                <Input
                  id="deliverable-upload"
                  type="file"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                  onChange={handleFileUpload}
                  className="mt-2"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Supported formats: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX
                </p>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowUploadDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={() => {
                  const fileInput = document.getElementById('deliverable-upload') as HTMLInputElement;
                  fileInput?.click();
                }}>
                  Upload
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Generate Deliverable Dialog */}
        <Dialog open={showGenerateDialog} onOpenChange={setShowGenerateDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Generate Deliverable</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Select Template Type</Label>
                <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Choose a template..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="private-equity">
                      <div className="flex items-center space-x-2">
                        <Building2 className="h-4 w-4" />
                        <span>Private Equity</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="venture-capital">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4" />
                        <span>Venture Capital</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="private-debt">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4" />
                        <span>Private Debt</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="real-estate">
                      <div className="flex items-center space-x-2">
                        <Building2 className="h-4 w-4" />
                        <span>Real Estate</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="other">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4" />
                        <span>Other</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowGenerateDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleGenerateDeliverable} disabled={!selectedTemplate}>
                  <Wand2 className="h-4 w-4 mr-2" />
                  Generate
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* DDQ Dialog */}
        <DDQManagement 
          opportunityId={id || ''}
          opportunityName={opportunityData.opportunityName}
          open={showDDQ} 
          onOpenChange={setShowDDQ} 
        />
        </div>

      {/* Wizards */}
      <SniffTestWizard
        isOpen={sniffTestWizardOpen}
        onClose={() => setSniffTestWizardOpen(false)}
        opportunityId={opportunityData.id}
        opportunityName={opportunityData.opportunityName}
      />

      <InvestmentMemoWizard
        isOpen={investmentMemoWizardOpen}
        onClose={() => setInvestmentMemoWizardOpen(false)}
        opportunityId={opportunityData.id}
        opportunityName={opportunityData.opportunityName}
      />

      <DeliverablesViewer
        isOpen={deliverablesViewerOpen}
        onClose={() => {
          setDeliverablesViewerOpen(false);
          setSelectedDeliverable(null);
        }}
        deliverable={selectedDeliverable}
      />
    </TooltipProvider>
  );
};

// OpportunityMeetings Component
const OpportunityMeetings = ({ opportunityId, opportunityName }: { opportunityId: string; opportunityName: string }) => {
  const [meetings, setMeetings] = useState([
    {
      id: 'MTG-001',
      title: 'Management Presentation',
      date: '2025-01-09',
      time: '14:00',
      attendees: ['Sarah Chen', 'Michael Johnson', 'Erik Hansen (CEO)'],
      status: 'Scheduled' as const,
      type: 'Management Presentation',
      location: 'Conference Room A',
      agenda: ['Company overview', 'Financial performance', 'Growth strategy', 'Q&A session']
    },
    {
      id: 'MTG-002',
      title: 'Due Diligence Call',
      date: '2025-01-07',
      time: '10:00',
      attendees: ['Nordic Digital Health management team'],
      status: 'Completed' as const,
      type: 'Due Diligence',
      location: 'Virtual',
      notes: 'Strong management team, scalable platform, clear growth strategy. Concerns about customer concentration.',
      agenda: ['Technical architecture review', 'Customer concentration analysis', 'Competitive landscape']
    }
  ]);
  
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  
  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         meeting.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || meeting.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled': return 'bg-blue-100 text-blue-700';
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'Cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">Opportunity Meetings</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Meetings related to {opportunityName}
            </p>
          </div>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Schedule Opportunity Meeting</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Meeting Title</Label>
                  <Input placeholder="e.g., Management Presentation, Due Diligence Call" />
                </div>
                <div>
                  <Label>Meeting Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select meeting type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Management Presentation">Management Presentation</SelectItem>
                      <SelectItem value="Due Diligence">Due Diligence Call</SelectItem>
                      <SelectItem value="Site Visit">Site Visit</SelectItem>
                      <SelectItem value="Reference Call">Reference Call</SelectItem>
                      <SelectItem value="IC Review">IC Review Session</SelectItem>
                      <SelectItem value="Negotiation">Negotiation Meeting</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Date</Label>
                    <Input type="date" />
                  </div>
                  <div>
                    <Label>Time</Label>
                    <Input type="time" />
                  </div>
                </div>
                <div>
                  <Label>Location</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Conference Room A">Conference Room A</SelectItem>
                      <SelectItem value="Conference Room B">Conference Room B</SelectItem>
                      <SelectItem value="Virtual">Virtual Meeting</SelectItem>
                      <SelectItem value="Client Office">Client Office</SelectItem>
                      <SelectItem value="External">External Location</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Attendees</Label>
                  <Input placeholder="Enter attendee names (comma separated)" />
                </div>
                <div>
                  <Label>Agenda Items</Label>
                  <Textarea placeholder="Enter agenda items (one per line)" rows={4} />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => {
                    toast.success('Meeting scheduled successfully!');
                    setShowCreateDialog(false);
                  }}>
                    Schedule Meeting
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
              <Input
                placeholder="Search meetings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Meetings List */}
        <div className="space-y-4">
          {filteredMeetings.map((meeting) => (
            <div key={meeting.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <span className="font-medium">{meeting.title}</span>
                </div>
                <Badge variant="secondary" className={`text-xs ${getStatusColor(meeting.status)}`}>
                  {meeting.status}
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground mb-3">
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{meeting.date} at {meeting.time}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Building2 className="h-3 w-3" />
                  <span>{meeting.location}</span>
                </div>
              </div>
              
              <div className="text-sm text-muted-foreground mb-3">
                <div className="flex items-center space-x-1 mb-1">
                  <Users className="h-3 w-3" />
                  <span>Attendees: {meeting.attendees.join(', ')}</span>
                </div>
                <div className="text-xs bg-gray-50 rounded p-2">
                  <strong>Type:</strong> {meeting.type}
                </div>
              </div>
              
              {meeting.notes && (
                <div className="text-sm text-slate-700 bg-blue-50 rounded p-2 mb-3">
                  <strong>Notes:</strong> {meeting.notes}
                </div>
              )}
              
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline">
                  <Edit className="h-3 w-3 mr-1" />
                  Edit
                </Button>
                {meeting.status === 'Scheduled' && (
                  <Button size="sm" variant="outline">
                    <Calendar className="h-3 w-3 mr-1" />
                    Reschedule
                  </Button>
                )}
                <Button size="sm" variant="outline">
                  <MessageSquare className="h-3 w-3 mr-1" />
                  Add Notes
                </Button>
                {meeting.status === 'Completed' && (
                  <Button size="sm" variant="outline">
                    <FileText className="h-3 w-3 mr-1" />
                    View Minutes
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {filteredMeetings.length === 0 && (
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-muted-foreground mb-2">No meetings found</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery || filterStatus !== 'all' 
                ? 'Try adjusting your search or filters' 
                : 'Schedule your first meeting for this opportunity'
              }
            </p>
            <Button onClick={() => setShowCreateDialog(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Schedule Meeting
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// OpportunityNotes Component
const OpportunityNotes = ({ opportunityId, opportunityName }: { opportunityId: string; opportunityName: string }) => {
  const [notes, setNotes] = useState([
    {
      id: 'NOTE-001',
      title: 'Management Team Assessment',
      content: 'Strong technical leadership with CEO Erik Hansen having 15+ years in digital health. CFO has solid financial background from previous healthcare exits. Key concern: limited enterprise sales experience in the team.',
      author: 'Sarah Chen',
      createdAt: '2025-01-07T14:30:00Z',
      updatedAt: '2025-01-07T14:30:00Z',
      category: 'Team Assessment',
      tags: ['management', 'leadership', 'concerns'],
      isPrivate: false
    },
    {
      id: 'NOTE-002',
      title: 'Market Analysis Follow-up',
      content: 'Need to investigate competitive landscape more thoroughly. Two new competitors emerged in Q4 2024. Market size validation required - current estimates might be optimistic.',
      author: 'Michael Johnson',
      createdAt: '2025-01-06T11:15:00Z',
      updatedAt: '2025-01-06T11:15:00Z',
      category: 'Market Research',
      tags: ['market', 'competition', 'validation'],
      isPrivate: true
    },
    {
      id: 'NOTE-003',
      title: 'Financial Model Observations',
      content: 'Revenue projections seem reasonable based on current growth trajectory. Concerned about customer acquisition costs trending upward. Should explore unit economics more deeply.',
      author: 'Lisa Wang',
      createdAt: '2025-01-05T16:45:00Z',
      updatedAt: '2025-01-05T16:45:00Z',
      category: 'Financial Analysis',
      tags: ['financials', 'revenue', 'unit-economics'],
      isPrivate: false
    }
  ]);

  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedNote, setSelectedNote] = useState<any>(null);
  const [newNote, setNewNote] = useState({
    title: '',
    content: '',
    category: '',
    tags: '',
    isPrivate: false
  });

  const categories = ['Team Assessment', 'Market Research', 'Financial Analysis', 'Legal Review', 'Technical Due Diligence', 'General'];

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || note.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCreateNote = () => {
    const note = {
      id: `NOTE-${String(notes.length + 1).padStart(3, '0')}`,
      ...newNote,
      tags: newNote.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      author: 'Current User',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setNotes([note, ...notes]);
    setNewNote({ title: '', content: '', category: '', tags: '', isPrivate: false });
    setShowCreateDialog(false);
    toast.success('Note created successfully!');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Team Assessment': 'bg-blue-100 text-blue-800',
      'Market Research': 'bg-green-100 text-green-800',
      'Financial Analysis': 'bg-purple-100 text-purple-800',
      'Legal Review': 'bg-red-100 text-red-800',
      'Technical Due Diligence': 'bg-orange-100 text-orange-800',
      'General': 'bg-gray-100 text-gray-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">Comments & Notes</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Notes and observations for {opportunityName}
            </p>
          </div>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Note
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Note</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Title</Label>
                  <Input
                    placeholder="Enter note title..."
                    value={newNote.title}
                    onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Category</Label>
                  <Select value={newNote.category} onValueChange={(value) => setNewNote({ ...newNote, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Content</Label>
                  <Textarea
                    placeholder="Enter your note content..."
                    rows={6}
                    value={newNote.content}
                    onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Tags</Label>
                  <Input
                    placeholder="Enter tags separated by commas"
                    value={newNote.tags}
                    onChange={(e) => setNewNote({ ...newNote, tags: e.target.value })}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="private"
                    checked={newNote.isPrivate}
                    onCheckedChange={(checked) => setNewNote({ ...newNote, isPrivate: !!checked })}
                  />
                  <Label htmlFor="private" className="text-sm">Make this note private</Label>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateNote}>
                    Create Note
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
              <Input
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Notes List */}
        <div className="space-y-4">
          {filteredNotes.map((note) => (
            <div key={note.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-medium text-lg">{note.title}</h3>
                    {note.isPrivate && (
                      <Badge variant="outline" className="text-xs">
                        <Shield className="h-3 w-3 mr-1" />
                        Private
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge className={`text-xs ${getCategoryColor(note.category)}`}>
                      {note.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">by {note.author}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{formatDate(note.createdAt)}</span>
                  </div>
                </div>
                <Button size="sm" variant="ghost">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="text-sm text-slate-700 mb-3 line-clamp-3">
                {note.content}
              </div>
              
              {note.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {note.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-slate-100 text-slate-700"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
              
              <div className="flex items-center space-x-2">
                <Button size="sm" variant="outline">
                  <Edit className="h-3 w-3 mr-1" />
                  Edit
                </Button>
                <Button size="sm" variant="outline">
                  <Reply className="h-3 w-3 mr-1" />
                  Reply
                </Button>
                <Button size="sm" variant="outline">
                  <Share2 className="h-3 w-3 mr-1" />
                  Share
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        {filteredNotes.length === 0 && (
          <div className="text-center py-8">
            <StickyNote className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-muted-foreground mb-2">No notes found</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery || filterCategory !== 'all' 
                ? 'Try adjusting your search or filters' 
                : 'Start documenting your observations and insights'
              }
            </p>
            <Button onClick={() => setShowCreateDialog(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Note
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};