import React from 'react';
import { Clock, AlertCircle, CheckCircle, MessageSquare } from 'lucide-react';

const DEFAULT_LABELS = {
  title: 'Recent Activity',
  viewAll: 'View All',
  empty: 'No activity yet. It will appear here as your workspace updates.',
};

const ACTIVITY_FEED_I18N = {
  en: {
    justNow: 'just now',
    recently: 'recently',
    minuteAgo: 'minute ago',
    minutesAgo: 'minutes ago',
    hourAgo: 'hour ago',
    hoursAgo: 'hours ago',
    dayAgo: 'day ago',
    daysAgo: 'days ago',
    deliverableApproved: 'Deliverable approved',
    revisionRequested: 'Revision requested',
    deliverableSubmitted: 'Deliverable submitted',
    newFreelancerComment: 'New freelancer comment',
    workAcceptedByClient: 'Work accepted by client',
    revisionRequestedByClient: 'Revision requested by client',
    proposalSent: 'Proposal sent',
    projectPublished: 'Project published',
    paymentReadyDeliverable: 'Payment-ready deliverable',
    deliverableNeedsRevision: 'Deliverable needs revision',
    updatedProject: 'updated project',
    commentedOn: 'commented on',
    youCommentedOn: 'You commented on',
    posted: 'posted',
    onProject: 'on project',
  },
  fr: {
    justNow: 'a l instant',
    recently: 'recemment',
    minuteAgo: 'minute plus tot',
    minutesAgo: 'minutes plus tot',
    hourAgo: 'heure plus tot',
    hoursAgo: 'heures plus tot',
    dayAgo: 'jour plus tot',
    daysAgo: 'jours plus tot',
    deliverableApproved: 'Livrable approuve',
    revisionRequested: 'Revision demandee',
    deliverableSubmitted: 'Livrable soumis',
    newFreelancerComment: 'Nouveau commentaire freelance',
    workAcceptedByClient: 'Travail accepte par le client',
    revisionRequestedByClient: 'Revision demandee par le client',
    proposalSent: 'Proposition envoyee',
    projectPublished: 'Projet publie',
    paymentReadyDeliverable: 'Livrable pret pour paiement',
    deliverableNeedsRevision: 'Livrable a corriger',
    updatedProject: 'a mis a jour le projet',
    commentedOn: 'a commente sur',
    youCommentedOn: 'Vous avez commente sur',
    posted: 'a publie',
    onProject: 'sur le projet',
  },
  ar: {
    justNow: 'الآن',
    recently: 'مؤخرا',
    minuteAgo: 'منذ دقيقة',
    minutesAgo: 'منذ دقائق',
    hourAgo: 'منذ ساعة',
    hoursAgo: 'منذ ساعات',
    dayAgo: 'منذ يوم',
    daysAgo: 'منذ أيام',
    deliverableApproved: 'تمت الموافقة على التسليم',
    revisionRequested: 'تم طلب تعديل',
    deliverableSubmitted: 'تم إرسال التسليم',
    newFreelancerComment: 'تعليق جديد من مستقل',
    workAcceptedByClient: 'قبل العميل العمل',
    revisionRequestedByClient: 'طلب العميل تعديلا',
    proposalSent: 'تم إرسال العرض',
    projectPublished: 'تم نشر المشروع',
    paymentReadyDeliverable: 'تسليم جاهز للدفع',
    deliverableNeedsRevision: 'التسليم يحتاج تعديلا',
    updatedProject: 'قام بتحديث المشروع',
    commentedOn: 'علق على',
    youCommentedOn: 'لقد علقت على',
    posted: 'قام بنشر',
    onProject: 'على المشروع',
  },
};

export function ActivityFeed({ activities = [], limit = 5, isLoading = false, labels = {} }) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const language = labels.language || 'en';
  const copy = ACTIVITY_FEED_I18N[language] || ACTIVITY_FEED_I18N.en;
  const tr = (key) => copy[key] || ACTIVITY_FEED_I18N.en[key] || key;

  const formatRelativeTime = (value) => {
    const raw = String(value || '').trim();
    if (!raw) {
      return tr('recently');
    }

    const normalized = raw.toLowerCase();
    if (normalized === 'just now') {
      return tr('justNow');
    }
    if (normalized === 'recently') {
      return tr('recently');
    }

    const minuteMatch = normalized.match(/^(\d+)\s+minute(?:s)?\s+ago$/);
    if (minuteMatch) {
      const count = Number(minuteMatch[1]);
      if (language === 'ar') {
        return count === 1 ? tr('minuteAgo') : `${count} ${tr('minutesAgo')}`;
      }
      return `${count} ${count === 1 ? tr('minuteAgo') : tr('minutesAgo')}`;
    }

    const hourMatch = normalized.match(/^(\d+)\s+hour(?:s)?\s+ago$/);
    if (hourMatch) {
      const count = Number(hourMatch[1]);
      if (language === 'ar') {
        return count === 1 ? tr('hourAgo') : `${count} ${tr('hoursAgo')}`;
      }
      return `${count} ${count === 1 ? tr('hourAgo') : tr('hoursAgo')}`;
    }

    const dayMatch = normalized.match(/^(\d+)\s+day(?:s)?\s+ago$/);
    if (dayMatch) {
      const count = Number(dayMatch[1]);
      if (language === 'ar') {
        return count === 1 ? tr('dayAgo') : `${count} ${tr('daysAgo')}`;
      }
      return `${count} ${count === 1 ? tr('dayAgo') : tr('daysAgo')}`;
    }

    return raw;
  };

  const translateTitle = (title) => {
    const titleMap = {
      'Deliverable approved': tr('deliverableApproved'),
      'Revision requested': tr('revisionRequested'),
      'Deliverable submitted': tr('deliverableSubmitted'),
      'New freelancer comment': tr('newFreelancerComment'),
      'Work accepted by client': tr('workAcceptedByClient'),
      'Revision requested by client': tr('revisionRequestedByClient'),
      'Proposal sent': tr('proposalSent'),
      'Project published': tr('projectPublished'),
      'Payment-ready deliverable': tr('paymentReadyDeliverable'),
      'Deliverable needs revision': tr('deliverableNeedsRevision'),
    };

    return titleMap[title] || title;
  };

  const translateDescription = (description) => {
    const raw = String(description || '');
    const updatedProjectMatch = raw.match(/^(.*?) updated project (#\d+)$/);
    if (updatedProjectMatch) {
      return `${updatedProjectMatch[1]} ${tr('updatedProject')} ${updatedProjectMatch[2]}`;
    }

    const commentedMatch = raw.match(/^(.*?) commented on (.*)$/);
    if (commentedMatch) {
      return `${commentedMatch[1]} ${tr('commentedOn')} ${commentedMatch[2]}`;
    }

    const youCommentedMatch = raw.match(/^You commented on (.*)$/);
    if (youCommentedMatch) {
      return `${tr('youCommentedOn')} ${youCommentedMatch[1]}`;
    }

    const postedMatch = raw.match(/^(.*?) posted (.*)$/);
    if (postedMatch) {
      return `${postedMatch[1]} ${tr('posted')} ${postedMatch[2]}`;
    }

    const onProjectMatch = raw.match(/^(.*?) on project (#\d+)$/);
    if (onProjectMatch) {
      return `${onProjectMatch[1]} ${tr('onProject')} ${onProjectMatch[2]}`;
    }

    return raw;
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'message':
        return <MessageSquare className="w-4 h-4 text-blue-600" />;
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      case 'info':
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getActivityBgColor = (type) => {
    switch (type) {
      case 'message':
        return 'bg-blue-50 border-blue-200';
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'info':
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  if (isLoading) {
    return (
      <div className="dashboard-panel p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{text.title}</h3>
        </div>
        <div className="space-y-3">
          {Array.from({ length: limit }).map((_, index) => (
            <div key={index} className="border rounded-lg p-3 bg-slate-50 border-slate-200">
              <div className="dashboard-skeleton h-4 w-40 mb-2" />
              <div className="dashboard-skeleton h-3 w-full mb-2" />
              <div className="dashboard-skeleton h-3 w-24" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!activities.length) {
    return (
      <div className="dashboard-panel p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{text.title}</h3>
        </div>
        <div className="dashboard-empty p-8 text-center">{text.empty}</div>
      </div>
    );
  }

  return (
    <div className="dashboard-panel p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{text.title}</h3>
        <a href="#" className="text-sm text-blue-600 hover:text-blue-700">
          {text.viewAll}
        </a>
      </div>
      <div className="space-y-3">
        {activities.slice(0, limit).map((activity, index) => (
          <div
            key={index}
            className={`dashboard-activity-item flex items-start gap-3 p-3 rounded-lg border ${getActivityBgColor(
              activity.type
            )}`}
          >
            <div className="flex-shrink-0 mt-1">{getActivityIcon(activity.type)}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">{translateTitle(activity.title)}</p>
              <p className="text-xs text-gray-600 mt-1">{translateDescription(activity.description)}</p>
              <time className="text-xs text-gray-500 mt-1 block">{formatRelativeTime(activity.time)}</time>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
