import React, { useState } from 'react';
import AIModuleCard from './AIModuleCard';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface AIToolsGridProps {
  userCredits: number;
  setUserCredits: (credits: number) => void;
}

const aiModules = [
  {
    id: 'market-sizing',
    name: 'Market Sizing & TAM Analysis',
    description: 'Generate comprehensive TAM/SAM/SOM estimates with growth projections',
    costPerUse: 15,
    category: 'Market Intelligence',
    features: ['TAM/SAM/SOM Calculator', 'Growth Projections', 'Market Segmentation', 'Competitive Landscape'],
    icon: '📊'
  },
  {
    id: 'demand-forecasting',
    name: 'Demand Forecasting',
    description: 'AI-powered demand predictions based on historical data and market trends',
    costPerUse: 12,
    category: 'Analytics',
    features: ['Time Series Analysis', 'Seasonal Adjustments', 'Confidence Intervals', 'Export Reports'],
    icon: '📈'
  },
  {
    id: 'price-optimization',
    name: 'Price Optimization',
    description: 'Dynamic pricing recommendations based on market conditions and competition',
    costPerUse: 10,
    category: 'Strategy',
    features: ['Competitive Pricing', 'Elasticity Analysis', 'Revenue Optimization', 'A/B Test Suggestions'],
    icon: '💰'
  },
  {
    id: 'content-generation',
    name: 'Marketing Content Generator',
    description: 'Create compelling marketing copy, emails, and social media content',
    costPerUse: 8,
    category: 'Marketing',
    features: ['Ad Copy', 'Email Campaigns', 'Social Posts', 'SEO Content'],
    icon: '✍️'
  },
  {
    id: 'sentiment-analysis',
    name: 'Customer Sentiment Analysis',
    description: 'Analyze customer feedback, reviews, and social mentions for insights',
    costPerUse: 6,
    category: 'Analytics',
    features: ['Review Analysis', 'Social Monitoring', 'Trend Detection', 'Sentiment Scoring'],
    icon: '😊'
  },
  {
    id: 'lead-scoring',
    name: 'Lead Scoring & Qualification',
    description: 'AI-powered lead scoring based on behavior and demographic data',
    costPerUse: 7,
    category: 'Sales',
    features: ['Behavioral Scoring', 'Demographic Analysis', 'Conversion Probability', 'CRM Integration'],
    icon: '🎯'
  }
];

export default function AIToolsGrid({ userCredits, setUserCredits }: AIToolsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const { createSession } = usePaymentContext();

  const categories = ['All', ...Array.from(new Set(aiModules.map(module => module.category)))];
  
  const filteredModules = aiModules.filter(module => {
    const matchesCategory = selectedCategory === 'All' || module.category === selectedCategory;
    const matchesSearch = module.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleUseModule = async (moduleId: string, cost: number) => {
    if (userCredits < cost) {
      alert('Insufficient credits! Please purchase more credits.');
      return;
    }

    try {
      await createSession();
      setUserCredits(userCredits - cost);
      alert(`Successfully used ${aiModules.find(m => m.id === moduleId)?.name}! ${cost} credits deducted.`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h2 className="text-4xl font-bold text-primary">AI Tools Marketplace</h2>
          <p className="text-lg text-muted">On-demand AI capabilities for your business needs</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted">Your Credits</p>
          <p className="text-2xl font-bold text-accent">{userCredits.toLocaleString()}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card rounded-lg p-6 shadow-card">
        <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search AI tools..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-accent text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* AI Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModules.map((module) => (
          <AIModuleCard
            key={module.id}
            module={module}
            onUse={() => handleUseModule(module.id, module.costPerUse)}
            userCredits={userCredits}
          />
        ))}
      </div>

      {filteredModules.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-primary mb-2">No tools found</h3>
          <p className="text-muted">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
}