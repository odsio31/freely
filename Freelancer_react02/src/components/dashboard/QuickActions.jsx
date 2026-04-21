import React from 'react';
import {
  BarChart3,
  Briefcase,
  Wallet,
  FolderOpen,
  MessageSquare,
  Plus,
  Search,
  Settings,
  User,
  Users,
  ArrowUpRight,
} from 'lucide-react';

const iconMap = {
  add_user: Users,
  view_reports: BarChart3,
  manage_projects: Briefcase,
  payment_settings: Settings,
  post_project: Plus,
  find_freelancers: Search,
  view_messages: MessageSquare,
  my_profile: User,
  find_projects: Search,
  update_portfolio: FolderOpen,
  earnings: Wallet,
};

const DEFAULT_LABELS = {
  title: 'Quick Actions',
  empty: 'No actions available for this section.',
};

export function QuickActions({ actions, isLoading = false, labels = {} }) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const safeActions = Array.isArray(actions) ? actions : [];

  if (isLoading) {
    return (
      <div className="dashboard-panel p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{text.title}</h3>
        <div className="grid grid-cols-1 gap-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="dashboard-action-item min-h-[88px] p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="dashboard-skeleton h-11 w-11 rounded-xl" />
                <div className="flex-1">
                  <div className="dashboard-skeleton h-4 w-40 mb-2" />
                  <div className="dashboard-skeleton h-3 w-56" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!safeActions.length) {
    return (
      <div className="dashboard-panel p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{text.title}</h3>
        <div className="dashboard-empty p-8 text-center">
          <p className="text-sm font-medium">{text.empty}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-panel p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{text.title}</h3>
      <div className="grid grid-cols-1 gap-3">
        {safeActions.map((action, index) => (
          (() => {
            const IconComponent = iconMap[action.iconKey] || ArrowUpRight;
            return (
              <button
                key={index}
                onClick={action.onClick}
                className="dashboard-action-item flex items-center gap-3 min-h-[88px] p-4 rounded-xl hover:bg-teal-50/60 text-left group"
              >
                <div className="h-11 w-11 rounded-xl bg-gray-100 group-hover:bg-teal-100 transition-colors flex items-center justify-center shrink-0">
                  <IconComponent className="w-5 h-5 text-gray-700 group-hover:text-teal-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 leading-5">{action.label}</p>
                  <p className="text-xs text-gray-600 leading-5 mt-0.5">{action.description}</p>
                </div>
              </button>
            );
          })()
        ))}
      </div>
    </div>
  );
}
