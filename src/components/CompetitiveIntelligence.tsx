import React, { useState } from 'react';

interface CompetitiveIntelligenceProps {
  userCredits: number;
  setUserCredits: (credits: number) => void;
}

const sampleCompetitors = [
  {
    name: 'TechCorp Solutions',
    marketShare: '28%',
    pricing: '$99-299/month',
    strengths: ['Strong brand recognition', 'Extensive feature set', 'Large customer base'],
    weaknesses: ['High pricing', 'Complex onboarding', 'Limited customization'],
    recentUpdates: [
      { date: '2024-01-15', update: 'Launched AI-powered analytics dashboard' },
      { date: '2024-01-10', update: 'Price increase by 15%' },
      { date: '2024-01-05', update: 'New integration with Salesforce' }
    ]
  },
  {
    name: 'InnovateCo',
    marketShare: '22%',
    pricing: '$49-199/month',
    strengths: ['Competitive pricing', 'User-friendly interface', 'Good customer support'],
    weaknesses: ['Limited enterprise features', 'Smaller ecosystem', 'Less brand awareness'],
    recentUpdates: [
      { date: '2024-01-12', update: 'Beta release of mobile app' },
      { date: '2024-01-08', update: 'Partnership with Microsoft' },
      { date: '2024-01-03', update: 'New pricing tier for SMBs' }
    ]
  }
];

export default function CompetitiveIntelligence({ userCredits, setUserCredits }: CompetitiveIntelligenceProps) {
  const [competitor, setCompetitor] = useState('');
  const [analysisType, setAnalysisType] = useState('');
  const [results, setResults] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleRunAnalysis = async () => {
    if (userCredits < 12) {
      alert('Insufficient credits! You need 12 credits for competitive analysis.');
      return;
    }

    if (!competitor || !analysisType) {
      alert('Please fill in all fields');
      return;
    }

    setIsAnalyzing(true);

    // Simulate API call
    setTimeout(() => {
      setUserCredits(userCredits - 12);
      setResults({
        competitor,
        analysisType,
        competitors: sampleCompetitors,
        insights: [
          'TechCorp Solutions dominates with premium positioning but has vulnerability in pricing',
          'InnovateCo is gaining market share through competitive pricing strategy',
          'Gap exists in mid-market segment with customizable solutions',
          'Mobile-first approach could be a differentiator'
        ],
        recommendations: [
          'Position between TechCorp and InnovateCo with balanced feature set',
          'Focus on customization capabilities as key differentiator',
          'Target price-sensitive customers with transparent pricing',
          'Invest in mobile-first user experience'
        ]
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-4xl font-bold text-primary mb-2">Competitive Intelligence</h2>
        <p className="text-lg text-muted">Track competitors and identify market opportunities</p>
      </div>

      {/* Analysis Form */}
      <div className="glass-card rounded-lg p-6 shadow-card">
        <h3 className="text-xl font-semibold text-primary mb-6">Run Competitive Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-primary mb-2">Competitor or Industry</label>
            <input
              type="text"
              value={competitor}
              onChange={(e) => setCompetitor(e.target.value)}
              placeholder="e.g., Salesforce, HubSpot, CRM Software"
              className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2">Analysis Type</label>
            <select
              value={analysisType}
              onChange={(e) => setAnalysisType(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none"
            >
              <option value="">Select analysis type</option>
              <option value="pricing">Pricing Analysis</option>
              <option value="features">Feature Comparison</option>
              <option value="market-position">Market Positioning</option>
              <option value="comprehensive">Comprehensive Analysis</option>
            </select>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-muted">
            Cost: <span className="text-accent font-semibold">12 credits</span>
          </div>
          <button
            onClick={handleRunAnalysis}
            disabled={isAnalyzing || userCredits < 12}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              isAnalyzing || userCredits < 12
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-accent text-white hover:bg-accent/90 hover:scale-105'
            }`}
          >
            {isAnalyzing ? 'Analyzing...' : 'Run Analysis'}
          </button>
        </div>
      </div>

      {/* Results */}
      {results && (
        <div className="space-y-6">
          {/* Competitor Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {results.competitors.map((comp: any, index: number) => (
              <div key={index} className="glass-card rounded-lg p-6 shadow-card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-primary">{comp.name}</h3>
                  <div className="text-right">
                    <p className="text-sm text-muted">Market Share</p>
                    <p className="text-lg font-bold text-accent">{comp.marketShare}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-primary mb-1">Pricing</p>
                    <p className="text-sm text-muted">{comp.pricing}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-green-600 mb-2">Strengths</p>
                    <ul className="space-y-1">
                      {comp.strengths.map((strength: string, i: number) => (
                        <li key={i} className="text-xs text-muted flex items-center">
                          <span className="w-1 h-1 bg-green-500 rounded-full mr-2"></span>
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-red-600 mb-2">Weaknesses</p>
                    <ul className="space-y-1">
                      {comp.weaknesses.map((weakness: string, i: number) => (
                        <li key={i} className="text-xs text-muted flex items-center">
                          <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
                          {weakness}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Updates */}
          <div className="glass-card rounded-lg p-6 shadow-card">
            <h3 className="text-xl font-semibold text-primary mb-6">Recent Competitor Activity</h3>
            <div className="space-y-6">
              {results.competitors.map((comp: any, index: number) => (
                <div key={index}>
                  <h4 className="font-medium text-primary mb-3">{comp.name}</h4>
                  <div className="space-y-2 pl-4 border-l-2 border-accent/20">
                    {comp.recentUpdates.map((update: any, i: number) => (
                      <div key={i} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 -ml-5 bg-surface border-2 border-accent"></div>
                        <div>
                          <p className="text-sm text-muted">{update.update}</p>
                          <p className="text-xs text-muted">{update.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strategic Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card rounded-lg p-6 shadow-card">
              <h3 className="text-xl font-semibold text-primary mb-4">Key Insights</h3>
              <div className="space-y-3">
                {results.insights.map((insight: string, index: number) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <p className="text-sm text-muted">{insight}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-lg p-6 shadow-card">
              <h3 className="text-xl font-semibold text-primary mb-4">Recommendations</h3>
              <div className="space-y-3">
                {results.recommendations.map((rec: string, index: number) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <p className="text-sm text-muted">{rec}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}