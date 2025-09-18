import React from 'react';

interface AIModule {
  id: string;
  name: string;
  description: string;
  costPerUse: number;
  category: string;
  features: string[];
  icon: string;
}

interface AIModuleCardProps {
  module: AIModule;
  onUse: () => void;
  userCredits: number;
}

export default function AIModuleCard({ module, onUse, userCredits }: AIModuleCardProps) {
  const canAfford = userCredits >= module.costPerUse;

  return (
    <div className="glass-card rounded-lg p-6 shadow-card hover:shadow-lg transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="text-3xl group-hover:scale-110 transition-transform">{module.icon}</div>
        <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
          {module.category}
        </span>
      </div>
      
      <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
        {module.name}
      </h3>
      
      <p className="text-sm text-muted mb-4 leading-relaxed">
        {module.description}
      </p>
      
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-primary mb-2">Features:</h4>
          <ul className="text-xs text-muted space-y-1">
            {module.features.map((feature, index) => (
              <li key={index} className="flex items-center">
                <span className="w-1 h-1 bg-accent rounded-full mr-2"></span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <div>
            <p className="text-xs text-muted">Cost per use</p>
            <p className="text-lg font-bold text-accent">{module.costPerUse} credits</p>
          </div>
          
          <button
            onClick={onUse}
            disabled={!canAfford}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              canAfford
                ? 'bg-accent text-white hover:bg-accent/90 hover:scale-105'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            {canAfford ? 'Use Tool' : 'Insufficient Credits'}
          </button>
        </div>
      </div>
    </div>
  );
}