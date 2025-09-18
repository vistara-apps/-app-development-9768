import React from 'react';

interface CreditCounterProps {
  credits: number;
}

export default function CreditCounter({ credits }: CreditCounterProps) {
  return (
    <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-accent/10 to-violet-600/10 border border-accent/20 rounded-lg">
      <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
      <span className="text-sm font-medium text-accent">Credits:</span>
      <span className="text-lg font-bold text-accent">{credits.toLocaleString()}</span>
    </div>
  );
}