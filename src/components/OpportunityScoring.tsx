import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { 
  Target,
  TrendingUp,
  Shield,
  Users,
  Lightbulb,
  DollarSign,
  Award,
  Info,
  Edit,
  Save,
  BarChart3,
  Zap,
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  Scale
} from 'lucide-react';

interface ScoringCriteria {
  id: string;
  name: string;
  description: string;
  weight: number;
  score: number;
  maxScore: number;
  rationale?: string;
  icon: React.ComponentType<any>;
  color: string;
}

interface OpportunityScoringProps {
  opportunityId: string;
  readonly?: boolean;
}

export const OpportunityScoring: React.FC<OpportunityScoringProps> = ({ 
  opportunityId, 
  readonly = false 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [selectedCriteria, setSelectedCriteria] = useState<ScoringCriteria | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(true);

  const [scoringCriteria, setScoringCriteria] = useState<ScoringCriteria[]>([
    {
      id: 'market_opportunity',
      name: 'Market Opportunity',
      description: 'Size, growth potential, and addressable market for the opportunity',
      weight: 18,
      score: 8.5,
      maxScore: 10,
      rationale: 'Large TAM of $50B+ with 15% CAGR. Strong market demand validation.',
      icon: Target,
      color: 'text-blue-500'
    },
    {
      id: 'team_quality',
      name: 'Team Quality',
      description: 'Experience, track record, and capability of the management team',
      weight: 18,
      score: 9.0,
      maxScore: 10,
      rationale: 'Exceptional team with proven track record. Previous successful exits.',
      icon: Users,
      color: 'text-purple-500'
    },
    {
      id: 'product_innovation',
      name: 'Product Innovation',
      description: 'Uniqueness, technological advantage, and competitive moat',
      weight: 14,
      score: 7.5,
      maxScore: 10,
      rationale: 'Strong product differentiation with proprietary technology.',
      icon: Lightbulb,
      color: 'text-yellow-500'
    },
    {
      id: 'financial_metrics',
      name: 'Financial Metrics',
      description: 'Revenue growth, unit economics, profitability potential',
      weight: 16,
      score: 8.0,
      maxScore: 10,
      rationale: 'Strong unit economics with path to profitability. 150% revenue growth.',
      icon: DollarSign,
      color: 'text-green-500'
    },
    {
      id: 'competitive_position',
      name: 'Competitive Position',
      description: 'Market position, competitive advantages, and defensibility',
      weight: 11,
      score: 7.0,
      maxScore: 10,
      rationale: 'Good market position but increasing competition.',
      icon: Shield,
      color: 'text-orange-500'
    },
    {
      id: 'execution_risk',
      name: 'Execution Risk',
      description: 'Ability to execute plan, operational risks, and mitigation strategies',
      weight: 9,
      score: 6.5,
      maxScore: 10,
      rationale: 'Some execution risks due to rapid scaling requirements.',
      icon: AlertTriangle,
      color: 'text-red-500'
    },
    {
      id: 'legal_assessment',
      name: 'Legal Assessment',
      description: 'Legal compliance, regulatory risks, IP protection, and contractual matters',
      weight: 10,
      score: 8.0,
      maxScore: 10,
      rationale: 'Strong IP portfolio with proper legal documentation. Minimal regulatory risks.',
      icon: Scale,
      color: 'text-cyan-500'
    },
    {
      id: 'strategic_fit',
      name: 'Strategic Fit',
      description: 'Alignment with fund strategy, portfolio synergies, and thesis match',
      weight: 4,
      score: 9.5,
      maxScore: 10,
      rationale: 'Perfect fit with our SaaS enterprise thesis and portfolio.',
      icon: Award,
      color: 'text-indigo-500'
    }
  ]);

  const calculateWeightedScore = () => {
    const totalWeightedScore = scoringCriteria.reduce((sum, criteria) => {
      return sum + (criteria.score * criteria.weight / 100);
    }, 0);
    return Math.round(totalWeightedScore * 10) / 10;
  };

  const getScoreColor = (score: number) => {
    if (score >= 8.5) return 'text-green-600';
    if (score >= 7.0) return 'text-yellow-600';
    if (score >= 5.0) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 9.0) return 'Excellent';
    if (score >= 8.0) return 'Very Good';
    if (score >= 7.0) return 'Good';
    if (score >= 6.0) return 'Fair';
    if (score >= 5.0) return 'Below Average';
    return 'Poor';
  };

  const updateCriteriaScore = (criteriaId: string, newScore: number) => {
    setScoringCriteria(prev => 
      prev.map(criteria => 
        criteria.id === criteriaId 
          ? { ...criteria, score: newScore }
          : criteria
      )
    );
  };

  const updateCriteriaRationale = (criteriaId: string, rationale: string) => {
    setScoringCriteria(prev => 
      prev.map(criteria => 
        criteria.id === criteriaId 
          ? { ...criteria, rationale }
          : criteria
      )
    );
  };

  const overallScore = calculateWeightedScore();

  return (
    <TooltipProvider>
      <Collapsible open={!isCollapsed} onOpenChange={(open) => setIsCollapsed(!open)}>
        <Card className="w-full">
          <CardHeader>
            <div className="flex items-center justify-between w-full">
              <CollapsibleTrigger className="flex items-center gap-2 flex-1 text-left">
                <BarChart3 className="h-5 w-5" />
                <CardTitle>Advanced Scoring Model</CardTitle>
                {isCollapsed && (
                  <div className="flex items-center gap-2 ml-4">
                    <span className="text-2xl font-bold">
                      {overallScore}
                    </span>
                    <span className="text-sm text-muted-foreground">/ 10.0</span>
                    <Badge 
                      variant="outline" 
                      className={`${getScoreColor(overallScore)} border-current`}
                    >
                      {getScoreLabel(overallScore)}
                    </Badge>
                  </div>
                )}
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-4 w-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-sm">
                    <p>
                      Our proprietary scoring model evaluates opportunities across 8 key dimensions 
                      with weighted criteria. Scores range from 0-10, with weights totaling 100%.
                    </p>
                  </TooltipContent>
                </Tooltip>
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ml-auto ${isCollapsed ? 'rotate-180' : ''}`} />
              </CollapsibleTrigger>
              {!readonly && (
                <div className="flex gap-2 ml-4">
                  {isEditing ? (
                    <Button size="sm" onClick={() => setIsEditing(false)}>
                      <Save className="h-4 w-4 mr-1" />
                      Save
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit Scores
                    </Button>
                  )}
                </div>
              )}
            </div>
          </CardHeader>
          <CollapsibleContent>
            <CardContent className="space-y-6">
              {/* Overall Score */}
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-3xl font-bold">
                    {overallScore}
                  </span>
                  <span className="text-lg text-muted-foreground">/ 10.0</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Badge 
                    variant="outline" 
                    className={`${getScoreColor(overallScore)} border-current`}
                  >
                    {getScoreLabel(overallScore)}
                  </Badge>
                  <Badge variant="secondary">
                    Weighted Score
                  </Badge>
                </div>
                <Progress value={overallScore * 10} className="w-full max-w-md mx-auto" />
              </div>

              <Separator />

              {/* Scoring Criteria */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Scoring Breakdown</h3>
                <div className="grid gap-4">
                  {scoringCriteria.map((criteria) => (
                    <Card key={criteria.id} className="border-l-4" style={{ borderLeftColor: 'hsl(var(--muted))' }}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <criteria.icon className={`h-5 w-5 ${criteria.color}`} />
                            <div>
                              <h4 className="font-medium">{criteria.name}</h4>
                              <p className="text-sm text-muted-foreground">{criteria.description}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <Badge variant="outline">
                              Weight: {criteria.weight}%
                            </Badge>
                            <div className="text-right">
                              <div className={`text-lg font-bold ${getScoreColor(criteria.score)}`}>
                                {criteria.score.toFixed(1)}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                / {criteria.maxScore}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center gap-4">
                            <div className="flex-1">
                              <Progress 
                                value={(criteria.score / criteria.maxScore) * 100} 
                                className="h-2"
                              />
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {((criteria.score / criteria.maxScore) * 100).toFixed(0)}%
                            </div>
                          </div>

                          {isEditing ? (
                            <div className="space-y-3">
                              <div>
                                <Label className="text-sm">Score: {criteria.score.toFixed(1)}</Label>
                                <Slider
                                  value={[criteria.score]}
                                  onValueChange={(value) => updateCriteriaScore(criteria.id, value[0])}
                                  max={criteria.maxScore}
                                  min={0}
                                  step={0.5}
                                  className="mt-2"
                                />
                              </div>
                              <div>
                                <Label className="text-sm">Rationale</Label>
                                <Textarea
                                  value={criteria.rationale || ''}
                                  onChange={(e) => updateCriteriaRationale(criteria.id, e.target.value)}
                                  placeholder="Enter scoring rationale..."
                                  className="mt-1"
                                  rows={2}
                                />
                              </div>
                            </div>
                          ) : (
                            criteria.rationale && (
                              <div className="bg-muted/50 rounded-md p-3">
                                <p className="text-sm">
                                  <strong>Rationale:</strong> {criteria.rationale}
                                </p>
                              </div>
                            )
                          )}

                          <div className="flex justify-between items-center">
                            <div className="text-sm text-muted-foreground">
                              Weighted Contribution: {((criteria.score * criteria.weight) / 100).toFixed(2)} points
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setSelectedCriteria(criteria);
                                setShowDetailsDialog(true);
                              }}
                            >
                              <Info className="h-3 w-3 mr-1" />
                              Details
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Score Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {scoringCriteria.filter(c => c.score >= 8.0).length}
                  </div>
                    <div className="text-sm text-muted-foreground">
                      Excellent Scores
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-600">
                      {scoringCriteria.filter(c => c.score >= 6.0 && c.score < 8.0).length}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Areas for Improvement
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-red-600">
                      {scoringCriteria.filter(c => c.score < 6.0).length}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Risk Areas
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

        {/* Details Dialog */}
        <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {selectedCriteria?.icon && (
                  <selectedCriteria.icon className={`h-5 w-5 ${selectedCriteria.color}`} />
                )}
                {selectedCriteria?.name} - Detailed View
              </DialogTitle>
            </DialogHeader>
            {selectedCriteria && (
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedCriteria.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Scoring Details</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Current Score:</span>
                        <span className={`font-bold ${getScoreColor(selectedCriteria.score)}`}>
                          {selectedCriteria.score.toFixed(1)} / {selectedCriteria.maxScore}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Weight:</span>
                        <span className="font-medium">{selectedCriteria.weight}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Weighted Contribution:</span>
                        <span className="font-medium">
                          {((selectedCriteria.score * selectedCriteria.weight) / 100).toFixed(2)} points
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Score Distribution</h4>
                    <div className="space-y-2">
                      <Progress 
                        value={(selectedCriteria.score / selectedCriteria.maxScore) * 100} 
                        className="h-3"
                      />
                      <div className="text-sm text-muted-foreground text-center">
                        {((selectedCriteria.score / selectedCriteria.maxScore) * 100).toFixed(1)}% of maximum
                      </div>
                    </div>
                  </div>
                </div>

                {selectedCriteria.rationale && (
                  <div>
                    <h4 className="font-medium mb-2">Rationale</h4>
                    <div className="bg-muted/50 rounded-md p-3">
                      <p className="text-sm">{selectedCriteria.rationale}</p>
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="font-medium mb-2">Scoring Guidelines</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="font-medium text-green-600">Excellent (8.5-10)</div>
                      <p className="text-muted-foreground">Outstanding performance, minimal concerns</p>
                    </div>
                    <div>
                      <div className="font-medium text-blue-600">Very Good (7.5-8.4)</div>
                      <p className="text-muted-foreground">Strong performance with minor areas to watch</p>
                    </div>
                    <div>
                      <div className="font-medium text-yellow-600">Good (6.5-7.4)</div>
                      <p className="text-muted-foreground">Solid performance with some improvement opportunities</p>
                    </div>
                    <div>
                      <div className="font-medium text-red-600">Needs Attention (Below 6.5)</div>
                      <p className="text-muted-foreground">Significant concerns requiring mitigation</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
    </TooltipProvider>
  );
};