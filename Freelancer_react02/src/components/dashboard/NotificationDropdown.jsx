import { useState, useRef, useEffect } from 'react';
import { Bell, MessageSquare, FileText, Briefcase, Check, X, Trash2, ChevronRight } from 'lucide-react';
import { useNotifications } from '../../contexts/NotificationContext';
import { useScopedLanguage } from '../../contexts/LanguageContext';

const NOTIFICATION_I18N = {
  en: {
    notifications: 'Notifications',
    unread: 'unread',
    markAllRead: 'Mark all read',
    noNotificationsYet: 'No notifications yet',
    viewAllNotifications: 'View all notifications',
    allNotifications: 'All notifications',
    notificationCenter: 'Notification Center',
    closeNotificationsPanel: 'Close notifications panel',
    all: 'All',
    unreadFilter: 'Unread',
    readFilter: 'Read',
    noNotificationsInView: 'No notifications in this view',
    deleteNotification: 'Delete notification',
    openNotifications: 'Open notifications',
    today: 'Today',
    yesterday: 'Yesterday',
    earlier: 'Earlier',
    newMessageFrom: 'New message from',
    newCommentOn: 'New comment on',
    replyAdded: 'Reply added to project discussion',
    newFreelancerReview: 'New freelancer review submitted',
    commentedOn: 'commented on',
    repliedIn: 'replied in',
    left: 'left',
    starsOn: 'stars on',
  },
  fr: {
    notifications: 'Notifications',
    unread: 'non lues',
    markAllRead: 'Tout marquer comme lu',
    noNotificationsYet: 'Aucune notification pour le moment',
    viewAllNotifications: 'Voir toutes les notifications',
    allNotifications: 'Toutes les notifications',
    notificationCenter: 'Centre de notifications',
    closeNotificationsPanel: 'Fermer le panneau des notifications',
    all: 'Toutes',
    unreadFilter: 'Non lues',
    readFilter: 'Lues',
    noNotificationsInView: 'Aucune notification dans cette vue',
    deleteNotification: 'Supprimer la notification',
    openNotifications: 'Ouvrir les notifications',
    today: 'Aujourd hui',
    yesterday: 'Hier',
    earlier: 'Plus anciennes',
    newMessageFrom: 'Nouveau message de',
    newCommentOn: 'Nouveau commentaire sur',
    replyAdded: 'Reponse ajoutee a la discussion du projet',
    newFreelancerReview: 'Nouvel avis freelance envoye',
    commentedOn: 'a commente sur',
    repliedIn: 'a repondu dans',
    left: 'a laisse',
    starsOn: 'etoiles sur',
  },
  ar: {
    notifications: 'الاشعارات',
    unread: 'غير مقروءة',
    markAllRead: 'تحديد الكل كمقروء',
    noNotificationsYet: 'لا توجد اشعارات بعد',
    viewAllNotifications: 'عرض كل الاشعارات',
    allNotifications: 'كل الاشعارات',
    notificationCenter: 'مركز الاشعارات',
    closeNotificationsPanel: 'اغلاق لوحة الاشعارات',
    all: 'الكل',
    unreadFilter: 'غير المقروءة',
    readFilter: 'المقروءة',
    noNotificationsInView: 'لا توجد اشعارات في هذه الصفحة',
    deleteNotification: 'حذف الاشعار',
    openNotifications: 'فتح الاشعارات',
    today: 'اليوم',
    yesterday: 'امس',
    earlier: 'اقدم',
    newMessageFrom: 'رسالة جديدة من',
    newCommentOn: 'تعليق جديد على',
    replyAdded: 'تمت اضافة رد في مناقشة المشروع',
    newFreelancerReview: 'تم ارسال تقييم جديد للمستقل',
    commentedOn: 'علق على',
    repliedIn: 'رد في',
    left: 'ترك',
    starsOn: 'نجوم على',
  },
};

export function NotificationDropdown({ scope = 'client' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isViewAllOpen, setIsViewAllOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const dropdownRef = useRef(null);
  const {
    notifications,
    markAsRead,
    markAllAsRead,
    removeNotification,
    unreadCount,
  } = useNotifications();
  const { language } = useScopedLanguage(scope);
  const tr = (key) => NOTIFICATION_I18N[language]?.[key] || NOTIFICATION_I18N.en[key] || key;

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isViewAllOpen) {
      return;
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsViewAllOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isViewAllOpen]);

  const getIcon = (type) => {
    switch (type) {
      case 'message':
        return <MessageSquare className="w-5 h-5 text-blue-600" />;
      case 'comment':
      case 'review':
        return <FileText className="w-5 h-5 text-green-600" />;
      case 'project':
        return <Briefcase className="w-5 h-5 text-emerald-600" />;
      default:
        return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const translateNotificationTitle = (title) => {
    const raw = String(title || '');

    if (raw.startsWith('New message from ')) {
      return `${tr('newMessageFrom')} ${raw.slice('New message from '.length)}`;
    }
    if (raw.startsWith('New comment on ')) {
      return `${tr('newCommentOn')} ${raw.slice('New comment on '.length)}`;
    }
    if (raw === 'Reply added to project discussion') {
      return tr('replyAdded');
    }
    if (raw === 'New freelancer review submitted') {
      return tr('newFreelancerReview');
    }

    return raw;
  };

  const translateNotificationMessage = (message) => {
    const raw = String(message || '');

    const commentedMatch = raw.match(/^(.*?) commented on (.*)\.$/);
    if (commentedMatch) {
      return `${commentedMatch[1]} ${tr('commentedOn')} ${commentedMatch[2]}.`;
    }

    const repliedMatch = raw.match(/^(.*?) replied in (.*)\.$/);
    if (repliedMatch) {
      return `${repliedMatch[1]} ${tr('repliedIn')} ${repliedMatch[2]}.`;
    }

    const starsMatch = raw.match(/^(.*?) left (\d+)\/5 stars on (.*)\.$/);
    if (starsMatch) {
      return `${starsMatch[1]} ${tr('left')} ${starsMatch[2]}/5 ${tr('starsOn')} ${starsMatch[3]}.`;
    }

    return raw;
  };

  const filteredNotifications = notifications.filter((notification) => {
    if (activeFilter === 'unread') {
      return !notification.read;
    }
    if (activeFilter === 'read') {
      return notification.read;
    }
    return true;
  });

  const getNotificationDate = (notification) => {
    if (notification?.createdAt) {
      const parsed = new Date(notification.createdAt);
      if (!Number.isNaN(parsed.getTime())) {
        return parsed;
      }
    }
    if (typeof notification?.id === 'number') {
      const parsed = new Date(notification.id);
      if (!Number.isNaN(parsed.getTime())) {
        return parsed;
      }
    }
    return new Date();
  };

  const isSameDay = (first, second) => (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );

  const groupedNotifications = (() => {
    const today = [];
    const yesterday = [];
    const earlier = [];
    const now = new Date();
    const yesterdayDate = new Date(now);
    yesterdayDate.setDate(now.getDate() - 1);

    filteredNotifications.forEach((notification) => {
      const notificationDate = getNotificationDate(notification);
      if (isSameDay(notificationDate, now)) {
        today.push(notification);
        return;
      }
      if (isSameDay(notificationDate, yesterdayDate)) {
        yesterday.push(notification);
        return;
      }
      earlier.push(notification);
    });

    return [
      { key: 'today', label: tr('today'), items: today },
      { key: 'yesterday', label: tr('yesterday'), items: yesterday },
      { key: 'earlier', label: tr('earlier'), items: earlier },
    ].filter((group) => group.items.length > 0);
  })();

  const openViewAll = () => {
    setIsViewAllOpen(true);
    setIsOpen(false);
  };

  const NotificationItem = ({ notification, compact = false }) => (
    <div
      role="button"
      tabIndex={0}
      onClick={() => markAsRead(notification.id)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          markAsRead(notification.id);
        }
      }}
      className={`notification-item ${compact ? 'compact' : ''} ${!notification.read ? 'unread' : ''}`}
    >
      <div className="notification-item-icon">{getIcon(notification.type)}</div>
      <div className="notification-item-body">
        <div className="notification-item-head">
          <p className="notification-item-title">{translateNotificationTitle(notification.title)}</p>
          {!notification.read && <span className="notification-item-dot" />}
        </div>
        <p className="notification-item-message">{translateNotificationMessage(notification.message)}</p>
        <p className="notification-item-time">{notification.timestamp}</p>
      </div>
      {!compact && (
        <button
          type="button"
          className="notification-item-delete"
          onClick={(event) => {
            event.stopPropagation();
            removeNotification(notification.id);
          }}
          aria-label={tr('deleteNotification')}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="notification-bell-btn"
        aria-label={tr('openNotifications')}
      >
        <Bell className="w-5 h-5 text-gray-700" />
        {unreadCount > 0 && (
          <span className="notification-bell-badge">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="notification-dropdown absolute right-0 mt-2 w-[24rem] z-50">
          <div className="notification-dropdown-header">
            <h3 className="notification-dropdown-title">
              {tr('notifications')}
              {unreadCount > 0 && (
                <span className="notification-dropdown-count">{unreadCount} {tr('unread')}</span>
              )}
            </h3>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="notification-mark-all"
              >
                <Check className="w-4 h-4" />
                {tr('markAllRead')}
              </button>
            )}
          </div>

          <div className="notification-dropdown-list max-h-96 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.slice(0, 6).map((notification) => (
                <NotificationItem key={notification.id} notification={notification} compact />
              ))
            ) : (
              <div className="notification-empty">
                <Bell className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>{tr('noNotificationsYet')}</p>
              </div>
            )}
          </div>

          {notifications.length > 0 && (
            <div className="notification-dropdown-footer">
              <button className="notification-view-all-btn" onClick={openViewAll}>
                {tr('viewAllNotifications')}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {isViewAllOpen && (
        <div className="notification-panel-overlay" role="dialog" aria-modal="true" aria-label={tr('allNotifications')}>
          <div className="notification-panel-backdrop" onClick={() => setIsViewAllOpen(false)} />
          <div className="notification-panel">
            <div className="notification-panel-header">
              <div>
                <p className="notification-panel-kicker">{tr('notificationCenter')}</p>
                <h3 className="notification-panel-title">{tr('allNotifications')}</h3>
              </div>
              <button
                type="button"
                className="notification-panel-close"
                onClick={() => setIsViewAllOpen(false)}
                aria-label={tr('closeNotificationsPanel')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="notification-panel-controls">
              <div className="notification-filter-group">
                <button
                  type="button"
                  className={`notification-filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('all')}
                >
                  {tr('all')}
                </button>
                <button
                  type="button"
                  className={`notification-filter-btn ${activeFilter === 'unread' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('unread')}
                >
                  {tr('unreadFilter')}
                </button>
                <button
                  type="button"
                  className={`notification-filter-btn ${activeFilter === 'read' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('read')}
                >
                  {tr('readFilter')}
                </button>
              </div>
              {unreadCount > 0 && (
                <button type="button" className="notification-mark-all" onClick={markAllAsRead}>
                  <Check className="w-4 h-4" />
                  {tr('markAllRead')}
                </button>
              )}
            </div>

            <div className="notification-panel-list">
              {filteredNotifications.length > 0 ? (
                groupedNotifications.length > 0 ? (
                  groupedNotifications.map((group) => (
                    <section key={group.key} className="notification-group">
                      <div className="notification-group-header">{group.label}</div>
                      {group.items.map((notification) => (
                        <NotificationItem key={notification.id} notification={notification} />
                      ))}
                    </section>
                  ))
                ) : (
                  <section className="notification-group">
                    <div className="notification-group-header">{tr('allNotifications')}</div>
                    {filteredNotifications.map((notification) => (
                      <NotificationItem key={notification.id} notification={notification} />
                    ))}
                  </section>
                )
              ) : (
                <div className="notification-empty large">
                  <Bell className="w-14 h-14 mx-auto mb-3 text-gray-300" />
                  <p>{tr('noNotificationsInView')}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
