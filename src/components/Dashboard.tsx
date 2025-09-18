import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import CreditCounter from './CreditCounter';

interface DashboardProps {
  userCredits: number;
}

const usageData = [
  { name: 'Jan', value: 120 },
  { name: 'Feb', value: 190 },
  { name: 'Mar', value: 300 },
  { name: 'Apr', value: 250 },
  { name: 'May', value: 400 },
  { name: 'Jun', value: 350 }
];

const moduleUsage = [
  { name: 'Market Sizing', value: 35, color: 'hsl(250, 60%, 50%)' },
  { name: 'Competitive Intel', value: 25, color: 'hsl(280, 60%, 60%)' },
  { name: 'Demand Forecasting', value: 20, color: 'hsl(200, 60%, 50%)' },
  { name: 'Price Optimization', value: 20, color: 'hsl(150, 60%, 50%)' }
];

export default function Dashboard({ userCredits }: DashboardProps) {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div className="glass-card rounded-lg p-8 shadow-card">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-4xl font-bold text-primary mb-2">Welcome back!</h2>
            <p className="text-lg text-muted">Your AI-powered business intelligence hub</p>
          </div>
          <CreditCounter credits={userCredits} />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total AI Requests', value: '1,247', change: '+12%', icon: '🤖' },
          { label: 'Credits Spent', value: '890', change: '+8%', icon: '💳' },
          { label: 'Market Reports', value: '23', change: '+5%', icon: '📊' },
          { label: 'Integrations Active', value: '4', change: '0%', icon: '🔗' }
        ].map((stat, index) => (
          <div key={index} className="glass-card rounded-lg p-6 shadow-card hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">{stat.label}</p>
                <p className="text-2xl font-bold text-primary mt-1">{stat.value}</p>
                <p className="text-sm text-green-600 mt-2">{stat.change} vs last month</p>
              </div>
              <div className="text-3xl">{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Usage Trends */}
        <div className="glass-card rounded-lg p-6 shadow-card">
          <h3 className="text-xl font-semibold text-primary mb-6">Usage Trends</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 10%, 90%)" />
              <XAxis dataKey="name" stroke="hsl(220, 10%, 40%)" />
              <YAxis stroke="hsl(220, 10%, 40%)" />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="hsl(250, 60%, 50%)" 
                strokeWidth={3}
                dot={{ fill: 'hsl(250, 60%, 50%)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Module Usage */}
        <div className="glass-card rounded-lg p-6 shadow-card">
          <h3 className="text-xl font-semibold text-primary mb-6">Module Usage</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={moduleUsage}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {moduleUsage.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-card rounded-lg p-8 shadow-card">
        <h3 className="text-xl font-semibold text-primary mb-6">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Generate Market Report', desc: 'Create comprehensive market analysis', cost: '15 credits', icon: '📈' },
            { title: 'Competitor Analysis', desc: 'Track competitor activities', cost: '12 credits', icon: '🔍' },
            { title: 'Price Optimization', desc: 'Optimize your pricing strategy', cost: '10 credits', icon: '💰' }
          ].map((action, index) => (
            <button key={index} className="text-left p-4 border border-slate-200 rounded-lg hover:border-accent hover:bg-accent/5 transition-colors group">
              <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">{action.icon}</div>
              <h4 className="font-semibold text-primary">{action.title}</h4>
              <p className="text-sm text-muted mt-1">{action.desc}</p>
              <p className="text-sm text-accent font-medium mt-2">{action.cost}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}