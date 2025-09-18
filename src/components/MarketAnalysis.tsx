import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line } from 'recharts';

interface MarketAnalysisProps {
  userCredits: number;
  setUserCredits: (credits: number) => void;
}

const sampleMarketData = [
  { year: '2020', tam: 120, sam: 45, som: 8 },
  { year: '2021', tam: 145, sam: 52, som: 10 },
  { year: '2022', tam: 170, sam: 61, som: 12 },
  { year: '2023', tam: 200, sam: 72, som: 15 },
  { year: '2024', tam: 235, sam: 85, som: 18 }
];

const trendData = [
  { month: 'Jan', searches: 1200, competition: 0.7 },
  { month: 'Feb', searches: 1350, competition: 0.72 },
  { month: 'Mar', searches: 1500, competition: 0.75 },
  { month: 'Apr', searches: 1680, competition: 0.78 },
  { month: 'May', searches: 1820, competition: 0.8 },
  { month: 'Jun', searches: 2000, competition: 0.82 }
];

export default function MarketAnalysis({ userCredits, setUserCredits }: MarketAnalysisProps) {
  const [industry, setIndustry] = useState('');
  const [region, setRegion] = useState('');
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateAnalysis = async () => {
    if (userCredits < 15) {
      alert('Insufficient credits! You need 15 credits for market analysis.');
      return;
    }

    if (!industry || !region) {
      alert('Please fill in all fields');
      return;
    }

    setIsGenerating(true);

    // Simulate API call
    setTimeout(() => {
      setUserCredits(userCredits - 15);
      setAnalysisResults({
        industry,
        region,
        tam: '$235B',
        sam: '$85B',
        som: '$18B',
        growthRate: '12.5%',
        marketTrends: [
          'Increasing adoption of AI/ML technologies',
          'Growing demand for automation solutions',
          'Shift towards cloud-based platforms',
          'Emphasis on data-driven decision making'
        ],
        keyPlayers: [
          { name: 'Company A', marketShare: '25%' },
          { name: 'Company B', marketShare: '18%' },
          { name: 'Company C', marketShare: '15%' },
          { name: 'Others', marketShare: '42%' }
        ]
      });
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-4xl font-bold text-primary mb-2">Market Analysis</h2>
        <p className="text-lg text-muted">Generate comprehensive market intelligence reports</p>
      </div>

      {/* Input Form */}
      <div className="glass-card rounded-lg p-6 shadow-card">
        <h3 className="text-xl font-semibold text-primary mb-6">Generate Market Report</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-primary mb-2">Industry/Market</label>
            <input
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="e.g., SaaS, E-commerce, Healthcare AI"
              className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2">Region</label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none"
            >
              <option value="">Select region</option>
              <option value="North America">North America</option>
              <option value="Europe">Europe</option>
              <option value="Asia Pacific">Asia Pacific</option>
              <option value="Global">Global</option>
            </select>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-muted">
            Cost: <span className="text-accent font-semibold">15 credits</span>
          </div>
          <button
            onClick={handleGenerateAnalysis}
            disabled={isGenerating || userCredits < 15}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              isGenerating || userCredits < 15
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-accent text-white hover:bg-accent/90 hover:scale-105'
            }`}
          >
            {isGenerating ? 'Generating...' : 'Generate Analysis'}
          </button>
        </div>
      </div>

      {/* Results */}
      {analysisResults && (
        <div className="space-y-6">
          {/* Market Size Overview */}
          <div className="glass-card rounded-lg p-6 shadow-card">
            <h3 className="text-xl font-semibold text-primary mb-6">
              Market Size: {analysisResults.industry} in {analysisResults.region}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                <p className="text-sm text-blue-600 font-medium">Total Addressable Market</p>
                <p className="text-3xl font-bold text-blue-700">{analysisResults.tam}</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                <p className="text-sm text-purple-600 font-medium">Serviceable Addressable Market</p>
                <p className="text-3xl font-bold text-purple-700">{analysisResults.sam}</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                <p className="text-sm text-green-600 font-medium">Serviceable Obtainable Market</p>
                <p className="text-3xl font-bold text-green-700">{analysisResults.som}</p>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sampleMarketData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 10%, 90%)" />
                <XAxis dataKey="year" stroke="hsl(220, 10%, 40%)" />
                <YAxis stroke="hsl(220, 10%, 40%)" />
                <Bar dataKey="tam" fill="hsl(220, 60%, 60%)" name="TAM ($B)" />
                <Bar dataKey="sam" fill="hsl(250, 60%, 50%)" name="SAM ($B)" />
                <Bar dataKey="som" fill="hsl(150, 60%, 50%)" name="SOM ($B)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Market Trends */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card rounded-lg p-6 shadow-card">
              <h3 className="text-xl font-semibold text-primary mb-4">Market Trends</h3>
              <div className="space-y-3">
                {analysisResults.marketTrends.map((trend: string, index: number) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <p className="text-sm text-muted">{trend}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-accent/5 rounded-lg">
                <p className="text-sm font-medium text-primary">Growth Rate</p>
                <p className="text-2xl font-bold text-accent">{analysisResults.growthRate}</p>
                <p className="text-xs text-muted">CAGR (2024-2029)</p>
              </div>
            </div>

            <div className="glass-card rounded-lg p-6 shadow-card">
              <h3 className="text-xl font-semibold text-primary mb-4">Search Trends</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 10%, 90%)" />
                  <XAxis dataKey="month" stroke="hsl(220, 10%, 40%)" />
                  <YAxis stroke="hsl(220, 10%, 40%)" />
                  <Line 
                    type="monotone" 
                    dataKey="searches" 
                    stroke="hsl(250, 60%, 50%)" 
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}