import React, { useState } from 'react';
import IntegrationStatus from './IntegrationStatus';

const availableIntegrations = [
  {
    id: 'hubspot',
    name: 'HubSpot CRM',
    description: 'Sync contacts, deals, and automate workflows',
    icon: '🔄',
    category: 'CRM',
    features: ['Contact sync', 'Deal tracking', 'Automated workflows', 'Email campaigns'],
    status: 'disconnected'
  },
  {
    id: 'shopify',
    name: 'Shopify',
    description: 'Connect your e-commerce store for sales analytics',
    icon: '🛒',
    category: 'E-commerce',
    features: ['Sales data', 'Inventory tracking', 'Customer analytics', 'Product insights'],
    status: 'connected'
  },
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'Payment processing and revenue analytics',
    icon: '💳',
    category: 'Payments',
    features: ['Transaction data', 'Revenue tracking', 'Customer insights', 'Subscription metrics'],
    status: 'connected'
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    description: 'Enterprise CRM integration for advanced workflows',
    icon: '☁️',
    category: 'CRM',
    features: ['Lead management', 'Opportunity tracking', 'Custom objects', 'Apex integration'],
    status: 'disconnected'
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics',
    description: 'Website traffic and user behavior analytics',
    icon: '📊',
    category: 'Analytics',
    features: ['Traffic data', 'User behavior', 'Conversion tracking', 'Custom events'],
    status: 'disconnected'
  },
  {
    id: 'mailchimp',
    name: 'Mailchimp',
    description: 'Email marketing automation and analytics',
    icon: '📧',
    category: 'Marketing',
    features: ['Email campaigns', 'Audience segmentation', 'Automation', 'Performance metrics'],
    status: 'disconnected'
  }
];

export default function Integrations() {
  const [integrations, setIntegrations] = useState(availableIntegrations);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(integrations.map(int => int.category)))];
  
  const filteredIntegrations = integrations.filter(integration => 
    selectedCategory === 'All' || integration.category === selectedCategory
  );

  const connectedCount = integrations.filter(int => int.status === 'connected').length;

  const handleToggleConnection = (id: string) => {
    setIntegrations(prevIntegrations => 
      prevIntegrations.map(integration => 
        integration.id === id 
          ? { 
              ...integration, 
              status: integration.status === 'connected' ? 'disconnected' : 'connected' 
            }
          : integration
      )
    );
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h2 className="text-4xl font-bold text-primary">Integrations</h2>
          <p className="text-lg text-muted">Connect your business tools for seamless workflows</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted">Connected Integrations</p>
          <p className="text-2xl font-bold text-accent">{connectedCount}/{integrations.length}</p>
        </div>
      </div>

      {/* Status Overview */}
      <div className="glass-card rounded-lg p-6 shadow-card">
        <h3 className="text-xl font-semibold text-primary mb-6">Integration Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="text-3xl mb-2">✅</div>
            <p className="text-lg font-bold text-green-700">{connectedCount}</p>
            <p className="text-sm text-green-600">Connected</p>
          </div>
          <div className="text-center p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <div className="text-3xl mb-2">⚠️</div>
            <p className="text-lg font-bold text-orange-700">0</p>
            <p className="text-sm text-orange-600">Issues</p>
          </div>
          <div className="text-center p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <div className="text-3xl mb-2">📱</div>
            <p className="text-lg font-bold text-slate-700">{integrations.length - connectedCount}</p>
            <p className="text-sm text-slate-600">Available</p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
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

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.map((integration) => (
          <div key={integration.id} className="glass-card rounded-lg p-6 shadow-card hover:shadow-lg transition-all group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-3xl group-hover:scale-110 transition-transform">
                  {integration.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-primary">{integration.name}</h3>
                  <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-full">
                    {integration.category}
                  </span>
                </div>
              </div>
              <IntegrationStatus status={integration.status} />
            </div>
            
            <p className="text-sm text-muted mb-4">{integration.description}</p>
            
            <div className="mb-6">
              <h4 className="text-sm font-medium text-primary mb-2">Features:</h4>
              <ul className="text-xs text-muted space-y-1">
                {integration.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <span className="w-1 h-1 bg-accent rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            
            <button
              onClick={() => handleToggleConnection(integration.id)}
              className={`w-full py-2 px-4 rounded-lg font-medium transition-all ${
                integration.status === 'connected'
                  ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100'
                  : 'bg-accent text-white hover:bg-accent/90'
              }`}
            >
              {integration.status === 'connected' ? 'Disconnect' : 'Connect'}
            </button>
          </div>
        ))}
      </div>

      {/* Integration Benefits */}
      <div className="glass-card rounded-lg p-8 shadow-card">
        <h3 className="text-xl font-semibold text-primary mb-6">Why Connect Integrations?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: '⚡',
              title: 'Automated Workflows',
              description: 'Reduce manual work with automated data sync and triggers'
            },
            {
              icon: '📊',
              title: 'Better Insights',
              description: 'Get comprehensive analytics across all your business tools'
            },
            {
              icon: '🎯',
              title: 'Targeted AI',
              description: 'AI tools work better with more complete data from integrations'
            }
          ].map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl mb-3">{benefit.icon}</div>
              <h4 className="font-semibold text-primary mb-2">{benefit.title}</h4>
              <p className="text-sm text-muted">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}