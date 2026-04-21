import { useEffect, useMemo, useState } from 'react';
import { Search, Wallet, RefreshCw, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { subscriptionService } from '../../services/subscriptionService';
import { userAccountService } from '../../services/userAccountService';
import { useScopedLanguage } from '../../contexts/LanguageContext';

const PAYMENT_I18N = {
  en: {
    subscriptionRevenue: 'Subscription Revenue',
    activeSubscriptions: 'Active Subscriptions',
    expiringSoon: 'Expiring Soon',
    expiredSubscriptions: 'Expired Subscriptions',
    subscriptionManagement: 'Subscription Management',
    subscriptionManagementDesc: 'Only admin-approved users appear in this section.',
    refresh: 'Refresh',
    searchPlaceholder: 'Search by user, email, role, or plan...',
    allStatuses: 'All Statuses',
    user: 'User',
    userId: 'User ID',
    role: 'Role',
    plan: 'Plan',
    amount: 'Amount',
    startDate: 'Start Date',
    expiry: 'Expiry',
    status: 'Status',
    record: 'Record',
    noRecords: 'No approved subscription records found.',
    active: 'Active',
    expired: 'Expired',
    current: 'Current',
    history: 'History',
    unknown: 'Unknown',
    developerPlan: 'Developer Plan',
    starterPlan: 'Starter Plan',
    proPlan: 'Pro Plan',
    businessPlan: 'Business Plan',
    client: 'Client',
    freelancer: 'Freelancer',
    admin: 'Admin',
  },
  fr: {
    subscriptionRevenue: 'Revenu des abonnements',
    activeSubscriptions: 'Abonnements actifs',
    expiringSoon: 'Expiration proche',
    expiredSubscriptions: 'Abonnements expires',
    subscriptionManagement: 'Gestion des abonnements',
    subscriptionManagementDesc: 'Seuls les utilisateurs approuves par l admin apparaissent ici.',
    refresh: 'Actualiser',
    searchPlaceholder: 'Rechercher par utilisateur, email, role ou formule...',
    allStatuses: 'Tous les statuts',
    user: 'Utilisateur',
    userId: 'ID utilisateur',
    role: 'Role',
    plan: 'Formule',
    amount: 'Montant',
    startDate: 'Date de debut',
    expiry: 'Expiration',
    status: 'Statut',
    record: 'Type',
    noRecords: 'Aucun abonnement approuve trouve.',
    active: 'Actif',
    expired: 'Expire',
    current: 'Actuel',
    history: 'Historique',
    unknown: 'Inconnu',
    developerPlan: 'Formule developpeur',
    starterPlan: 'Formule debutant',
    proPlan: 'Formule pro',
    businessPlan: 'Formule entreprise',
    client: 'Client',
    freelancer: 'Freelance',
    admin: 'Admin',
  },
  ar: {
    subscriptionRevenue: 'إيرادات الاشتراكات',
    activeSubscriptions: 'الاشتراكات النشطة',
    expiringSoon: 'تنتهي قريبا',
    expiredSubscriptions: 'الاشتراكات المنتهية',
    subscriptionManagement: 'إدارة الاشتراكات',
    subscriptionManagementDesc: 'لا يظهر هنا إلا المستخدمون الذين وافق عليهم المشرف.',
    refresh: 'تحديث',
    searchPlaceholder: 'ابحث بالمستخدم أو البريد أو الدور أو الخطة...',
    allStatuses: 'كل الحالات',
    user: 'المستخدم',
    userId: 'معرف المستخدم',
    role: 'الدور',
    plan: 'الخطة',
    amount: 'المبلغ',
    startDate: 'تاريخ البدء',
    expiry: 'الانتهاء',
    status: 'الحالة',
    record: 'السجل',
    noRecords: 'لا توجد اشتراكات معتمدة.',
    active: 'نشط',
    expired: 'منتهي',
    current: 'حالي',
    history: 'سابق',
    unknown: 'غير معروف',
    developerPlan: 'خطة المطور',
    starterPlan: 'الخطة المبتدئة',
    proPlan: 'الخطة الاحترافية',
    businessPlan: 'خطة الأعمال',
    client: 'عميل',
    freelancer: 'مستقل',
    admin: 'مشرف',
  },
};

function getPlanKey(amount) {
  const price = Number(amount) || 0;

  if (price === 0) {
    return 'developerPlan';
  }
  if (price <= 50000) {
    return 'starterPlan';
  }
  if (price <= 150000) {
    return 'proPlan';
  }
  return 'businessPlan';
}

function buildSubscriptionEntries() {
  const usersById = new Map(userAccountService.getAllUsers().map((user) => [user.id, user]));
  const currentSubscriptions = subscriptionService.refreshAllSubscriptionsStatus().map((entry) => ({
    ...entry,
    recordType: 'current',
  }));
  const historySubscriptions = subscriptionService.getAllSubscriptionHistory().map((entry, index) => ({
    ...entry,
    id: entry.id || `history_${index}`,
    recordType: 'history',
  }));

  return [...currentSubscriptions, ...historySubscriptions]
    .map((entry) => {
      const user = usersById.get(entry.userId);
      return {
        ...entry,
        userName: entry.userName || user?.name || '-',
        userEmail: entry.userEmail || user?.email || '-',
        userType: entry.userType || user?.role || '',
      };
    })
    .sort((a, b) => {
      const dateA = new Date(a.startDate || a.renewedAt || a.createdAt || 0).getTime();
      const dateB = new Date(b.startDate || b.renewedAt || b.createdAt || 0).getTime();
      return dateB - dateA;
    });
}

export function PaymentManagement() {
  const { language } = useScopedLanguage('admin');
  const tr = (key) => PAYMENT_I18N[language]?.[key] || PAYMENT_I18N.en[key] || key;
  const locale = language === 'fr' ? 'fr-DZ' : language === 'ar' ? 'ar-DZ' : 'en-US';
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [subscriptions, setSubscriptions] = useState(() => buildSubscriptionEntries());

  useEffect(() => {
    const refreshSubscriptions = () => {
      setSubscriptions(buildSubscriptionEntries());
    };

    refreshSubscriptions();
    const unsubscribeSubscriptions = subscriptionService.subscribe(() => refreshSubscriptions());
    const unsubscribeUsers = userAccountService.subscribe(() => refreshSubscriptions());
    window.addEventListener('storage', refreshSubscriptions);

    return () => {
      unsubscribeSubscriptions();
      unsubscribeUsers();
      window.removeEventListener('storage', refreshSubscriptions);
    };
  }, []);

  const formatCurrency = (amount) => {
    const normalizedAmount = Math.round(Number(amount) || 0);
    return `${new Intl.NumberFormat(locale, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(normalizedAmount)} DZD`;
  };

  const formatDate = (value) => {
    if (!value) {
      return '-';
    }

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    }).format(date);
  };

  const translateRole = (value) => {
    if (value === 'client') return tr('client');
    if (value === 'freelancer') return tr('freelancer');
    if (value === 'admin') return tr('admin');
    return value || '-';
  };

  const translateStatus = (value) => {
    if (value === 'active') return tr('active');
    if (value === 'expired') return tr('expired');
    return value || tr('unknown');
  };

  const translateRecord = (value) => {
    if (value === 'current') return tr('current');
    if (value === 'history') return tr('history');
    return value || tr('unknown');
  };

  const filteredSubscriptions = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return subscriptions.filter((subscription) => {
      const planLabel = tr(getPlanKey(subscription.amount)).toLowerCase();
      const matchesSearch =
        normalizedSearch === '' ||
        String(subscription.userName || '').toLowerCase().includes(normalizedSearch) ||
        String(subscription.userEmail || '').toLowerCase().includes(normalizedSearch) ||
        String(subscription.userId || '').toLowerCase().includes(normalizedSearch) ||
        String(subscription.userType || '').toLowerCase().includes(normalizedSearch) ||
        planLabel.includes(normalizedSearch);

      const matchesStatus = statusFilter === 'all' || subscription.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter, subscriptions, tr]);

  const activeCount = subscriptions.filter((subscription) => subscription.status === 'active').length;
  const expiredCount = subscriptions.filter((subscription) => subscription.status === 'expired').length;
  const totalRevenue = subscriptions.reduce((sum, subscription) => sum + (Number(subscription.amount) || 0), 0);
  const expiringSoonCount = subscriptions.filter((subscription) => {
    if (subscription.status !== 'active' || !subscription.expirationDate) {
      return false;
    }

    const expiresAt = new Date(subscription.expirationDate).getTime();
    const daysLeft = (expiresAt - Date.now()) / (1000 * 60 * 60 * 24);
    return daysLeft >= 0 && daysLeft <= 5;
  }).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
              <Wallet className="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 className="text-sm text-gray-600 mb-1">{tr('subscriptionRevenue')}</h3>
          <p className="text-2xl font-semibold text-gray-900">{formatCurrency(totalRevenue)}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 className="text-sm text-gray-600 mb-1">{tr('activeSubscriptions')}</h3>
          <p className="text-2xl font-semibold text-gray-900">{activeCount}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 className="text-sm text-gray-600 mb-1">{tr('expiringSoon')}</h3>
          <p className="text-2xl font-semibold text-gray-900">{expiringSoonCount}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 className="text-sm text-gray-600 mb-1">{tr('expiredSubscriptions')}</h3>
          <p className="text-2xl font-semibold text-gray-900">{expiredCount}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{tr('subscriptionManagement')}</h3>
              <p className="text-sm text-gray-500 mt-1">{tr('subscriptionManagementDesc')}</p>
            </div>
            <button
              onClick={() => setSubscriptions(buildSubscriptionEntries())}
              className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              {tr('refresh')}
            </button>
          </div>
        </div>

        <div className="px-6 py-4 border-b bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={tr('searchPlaceholder')}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
            >
              <option value="all">{tr('allStatuses')}</option>
              <option value="active">{tr('active')}</option>
              <option value="expired">{tr('expired')}</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('user')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('userId')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('role')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('plan')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('amount')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('startDate')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('expiry')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('status')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('record')}</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSubscriptions.map((subscription, index) => (
                <tr key={subscription.id || `${subscription.userId}_${index}`} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{subscription.userName || '-'}</p>
                      <p className="text-sm text-gray-500">{subscription.userEmail || '-'}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{subscription.userId || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{translateRole(subscription.userType)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{tr(getPlanKey(subscription.amount))}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{formatCurrency(subscription.amount)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{formatDate(subscription.startDate)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{formatDate(subscription.expirationDate)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        subscription.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {translateStatus(subscription.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{translateRecord(subscription.recordType)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredSubscriptions.length === 0 && <div className="p-10 text-center text-gray-500">{tr('noRecords')}</div>}
      </div>
    </div>
  );
}
