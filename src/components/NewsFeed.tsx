
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Newspaper, 
  TrendingUp, 
  Globe, 
  Search,
  Settings,
  ExternalLink,
  Clock,
  Star,
  Save,
  Target,
  TrendingDown,
  AlertCircle,
  CheckCircle2,
  Eye,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export const NewsFeed = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [expandedArticles, setExpandedArticles] = useState<Set<string>>(new Set());
  const [expandedDealInsights, setExpandedDealInsights] = useState<Set<string>>(new Set());
  const [feedSettings, setFeedSettings] = useState({
    aiCuration: true,
    realTimeUpdates: true,
    relevanceThreshold: 75,
    categories: {
      'Private Equity': true,
      'Real Estate': true,
      'Infrastructure': true,
      'Venture Capital': true,
      'ESG': true,
      'Mergers & Acquisitions': false,
      'Credit & Debt': false,
      'Hedge Funds': false
    },
    sources: {
      'PE Hub': true,
      'REIT Magazine': true,
      'Institutional Investor': true,
      'Infrastructure Investor': true,
      'VentureBeat': true,
      'Financial Times': false,
      'WSJ': false,
      'Bloomberg': false
    },
    keywords: ['healthcare', 'technology', 'sustainability']
  });

  const toggleArticleExpansion = (articleId: string) => {
    const newExpanded = new Set(expandedArticles);
    if (newExpanded.has(articleId)) {
      newExpanded.delete(articleId);
    } else {
      newExpanded.add(articleId);
    }
    setExpandedArticles(newExpanded);
  };

  const toggleDealInsightExpansion = (articleId: string) => {
    const newExpanded = new Set(expandedDealInsights);
    if (newExpanded.has(articleId)) {
      newExpanded.delete(articleId);
    } else {
      newExpanded.add(articleId);
    }
    setExpandedDealInsights(newExpanded);
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'High': return 'text-red-600 bg-red-50 border-red-200';
      case 'Medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'Low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const newsItems = [
    {
      id: 'NEWS-001',
      title: 'Private Equity Dealmaking Surges in Healthcare Technology',
      summary: 'Healthcare technology companies continue to attract significant private equity investment, with deal volume up 35% year-over-year.',
      preview: 'The healthcare technology sector has emerged as a standout performer in the private equity landscape, with dealmakers increasingly focused on companies that leverage digital innovation to improve patient outcomes and operational efficiency. Key areas of interest include telemedicine platforms, AI-driven diagnostics, and electronic health record systems.',
      source: 'PE Hub',
      category: 'Private Equity',
      relevance: 95,
      publishedAt: '2024-01-20T10:30:00Z',
      url: '#',
      image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=200&fit=crop',
      tags: ['Healthcare', 'Technology', 'Private Equity'],
      dealSourceInsight: {
        impact: 'High',
        opportunityType: 'Direct Investment',
        actionItems: ['Screen healthcare tech companies', 'Build relationships with sector specialists', 'Monitor regulatory changes']
      }
    },
    {
      id: 'NEWS-002',
      title: 'Real Estate Investment Trusts Show Strong Q4 Performance',
      summary: 'Healthcare REITs lead the sector with 8.2% returns in Q4, driven by demographic trends and stable income streams.',
      preview: 'Healthcare REITs demonstrated remarkable resilience in Q4, outperforming broader market indices through a combination of demographic tailwinds and defensive characteristics. The aging population continues to drive demand for medical facilities, senior housing, and specialized care centers.',
      source: 'REIT Magazine',
      category: 'Real Estate',
      relevance: 88,
      publishedAt: '2024-01-20T09:15:00Z',
      url: '#',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=200&fit=crop',
      tags: ['REIT', 'Healthcare', 'Real Estate'],
      dealSourceInsight: {
        impact: 'Medium',
        opportunityType: 'REIT Investment',
        actionItems: ['Analyze healthcare REIT portfolios', 'Evaluate demographic trends', 'Review dividend sustainability']
      }
    },
    {
      id: 'NEWS-003',
      title: 'ESG Investing Continues Growth Trajectory in Alternative Assets',
      summary: 'ESG-focused alternative investment strategies see increased allocation from institutional investors.',
      preview: 'Environmental, Social, and Governance (ESG) considerations have moved from peripheral concern to central investment thesis for many institutional investors. Alternative asset managers are increasingly integrating ESG factors into their due diligence processes and portfolio management strategies.',
      source: 'Institutional Investor',
      category: 'ESG',
      relevance: 82,
      publishedAt: '2024-01-20T08:45:00Z',
      url: '#',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=200&fit=crop',
      tags: ['ESG', 'Alternative Assets', 'Institutional'],
      dealSourceInsight: {
        impact: 'Medium',
        opportunityType: 'ESG Screening',
        actionItems: ['Develop ESG evaluation framework', 'Partner with ESG data providers', 'Train investment team on ESG criteria']
      }
    },
    {
      id: 'NEWS-004',
      title: 'Infrastructure Investment Opportunities in Renewable Energy',
      summary: 'New infrastructure funds focusing on renewable energy projects show strong investor interest and pipeline growth.',
      preview: 'The renewable energy infrastructure sector is experiencing unprecedented capital formation, with new funds raising billions to finance solar, wind, and energy storage projects. Government incentives and corporate sustainability commitments are driving robust deal flow.',
      source: 'Infrastructure Investor',
      category: 'Infrastructure',
      relevance: 90,
      publishedAt: '2024-01-19T16:20:00Z',
      url: '#',
      image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400&h=200&fit=crop',
      tags: ['Infrastructure', 'Renewable Energy', 'Sustainability'],
      dealSourceInsight: {
        impact: 'High',
        opportunityType: 'Infrastructure Investment',
        actionItems: ['Map renewable energy pipeline', 'Assess government incentive programs', 'Build utility partnerships']
      }
    },
    {
      id: 'NEWS-005',
      title: 'Venture Capital Activity in AI Startups Reaches Record High',
      summary: 'AI and machine learning startups raised $12.3B in Q4 2023, setting new quarterly records.',
      preview: 'Artificial intelligence continues to dominate venture capital funding, with investors particularly focused on enterprise AI solutions, autonomous systems, and generative AI applications. The sector shows no signs of cooling despite broader market uncertainties.',
      source: 'VentureBeat',
      category: 'Venture Capital',
      relevance: 78,
      publishedAt: '2024-01-19T14:10:00Z',
      url: '#',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=200&fit=crop',
      tags: ['Venture Capital', 'AI', 'Startups'],
      dealSourceInsight: {
        impact: 'High',
        opportunityType: 'Early Stage Investment',
        actionItems: ['Scout AI startup ecosystem', 'Evaluate technology trends', 'Connect with accelerators and incubators']
      }
    }
  ];

  const categories = [
    { name: 'All', count: newsItems.length },
    { name: 'Private Equity', count: 1 },
    { name: 'Real Estate', count: 1 },
    { name: 'Infrastructure', count: 1 },
    { name: 'Venture Capital', count: 1 },
    { name: 'ESG', count: 1 }
  ];

  const getRelevanceColor = (relevance: number) => {
    if (relevance >= 90) return 'text-green-600';
    if (relevance >= 80) return 'text-yellow-600';
    return 'text-slate-600';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">News Feed</h1>
        <Dialog open={isCustomizeOpen} onOpenChange={setIsCustomizeOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Customize Feed
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Customize Your News Feed</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6 pt-4">
              {/* Feed Preferences */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Feed Preferences</h3>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">AI Curation</Label>
                    <p className="text-xs text-muted-foreground">Use AI to personalize your feed based on reading patterns</p>
                  </div>
                  <Switch 
                    checked={feedSettings.aiCuration}
                    onCheckedChange={(checked) => setFeedSettings(prev => ({ ...prev, aiCuration: checked }))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">Real-time Updates</Label>
                    <p className="text-xs text-muted-foreground">Get notifications for breaking news and urgent updates</p>
                  </div>
                  <Switch 
                    checked={feedSettings.realTimeUpdates}
                    onCheckedChange={(checked) => setFeedSettings(prev => ({ ...prev, realTimeUpdates: checked }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Relevance Threshold: {feedSettings.relevanceThreshold}%</Label>
                  <p className="text-xs text-muted-foreground">Only show articles with relevance above this threshold</p>
                  <Slider
                    value={[feedSettings.relevanceThreshold]}
                    onValueChange={(value) => setFeedSettings(prev => ({ ...prev, relevanceThreshold: value[0] }))}
                    max={100}
                    min={0}
                    step={5}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Asset Classes & Categories</h3>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(feedSettings.categories).map(([category, enabled]) => (
                    <div key={category} className="flex items-center space-x-2">
                      <Checkbox
                        id={category}
                        checked={enabled}
                        onCheckedChange={(checked) => 
                          setFeedSettings(prev => ({
                            ...prev,
                            categories: { ...prev.categories, [category]: checked }
                          }))
                        }
                      />
                      <Label htmlFor={category} className="text-sm">{category}</Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sources */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">News Sources</h3>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(feedSettings.sources).map(([source, enabled]) => (
                    <div key={source} className="flex items-center space-x-2">
                      <Checkbox
                        id={source}
                        checked={enabled}
                        onCheckedChange={(checked) => 
                          setFeedSettings(prev => ({
                            ...prev,
                            sources: { ...prev.sources, [source]: checked }
                          }))
                        }
                      />
                      <Label htmlFor={source} className="text-sm">{source}</Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Keywords */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Keywords & Interests</h3>
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Custom Keywords</Label>
                  <p className="text-xs text-muted-foreground">Add keywords to prioritize relevant content</p>
                  <div className="flex flex-wrap gap-2">
                    {feedSettings.keywords.map((keyword, index) => (
                      <Badge key={index} variant="outline" className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => setFeedSettings(prev => ({
                          ...prev,
                          keywords: prev.keywords.filter((_, i) => i !== index)
                        }))}>
                        {keyword} ×
                      </Badge>
                    ))}
                  </div>
                  <Input 
                    placeholder="Add keyword and press Enter"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                        setFeedSettings(prev => ({
                          ...prev,
                          keywords: [...prev.keywords, e.currentTarget.value.trim()]
                        }));
                        e.currentTarget.value = '';
                      }
                    }}
                  />
                </div>
              </div>

              {/* Save Button */}
              <div className="flex justify-end space-x-2 pt-4 border-t">
                <Button variant="outline" onClick={() => setIsCustomizeOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => {
                  // Here you would save the settings
                  setIsCustomizeOpen(false);
                }}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Preferences
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4 flex-wrap gap-2">
            <div className="relative flex-1 min-w-[300px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
              <Input
                placeholder="Search news articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Categories Dropdown */}
            <Select>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Categories" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.name} value={category.name}>
                    <div className="flex items-center justify-between w-full">
                      <span>{category.name}</span>
                      <Badge variant="outline" className="text-xs ml-2">
                        {category.count}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Feed Settings */}
            <div className="flex items-center space-x-2">
              <Badge className="bg-green-100 text-green-800">AI</Badge>
              <Badge className="bg-blue-100 text-blue-800">Live</Badge>
              <Badge className="bg-purple-100 text-purple-800">High</Badge>
            </div>

            <Button variant="outline">
              <TrendingUp className="h-4 w-4 mr-2" />
              Trending
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* News Articles */}
      <div className="space-y-4">
          {/* Deal Sourcing Insights Summary - 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* High Impact Card */}
            <Card className="border-red-200 bg-red-50/50">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-2">
                  <AlertCircle className="h-5 w-5 mr-2 text-red-600" />
                  <Badge className="bg-red-600 text-white">Live</Badge>
                </div>
                <div className="text-3xl font-bold text-red-600 mb-2">3</div>
                <div className="text-sm font-medium text-red-800">High Impact</div>
                <div className="text-xs text-red-600 mt-1">Opportunities</div>
              </CardContent>
            </Card>

            {/* Medium Impact Card */}
            <Card className="border-yellow-200 bg-yellow-50/50">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp className="h-5 w-5 mr-2 text-yellow-600" />
                  <Badge className="bg-yellow-600 text-white">Live</Badge>
                </div>
                <div className="text-3xl font-bold text-yellow-600 mb-2">2</div>
                <div className="text-sm font-medium text-yellow-800">Medium Impact</div>
                <div className="text-xs text-yellow-600 mt-1">Opportunities</div>
              </CardContent>
            </Card>

            {/* Action Items Card */}
            <Card className="border-green-200 bg-green-50/50">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle2 className="h-5 w-5 mr-2 text-green-600" />
                  <Badge className="bg-green-600 text-white">Live</Badge>
                </div>
                <div className="text-3xl font-bold text-green-600 mb-2">12</div>
                <div className="text-sm font-medium text-green-800">Action Items</div>
                <div className="text-xs text-green-600 mt-1">Total Pending</div>
              </CardContent>
            </Card>
          </div>

          {newsItems.map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <div className="flex">
                  {/* Article Image - Left Side */}
                  <div className="relative w-64 flex-shrink-0 overflow-hidden self-stretch">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="outline" className="bg-white/90 backdrop-blur-sm">
                        {article.category}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getImpactColor(article.dealSourceInsight.impact)}`}>
                        {article.dealSourceInsight.impact} Impact
                      </div>
                    </div>
                  </div>

                  {/* Article Content - Right Side */}
                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1">
                          <Star size={14} className={getRelevanceColor(article.relevance)} />
                          <span className={`text-xs font-medium ${getRelevanceColor(article.relevance)}`}>
                            {article.relevance}% match
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-500">
                        <Clock size={12} />
                        <span>{formatDate(article.publishedAt)}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-slate-900 mb-2 hover:text-blue-600 cursor-pointer">
                      {article.title}
                    </h3>
                    
                    <p className="text-slate-600 mb-4">{article.summary}</p>

                    {/* Deal Sourcing Insight */}
                    <div className="mb-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleDealInsightExpansion(article.id)}
                        className={`text-sm font-medium ${
                          article.dealSourceInsight.impact === 'High' 
                            ? 'text-red-600 hover:bg-red-50' 
                            : article.dealSourceInsight.impact === 'Medium' 
                            ? 'text-yellow-600 hover:bg-yellow-50' 
                            : 'text-green-600 hover:bg-green-50'
                        }`}
                      >
                        <Target size={14} className="mr-1" />
                        {expandedDealInsights.has(article.id) ? 'Hide' : 'Show'} Deal Sourcing Impact 
                        <div className={`ml-2 px-2 py-1 rounded-full text-xs font-medium border ${getImpactColor(article.dealSourceInsight.impact)}`}>
                          {article.dealSourceInsight.impact}
                        </div>
                        {expandedDealInsights.has(article.id) ? <ChevronUp size={14} className="ml-1" /> : <ChevronDown size={14} className="ml-1" />}
                      </Button>
                      
                      {expandedDealInsights.has(article.id) && (
                        <div className={`mt-3 p-4 rounded-lg border-l-4 ${
                          article.dealSourceInsight.impact === 'High' 
                            ? 'bg-red-50 border-red-400' 
                            : article.dealSourceInsight.impact === 'Medium' 
                            ? 'bg-yellow-50 border-yellow-400' 
                            : 'bg-green-50 border-green-400'
                        }`}>
                          <div className="flex items-center justify-between mb-3">
                            <h4 className={`font-medium text-sm ${
                              article.dealSourceInsight.impact === 'High' 
                                ? 'text-red-800' 
                                : article.dealSourceInsight.impact === 'Medium' 
                                ? 'text-yellow-800' 
                                : 'text-green-800'
                            }`}>
                              Deal Sourcing Impact Analysis
                            </h4>
                            <Badge variant="outline" className="text-xs">
                              {article.dealSourceInsight.opportunityType}
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            <div className="text-sm">
                              <span className="font-medium">Action Items:</span>
                              <ul className="list-disc list-inside mt-1 ml-4 text-xs space-y-1">
                                {article.dealSourceInsight.actionItems.map((item, index) => (
                                  <li key={index} className="text-muted-foreground">{item}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Article Preview Toggle */}
                    <div className="mb-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleArticleExpansion(article.id)}
                        className="text-primary hover:text-primary-foreground hover:bg-primary"
                      >
                        <Eye size={14} className="mr-1" />
                        {expandedArticles.has(article.id) ? 'Hide' : 'Show'} Preview
                        {expandedArticles.has(article.id) ? <ChevronUp size={14} className="ml-1" /> : <ChevronDown size={14} className="ml-1" />}
                      </Button>
                      
                      {expandedArticles.has(article.id) && (
                        <div className="mt-3 p-4 bg-slate-50 rounded-lg">
                          <p className="text-sm text-slate-700 leading-relaxed">{article.preview}</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Globe size={14} className="text-slate-400" />
                        <span className="text-sm text-slate-600">{article.source}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <div className="flex space-x-1">
                          {article.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <Button size="sm" variant="outline">
                          <ExternalLink size={14} className="mr-1" />
                          Read Full Article
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {/* Load More */}
          <div className="text-center">
            <Button variant="outline">Load More Articles</Button>
          </div>
        </div>
      </div>
    );
  };
