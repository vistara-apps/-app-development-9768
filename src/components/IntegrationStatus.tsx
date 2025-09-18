import React from 'react';

interface IntegrationStatusProps {
  status: 'connected' | 'disconnected';
}

export default function IntegrationStatus({ status }: IntegrationStatusProps) {
  return (
    <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
      status === 'connected' 
        ? 'bg-green-50 text-green-600 border border-green-200'
        : 'bg-slate-50 text-slate-500 border border-slate-200'
    }`}>
      <div className={`w-2 h-2 rounded-full ${
        status === 'connected' ? 'bg-green-500' : 'bg-slate-300'
      } ${status === 'connected' ? 'animate-pulse' : ''}`}></div>
      <span>{status === 'connected' ? 'Connected' : 'Disconnected'}</span>
    </div>
  );
}