import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AIToolsGrid from './components/AIToolsGrid';
import MarketAnalysis from './components/MarketAnalysis';
import CompetitiveIntelligence from './components/CompetitiveIntelligence';
import Integrations from './components/Integrations';
import CreditManagement from './components/CreditManagement';
import { useAccount } from 'wagmi';

type TabType = 'dashboard' | 'ai-tools' | 'market-analysis' | 'competitive-intel' | 'integrations' | 'credits';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [userCredits, setUserCredits] = useState(100);
  const { isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-6 p-8">
          <div className="w-20 h-20 mx-auto bg-gradient-to-r from-accent to-violet-600 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-6xl font-extrabold gradient-text">SmartPay AI</h1>
          <p className="text-xl text-muted max-w-md mx-auto">
            AI-powered market intelligence and on-demand AI tools for smarter business decisions.
          </p>
          <Header />
          <p className="text-sm text-muted">Connect your wallet to access the marketplace</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard userCredits={userCredits} />;
      case 'ai-tools':
        return <AIToolsGrid userCredits={userCredits} setUserCredits={setUserCredits} />;
      case 'market-analysis':
        return <MarketAnalysis userCredits={userCredits} setUserCredits={setUserCredits} />;
      case 'competitive-intel':
        return <CompetitiveIntelligence userCredits={userCredits} setUserCredits={setUserCredits} />;
      case 'integrations':
        return <Integrations />;
      case 'credits':
        return <CreditManagement userCredits={userCredits} setUserCredits={setUserCredits} />;
      default:
        return <Dashboard userCredits={userCredits} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-surface/80 backdrop-blur-lg border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: '📊' },
              { id: 'ai-tools', label: 'AI Tools', icon: '🤖' },
              { id: 'market-analysis', label: 'Market Analysis', icon: '📈' },
              { id: 'competitive-intel', label: 'Competitive Intel', icon: '🔍' },
              { id: 'integrations', label: 'Integrations', icon: '🔗' },
              { id: 'credits', label: 'Credits', icon: '💳' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-accent text-accent'
                    : 'border-transparent text-muted hover:text-text hover:border-slate-300'
                }`}
              >
                <span>{tab.icon}</span>
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;