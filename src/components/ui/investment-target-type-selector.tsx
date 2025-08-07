import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { 
  Target, 
  TrendingUp, 
  Shield, 
  Leaf, 
  Zap, 
  AlertTriangle, 
  Users, 
  User,
  ChevronRight
} from 'lucide-react';

export interface InvestmentTargetType {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  examples: string[];
  keyFields: string[];
}

export const INVESTMENT_TARGET_TYPES: InvestmentTargetType[] = [
  {
    id: 'strategic-allocation',
    name: 'Strategic Allocation Targets',
    description: 'Long-term structural positioning of the portfolio',
    icon: Target,
    color: 'bg-blue-50 border-blue-200 text-blue-900',
    examples: [
      '60% equities, 30% bonds, 10% alternatives',
      '50% domestic, 30% developed international, 20% EM',
      '≥20% of assets in T+1 liquid instruments',
      'Target portfolio beta ≤ 1; max volatility at 10%'
    ],
    keyFields: ['assetClassAllocation', 'geographicAllocation', 'liquidityTargets', 'riskBudgeting']
  },
  {
    id: 'return-oriented',
    name: 'Return-Oriented Targets',
    description: 'Targets based on performance expectations',
    icon: TrendingUp,
    color: 'bg-green-50 border-green-200 text-green-900',
    examples: [
      '≥12% IRR for private equity deals',
      '5% net yield across fixed income investments',
      'Outperform S&P 500 by 200 bps over 3 years',
      'Double capital in 7 years'
    ],
    keyFields: ['targetIRR', 'yieldObjectives', 'benchmarkOutperformance', 'totalReturnGoals']
  },
  {
    id: 'risk-management',
    name: 'Risk Management Targets',
    description: 'Constraints to protect capital and reduce volatility',
    icon: Shield,
    color: 'bg-amber-50 border-amber-200 text-amber-900',
    examples: [
      '≤ -10% in any 12-month period',
      'No single holding >5% of portfolio',
      '80% of foreign exposure hedged',
      'Fixed income duration between 4–6 years'
    ],
    keyFields: ['maxDrawdown', 'diversificationLimits', 'currencyHedging', 'durationLimits']
  },
  {
    id: 'thematic-impact',
    name: 'Thematic / Impact Targets',
    description: 'Goals aligned with sustainability, ethics, or thematic trends',
    icon: Leaf,
    color: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    examples: [
      'Portfolio ESG score ≥ 80th percentile',
      '30% allocation to climate-positive companies',
      '100% Shariah-compliant assets',
      '25% of investments aligned with UN SDGs'
    ],
    keyFields: ['esgExposure', 'climateGoals', 'faithBasedCompliance', 'sdgAlignment']
  },
  {
    id: 'tactical-opportunistic',
    name: 'Tactical / Opportunistic Targets',
    description: 'Short-term or flexible positioning',
    icon: Zap,
    color: 'bg-purple-50 border-purple-200 text-purple-900',
    examples: [
      'Deploy $5M in next 90 days',
      '15% max for IPO/merger arbitrage plays',
      'Overweight tech by 10% until year-end',
      'Identify distressed asset buys in next quarter'
    ],
    keyFields: ['cashDeploymentTargets', 'eventDrivenAllocation', 'sectorOverweight', 'specialSituations']
  },
  {
    id: 'constraints-guardrails',
    name: 'Constraints and Guardrails',
    description: 'Negative or limiting criteria to define investable universe',
    icon: AlertTriangle,
    color: 'bg-red-50 border-red-200 text-red-900',
    examples: [
      'No exposure to weapons, tobacco, gambling',
      'Portfolio leverage <2x',
      'No investments in sanctioned countries',
      'Min $250k, Max $5M per position'
    ],
    keyFields: ['sectorExclusion', 'leverageCaps', 'jurisdictionalBans', 'ticketSizes']
  },
  {
    id: 'qualitative-fit',
    name: 'Qualitative Fit Criteria',
    description: 'Used in deal or manager evaluation beyond financial metrics',
    icon: Users,
    color: 'bg-indigo-50 border-indigo-200 text-indigo-900',
    examples: [
      'Only healthcare-focused buyouts',
      'Clear path to liquidity within 5 years',
      'Board includes independent directors',
      'At least one prior successful exit'
    ],
    keyFields: ['strategicFit', 'exitReadiness', 'governanceQuality', 'managementTrackRecord']
  },
  {
    id: 'client-oriented',
    name: 'Client-Oriented Targets',
    description: 'Defined by individual client objectives, risk tolerance, and life circumstances',
    icon: User,
    color: 'bg-pink-50 border-pink-200 text-pink-900',
    examples: [
      'Generate $150K/year inflation-adjusted from age 65 onwards',
      'Preserve $5M for heirs; minimize estate tax',
      'College fund target of $300K in 12 years',
      'Max 8% annual volatility; capital preservation mandate'
    ],
    keyFields: ['retirementIncome', 'wealthTransfer', 'timeHorizonGoals', 'riskToleranceLimits']
  }
];

interface InvestmentTargetTypeSelectorProps {
  selectedTypes: string[];
  onSelectionChange: (selectedTypes: string[]) => void;
  onContinue: () => void;
  className?: string;
}

export const InvestmentTargetTypeSelector: React.FC<InvestmentTargetTypeSelectorProps> = ({
  selectedTypes,
  onSelectionChange,
  onContinue,
  className
}) => {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const handleTypeToggle = (typeId: string) => {
    const isSelected = selectedTypes.includes(typeId);
    if (isSelected) {
      onSelectionChange(selectedTypes.filter(id => id !== typeId));
    } else {
      onSelectionChange([...selectedTypes, typeId]);
    }
  };

  const TypeCard = ({ type }: { type: InvestmentTargetType }) => {
    const isSelected = selectedTypes.includes(type.id);
    const isExpanded = expandedCard === type.id;
    const Icon = type.icon;

    return (
      <Card 
        className={cn(
          'cursor-pointer transition-all duration-200 hover:shadow-md',
          isSelected ? 'ring-2 ring-primary shadow-md' : '',
          type.color
        )}
        onClick={() => handleTypeToggle(type.id)}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <Checkbox 
                checked={isSelected}
                onChange={() => {}} // Handled by card click
                className="mt-1"
              />
              <Icon className="h-6 w-6 mt-1" />
              <div>
                <CardTitle className="text-base">{type.name}</CardTitle>
                <p className="text-sm opacity-80 mt-1">{type.description}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="p-1 h-8 w-8"
              onClick={(e) => {
                e.stopPropagation();
                setExpandedCard(isExpanded ? null : type.id);
              }}
            >
              <ChevronRight 
                className={cn(
                  "h-4 w-4 transition-transform",
                  isExpanded ? "rotate-90" : ""
                )}
              />
            </Button>
          </div>
        </CardHeader>
        
        {isExpanded && (
          <CardContent className="pt-0">
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-sm mb-2">Examples:</h4>
                <ul className="space-y-1">
                  {type.examples.map((example, index) => (
                    <li key={index} className="text-sm opacity-80 flex items-start">
                      <span className="mr-2">•</span>
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-medium text-sm mb-2">Key Fields Generated:</h4>
                <div className="flex flex-wrap gap-1">
                  {type.keyFields.map((field, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    );
  };

  return (
    <div className={cn('space-y-6', className)}>
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Select Investment Target Types</h2>
        <p className="text-muted-foreground">
          Choose one or more target types that will influence the structure and fields of your investment target.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {INVESTMENT_TARGET_TYPES.map((type) => (
          <TypeCard key={type.id} type={type} />
        ))}
      </div>

      {selectedTypes.length > 0 && (
        <div className="bg-muted/50 rounded-lg p-4">
          <h3 className="font-medium mb-2">Selected Types ({selectedTypes.length}):</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedTypes.map((typeId) => {
              const type = INVESTMENT_TARGET_TYPES.find(t => t.id === typeId);
              if (!type) return null;
              const Icon = type.icon;
              return (
                <Badge key={typeId} variant="secondary" className="px-3 py-1">
                  <Icon className="h-3 w-3 mr-1" />
                  {type.name}
                </Badge>
              );
            })}
          </div>
          
          <Button 
            onClick={onContinue}
            className="w-full"
            size="lg"
          >
            Continue with Selected Types
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      )}
    </div>
  );
};