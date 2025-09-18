import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface CreditManagementProps {
  userCredits: number;
  setUserCredits: (credits: number) => void;
}

const creditPackages = [
  { id: 'starter', credits: 100, price: '$10', popular: false },
  { id: 'professional', credits: 500, price: '$40', popular: true },
  { id: 'enterprise', credits: 1000, price: '$75', popular: false },
  { id: 'premium', credits: 2500, price: '$150', popular: false }
];

const usageHistory = [
  { date: '2024-01-15', module: 'Market Sizing', credits: 15, status: 'completed' },
  { date: '2024-01-14', module: 'Competitive Analysis', credits: 12, status: 'completed' },
  { date: '2024-01-13', module: 'Price Optimization', credits: 10, status: 'completed' },
  { date: '2024-01-12', module: 'Demand Forecasting', credits: 12, status: 'completed' },
  { date: '2024-01-11', module: 'Content Generation', credits: 8, status: 'completed' }
];

export default function CreditManagement({ userCredits, setUserCredits }: CreditManagementProps) {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePurchaseCredits = async (packageId: string, credits: number) => {
    setIsPurchasing(true);
    setSelectedPackage(packageId);

    try {
      await createSession();
      setUserCredits(userCredits + credits);
      alert(`Successfully purchased ${credits} credits!`);
    } catch (error) {
      console.error('Purchase failed:', error);
      alert('Purchase failed. Please try again.');
    } finally {
      setIsPurchasing(false);
      setSelectedPackage(null);
    }
  };

  const totalSpent = usageHistory.reduce((sum, usage) => sum + usage.credits, 0);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h2 className="text-4xl font-bold text-primary">Credit Management</h2>
          <p className="text-lg text-muted">Purchase and manage your AI credits</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted">Current Balance</p>
          <p className="text-4xl font-bold text-accent">{userCredits.toLocaleString()}</p>
        </div>
      </div>

      {/* Credit Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-lg p-6 shadow-card">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-primary">Available Credits</h3>
            <div className="text-2xl">💳</div>
          </div>
          <p className="text-3xl font-bold text-accent">{userCredits.toLocaleString()}</p>
          <p className="text-sm text-muted mt-1">Ready to use</p>
        </div>
        
        <div className="glass-card rounded-lg p-6 shadow-card">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-primary">Credits Spent</h3>
            <div className="text-2xl">📊</div>
          </div>
          <p className="text-3xl font-bold text-slate-600">{totalSpent}</p>
          <p className="text-sm text-muted mt-1">This month</p>
        </div>
        
        <div className="glass-card rounded-lg p-6 shadow-card">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-primary">Average per Use</h3>
            <div className="text-2xl">⚡</div>
          </div>
          <p className="text-3xl font-bold text-green-600">{Math.round(totalSpent / usageHistory.length)}</p>
          <p className="text-sm text-muted mt-1">Credits per request</p>
        </div>
      </div>

      {/* Credit Packages */}
      <div className="glass-card rounded-lg p-8 shadow-card">
        <h3 className="text-2xl font-semibold text-primary mb-6">Purchase Credits</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {creditPackages.map((pkg) => (
            <div key={pkg.id} className={`relative p-6 rounded-lg border-2 transition-all hover:shadow-lg ${
              pkg.popular 
                ? 'border-accent bg-gradient-to-br from-accent/5 to-violet-600/5' 
                : 'border-slate-200 bg-surface hover:border-accent/50'
            }`}>
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center">
                <div className="text-4xl mb-3">💎</div>
                <h4 className="text-lg font-semibold text-primary capitalize">{pkg.id}</h4>
                <p className="text-3xl font-bold text-accent my-3">{pkg.price}</p>
                <p className="text-slate-600 mb-4">{pkg.credits.toLocaleString()} credits</p>
                <p className="text-sm text-muted mb-6">
                  ${(parseFloat(pkg.price.slice(1)) / pkg.credits * 100).toFixed(1)} per 100 credits
                </p>
                
                <button
                  onClick={() => handlePurchaseCredits(pkg.id, pkg.credits)}
                  disabled={isPurchasing && selectedPackage === pkg.id}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-all ${
                    pkg.popular
                      ? 'bg-accent text-white hover:bg-accent/90 hover:scale-105'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  } ${
                    isPurchasing && selectedPackage === pkg.id
                      ? 'opacity-50 cursor-not-allowed'
                      : ''
                  }`}
                >
                  {isPurchasing && selectedPackage === pkg.id ? 'Processing...' : 'Purchase'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Usage History */}
      <div className="glass-card rounded-lg p-6 shadow-card">
        <h3 className="text-xl font-semibold text-primary mb-6">Recent Usage</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 font-medium text-slate-600">Date</th>
                <th className="text-left py-3 px-4 font-medium text-slate-600">Module</th>
                <th className="text-right py-3 px-4 font-medium text-slate-600">Credits</th>
                <th className="text-center py-3 px-4 font-medium text-slate-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {usageHistory.map((usage, index) => (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 px-4 text-sm text-slate-600">{usage.date}</td>
                  <td className="py-3 px-4 text-sm font-medium text-primary">{usage.module}</td>
                  <td className="py-3 px-4 text-sm text-right text-accent font-medium">
                    -{usage.credits}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      {usage.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Credit Tips */}
      <div className="glass-card rounded-lg p-8 shadow-card">
        <h3 className="text-xl font-semibold text-primary mb-6">Tips to Maximize Your Credits</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: '🎯',
              title: 'Be Specific',
              description: 'Provide detailed inputs to get more accurate results and avoid re-runs'
            },
            {
              icon: '📋',
              title: 'Batch Requests',
              description: 'Combine multiple analyses when possible to save on individual costs'
            },
            {
              icon: '🔄',
              title: 'Use Integrations',
              description: 'Connected data sources provide better context for AI analysis'
            }
          ].map((tip, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl mb-3">{tip.icon}</div>
              <h4 className="font-semibold text-primary mb-2">{tip.title}</h4>
              <p className="text-sm text-muted">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}