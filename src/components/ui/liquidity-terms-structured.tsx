import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { Plus, X, Clock, DollarSign, Calendar } from 'lucide-react';

interface LiquidityTerm {
  id: string;
  type: 'redemption' | 'withdrawal' | 'transfer' | 'secondary_sale' | 'distribution';
  frequency: 'monthly' | 'quarterly' | 'semi-annually' | 'annually' | 'on-demand' | 'event-driven';
  noticePeriod: number; // in days
  noticePeriodUnit: 'days' | 'months';
  minimumAmount?: number;
  maximumAmount?: number;
  fees?: number; // percentage
  lockupPeriod?: number; // in months
  restrictions?: string;
  enabled: boolean;
}

interface LiquidityTermsStructuredProps {
  value?: LiquidityTerm[];
  onChange?: (value: LiquidityTerm[]) => void;
  disabled?: boolean;
  className?: string;
}

const DEFAULT_LIQUIDITY_TERMS: Partial<LiquidityTerm>[] = [
  {
    type: 'redemption',
    frequency: 'quarterly',
    noticePeriod: 90,
    noticePeriodUnit: 'days',
    fees: 0,
    enabled: true
  },
  {
    type: 'withdrawal',
    frequency: 'monthly',
    noticePeriod: 30,
    noticePeriodUnit: 'days',
    fees: 0.5,
    enabled: false
  },
  {
    type: 'transfer',
    frequency: 'on-demand',
    noticePeriod: 5,
    noticePeriodUnit: 'days',
    fees: 0.25,
    enabled: true
  }
];

const LIQUIDITY_TYPES = [
  { value: 'redemption', label: 'Redemption', icon: DollarSign },
  { value: 'withdrawal', label: 'Withdrawal', icon: DollarSign },
  { value: 'transfer', label: 'Transfer', icon: Calendar },
  { value: 'secondary_sale', label: 'Secondary Sale', icon: DollarSign },
  { value: 'distribution', label: 'Distribution', icon: Clock }
];

const FREQUENCY_OPTIONS = [
  { value: 'on-demand', label: 'On Demand' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'semi-annually', label: 'Semi-Annually' },
  { value: 'annually', label: 'Annually' },
  { value: 'event-driven', label: 'Event Driven' }
];

export const LiquidityTermsStructured = ({ 
  value = [], 
  onChange, 
  disabled,
  className 
}: LiquidityTermsStructuredProps) => {
  const [liquidityTerms, setLiquidityTerms] = useState<LiquidityTerm[]>(
    value.length > 0 ? value : DEFAULT_LIQUIDITY_TERMS.map((term, index) => ({
      id: `term_${index}`,
      ...term
    })) as LiquidityTerm[]
  );

  useEffect(() => {
    if (value.length > 0) {
      setLiquidityTerms(value);
    }
  }, [value]);

  const updateTerms = (newTerms: LiquidityTerm[]) => {
    setLiquidityTerms(newTerms);
    onChange?.(newTerms);
  };

  const addTerm = () => {
    const newTerm: LiquidityTerm = {
      id: `term_${Date.now()}`,
      type: 'redemption',
      frequency: 'quarterly',
      noticePeriod: 30,
      noticePeriodUnit: 'days',
      fees: 0,
      enabled: true
    };
    updateTerms([...liquidityTerms, newTerm]);
  };

  const updateTerm = (id: string, updates: Partial<LiquidityTerm>) => {
    const updatedTerms = liquidityTerms.map(term =>
      term.id === id ? { ...term, ...updates } : term
    );
    updateTerms(updatedTerms);
  };

  const removeTerm = (id: string) => {
    const updatedTerms = liquidityTerms.filter(term => term.id !== id);
    updateTerms(updatedTerms);
  };

  const getTypeIcon = (type: string) => {
    const typeConfig = LIQUIDITY_TYPES.find(t => t.value === type);
    const IconComponent = typeConfig?.icon || DollarSign;
    return <IconComponent className="h-4 w-4" />;
  };

  const formatSummary = () => {
    const enabledTerms = liquidityTerms.filter(term => term.enabled);
    if (enabledTerms.length === 0) return "No liquidity terms defined";
    
    return enabledTerms.map(term => {
      const typeConfig = LIQUIDITY_TYPES.find(t => t.value === term.type);
      const frequencyConfig = FREQUENCY_OPTIONS.find(f => f.value === term.frequency);
      return `${typeConfig?.label || term.type}: ${frequencyConfig?.label || term.frequency} (${term.noticePeriod} ${term.noticePeriodUnit} notice)`;
    }).join(', ');
  };

  if (disabled) {
    return (
      <div className={cn('p-4 bg-muted rounded-md', className)}>
        <div className="text-sm font-medium mb-2">Liquidity Terms Summary:</div>
        <div className="text-sm">{formatSummary()}</div>
      </div>
    );
  }

  return (
    <div className={cn('w-full space-y-4', className)}>
      {/* Summary for collapsed view */}
      <div className="p-3 bg-muted/50 rounded-md">
        <div className="text-sm font-medium mb-1">Liquidity Terms Summary:</div>
        <div className="text-sm text-muted-foreground">{formatSummary()}</div>
      </div>

      {/* Individual Terms */}
      <div className="space-y-3">
        {liquidityTerms.map((term) => (
          <Card key={term.id} className={cn(!term.enabled && "opacity-60")}>
            <CardContent className="pt-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getTypeIcon(term.type)}
                    <Select
                      value={term.type}
                      onValueChange={(value: any) => updateTerm(term.id, { type: value })}
                    >
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-background border shadow-md z-50">
                        {LIQUIDITY_TYPES.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={term.enabled}
                      onCheckedChange={(checked) => updateTerm(term.id, { enabled: checked })}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeTerm(term.id)}
                      className="h-6 w-6 p-0"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-xs">Frequency</Label>
                    <Select
                      value={term.frequency}
                      onValueChange={(value: any) => updateTerm(term.id, { frequency: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-background border shadow-md z-50">
                        {FREQUENCY_OPTIONS.map(freq => (
                          <SelectItem key={freq.value} value={freq.value}>
                            {freq.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-xs">Notice Period</Label>
                    <div className="flex gap-1">
                      <Input
                        type="number"
                        value={term.noticePeriod}
                        onChange={(e) => updateTerm(term.id, { noticePeriod: Number(e.target.value) })}
                        className="flex-1"
                        min="0"
                      />
                      <Select
                        value={term.noticePeriodUnit}
                        onValueChange={(value: any) => updateTerm(term.id, { noticePeriodUnit: value })}
                      >
                        <SelectTrigger className="w-20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-background border shadow-md z-50">
                          <SelectItem value="days">Days</SelectItem>
                          <SelectItem value="months">Months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label className="text-xs">Fees (%)</Label>
                    <Input
                      type="number"
                      value={term.fees || 0}
                      onChange={(e) => updateTerm(term.id, { fees: Number(e.target.value) })}
                      step="0.1"
                      min="0"
                      max="100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs">Minimum Amount</Label>
                    <Input
                      type="number"
                      value={term.minimumAmount || ''}
                      onChange={(e) => updateTerm(term.id, { minimumAmount: Number(e.target.value) || undefined })}
                      placeholder="No minimum"
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Maximum Amount</Label>
                    <Input
                      type="number"
                      value={term.maximumAmount || ''}
                      onChange={(e) => updateTerm(term.id, { maximumAmount: Number(e.target.value) || undefined })}
                      placeholder="No maximum"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-xs">Additional Restrictions</Label>
                  <Textarea
                    value={term.restrictions || ''}
                    onChange={(e) => updateTerm(term.id, { restrictions: e.target.value })}
                    placeholder="Any additional terms or restrictions..."
                    rows={2}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add New Term */}
      <Button
        type="button"
        variant="outline"
        onClick={addTerm}
        className="w-full"
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Liquidity Term
      </Button>
    </div>
  );
};