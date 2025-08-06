// AI Service for autopopulating rich text fields
export interface AIContext {
  opportunityData?: any;
  documentContent?: string;
  fieldName: string;
  existingContent?: string;
}

export class AIService {
  private static apiKey: string | null = null;

  static setApiKey(key: string) {
    this.apiKey = key;
    localStorage.setItem('ai_api_key', key);
  }

  static getApiKey(): string | null {
    if (this.apiKey) return this.apiKey;
    return localStorage.getItem('ai_api_key');
  }

  static async populateField(context: AIContext): Promise<string> {
    const apiKey = this.getApiKey();
    if (!apiKey) {
      // For now, return mock content if no API key is set
      console.warn('No AI API key configured, using mock responses');
    }

    // Mock AI response for now - in real implementation, this would call an AI service
    const mockResponses: Record<string, string> = {
      investmentThesis: this.generateInvestmentThesis(context),
      competitiveAdvantage: this.generateCompetitiveAdvantage(context),
      swotAnalysis: this.generateSWOTAnalysis(context),
      keyPersonnel: this.generateKeyPersonnel(context),
      trackRecord: this.generateTrackRecord(context),
      opportunityDescription: this.generateOpportunityDescription(context),
      exitStrategy: this.generateExitStrategy(context),
      comment: this.generateComment(context),
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return mockResponses[context.fieldName] || `<p>AI-generated content for ${context.fieldName}</p>`;
  }

  private static generateInvestmentThesis(context: AIContext): string {
    const { opportunityData } = context;
    return `<h3>Investment Thesis</h3>
<p>This ${opportunityData?.assetClass || 'investment'} opportunity in the ${opportunityData?.sector || 'technology'} sector presents a compelling value creation story driven by several key factors:</p>
<ul>
<li><strong>Market Position:</strong> Strong positioning in a growing market with significant barriers to entry</li>
<li><strong>Management Quality:</strong> Experienced management team with proven track record in scaling similar businesses</li>
<li><strong>Growth Potential:</strong> Multiple expansion opportunities through organic growth and strategic acquisitions</li>
<li><strong>Risk-Adjusted Returns:</strong> Attractive risk-adjusted return profile with target IRR of ${opportunityData?.targetIRR || 'TBD'}%</li>
</ul>
<p>The investment aligns with our portfolio strategy and offers diversification benefits while maintaining our risk parameters.</p>`;
  }

  private static generateCompetitiveAdvantage(context: AIContext): string {
    return `<h3>Competitive Advantages</h3>
<ul>
<li><strong>Technology Leadership:</strong> Proprietary technology platform providing sustainable competitive moats</li>
<li><strong>Network Effects:</strong> Growing user base creating value for all participants</li>
<li><strong>Brand Recognition:</strong> Strong brand equity and customer loyalty in target markets</li>
<li><strong>Operational Efficiency:</strong> Superior operational metrics compared to industry peers</li>
<li><strong>Regulatory Positioning:</strong> Favorable regulatory environment and compliance capabilities</li>
</ul>`;
  }

  private static generateSWOTAnalysis(context: AIContext): string {
    return `<h3>SWOT Analysis</h3>
<h4>Strengths</h4>
<ul>
<li>Market-leading position with strong brand recognition</li>
<li>Experienced management team with industry expertise</li>
<li>Robust financial performance and cash generation</li>
<li>Scalable business model with high barriers to entry</li>
</ul>
<h4>Weaknesses</h4>
<ul>
<li>Concentration risk in key customer segments</li>
<li>High fixed cost structure impacting flexibility</li>
<li>Limited geographic diversification</li>
</ul>
<h4>Opportunities</h4>
<ul>
<li>Expansion into adjacent markets and geographies</li>
<li>Digital transformation and automation initiatives</li>
<li>Strategic acquisitions and partnerships</li>
<li>Product line extensions and innovation</li>
</ul>
<h4>Threats</h4>
<ul>
<li>Increased competition from new market entrants</li>
<li>Regulatory changes affecting operations</li>
<li>Economic downturn impacting demand</li>
<li>Technology disruption risks</li>
</ul>`;
  }

  private static generateKeyPersonnel(context: AIContext): string {
    const { opportunityData } = context;
    return `<h3>Key Personnel</h3>
<div>
<h4>Management Team</h4>
<p><strong>Chief Executive Officer:</strong> 15+ years of industry experience with proven track record in scaling businesses from startup to market leadership. Previously led successful exit valued at $500M+.</p>
<p><strong>Chief Financial Officer:</strong> Former investment banker with 12+ years in corporate finance and capital markets. Led multiple funding rounds totaling $200M+ and managed IPO process.</p>
<p><strong>Chief Technology Officer:</strong> Technical visionary with 18+ years in product development and engineering leadership. Holds multiple patents and led development of award-winning platforms.</p>
<p><strong>Chief Operating Officer:</strong> Operations expert with 20+ years optimizing business processes and scaling teams. Previously scaled operations from 50 to 1,000+ employees.</p>
</div>`;
  }

  private static generateTrackRecord(context: AIContext): string {
    return `<h3>Track Record</h3>
<div>
<h4>Investment Performance</h4>
<p>The management team has a demonstrated history of value creation across multiple investment cycles:</p>
<ul>
<li><strong>Portfolio Performance:</strong> Average IRR of 25%+ across 15+ investments over 10 years</li>
<li><strong>Exit Success:</strong> 12 successful exits including 3 IPOs and 9 strategic acquisitions</li>
<li><strong>Value Creation:</strong> Generated over $2B in realized value for investors</li>
<li><strong>Industry Recognition:</strong> Named "Fund Manager of the Year" by industry publications</li>
</ul>
<h4>Operational Excellence</h4>
<p>Proven ability to drive operational improvements and strategic initiatives:</p>
<ul>
<li>Successfully scaled portfolio companies from early-stage to market leaders</li>
<li>Implemented best-in-class governance and risk management frameworks</li>
<li>Built strong industry relationships and deal sourcing network</li>
</ul>
</div>`;
  }

  private static generateOpportunityDescription(context: AIContext): string {
    const { opportunityData } = context;
    return `<h2>Investment Opportunity Overview</h2>
<p>This ${opportunityData?.investmentType || 'primary'} investment opportunity represents a compelling entry point into the ${opportunityData?.sector || 'technology'} sector through a ${opportunityData?.assetClass || 'private equity'} strategy.</p>

<h3>Investment Highlights</h3>
<ul>
<li><strong>Market Leader:</strong> Established market position with sustainable competitive advantages</li>
<li><strong>Growth Profile:</strong> Strong historical growth with clear path to continued expansion</li>
<li><strong>Financial Performance:</strong> Consistent profitability and cash generation</li>
<li><strong>Management Quality:</strong> Best-in-class management team with proven execution capability</li>
</ul>

<h3>Investment Rationale</h3>
<p>The investment thesis centers on the company's ability to capitalize on structural market trends while maintaining disciplined execution. Key value creation drivers include organic growth acceleration, operational optimization, and strategic expansion initiatives.</p>

<p>The opportunity aligns with our investment mandate and provides attractive risk-adjusted returns within our target parameters.</p>`;
  }

  private static generateExitStrategy(context: AIContext): string {
    return `<h3>Exit Strategy</h3>
<h4>Strategic Exits</h4>
<ul>
<li><strong>Strategic Sale:</strong> Target strategic acquirers in adjacent or complementary industries seeking platform consolidation</li>
<li><strong>IPO Track:</strong> Position for potential public listing once revenue exceeds $100M ARR with strong unit economics</li>
<li><strong>Secondary Sale:</strong> Evaluate secondary market opportunities with other institutional investors</li>
</ul>
<h4>Value Creation Drivers</h4>
<p>Key initiatives to maximize exit value include operational excellence, market expansion, and strategic positioning to attract premium valuations from strategic buyers.</p>`;
  }

  private static generateComment(context: AIContext): string {
    return `Based on the analysis of this ${context.opportunityData?.assetClass || 'investment'} opportunity, key observations include strong market positioning and experienced management team. Recommend proceeding with detailed due diligence focusing on financial projections validation and market dynamics assessment.`;
  }
}