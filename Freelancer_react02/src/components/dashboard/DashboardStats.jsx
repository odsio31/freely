import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const DEFAULT_LABELS = {
  empty: 'No performance metrics available yet.',
  changeFallback: 'vs last month',
};

export function DashboardStats({ stats = [], isLoading = false, labels = {} }) {
  const text = { ...DEFAULT_LABELS, ...labels };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="dashboard-stat-card p-6">
            <div className="dashboard-skeleton h-4 w-24 mb-3" />
            <div className="dashboard-skeleton h-8 w-20 mb-4" />
            <div className="dashboard-skeleton h-4 w-28" />
          </div>
        ))}
      </div>
    );
  }

  if (!stats.length) {
    return (
      <div className="dashboard-empty p-8 text-center mb-8">
        <p className="text-sm font-medium">{text.empty}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`dashboard-stat-card p-6 ${stat.isBudgetCommitted || stat.label === 'Budget Committed' ? 'dashboard-stat-budget' : ''}`}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-gray-500 text-sm font-medium mb-1">
                {stat.displayLabel || stat.label}
              </p>
              <h3 className={`text-2xl lg:text-3xl font-bold text-gray-900 mb-2 ${stat.isBudgetCommitted || stat.label === 'Budget Committed' ? 'dashboard-stat-budget-value' : ''}`}>
                {stat.value}
              </h3>
              {stat.change && (
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  stat.change > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change > 0 ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span>{Math.abs(stat.change)}%</span>
                  <span className="text-gray-500">{stat.changeLabel || text.changeFallback}</span>
                </div>
              )}
            </div>
            {stat.icon && (
              <div className={`p-3 rounded-lg ${stat.bgColor || 'bg-blue-100'}`}>
                {stat.icon}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
