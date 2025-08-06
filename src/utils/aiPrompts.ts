// AI Prompt suggestions for different field types
export const getAISuggestedPrompts = (fieldType: string): string[] => {
  const prompts: Record<string, string[]> = {
    investmentThesis: [
      'Generate a comprehensive investment thesis highlighting market opportunity, competitive positioning, management quality, and expected returns',
      'Focus on value creation drivers including organic growth, operational improvements, and strategic initiatives',
      'Emphasize risk-adjusted returns and portfolio fit within our investment mandate',
      'Analyze secular trends, defensibility, and scalability of the business model'
    ],
    exitStrategy: [
      'Outline strategic exit options including IPO readiness timeline and strategic acquirer analysis',
      'Evaluate secondary market opportunities and buyer profiles with expected valuation multiples',
      'Analyze market consolidation trends and potential roll-up opportunities',
      'Assess optimal exit timing based on market cycles and company maturity'
    ],
    swotAnalysis: [
      'Comprehensive SWOT analysis with quantified strengths, actionable weaknesses, market opportunities, and risk mitigation strategies',
      'Focus on competitive positioning, market dynamics, and strategic advantages vs. industry peers',
      'Emphasize ESG factors, regulatory landscape, and technology disruption risks',
      'Highlight scalability factors, key person dependencies, and operational leverage opportunities'
    ],
    competitiveAdvantage: [
      'Analyze sustainable competitive moats including technology IP, network effects, brand strength, and regulatory barriers',
      'Evaluate market share dynamics, switching costs, and customer loyalty metrics',
      'Assess operational excellence including cost structure advantages and supply chain optimization',
      'Focus on first-mover advantages, partnerships, and strategic positioning vs. emerging competitors'
    ],
    keyPersonnel: [
      'Profile executive team backgrounds, track records, and specific industry expertise relevant to value creation',
      'Highlight previous successful exits, turnaround experience, and scaling achievements',
      'Analyze team composition, succession planning, and key person risk mitigation strategies',
      'Assess cultural fit, incentive alignment, and proven execution capability in similar market conditions'
    ],
    trackRecord: [
      'Detail quantified investment performance including IRR, MOIC, and exit success rates across market cycles',
      'Highlight operational value creation including revenue growth acceleration, margin expansion, and efficiency gains',
      'Showcase industry recognition, awards, and peer comparison of performance metrics',
      'Document crisis management, value preservation strategies, and stakeholder relationship strength'
    ],
    opportunityDescription: [
      'Compelling executive summary highlighting unique value proposition, market positioning, and investment highlights',
      'Focus on business model innovation, competitive differentiation, and scalability factors',
      'Emphasize market timing, regulatory tailwinds, and demographic/secular growth drivers',
      'Structure around investment highlights, business overview, and strategic rationale'
    ],
    distributionPolicy: [
      'Outline distribution timing, preferred return structures, and cash flow waterfall mechanics',
      'Detail income vs. capital appreciation focus and tax optimization strategies',
      'Analyze liquidity provisions, early distribution policies, and investor communication protocols',
      'Compare to industry standards and highlight investor-friendly terms'
    ],
    liquidityTerms: [
      'Structure redemption policies, notice periods, and valuation methodologies for secondary transactions',
      'Detail gate provisions, suspension triggers, and fairness opinions for liquidity events',
      'Analyze market-making provisions, transfer restrictions, and investor protection mechanisms',
      'Compare liquidity terms to peer funds and highlight competitive advantages'
    ],
    marketSize: [
      'Quantify total addressable market (TAM), serviceable addressable market (SAM), and serviceable obtainable market (SOM)',
      'Analyze market growth rates, penetration assumptions, and competitive landscape evolution',
      'Validate market sizing through bottom-up and top-down methodologies',
      'Assess market fragmentation, consolidation trends, and barrier to entry dynamics'
    ],
    riskProfile: [
      'Comprehensive risk assessment including market, operational, financial, and regulatory risks',
      'Quantify key risk factors with probability-weighted scenarios and sensitivity analysis',
      'Detail risk mitigation strategies, insurance coverage, and contingency planning',
      'Compare risk profile to portfolio target allocation and risk-adjusted return expectations'
    ],
    notes: [
      'Strategic observations on market timing, competitive dynamics, and value creation opportunities',
      'Internal team perspectives on management quality, execution risk, and partnership potential',
      'Key due diligence findings, red flags identified, and areas requiring additional investigation',
      'Investment committee considerations, stakeholder alignment, and decision-making framework'
    ],
    comment: [
      'Provide investment committee perspective on opportunity attractiveness and strategic fit',
      'Share due diligence insights focusing on key strengths, concerns, and value creation potential',
      'Offer market timing observations and competitive positioning analysis',
      'Recommend next steps for evaluation process and decision timeline'
    ]
  };
  
  return prompts[fieldType] || [
    'Generate comprehensive analysis relevant to this field with specific data points and actionable insights',
    'Focus on quantifiable metrics, industry benchmarks, and strategic implications',
    'Provide structured analysis with clear recommendations and risk considerations',
    'Emphasize actionable insights that support investment decision-making process'
  ];
};