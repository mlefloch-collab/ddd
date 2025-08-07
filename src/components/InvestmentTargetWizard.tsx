import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { InvestmentTargetTypeSelector, INVESTMENT_TARGET_TYPES } from '@/components/ui/investment-target-type-selector';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle, 
  Brain, 
  Target, 
  DollarSign, 
  Clock,
  MapPin,
  Building,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  FileText,
  Sparkles,
  Edit3,
  Save,
  X,
  Plus,
  Trash2
} from 'lucide-react';

interface InvestmentTargetWizardProps {
  onComplete: (newTarget?: any) => void;
}

interface FormData {
  // Step 0: Investment Target Types
  selectedTypes: string[];
  
  // Step 1: Basic Information
  name: string;
  description: string;
  targetAllocation: string;
  investmentType: string[];
  
  // Client-oriented specific fields
  clientName: string;
  existingClient: string;
  
  // Step 2: Interactive AI Generation
  customPrompt: string;
  aiGeneratedStrategy: string;
  assetClasses: Array<{name: string; allocation: string; targetReturn: string}>;
  sectors: string[];
  geography: string[];
  investmentCriteria: string[];
  riskFactors: string[];
  
  // Step 3: Final Review
  expectedReturn: string;
  timeHorizon: string;
  riskLevel: string;
  validators: string[];
}

export const InvestmentTargetWizard: React.FC<InvestmentTargetWizardProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    selectedTypes: [],
    name: '',
    description: '',
    targetAllocation: '',
    investmentType: ['All'],
    clientName: '',
    existingClient: '',
    customPrompt: '',
    aiGeneratedStrategy: '',
    assetClasses: [],
    sectors: [],
    geography: [],
    investmentCriteria: [],
    riskFactors: [],
    expectedReturn: '',
    timeHorizon: '',
    riskLevel: '',
    validators: []
  });
  
  const { toast } = useToast();
  const totalSteps = 4;
  const [editingStrategy, setEditingStrategy] = useState(false);
  const [additionalPrompt, setAdditionalPrompt] = useState('');
  
  // Refinement tracking states
  const [showRefinementPreview, setShowRefinementPreview] = useState(false);
  const [refinementChanges, setRefinementChanges] = useState<any>(null);
  
  // Edit mode states for different sections
  const [editingSummary, setEditingSummary] = useState(false);
  const [editingAssetClasses, setEditingAssetClasses] = useState(false);
  const [editingCriteria, setEditingCriteria] = useState(false);
  const [editingSectors, setEditingSectors] = useState(false);
  const [editingGeography, setEditingGeography] = useState(false);
  const [editingRiskFactors, setEditingRiskFactors] = useState(false);
  const [editingRefinement, setEditingRefinement] = useState(false);
  
  // Temporary state for edits
  const [tempFormData, setTempFormData] = useState<FormData | null>(null);

  // Calculate total allocation percentage
  const calculateTotalAllocation = () => {
    return formData.assetClasses.reduce((total, assetClass) => {
      const allocation = parseFloat(assetClass.allocation) || 0;
      return total + allocation;
    }, 0);
  };

  // Calculate geometric average return
  const calculateGeometricAverageReturn = () => {
    if (formData.assetClasses.length === 0) return 0;
    
    const totalAllocation = calculateTotalAllocation();
    if (totalAllocation === 0) return 0;
    
    let weightedProduct = 1;
    formData.assetClasses.forEach(assetClass => {
      const allocation = parseFloat(assetClass.allocation) || 0;
      const targetReturn = parseFloat(assetClass.targetReturn) || 0;
      const weight = allocation / totalAllocation;
      weightedProduct *= Math.pow(1 + targetReturn / 100, weight);
    });
    
    return ((weightedProduct - 1) * 100).toFixed(2);
  };

  const updateFormData = (key: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  // Auto-populate step 3 fields based on AI generation
  const autoPopulateStep3 = () => {
    if (formData.assetClasses.length > 0) {
      // Calculate average expected return from asset classes
      const avgReturn = formData.assetClasses.reduce((sum, ac) => {
        const returnRange = ac.targetReturn.replace('%', '').replace('IRR', '').trim();
        const [min, max] = returnRange.split('-').map(r => parseFloat(r.trim()));
        return sum + (max || min);
      }, 0) / formData.assetClasses.length;
      
      if (!formData.expectedReturn) {
        updateFormData('expectedReturn', `${Math.round(avgReturn - 2)}-${Math.round(avgReturn + 2)}%`);
      }
    }
    
    // Auto-populate other fields if not set
    if (!formData.timeHorizon) {
      updateFormData('timeHorizon', '5-7');
    }
    if (!formData.riskLevel) {
      const hasHighGrowth = formData.sectors.some(s => 
        s.toLowerCase().includes('tech') || s.toLowerCase().includes('venture')
      );
      updateFormData('riskLevel', hasHighGrowth ? 'Medium-High' : 'Medium');
    }
  };

  const generateAIStrategy = async (prompt: string = formData.customPrompt) => {
    setIsLoading(true);
    
    // Simulate AI generation - in real implementation, this would call an AI service
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Enhanced AI-generated content based on user prompt and selected types
    const promptLower = prompt.toLowerCase();
    const selectedTypeObjects = INVESTMENT_TARGET_TYPES.filter(type => 
      formData.selectedTypes.includes(type.id)
    );
    
    // Generate strategy based on selected investment target types
    let generatedStrategy = '';
    let generatedAssetClasses: Array<{name: string; allocation: string; targetReturn: string}> = [];
    let generatedSectors: string[] = [];
    let generatedCriteria: string[] = [];
    let generatedRiskFactors: string[] = [];
    const generatedGeography = ['North America', 'Europe', 'Asia-Pacific'];

    // Type-specific generation logic
    if (selectedTypeObjects.some(type => type.id === 'strategic-allocation')) {
      generatedStrategy += 'Strategic Asset Allocation: Long-term structural positioning focused on optimal diversification across asset classes, geographies, and investment styles. ';
      generatedAssetClasses = [
        { name: 'Public Equity', allocation: '60', targetReturn: '10-12' },
        { name: 'Private Equity', allocation: '20', targetReturn: '15-18' },
        { name: 'Fixed Income', allocation: '15', targetReturn: '6-8' },
        { name: 'Alternatives', allocation: '5', targetReturn: '8-12' }
      ];
      generatedCriteria.push('Maintain target allocation ranges within ±5%');
      generatedCriteria.push('Rebalance quarterly to strategic targets');
      generatedCriteria.push('Ensure liquidity requirements are met');
    }

    if (selectedTypeObjects.some(type => type.id === 'return-oriented')) {
      generatedStrategy += 'Return-Focused Strategy: Performance-driven approach targeting specific return thresholds with clear benchmarking and outperformance goals. ';
      if (generatedAssetClasses.length === 0) {
        generatedAssetClasses = [
          { name: 'Growth Equity', allocation: '50', targetReturn: '15-20' },
          { name: 'Private Credit', allocation: '30', targetReturn: '12-15' },
          { name: 'Venture Capital', allocation: '20', targetReturn: '20-30' }
        ];
      }
      generatedCriteria.push('Target net IRR of 15%+ across portfolio');
      generatedCriteria.push('Outperform benchmark by 200+ bps annually');
      generatedCriteria.push('Minimum 3-year track record of performance');
    }

    if (selectedTypeObjects.some(type => type.id === 'risk-management')) {
      generatedStrategy += 'Risk-Controlled Investment Approach: Capital preservation focus with defined risk parameters and downside protection mechanisms. ';
      generatedCriteria.push('Maximum portfolio volatility of 12%');
      generatedCriteria.push('Maximum single position size of 5%');
      generatedCriteria.push('Maintain minimum 20% liquidity buffer');
      generatedRiskFactors.push('Concentration risk in single positions');
      generatedRiskFactors.push('Liquidity risk during market stress');
      generatedRiskFactors.push('Maximum drawdown exceeding 15%');
    }

    if (selectedTypeObjects.some(type => type.id === 'thematic-impact')) {
      generatedStrategy += 'Thematic Impact Investment Strategy: Purpose-driven investing aligned with sustainability themes and positive impact outcomes. ';
      generatedSectors = ['Clean Energy', 'Sustainable Agriculture', 'Healthcare Technology', 'Financial Inclusion', 'Education Technology'];
      generatedCriteria.push('Minimum ESG score of 80th percentile');
      generatedCriteria.push('Measurable positive impact metrics required');
      generatedCriteria.push('Alignment with UN SDGs preferred');
      if (generatedAssetClasses.length === 0) {
        generatedAssetClasses = [
          { name: 'Impact Equity', allocation: '60', targetReturn: '12-16' },
          { name: 'Green Bonds', allocation: '25', targetReturn: '6-9' },
          { name: 'Impact Private Equity', allocation: '15', targetReturn: '14-18' }
        ];
      }
    }

    if (selectedTypeObjects.some(type => type.id === 'tactical-opportunistic')) {
      generatedStrategy += 'Tactical Opportunistic Strategy: Flexible positioning to capitalize on market dislocations and time-sensitive opportunities. ';
      generatedCriteria.push('Deployment timeline of 90-180 days');
      generatedCriteria.push('Focus on special situations and market inefficiencies');
      generatedCriteria.push('Maintain flexibility for rapid position changes');
      if (generatedAssetClasses.length === 0) {
        generatedAssetClasses = [
          { name: 'Distressed Assets', allocation: '40', targetReturn: '18-25' },
          { name: 'Event-Driven', allocation: '35', targetReturn: '15-20' },
          { name: 'Cash/Short-term', allocation: '25', targetReturn: '4-6' }
        ];
      }
    }

    if (selectedTypeObjects.some(type => type.id === 'constraints-guardrails')) {
      generatedStrategy += 'Constrained Investment Framework: Investment universe defined by specific exclusions and limiting criteria to ensure compliance and risk management. ';
      generatedCriteria.push('Exclude tobacco, weapons, and gambling sectors');
      generatedCriteria.push('Maximum leverage ratio of 2:1');
      generatedCriteria.push('No investments in sanctioned jurisdictions');
      generatedRiskFactors.push('Limited investment universe reducing opportunities');
      generatedRiskFactors.push('Compliance risk with evolving regulations');
    }

    if (selectedTypeObjects.some(type => type.id === 'qualitative-fit')) {
      generatedStrategy += 'Qualitative-Driven Selection: Beyond financial metrics, emphasizing management quality, strategic positioning, and governance standards. ';
      generatedCriteria.push('Proven management team with successful track record');
      generatedCriteria.push('Clear competitive moat and market positioning');
      generatedCriteria.push('Strong corporate governance and board independence');
      generatedCriteria.push('Transparent exit strategy within investment horizon');
    }

    if (selectedTypeObjects.some(type => type.id === 'client-oriented')) {
      generatedStrategy += 'Client-Centric Investment Approach: Tailored to specific client objectives, life circumstances, and personal preferences. ';
      generatedCriteria.push('Alignment with client risk tolerance and time horizon');
      generatedCriteria.push('Consideration of client liquidity needs and cash flows');
      generatedCriteria.push('Respect for client ethical and religious preferences');
      generatedCriteria.push('Regular communication and reporting to client');
    }

    // Additional prompt-based customization
    if (prompt && prompt.trim()) {
      if (promptLower.includes('tech') || promptLower.includes('technology')) {
        if (generatedSectors.length === 0) {
          generatedSectors = ['Technology', 'Fintech', 'AI/ML', 'SaaS', 'Cybersecurity'];
        }
        if (generatedAssetClasses.length === 0) {
          generatedAssetClasses = [
            { name: 'Growth Equity', allocation: '60', targetReturn: '18-25' },
            { name: 'Venture Capital', allocation: '30', targetReturn: '25-35' },
            { name: 'Private Credit', allocation: '10', targetReturn: '12-15' }
          ];
        }
      }
    }

    // Fallback to traditional strategy if no specific types selected
    if (generatedStrategy === '') {
      generatedStrategy = 'Diversified Investment Strategy: Balanced approach across multiple asset classes targeting risk-adjusted returns with appropriate diversification.';
      if (generatedAssetClasses.length === 0) {
        generatedAssetClasses = [
          { name: 'Private Equity', allocation: '50', targetReturn: '15-20' },
          { name: 'Private Credit', allocation: '30', targetReturn: '10-14' },
          { name: 'Real Estate', allocation: '20', targetReturn: '12-16' }
        ];
      }
    }

    // Set default values if not set by type-specific logic
    if (generatedSectors.length === 0) {
      generatedSectors = ['Technology', 'Healthcare', 'Financial Services', 'Industrial', 'Consumer'];
    }
    
    if (generatedCriteria.length === 0) {
      generatedCriteria = [
        'Strong management team with proven track record',
        'Sustainable competitive advantages',
        'Clear path to profitability and growth',
        'Appropriate valuation relative to growth potential'
      ];
    }
    
    if (generatedRiskFactors.length === 0) {
      generatedRiskFactors = [
        'Market volatility and economic cycles',
        'Regulatory changes in target sectors',
        'Currency fluctuation risks',
        'Technology disruption risks',
        'Liquidity constraints in market downturns'
      ];
    }
    
    // Update form data with generated values
    updateFormData('aiGeneratedStrategy', generatedStrategy);
    updateFormData('assetClasses', generatedAssetClasses);
    updateFormData('sectors', generatedSectors);
    updateFormData('geography', generatedGeography);
    updateFormData('investmentCriteria', generatedCriteria);
    updateFormData('riskFactors', generatedRiskFactors);
    
    setIsLoading(false);
    setAdditionalPrompt('');
    toast({
      title: "Strategy Generated",
      description: "Your investment strategy has been generated based on your requirements.",
    });
  };

  const refineStrategy = async () => {
    if (!additionalPrompt.trim()) return;
    
    // Generate preview of changes
    const mockChanges = generatePreviewChanges(additionalPrompt);
    setRefinementChanges(mockChanges);
    setShowRefinementPreview(true);
  };

  const generatePreviewChanges = (prompt: string) => {
    const promptLower = prompt.toLowerCase();
    
    if (promptLower.includes('esg') || promptLower.includes('sustainability')) {
      return {
        type: 'ESG Focus',
        changes: [
          {
            type: 'addition',
            field: 'Investment Criteria',
            content: 'ESG compliance score of 80+ required for all investments'
          },
          {
            type: 'addition',
            field: 'Investment Criteria', 
            content: 'Minimum 30% allocation to sustainable impact investments'
          },
          {
            type: 'addition',
            field: 'Sectors',
            content: 'Clean Energy, Sustainable Agriculture'
          },
          {
            type: 'modification',
            field: 'Strategy Description',
            before: 'focusing on disruptive technologies and scalable business models',
            after: 'focusing on sustainable technologies, ESG-compliant business models, and positive environmental impact'
          },
          {
            type: 'modification',
            field: 'Expected Return',
            before: '25-35%',
            after: '20-28% (accounting for ESG premium)'
          }
        ]
      };
    } else if (promptLower.includes('emerging markets')) {
      return {
        type: 'Emerging Markets Focus',
        changes: [
          {
            type: 'addition',
            field: 'Geography',
            content: 'Latin America, Southeast Asia, Eastern Europe'
          },
          {
            type: 'modification',
            field: 'Risk Level',
            before: 'Medium',
            after: 'Medium-High (emerging market premium)'
          }
        ]
      };
    }
    
    return {
      type: 'General Refinement',
      changes: [
        {
          type: 'modification',
          field: 'Strategy Description',
          before: formData.aiGeneratedStrategy.substring(0, 50) + '...',
          after: 'Enhanced strategy incorporating your specific requirements...'
        }
      ]
    };
  };

  const applyRefinementChanges = async () => {
    if (!refinementChanges) return;
    
    setIsLoading(true);
    
    try {
      // Apply all the refinement changes to the specified areas
      const updatedFormData = { ...formData };
      
      refinementChanges.changes.forEach(change => {
        const changeValue = change.after || change.content;
        
        switch (change.field) {
          case 'Strategy Description':
            if (changeValue) {
              updatedFormData.aiGeneratedStrategy = changeValue;
            }
            break;
          case 'Investment Criteria':
            // Parse and update criteria based on the refined requirements
            if (changeValue) {
              if (change.type === 'addition') {
                // Add new criteria to existing ones
                updatedFormData.investmentCriteria = [
                  ...(updatedFormData.investmentCriteria || []),
                  changeValue
                ];
              } else {
                // Replace criteria entirely
                const refinedCriteria = changeValue.split('\n').filter(c => c.trim());
                updatedFormData.investmentCriteria = refinedCriteria;
              }
            }
            break;
          case 'Geography':
            if (changeValue && change.type === 'addition') {
              const newGeographies = changeValue.split(',').map(g => g.trim());
              updatedFormData.geography = [...(updatedFormData.geography || []), ...newGeographies];
            }
            break;
          case 'Sectors':
            if (changeValue && change.type === 'addition') {
              const newSectors = changeValue.split(',').map(s => s.trim());
              updatedFormData.sectors = [...(updatedFormData.sectors || []), ...newSectors];
            }
            break;
          case 'Risk Level':
            if (changeValue) {
              updatedFormData.riskLevel = changeValue;
            }
            break;
          case 'Expected Return':
            if (changeValue) {
              // Allow overriding expected return
              updatedFormData.expectedReturn = changeValue;
            }
            break;
          default:
            // Handle any other fields that might be refined
            break;
        }
      });
      
      // Regenerate strategy with combined prompt for consistency
      const combinedPrompt = `${formData.customPrompt}. Additional requirements: ${additionalPrompt}`;
      
      // Update form data with refined changes
      setFormData(updatedFormData);
      
      // Also regenerate AI strategy to ensure consistency
      await generateAIStrategy(combinedPrompt);
      
      setShowRefinementPreview(false);
      setRefinementChanges(null);
      setAdditionalPrompt('');
      
      toast({
        title: "Strategy Refined",
        description: "Your investment strategy has been successfully updated with the refinements.",
      });
      
    } catch (error) {
      console.error('Error applying refinement changes:', error);
      toast({
        title: "Error",
        description: "Failed to apply refinement changes. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Edit helper functions
  const startEditing = (section: string) => {
    setTempFormData({ ...formData });
    switch (section) {
      case 'summary':
        setEditingSummary(true);
        break;
      case 'assetClasses':
        setEditingAssetClasses(true);
        break;
      case 'criteria':
        setEditingCriteria(true);
        break;
      case 'sectors':
        setEditingSectors(true);
        break;
      case 'geography':
        setEditingGeography(true);
        break;
      case 'riskFactors':
        setEditingRiskFactors(true);
        break;
    }
  };

  const saveEdits = (section: string) => {
    setTempFormData(null);
    switch (section) {
      case 'summary':
        setEditingSummary(false);
        break;
      case 'assetClasses':
        setEditingAssetClasses(false);
        break;
      case 'criteria':
        setEditingCriteria(false);
        break;
      case 'sectors':
        setEditingSectors(false);
        break;
      case 'geography':
        setEditingGeography(false);
        break;
      case 'riskFactors':
        setEditingRiskFactors(false);
        break;
    }
    toast({
      title: "Changes Saved",
      description: "Your edits have been saved successfully.",
    });
  };

  const cancelEdits = (section: string) => {
    if (tempFormData) {
      setFormData(tempFormData);
      setTempFormData(null);
    }
    switch (section) {
      case 'summary':
        setEditingSummary(false);
        break;
      case 'assetClasses':
        setEditingAssetClasses(false);
        break;
      case 'criteria':
        setEditingCriteria(false);
        break;
      case 'sectors':
        setEditingSectors(false);
        break;
      case 'geography':
        setEditingGeography(false);
        break;
      case 'riskFactors':
        setEditingRiskFactors(false);
        break;
    }
  };

  const addArrayItem = (key: keyof FormData, item: any) => {
    const currentArray = formData[key] as any[];
    updateFormData(key, [...currentArray, item]);
  };

  const removeArrayItem = (key: keyof FormData, index: number) => {
    const currentArray = formData[key] as any[];
    updateFormData(key, currentArray.filter((_, i) => i !== index));
  };

  const updateArrayItem = (key: keyof FormData, index: number, newValue: any) => {
    const currentArray = formData[key] as any[];
    const newArray = [...currentArray];
    newArray[index] = newValue;
    updateFormData(key, newArray);
  };

  const renderRefinementPreview = () => (
    <Card className="border-blue-200 bg-blue-50">
      <CardHeader>
        <CardTitle className="text-lg text-blue-800">
          Preview: {refinementChanges?.type}
        </CardTitle>
        <p className="text-sm text-blue-600">
          The following changes will be applied to your investment strategy:
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {refinementChanges?.changes.map((change: any, index: number) => (
          <div key={index} className="space-y-2">
            <div className="font-medium text-sm">{change.field}</div>
            
            {change.type === 'addition' && (
              <div className="bg-green-100 border border-green-200 rounded p-2">
                <span className="text-green-800 text-sm">+ {change.content}</span>
              </div>
            )}
            
            {change.type === 'removal' && (
              <div className="bg-red-100 border border-red-200 rounded p-2">
                <span className="text-red-800 text-sm line-through">- {change.content}</span>
              </div>
            )}
            
            {change.type === 'modification' && (
              <div className="space-y-1">
                <div className="bg-red-100 border border-red-200 rounded p-2">
                  <span className="text-red-800 text-sm line-through">{change.before}</span>
                </div>
                <div className="bg-green-100 border border-green-200 rounded p-2">
                  <span className="text-green-800 text-sm">{change.after}</span>
                </div>
              </div>
            )}
          </div>
        ))}
        
        <div className="flex gap-2 pt-4">
          <Button onClick={applyRefinementChanges} disabled={isLoading}>
            {isLoading ? 'Applying Changes...' : 'Apply Changes'}
          </Button>
          <Button 
            variant="outline" 
            onClick={() => {
              setShowRefinementPreview(false);
              setRefinementChanges(null);
            }}
          >
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const sendForValidation = () => {
    const newTarget = {
      id: `IT-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`,
      name: formData.name,
      description: formData.description,
      status: 'Under Review',
      createdBy: 'current.user@company.com', // In real app, get from auth
      createdDate: new Date().toISOString().split('T')[0],
      validatedDate: null,
      targetAllocation: parseInt(formData.targetAllocation || '0'),
      currentAllocation: 0,
      numberOfOpportunities: 0,
      pipelineInvestments: 0,
      approvedInvestments: 0,
      expectedReturn: formData.expectedReturn,
      riskLevel: formData.riskLevel || 'Medium',
      timeHorizon: formData.timeHorizon || '5-7 years',
      investmentType: formData.investmentType,
      needsValidation: true,
      details: {
        strategy: formData.aiGeneratedStrategy,
        assetClasses: formData.assetClasses,
        criteria: formData.investmentCriteria,
        sectors: formData.sectors,
        geography: formData.geography,
        riskFactors: formData.riskFactors
      }
    };
    
    toast({
      title: "Sent for Validation",
      description: `"${formData.name}" has been sent for validation and is now Under Review.`,
    });
    onComplete(newTarget);
  };

  const handleNext = () => {
    if (currentStep === 2) {
      autoPopulateStep3();
    }
    setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleSubmit = () => {
    const newTarget = {
      id: `IT-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`,
      name: formData.name,
      description: formData.description,
      status: 'Draft',
      createdBy: 'current.user@company.com', // In real app, get from auth
      createdDate: new Date().toISOString().split('T')[0],
      validatedDate: null,
      targetAllocation: parseInt(formData.targetAllocation || '0'),
      currentAllocation: 0,
      numberOfOpportunities: 0,
      pipelineInvestments: 0,
      approvedInvestments: 0,
      expectedReturn: formData.expectedReturn,
      riskLevel: formData.riskLevel || 'Medium',
      timeHorizon: formData.timeHorizon || '5-7 years',
      investmentType: formData.investmentType,
      needsValidation: false,
      details: {
        strategy: formData.aiGeneratedStrategy,
        assetClasses: formData.assetClasses,
        criteria: formData.investmentCriteria,
        sectors: formData.sectors,
        geography: formData.geography,
        riskFactors: formData.riskFactors
      }
    };
    
    toast({
      title: "Investment Target Created",
      description: `"${formData.name}" has been created and is now in Draft status.`,
    });
    onComplete(newTarget);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <InvestmentTargetTypeSelector
            selectedTypes={formData.selectedTypes}
            onSelectionChange={(types) => updateFormData('selectedTypes', types)}
            onContinue={handleNext}
          />
        );
      case 1:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Investment Target Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., European Growth Equity, Infrastructure Fund..."
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of the investment focus and objectives..."
                  value={formData.description}
                  onChange={(e) => updateFormData('description', e.target.value)}
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="allocation">Target Allocation (USD)</Label>
                <Input
                  id="allocation"
                  type="number"
                  placeholder="e.g., 250000000"
                  value={formData.targetAllocation}
                  onChange={(e) => updateFormData('targetAllocation', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Investment Type *</Label>
                <div className="grid grid-cols-2 gap-3">
                  {['All', 'Fund', 'Co-Investment', 'Direct Investment'].map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={type}
                        checked={formData.investmentType.includes(type)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            updateFormData('investmentType', [...formData.investmentType, type]);
                          } else {
                            updateFormData('investmentType', formData.investmentType.filter(t => t !== type));
                          }
                        }}
                      />
                      <Label htmlFor={type} className="text-sm">{type}</Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Client-Oriented Specific Fields */}
              {formData.selectedTypes.includes('client-oriented') && (
                <div className="space-y-4 p-4 border rounded-lg bg-blue-50">
                  <h3 className="font-medium text-blue-900">Client Information</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="existingClient">Select Client</Label>
                    <Select
                      value={formData.existingClient}
                      onValueChange={(value) => {
                        updateFormData('existingClient', value);
                        if (value !== 'new') {
                          updateFormData('clientName', value);
                        } else {
                          updateFormData('clientName', '');
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choose existing client or add new..." />
                      </SelectTrigger>
                       <SelectContent className="bg-white z-50">
                         <SelectItem value="johnson-family">Johnson Family Trust</SelectItem>
                         <SelectItem value="acme-corp">ACME Corporation Pension Fund</SelectItem>
                         <SelectItem value="smith-foundation">Smith Foundation</SelectItem>
                         <SelectItem value="tech-startup">TechStart Retirement Plan</SelectItem>
                         <SelectItem value="wealthy-individual">High Net Worth Individual - Anderson</SelectItem>
                         <SelectItem value="family-office">Miller Family Office</SelectItem>
                         {/* Show the newly created client if it exists */}
                         {formData.clientName && formData.existingClient !== 'new' && formData.existingClient && (
                           <SelectItem value={formData.existingClient}>
                             <div className="flex items-center gap-2">
                               <span className="text-green-600">✓</span>
                               {formData.clientName}
                             </div>
                           </SelectItem>
                         )}
                         <SelectItem value="new">
                           <div className="flex items-center gap-2">
                             <Plus className="h-4 w-4" />
                             Add New Client
                           </div>
                         </SelectItem>
                       </SelectContent>
                    </Select>
                  </div>

                  {formData.existingClient === 'new' && (
                    <div className="space-y-4 p-3 border border-blue-200 rounded-lg bg-white">
                      <div className="flex items-center gap-2 text-blue-700">
                        <Plus className="h-4 w-4" />
                        <span className="font-medium text-sm">New Client Details</span>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="clientName">Client Full Name *</Label>
                        <Input
                          id="clientName"
                          placeholder="Enter client full name (e.g., Smith Family Trust, ABC Corporation)"
                          value={formData.clientName}
                          onChange={(e) => updateFormData('clientName', e.target.value)}
                        />
                      </div>
                      
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          if (formData.clientName && formData.clientName.trim() !== '') {
                            // Generate a simple ID from the client name
                            const clientId = formData.clientName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
                            // Set the existing client to the new client name for selection
                            updateFormData('existingClient', clientId);
                            // Keep the client name for reference
                            updateFormData('clientName', formData.clientName.trim());
                          }
                        }}
                        disabled={!formData.clientName || formData.clientName.trim() === ''}
                        className="w-full"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Client to List
                      </Button>
                      
                      <div className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
                        💡 Click "Add Client to List" to save this client for future selection
                      </div>
                    </div>
                  )}

                  {formData.existingClient && formData.existingClient !== 'new' && (
                    <div className="text-sm text-green-700 bg-green-50 p-2 rounded border border-green-200">
                      ✓ Selected: {formData.existingClient.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        );

      case 2:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  {formData.selectedTypes.includes('client-oriented') 
                    ? 'Client-Specific Strategy Generation' 
                    : 'AI Strategy Generation'}
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  {formData.selectedTypes.includes('client-oriented')
                    ? `Generate investment strategy tailored for ${formData.clientName || 'your client'}'s specific objectives.`
                    : 'Describe your investment requirements and generate a tailored strategy using AI.'}
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="customPrompt">
                    {formData.selectedTypes.includes('client-oriented') 
                      ? 'Client Investment Requirements *'
                      : 'Investment Requirements *'}
                  </Label>
                  <Textarea
                    id="customPrompt"
                    value={formData.customPrompt}
                    onChange={(e) => updateFormData('customPrompt', e.target.value)}
                    placeholder="E.g., I want to focus on European growth equity opportunities in the technology sector, targeting companies with $10M+ revenue, looking for 20-25% IRR over 4-5 years..."
                    className="min-h-[100px]"
                  />
                  <Button 
                    onClick={() => generateAIStrategy()} 
                    disabled={!formData.customPrompt.trim() || isLoading}
                    className="w-full"
                  >
                    {isLoading ? (
                      <>
                        <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                        Generating Strategy...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 mr-2" />
                        Generate Investment Strategy
                      </>
                    )}
                  </Button>
                </div>

                {formData.aiGeneratedStrategy && (
                  <div className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>Generated Strategy</Label>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditingStrategy(!editingStrategy)}
                        >
                          {editingStrategy ? 'Cancel' : 'Edit'}
                        </Button>
                      </div>
                      
                      {editingStrategy ? (
                        <Textarea
                          value={formData.aiGeneratedStrategy}
                          onChange={(e) => updateFormData('aiGeneratedStrategy', e.target.value)}
                          className="min-h-[120px]"
                        />
                      ) : (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <p className="text-sm">{formData.aiGeneratedStrategy}</p>
                        </div>
                      )}
                    </div>

                    {/* Asset Classes */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg">Asset Allocation & Target Returns</CardTitle>
                        <div className="flex gap-2">
                          {editingAssetClasses ? (
                            <>
                              <Button size="sm" onClick={() => saveEdits('assetClasses')} className="h-8">
                                <Save className="h-4 w-4 mr-1" />
                                Save
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => cancelEdits('assetClasses')} className="h-8">
                                <X className="h-4 w-4 mr-1" />
                                Cancel
                              </Button>
                            </>
                          ) : (
                            <Button size="sm" variant="outline" onClick={() => startEditing('assetClasses')} className="h-8">
                              <Edit3 className="h-4 w-4 mr-1" />
                              Edit Fields
                            </Button>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {formData.assetClasses.map((assetClass, index) => (
                            <div key={index} className="p-3 bg-muted rounded-lg">
                              {editingAssetClasses ? (
                                <div className="space-y-2">
                                  <div className="grid grid-cols-3 gap-2">
                                    <Input
                                      value={assetClass.name}
                                      onChange={(e) => updateArrayItem('assetClasses', index, { ...assetClass, name: e.target.value })}
                                      placeholder="Asset class name"
                                    />
                                    <Input
                                      type="number"
                                      value={assetClass.allocation}
                                      onChange={(e) => updateArrayItem('assetClasses', index, { ...assetClass, allocation: e.target.value })}
                                      placeholder="Allocation %"
                                      min="0"
                                      max="100"
                                    />
                                    <div className="flex gap-1">
                                      <Input
                                        type="number"
                                        value={assetClass.targetReturn}
                                        onChange={(e) => updateArrayItem('assetClasses', index, { ...assetClass, targetReturn: e.target.value })}
                                        placeholder="Target return %"
                                        step="0.1"
                                      />
                                      <Button size="sm" variant="ghost" onClick={() => removeArrayItem('assetClasses', index)}>
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              ) : (
                                  <div className="flex justify-between items-center">
                                    <span className="font-medium">{assetClass.name}</span>
                                    <div className="text-sm text-muted-foreground">
                                      {assetClass.allocation}% • {assetClass.targetReturn}% Target Return
                                    </div>
                                  </div>
                              )}
                            </div>
                          ))}
                          {editingAssetClasses && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => addArrayItem('assetClasses', { name: '', allocation: '', targetReturn: '' })}
                              className="w-full"
                            >
                              <Plus className="h-4 w-4 mr-1" />
                              Add Asset Class
                            </Button>
                          )}
                          
                          {/* Allocation Summary */}
                          <div className="mt-4 p-3 bg-secondary rounded-lg">
                            <div className="flex justify-between items-center">
                              <span className="font-medium">Total Allocation:</span>
                              <span className={`font-bold ${calculateTotalAllocation() === 100 ? 'text-green-600' : calculateTotalAllocation() === 0 ? 'text-muted-foreground' : 'text-amber-600'}`}>
                                {calculateTotalAllocation().toFixed(1)}%
                              </span>
                            </div>
                            {calculateTotalAllocation() !== 100 && calculateTotalAllocation() > 0 && (
                              <p className="text-sm text-amber-600 mt-1">
                                Note: Total allocation is {calculateTotalAllocation().toFixed(1)}%. Asset allocation is optional.
                              </p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Investment Parameters */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Investment Parameters</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="expectedAverageReturn">Expected Average Return</Label>
                            <Input
                              id="expectedAverageReturn"
                              value={`${calculateGeometricAverageReturn()}%`}
                              readOnly
                              className="bg-muted"
                            />
                            <p className="text-xs text-muted-foreground">
                              Geometric average of asset class target returns
                            </p>
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="timeHorizon">Time Horizon *</Label>
                            <Select value={formData.timeHorizon} onValueChange={(value) => updateFormData('timeHorizon', value)}>
                              <SelectTrigger>
                                <SelectValue placeholder="Select time horizon" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="1-3">1-3 years</SelectItem>
                                <SelectItem value="3-5">3-5 years</SelectItem>
                                <SelectItem value="5-7">5-7 years</SelectItem>
                                <SelectItem value="7-10">7-10 years</SelectItem>
                                <SelectItem value="10+">10+ years</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="riskLevel">Risk Level</Label>
                            <Select value={formData.riskLevel} onValueChange={(value) => updateFormData('riskLevel', value)}>
                              <SelectTrigger>
                                <SelectValue placeholder="Select risk level" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Low">Low</SelectItem>
                                <SelectItem value="Low-Medium">Low-Medium</SelectItem>
                                <SelectItem value="Medium">Medium</SelectItem>
                                <SelectItem value="Medium-High">Medium-High</SelectItem>
                                <SelectItem value="High">High</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Sectors */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg">Target Sectors</CardTitle>
                        <div className="flex gap-2">
                          {editingSectors ? (
                            <>
                              <Button size="sm" onClick={() => saveEdits('sectors')} className="h-8">
                                <Save className="h-4 w-4 mr-1" />
                                Save
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => cancelEdits('sectors')} className="h-8">
                                <X className="h-4 w-4 mr-1" />
                                Cancel
                              </Button>
                            </>
                          ) : (
                            <Button size="sm" variant="outline" onClick={() => startEditing('sectors')} className="h-8">
                              <Edit3 className="h-4 w-4 mr-1" />
                              Edit Fields
                            </Button>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        {editingSectors ? (
                          <div className="space-y-2">
                            {formData.sectors.map((sector, index) => (
                              <div key={index} className="flex gap-2">
                                <Input
                                  value={sector}
                                  onChange={(e) => updateArrayItem('sectors', index, e.target.value)}
                                  className="flex-1"
                                />
                                <Button size="sm" variant="ghost" onClick={() => removeArrayItem('sectors', index)}>
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            ))}
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => addArrayItem('sectors', '')}
                              className="w-full"
                            >
                              <Plus className="h-4 w-4 mr-1" />
                              Add Sector
                            </Button>
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {formData.sectors.map((sector, index) => (
                              <Badge key={index} variant="outline">
                                {sector}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Geography */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg">Geographic Focus</CardTitle>
                        <div className="flex gap-2">
                          {editingGeography ? (
                            <>
                              <Button size="sm" onClick={() => saveEdits('geography')} className="h-8">
                                <Save className="h-4 w-4 mr-1" />
                                Save
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => cancelEdits('geography')} className="h-8">
                                <X className="h-4 w-4 mr-1" />
                                Cancel
                              </Button>
                            </>
                          ) : (
                            <Button size="sm" variant="outline" onClick={() => startEditing('geography')} className="h-8">
                              <Edit3 className="h-4 w-4 mr-1" />
                              Edit Fields
                            </Button>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        {editingGeography ? (
                          <div className="space-y-2">
                            {formData.geography.map((geo, index) => (
                              <div key={index} className="flex gap-2">
                                <Input
                                  value={geo}
                                  onChange={(e) => updateArrayItem('geography', index, e.target.value)}
                                  className="flex-1"
                                />
                                <Button size="sm" variant="ghost" onClick={() => removeArrayItem('geography', index)}>
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            ))}
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => addArrayItem('geography', '')}
                              className="w-full"
                            >
                              <Plus className="h-4 w-4 mr-1" />
                              Add Geography
                            </Button>
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {formData.geography.map((geo, index) => (
                              <Badge key={index} variant="outline">
                                <MapPin className="h-3 w-3 mr-1" />
                                {geo}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Investment Criteria */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg">Investment Criteria</CardTitle>
                        <div className="flex gap-2">
                          {editingCriteria ? (
                            <>
                              <Button size="sm" onClick={() => saveEdits('criteria')} className="h-8">
                                <Save className="h-4 w-4 mr-1" />
                                Save
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => cancelEdits('criteria')} className="h-8">
                                <X className="h-4 w-4 mr-1" />
                                Cancel
                              </Button>
                            </>
                          ) : (
                            <Button size="sm" variant="outline" onClick={() => startEditing('criteria')} className="h-8">
                              <Edit3 className="h-4 w-4 mr-1" />
                              Edit Fields
                            </Button>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {formData.investmentCriteria.map((criterion, index) => (
                            <div key={index} className="flex items-start gap-2 text-sm">
                              {editingCriteria ? (
                                <div className="flex-1 flex gap-2">
                                  <Input
                                    value={criterion}
                                    onChange={(e) => updateArrayItem('investmentCriteria', index, e.target.value)}
                                    className="flex-1"
                                  />
                                  <Button size="sm" variant="ghost" onClick={() => removeArrayItem('investmentCriteria', index)}>
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              ) : (
                                <>
                                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                  <span>{criterion}</span>
                                </>
                              )}
                            </div>
                          ))}
                          {editingCriteria && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => addArrayItem('investmentCriteria', '')}
                              className="w-full"
                            >
                              <Plus className="h-4 w-4 mr-1" />
                              Add Criterion
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Risk Factors */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg">Risk Factors</CardTitle>
                        <div className="flex gap-2">
                          {editingRiskFactors ? (
                            <>
                              <Button size="sm" onClick={() => saveEdits('riskFactors')} className="h-8">
                                <Save className="h-4 w-4 mr-1" />
                                Save
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => cancelEdits('riskFactors')} className="h-8">
                                <X className="h-4 w-4 mr-1" />
                                Cancel
                              </Button>
                            </>
                          ) : (
                            <Button size="sm" variant="outline" onClick={() => startEditing('riskFactors')} className="h-8">
                              <Edit3 className="h-4 w-4 mr-1" />
                              Edit Fields
                            </Button>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {formData.riskFactors.map((risk, index) => (
                            <div key={index} className="flex items-start gap-2 text-sm">
                              {editingRiskFactors ? (
                                <div className="flex-1 flex gap-2">
                                  <Input
                                    value={risk}
                                    onChange={(e) => updateArrayItem('riskFactors', index, e.target.value)}
                                    className="flex-1"
                                  />
                                  <Button size="sm" variant="ghost" onClick={() => removeArrayItem('riskFactors', index)}>
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              ) : (
                                <>
                                  <AlertTriangle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                                  <span>{risk}</span>
                                </>
                              )}
                            </div>
                          ))}
                          {editingRiskFactors && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => addArrayItem('riskFactors', '')}
                              className="w-full"
                            >
                              <Plus className="h-4 w-4 mr-1" />
                              Add Risk Factor
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>

                     {/* Additional Refinement */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Refine Strategy</CardTitle>
                          <p className="text-sm text-muted-foreground">
                            Use AI to refine your investment strategy with additional requirements.
                          </p>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <Label htmlFor="refinePrompt" className="text-sm font-medium">
                              What would you like to refine?
                            </Label>
                            <Textarea
                              id="refinePrompt"
                              value={additionalPrompt}
                              onChange={(e) => setAdditionalPrompt(e.target.value)}
                              placeholder="Describe the changes you'd like to make to the strategy..."
                              rows={3}
                              className="mt-1"
                            />
                          </div>
                          
                          <div>
                            <Label className="text-sm font-medium">Suggested Prompts</Label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                              {[
                                "Focus more on ESG criteria and sustainability factors",
                                "Increase allocation to emerging markets for higher growth potential", 
                                "Add more defensive assets to reduce overall portfolio risk",
                                "Include co-investment opportunities with strategic partners",
                                "Emphasize technology disruption themes across sectors",
                                "Consider currency hedging strategies for international investments"
                              ].map((suggestion, index) => (
                                <Button
                                  key={index}
                                  variant="ghost"
                                  size="sm"
                                  className="justify-start text-left h-auto p-2 text-xs"
                                  onClick={() => setAdditionalPrompt(suggestion)}
                                >
                                  {suggestion}
                                </Button>
                              ))}
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button 
                              onClick={refineStrategy} 
                              disabled={!additionalPrompt.trim() || isLoading}
                              className="flex-1"
                            >
                              <Sparkles className="h-4 w-4 mr-2" />
                              {isLoading ? 'Refining...' : 'Refine Strategy'}
                            </Button>
                            {additionalPrompt && (
                              <Button 
                                variant="outline" 
                                onClick={() => setAdditionalPrompt('')}
                              >
                                Clear
                              </Button>
                            )}
                          </div>

                          {/* Refinement Preview */}
                          {showRefinementPreview && refinementChanges && renderRefinementPreview()}
                        </CardContent>
                      </Card>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );

      case 3:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Review & Submit
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Risk Level</Label>
                  <Input
                    value={formData.riskLevel}
                    readOnly
                    className="bg-muted"
                  />
                  <p className="text-xs text-muted-foreground">
                    Set in Step 2, edit there if needed
                  </p>
                </div>
              </div>

              {/* Move validators selection to bottom */}

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Summary</h3>
                  <div className="flex gap-2">
                    {editingSummary ? (
                      <>
                        <Button size="sm" onClick={() => saveEdits('summary')} className="h-8">
                          <Save className="h-4 w-4 mr-1" />
                          Save
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => cancelEdits('summary')} className="h-8">
                          <X className="h-4 w-4 mr-1" />
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => startEditing('summary')} className="h-8">
                        <Edit3 className="h-4 w-4 mr-1" />
                        Edit Fields
                      </Button>
                    )}
                  </div>
                </div>
                <div className="bg-muted rounded-lg p-4 space-y-3">
                  {editingSummary ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="editName">Name</Label>
                          <Input
                            id="editName"
                            value={formData.name}
                            onChange={(e) => updateFormData('name', e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="editAllocation">Target Allocation</Label>
                          <Input
                            id="editAllocation"
                            type="number"
                            value={formData.targetAllocation}
                            onChange={(e) => updateFormData('targetAllocation', e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="editDescription">Description</Label>
                        <Textarea
                          id="editDescription"
                          value={formData.description}
                          onChange={(e) => updateFormData('description', e.target.value)}
                          rows={3}
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Name:</span> {formData.name}
                        </div>
                        <div>
                          <span className="font-medium">Target Allocation:</span> ${parseInt(formData.targetAllocation || '0').toLocaleString()}M
                        </div>
                        <div>
                          <span className="font-medium">Expected Average Return:</span> {calculateGeometricAverageReturn()}%
                        </div>
                        <div>
                          <span className="font-medium">Time Horizon:</span> {formData.timeHorizon} years
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Description:</span> {formData.description}
                      </div>
                    </>
                  )}
                </div>

                {/* Strategy Summary */}
                {formData.aiGeneratedStrategy && (
                  <div className="space-y-4">
                    <h4 className="font-medium">Generated Strategy</h4>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-sm">{formData.aiGeneratedStrategy}</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-medium mb-2">Asset Classes</h5>
                        <div className="space-y-1">
                          {formData.assetClasses.map((ac, index) => (
                             <div key={index} className="text-sm text-muted-foreground">
                               {ac.name}: {ac.allocation}% ({ac.targetReturn}% expected return)
                             </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h5 className="font-medium mb-2">Target Sectors</h5>
                        <div className="flex flex-wrap gap-1">
                          {formData.sectors.slice(0, 3).map((sector, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">{sector}</Badge>
                          ))}
                          {formData.sectors.length > 3 && (
                            <span className="text-xs text-muted-foreground">+{formData.sectors.length - 3} more</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Separator />

              {/* Validators Selection - moved to bottom */}
              <div className="space-y-3">
                <Label>Select Validators *</Label>
                <p className="text-sm text-muted-foreground">Choose one or more team members to validate this investment target</p>
                <div className="space-y-2">
                  {[
                    { id: 'manager1', name: 'Sarah Chen', role: 'Portfolio Manager' },
                    { id: 'manager2', name: 'David Kim', role: 'Investment Director' },
                    { id: 'manager3', name: 'Lisa Wang', role: 'Senior Manager' },
                    { id: 'manager4', name: 'Mike Johnson', role: 'Partner' },
                    { id: 'manager5', name: 'Emily Rodriguez', role: 'Principal' }
                  ].map((validator) => (
                    <div key={validator.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={validator.id}
                        checked={formData.validators.includes(validator.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            updateFormData('validators', [...formData.validators, validator.id]);
                          } else {
                            updateFormData('validators', formData.validators.filter(id => id !== validator.id));
                          }
                        }}
                      />
                      <Label htmlFor={validator.id} className="text-sm cursor-pointer">
                        {validator.name} ({validator.role})
                      </Label>
                    </div>
                  ))}
                </div>
                {formData.validators.length > 0 && (
                  <div className="text-xs text-muted-foreground">
                    {formData.validators.length} validator{formData.validators.length > 1 ? 's' : ''} selected
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        );


      default:
        return null;
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return formData.selectedTypes.length > 0;
      case 1:
        const basicRequirements = formData.name && formData.description && formData.targetAllocation;
        if (formData.selectedTypes.includes('client-oriented')) {
          return basicRequirements && (formData.existingClient === 'new' ? (formData.clientName && formData.clientName.trim() !== '') : formData.existingClient);
        }
        return basicRequirements;
      case 2:
        return formData.aiGeneratedStrategy;
      case 3:
        return formData.expectedReturn && formData.timeHorizon && formData.riskLevel && formData.validators.length > 0;
      default:
        return false;
    }
  };

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Step {currentStep} of {totalSteps}</span>
          <span>{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
        </div>
        <Progress value={(currentStep / totalSteps) * 100} className="w-full" />
      </div>

      {/* Step Content */}
      {renderStep()}

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button 
          variant="outline" 
          onClick={handlePrev} 
          disabled={currentStep === 0}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>
        
        {currentStep === totalSteps ? (
          <div className="flex gap-2">
            <Button 
              variant="outline"
              onClick={handleSubmit} 
              disabled={!isStepValid()}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Save as Draft
            </Button>
            <Button 
              onClick={sendForValidation} 
              disabled={!isStepValid()}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Send for Validation
            </Button>
          </div>
        ) : (
          <Button 
            onClick={currentStep === totalSteps - 1 ? handleSubmit : handleNext} 
            disabled={!isStepValid() || isLoading}
          >
            {currentStep === totalSteps - 1 ? (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Submit
              </>
            ) : (
              <>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
};