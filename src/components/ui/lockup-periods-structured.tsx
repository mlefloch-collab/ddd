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
import { Plus, X, Lock, Calendar, AlertTriangle } from 'lucide-react';

interface LockupPeriod {
  id: string;
  type: 'hard_lockup' | 'soft_lockup' | 'rolling_lockup' | 'staggered_lockup' | 'conditional_lockup';
  duration: number;
  durationUnit: 'months' | 'years';
  startDate?: 'first_close' | 'final_close' | 'investment_date' | 'custom';
  customStartDate?: Date;
  earlyReleaseConditions?: string;
  penaltyRate?: number; // percentage penalty for early release
  exemptions?: string;
  minimumRetention?: number; // percentage that must remain locked
  enabled: boolean;
}

interface LockupPeriodsStructuredProps {
  value?: LockupPeriod[];
  onChange?: (value: LockupPeriod[]) => void;
  disabled?: boolean;
  className?: string;
}

const DEFAULT_LOCKUP_PERIODS: Partial<LockupPeriod>[] = [
  {
    type: 'hard_lockup',
    duration: 12,
    durationUnit: 'months',
    startDate: 'first_close',
    enabled: true
  },
  {
    type: 'soft_lockup',
    duration: 24,
    durationUnit: 'months',
    startDate: 'first_close',
    penaltyRate: 2.0,
    enabled: false
  }
];

const LOCKUP_TYPES = [
  { 
    value: 'hard_lockup', 
    label: 'Hard Lockup', 
    description: 'No withdrawals permitted during period',
    icon: Lock 
  },
  { 
    value: 'soft_lockup', 
    label: 'Soft Lockup', 
    description: 'Early withdrawal with penalties',
    icon: AlertTriangle 
  },
  { 
    value: 'rolling_lockup', 
    label: 'Rolling Lockup', 
    description: 'Lockup applies to each capital contribution',
    icon: Calendar 
  },
  { 
    value: 'staggered_lockup', 
    label: 'Staggered Lockup', 
    description: 'Graduated release over time',
    icon: Calendar 
  },
  { 
    value: 'conditional_lockup', 
    label: 'Conditional Lockup', 
    description: 'Subject to performance or other conditions',
    icon: AlertTriangle 
  }
];

const START_DATE_OPTIONS = [
  { value: 'first_close', label: 'First Close Date' },
  { value: 'final_close', label: 'Final Close Date' },
  { value: 'investment_date', label: 'Investment Date' },
  { value: 'custom', label: 'Custom Date' }
];

export const LockupPeriodsStructured = ({ 
  value = [], 
  onChange, 
  disabled,
  className 
}: LockupPeriodsStructuredProps) => {
  const [lockupPeriods, setLockupPeriods] = useState<LockupPeriod[]>(
    value.length > 0 ? value : DEFAULT_LOCKUP_PERIODS.map((period, index) => ({
      id: `lockup_${index}`,
      ...period
    })) as LockupPeriod[]
  );

  useEffect(() => {
    if (value.length > 0) {
      setLockupPeriods(value);
    }
  }, [value]);

  const updatePeriods = (newPeriods: LockupPeriod[]) => {
    setLockupPeriods(newPeriods);
    onChange?.(newPeriods);
  };

  const addPeriod = () => {
    const newPeriod: LockupPeriod = {
      id: `lockup_${Date.now()}`,
      type: 'hard_lockup',
      duration: 12,
      durationUnit: 'months',
      startDate: 'first_close',
      enabled: true
    };
    updatePeriods([...lockupPeriods, newPeriod]);
  };

  const updatePeriod = (id: string, updates: Partial<LockupPeriod>) => {
    const updatedPeriods = lockupPeriods.map(period =>
      period.id === id ? { ...period, ...updates } : period
    );
    updatePeriods(updatedPeriods);
  };

  const removePeriod = (id: string) => {
    const updatedPeriods = lockupPeriods.filter(period => period.id !== id);
    updatePeriods(updatedPeriods);
  };

  const getTypeIcon = (type: string) => {
    const typeConfig = LOCKUP_TYPES.find(t => t.value === type);
    const IconComponent = typeConfig?.icon || Lock;
    return <IconComponent className="h-4 w-4" />;
  };

  const getTypeColor = (type: string) => {
    const colors = {
      hard_lockup: 'bg-red-50 text-red-700 border-red-200',
      soft_lockup: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      rolling_lockup: 'bg-blue-50 text-blue-700 border-blue-200',
      staggered_lockup: 'bg-green-50 text-green-700 border-green-200',
      conditional_lockup: 'bg-purple-50 text-purple-700 border-purple-200'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-50 text-gray-700 border-gray-200';
  };

  const formatSummary = () => {
    const enabledPeriods = lockupPeriods.filter(period => period.enabled);
    if (enabledPeriods.length === 0) return "No lockup periods defined";
    
    return enabledPeriods.map(period => {
      const typeConfig = LOCKUP_TYPES.find(t => t.value === period.type);
      return `${typeConfig?.label || period.type}: ${period.duration} ${period.durationUnit}`;
    }).join(', ');
  };

  if (disabled) {
    return (
      <div className={cn('p-4 bg-muted rounded-md', className)}>
        <div className="text-sm font-medium mb-2">Lockup Periods Summary:</div>
        <div className="text-sm">{formatSummary()}</div>
      </div>
    );
  }

  return (
    <div className={cn('w-full space-y-4', className)}>
      {/* Summary for collapsed view */}
      <div className="p-3 bg-muted/50 rounded-md">
        <div className="text-sm font-medium mb-1">Lockup Periods Summary:</div>
        <div className="text-sm text-muted-foreground">{formatSummary()}</div>
      </div>

      {/* Individual Lockup Periods */}
      <div className="space-y-3">
        {lockupPeriods.map((period) => {
          const typeConfig = LOCKUP_TYPES.find(t => t.value === period.type);
          
          return (
            <Card key={period.id} className={cn(!period.enabled && "opacity-60")}>
              <CardContent className="pt-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(period.type)}
                      <Select
                        value={period.type}
                        onValueChange={(value: any) => updatePeriod(period.id, { type: value })}
                      >
                        <SelectTrigger className="w-48">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-background border shadow-md z-50">
                          {LOCKUP_TYPES.map(type => (
                            <SelectItem key={type.value} value={type.value}>
                              <div>
                                <div className="font-medium">{type.label}</div>
                                <div className="text-xs text-muted-foreground">{type.description}</div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Badge variant="outline" className={getTypeColor(period.type)}>
                        {typeConfig?.label}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={period.enabled}
                        onCheckedChange={(checked) => updatePeriod(period.id, { enabled: checked })}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removePeriod(period.id)}
                        className="h-6 w-6 p-0"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-xs">Duration</Label>
                      <div className="flex gap-1">
                        <Input
                          type="number"
                          value={period.duration}
                          onChange={(e) => updatePeriod(period.id, { duration: Number(e.target.value) })}
                          className="flex-1"
                          min="1"
                        />
                        <Select
                          value={period.durationUnit}
                          onValueChange={(value: any) => updatePeriod(period.id, { durationUnit: value })}
                        >
                          <SelectTrigger className="w-24">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-background border shadow-md z-50">
                            <SelectItem value="months">Months</SelectItem>
                            <SelectItem value="years">Years</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label className="text-xs">Start Date</Label>
                      <Select
                        value={period.startDate || 'first_close'}
                        onValueChange={(value: any) => updatePeriod(period.id, { startDate: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-background border shadow-md z-50">
                          {START_DATE_OPTIONS.map(option => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {(period.type === 'soft_lockup' || period.type === 'conditional_lockup') && (
                      <div>
                        <Label className="text-xs">Penalty Rate (%)</Label>
                        <Input
                          type="number"
                          value={period.penaltyRate || 0}
                          onChange={(e) => updatePeriod(period.id, { penaltyRate: Number(e.target.value) })}
                          step="0.1"
                          min="0"
                          max="100"
                        />
                      </div>
                    )}
                  </div>

                  {period.type === 'staggered_lockup' && (
                    <div>
                      <Label className="text-xs">Minimum Retention (%)</Label>
                      <Input
                        type="number"
                        value={period.minimumRetention || 0}
                        onChange={(e) => updatePeriod(period.id, { minimumRetention: Number(e.target.value) })}
                        step="1"
                        min="0"
                        max="100"
                        placeholder="Percentage that must remain locked"
                      />
                    </div>
                  )}

                  <div>
                    <Label className="text-xs">Early Release Conditions</Label>
                    <Textarea
                      value={period.earlyReleaseConditions || ''}
                      onChange={(e) => updatePeriod(period.id, { earlyReleaseConditions: e.target.value })}
                      placeholder="Conditions under which early release may be permitted..."
                      rows={2}
                    />
                  </div>

                  <div>
                    <Label className="text-xs">Exemptions</Label>
                    <Textarea
                      value={period.exemptions || ''}
                      onChange={(e) => updatePeriod(period.id, { exemptions: e.target.value })}
                      placeholder="Any exemptions to the lockup period..."
                      rows={2}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Add New Lockup Period */}
      <Button
        type="button"
        variant="outline"
        onClick={addPeriod}
        className="w-full"
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Lockup Period
      </Button>
    </div>
  );
};