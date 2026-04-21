import { useEffect, useMemo, useState } from 'react';
import { Search, Ban, CheckCircle, XCircle, Eye, Trash2 } from 'lucide-react';
import { useScopedLanguage } from '../../contexts/LanguageContext';
import { useNotifications } from '../../contexts/NotificationContext';
import { subscriptionRequestService } from '../../services/subscriptionRequestService';
import { subscriptionService } from '../../services/subscriptionService';
import { userAccountService } from '../../services/userAccountService';

const USER_MANAGEMENT_I18N = {
  en: {
    userManagement: 'User Management',
    searchPlaceholder: 'Search by name, email, or receipt status...',
    allRoles: 'All Roles',
    allStatus: 'All Statuses',
    totalUsers: 'Total Users',
    activeUsers: 'Active Users',
    pendingApproval: 'Pending Receipts',
    suspended: 'Suspended Users',
    user: 'User',
    role: 'Role',
    status: 'Status',
    receipt: 'Receipt',
    verified: 'Verified',
    financial: 'Financial',
    joinDate: 'Join Date',
    actions: 'Actions',
    client: 'Client',
    freelancer: 'Freelancer',
    admin: 'Admin',
    active: 'Active',
    pending: 'Pending',
    suspendedStatus: 'Suspended',
    yes: 'Yes',
    no: 'No',
    currentSubscription: 'Current Subscription',
    subscriptionValue: 'Subscription Value',
    earned: 'Earned',
    projects: 'projects',
    noUsers: 'No users found matching your criteria.',
    notSubmitted: 'Not Submitted',
    pendingReview: 'Pending Review',
    approvedReceipt: 'Approved',
    refusedReceipt: 'Refused',
    uploadedAt: 'Uploaded',
    reviewedAt: 'Reviewed',
    noReceiptAvailable: 'No receipt available',
    viewReceipt: 'View Receipt',
    approveReceipt: 'Approve',
    refuseReceipt: 'Refuse',
    suspend: 'Suspend',
    unsuspend: 'Unsuspend',
    delete: 'Delete',
    close: 'Close',
    receiptPreview: 'Receipt Preview',
    receiptFile: 'Receipt File',
    userId: 'User ID',
    confirmDeleteUser: 'Are you sure you want to delete this user and all related subscription data?',
    userDeleted: 'User deleted successfully.',
    userSuspended: 'User status updated.',
    receiptApproved: 'Receipt approved and subscription activated.',
    receiptRefused: 'Receipt refused.',
    actionFailed: 'Unable to complete this action.',
  },
  fr: {
    userManagement: 'Gestion des utilisateurs',
    searchPlaceholder: 'Rechercher par nom, email ou statut du recu...',
    allRoles: 'Tous les roles',
    allStatus: 'Tous les statuts',
    totalUsers: 'Utilisateurs totaux',
    activeUsers: 'Utilisateurs actifs',
    pendingApproval: 'Recus en attente',
    suspended: 'Utilisateurs suspendus',
    user: 'Utilisateur',
    role: 'Role',
    status: 'Statut',
    receipt: 'Recu',
    verified: 'Verifie',
    financial: 'Financier',
    joinDate: 'Date d inscription',
    actions: 'Actions',
    client: 'Client',
    freelancer: 'Freelance',
    admin: 'Admin',
    active: 'Actif',
    pending: 'En attente',
    suspendedStatus: 'Suspendu',
    yes: 'Oui',
    no: 'Non',
    currentSubscription: 'Abonnement actuel',
    subscriptionValue: 'Valeur abonnement',
    earned: 'Gagne',
    projects: 'projets',
    noUsers: 'Aucun utilisateur ne correspond aux criteres.',
    notSubmitted: 'Non soumis',
    pendingReview: 'En attente de revision',
    approvedReceipt: 'Approuve',
    refusedReceipt: 'Refuse',
    uploadedAt: 'Envoye',
    reviewedAt: 'Traite',
    noReceiptAvailable: 'Aucun recu disponible',
    viewReceipt: 'Voir le recu',
    approveReceipt: 'Approuver',
    refuseReceipt: 'Refuser',
    suspend: 'Suspendre',
    unsuspend: 'Reactiver',
    delete: 'Supprimer',
    close: 'Fermer',
    receiptPreview: 'Apercu du recu',
    receiptFile: 'Fichier recu',
    userId: 'ID utilisateur',
    confirmDeleteUser: 'Voulez-vous supprimer cet utilisateur et toutes ses donnees d abonnement ?',
    userDeleted: 'Utilisateur supprime avec succes.',
    userSuspended: 'Statut utilisateur mis a jour.',
    receiptApproved: 'Recu approuve et abonnement active.',
    receiptRefused: 'Recu refuse.',
    actionFailed: 'Impossible d executer cette action.',
  },
  ar: {
    userManagement: 'إدارة المستخدمين',
    searchPlaceholder: 'ابحث بالاسم أو البريد أو حالة الإيصال...',
    allRoles: 'كل الأدوار',
    allStatus: 'كل الحالات',
    totalUsers: 'إجمالي المستخدمين',
    activeUsers: 'المستخدمون النشطون',
    pendingApproval: 'إيصالات قيد المراجعة',
    suspended: 'المستخدمون الموقوفون',
    user: 'المستخدم',
    role: 'الدور',
    status: 'الحالة',
    receipt: 'الإيصال',
    verified: 'موثق',
    financial: 'البيانات المالية',
    joinDate: 'تاريخ الانضمام',
    actions: 'الإجراءات',
    client: 'عميل',
    freelancer: 'مستقل',
    admin: 'مشرف',
    active: 'نشط',
    pending: 'قيد الانتظار',
    suspendedStatus: 'موقوف',
    yes: 'نعم',
    no: 'لا',
    currentSubscription: 'الاشتراك الحالي',
    subscriptionValue: 'قيمة الاشتراك',
    earned: 'المكتسب',
    projects: 'مشاريع',
    noUsers: 'لا يوجد مستخدمون مطابقون للمعايير.',
    notSubmitted: 'غير مرسل',
    pendingReview: 'بانتظار المراجعة',
    approvedReceipt: 'تمت الموافقة',
    refusedReceipt: 'مرفوض',
    uploadedAt: 'تم الرفع',
    reviewedAt: 'تمت المراجعة',
    noReceiptAvailable: 'لا يوجد إيصال',
    viewReceipt: 'عرض الإيصال',
    approveReceipt: 'موافقة',
    refuseReceipt: 'رفض',
    suspend: 'إيقاف',
    unsuspend: 'إلغاء الإيقاف',
    delete: 'حذف',
    close: 'إغلاق',
    receiptPreview: 'معاينة الإيصال',
    receiptFile: 'ملف الإيصال',
    userId: 'معرف المستخدم',
    confirmDeleteUser: 'هل تريد حذف هذا المستخدم وكل بيانات الاشتراك المرتبطة به؟',
    userDeleted: 'تم حذف المستخدم بنجاح.',
    userSuspended: 'تم تحديث حالة المستخدم.',
    receiptApproved: 'تمت الموافقة على الإيصال وتفعيل الاشتراك.',
    receiptRefused: 'تم رفض الإيصال.',
    actionFailed: 'تعذر إكمال هذه العملية.',
  },
};

function formatDate(value, locale) {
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
}

function formatCurrency(amount, locale) {
  const normalizedAmount = Math.round(Number(amount) || 0);
  return `${new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(normalizedAmount)} DZD`;
}

function getBadgeClass(status) {
  if (status === 'Active' || status === 'Approved') {
    return 'bg-green-100 text-green-800';
  }
  if (status === 'Suspended' || status === 'Refused') {
    return 'bg-red-100 text-red-800';
  }
  return 'bg-yellow-100 text-yellow-800';
}

export function UserManagement() {
  const { language } = useScopedLanguage('admin');
  const { addNotification } = useNotifications();
  const tr = (key) => USER_MANAGEMENT_I18N[language]?.[key] || USER_MANAGEMENT_I18N.en[key] || key;
  const locale = language === 'fr' ? 'fr-DZ' : language === 'ar' ? 'ar-DZ' : 'en-US';

  const [users, setUsers] = useState(() => userAccountService.getAllUsers());
  const [requests, setRequests] = useState(() => subscriptionRequestService.getAllRequests());
  const [subscriptions, setSubscriptions] = useState(() => subscriptionService.refreshAllSubscriptionsStatus());
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedRequestId, setSelectedRequestId] = useState(null);

  useEffect(() => {
    const refreshSubscriptions = () => {
      setSubscriptions(subscriptionService.refreshAllSubscriptionsStatus());
    };

    refreshSubscriptions();
    const unsubscribeUsers = userAccountService.subscribe(setUsers);
    const unsubscribeRequests = subscriptionRequestService.subscribe(setRequests);
    const unsubscribeSubscriptions = subscriptionService.subscribe(() => refreshSubscriptions());

    return () => {
      unsubscribeUsers();
      unsubscribeRequests();
      unsubscribeSubscriptions();
    };
  }, []);

  const latestRequestByUserId = useMemo(() => {
    const map = new Map();
    requests.forEach((request) => {
      if (!map.has(request.userId)) {
        map.set(request.userId, request);
      }
    });
    return map;
  }, [requests]);

  const activeSubscriptionByUserId = useMemo(() => {
    const map = new Map();
    subscriptions.forEach((subscription) => {
      if (subscription.status === 'active' && !map.has(subscription.userId)) {
        map.set(subscription.userId, subscription);
      }
    });
    return map;
  }, [subscriptions]);

  const selectedRequest = useMemo(
    () => requests.find((request) => request.id === selectedRequestId) || null,
    [requests, selectedRequestId]
  );

  const userRows = useMemo(() => {
    return users.map((user) => ({
      ...user,
      latestRequest: latestRequestByUserId.get(user.id) || null,
      activeSubscription: activeSubscriptionByUserId.get(user.id) || null,
    }));
  }, [users, latestRequestByUserId, activeSubscriptionByUserId]);

  const filteredUsers = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return userRows.filter((user) => {
      const receiptStatus = String(user.latestRequest?.status || user.subscriptionReceiptStatus || '').toLowerCase();
      const matchesSearch =
        normalizedSearch === '' ||
        String(user.name || '').toLowerCase().includes(normalizedSearch) ||
        String(user.email || '').toLowerCase().includes(normalizedSearch) ||
        receiptStatus.includes(normalizedSearch);

      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [roleFilter, searchQuery, statusFilter, userRows]);

  const translateRole = (role) => {
    if (role === 'client') return tr('client');
    if (role === 'freelancer') return tr('freelancer');
    if (role === 'admin') return tr('admin');
    return role;
  };

  const translateStatus = (status) => {
    if (status === 'Active') return tr('active');
    if (status === 'Pending') return tr('pending');
    if (status === 'Suspended') return tr('suspendedStatus');
    return status;
  };

  const translateReceiptStatus = (status) => {
    if (status === 'Pending Review') return tr('pendingReview');
    if (status === 'Approved') return tr('approvedReceipt');
    if (status === 'Refused') return tr('refusedReceipt');
    return tr('notSubmitted');
  };

  const handleApproveReceipt = (requestId) => {
    try {
      subscriptionRequestService.reviewSubscriptionRequest(requestId, 'approved');
      addNotification({
        title: tr('approveReceipt'),
        message: tr('receiptApproved'),
        type: 'success',
      });
    } catch (error) {
      addNotification({
        title: tr('approveReceipt'),
        message: error?.message || tr('actionFailed'),
        type: 'error',
      });
    }
  };

  const handleRefuseReceipt = (requestId) => {
    try {
      subscriptionRequestService.reviewSubscriptionRequest(requestId, 'refused');
      addNotification({
        title: tr('refuseReceipt'),
        message: tr('receiptRefused'),
        type: 'warning',
      });
    } catch (error) {
      addNotification({
        title: tr('refuseReceipt'),
        message: error?.message || tr('actionFailed'),
        type: 'error',
      });
    }
  };

  const handleToggleSuspension = (userId) => {
    const currentUser = users.find((user) => user.id === userId);
    if (!currentUser) {
      return;
    }

    userAccountService.updateUser(userId, (user) => {
      const hasActiveSubscription = subscriptionService.isSubscriptionActiveForUser(userId);
      return {
        ...user,
        status:
          user.status === 'Suspended'
            ? hasActiveSubscription || user.role === 'admin'
              ? 'Active'
              : 'Pending'
            : 'Suspended',
      };
    });

    addNotification({
      title: currentUser.status === 'Suspended' ? tr('unsuspend') : tr('suspend'),
      message: tr('userSuspended'),
      type: 'info',
    });
  };

  const handleDeleteUser = (userId) => {
    if (!window.confirm(tr('confirmDeleteUser'))) {
      return;
    }

    subscriptionRequestService.deleteRequestsForUser(userId);
    subscriptionService.removeUserSubscriptions(userId);
    userAccountService.deleteUser(userId);
    if (selectedRequest?.userId === userId) {
      setSelectedRequestId(null);
    }

    addNotification({
      title: tr('delete'),
      message: tr('userDeleted'),
      type: 'success',
    });
  };

  const totalUsers = userRows.length;
  const activeUsers = userRows.filter((user) => user.status === 'Active').length;
  const pendingReceipts = userRows.filter((user) => user.latestRequest?.status === 'Pending Review').length;
  const suspendedUsers = userRows.filter((user) => user.status === 'Suspended').length;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">{tr('userManagement')}</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={tr('searchPlaceholder')}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="all">{tr('allRoles')}</option>
            <option value="client">{tr('client')}</option>
            <option value="freelancer">{tr('freelancer')}</option>
            <option value="admin">{tr('admin')}</option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="all">{tr('allStatus')}</option>
            <option value="Active">{tr('active')}</option>
            <option value="Pending">{tr('pending')}</option>
            <option value="Suspended">{tr('suspendedStatus')}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">{tr('totalUsers')}</p>
          <p className="text-2xl font-semibold text-gray-900">{totalUsers}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">{tr('activeUsers')}</p>
          <p className="text-2xl font-semibold text-green-600">{activeUsers}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">{tr('pendingApproval')}</p>
          <p className="text-2xl font-semibold text-yellow-600">{pendingReceipts}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">{tr('suspended')}</p>
          <p className="text-2xl font-semibold text-red-600">{suspendedUsers}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('user')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('role')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('status')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('receipt')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('verified')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('financial')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('joinDate')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('actions')}</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => {
                const receiptStatus = user.latestRequest?.status || 'Not Submitted';
                const hasReceipt = Boolean(user.latestRequest);

                return (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                        <p className="text-xs text-gray-400 mt-1">{tr('userId')}: {user.id}</p>
                      </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {translateRole(user.role)}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getBadgeClass(user.status)}`}>
                        {translateStatus(user.status)}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm">
                      <div className="space-y-2">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getBadgeClass(receiptStatus)}`}>
                          {translateReceiptStatus(receiptStatus)}
                        </span>
                        {hasReceipt ? (
                          <div className="text-gray-500 space-y-1">
                            <p>{tr('uploadedAt')}: {formatDate(user.latestRequest.submittedAt, locale)}</p>
                            {user.latestRequest.reviewedAt && (
                              <p>{tr('reviewedAt')}: {formatDate(user.latestRequest.reviewedAt, locale)}</p>
                            )}
                            <button
                              type="button"
                              onClick={() => setSelectedRequestId(user.latestRequest.id)}
                              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
                            >
                              <Eye className="w-4 h-4" />
                              {tr('viewReceipt')}
                            </button>
                          </div>
                        ) : (
                          <p className="text-gray-500">{tr('noReceiptAvailable')}</p>
                        )}
                      </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className={`inline-flex items-center gap-2 ${user.verified ? 'text-green-600' : 'text-gray-400'}`}>
                        {user.verified ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                        <span>{user.verified ? tr('yes') : tr('no')}</span>
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {user.activeSubscription ? (
                        <div>
                          <p className="font-medium text-gray-900">
                            {tr('currentSubscription')}: {formatCurrency(user.activeSubscription.amount, locale)}
                          </p>
                          <p className="text-gray-500">{formatDate(user.activeSubscription.expirationDate, locale)}</p>
                        </div>
                      ) : user.role === 'client' ? (
                        <div>
                          <p className="font-medium text-gray-900">
                            {tr('subscriptionValue')}: {formatCurrency(user.subscriptionValue, locale)}
                          </p>
                          <p className="text-gray-500">{user.projects || 0} {tr('projects')}</p>
                        </div>
                      ) : (
                        <div>
                          <p className="font-medium text-gray-900">
                            {tr('earned')}: {formatCurrency(user.totalEarned, locale)}
                          </p>
                          <p className="text-gray-500">{user.projects || 0} {tr('projects')}</p>
                        </div>
                      )}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {formatDate(user.joinDate, locale)}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex items-center gap-2">
                        {user.latestRequest?.status === 'Pending Review' && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleApproveReceipt(user.latestRequest.id)}
                              className="text-green-600 hover:text-green-700"
                              title={tr('approveReceipt')}
                            >
                              <CheckCircle className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRefuseReceipt(user.latestRequest.id)}
                              className="text-red-600 hover:text-red-700"
                              title={tr('refuseReceipt')}
                            >
                              <XCircle className="w-5 h-5" />
                            </button>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={() => handleToggleSuspension(user.id)}
                          className={`${user.status === 'Suspended' ? 'text-green-600' : 'text-yellow-600'} hover:opacity-70`}
                          title={user.status === 'Suspended' ? tr('unsuspend') : tr('suspend')}
                        >
                          <Ban className="w-5 h-5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteUser(user.id)}
                          className="text-red-600 hover:text-red-700"
                          title={tr('delete')}
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-gray-500">{tr('noUsers')}</p>
          </div>
        )}
      </div>

      {selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{tr('receiptPreview')}</h3>
                <p className="text-sm text-gray-500 mt-1">{selectedRequest.userName} - {selectedRequest.userEmail}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRequestId(null)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {tr('close')}
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-gray-500 mb-1">{tr('status')}</p>
                  <p className="font-semibold text-gray-900">{translateReceiptStatus(selectedRequest.status)}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-gray-500 mb-1">{tr('uploadedAt')}</p>
                  <p className="font-semibold text-gray-900">{formatDate(selectedRequest.submittedAt, locale)}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-gray-500 mb-1">{tr('receiptFile')}</p>
                  <p className="font-semibold text-gray-900">{selectedRequest.receiptFileName}</p>
                </div>
              </div>

              {String(selectedRequest.receiptFileType || '').startsWith('image/') ? (
                <img
                  src={selectedRequest.receiptImage}
                  alt={selectedRequest.receiptFileName || 'Receipt'}
                  className="w-full rounded-lg border border-gray-200 object-contain max-h-[70vh] bg-gray-50"
                />
              ) : String(selectedRequest.receiptFileType || '').toLowerCase().includes('pdf') ? (
                <iframe
                  title={selectedRequest.receiptFileName || 'Receipt PDF'}
                  src={selectedRequest.receiptImage}
                  className="w-full h-[70vh] rounded-lg border border-gray-200"
                />
              ) : (
                <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center">
                  <p className="text-gray-600 mb-3">{selectedRequest.receiptFileName}</p>
                  <a
                    href={selectedRequest.receiptImage}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800"
                  >
                    <Eye className="w-4 h-4" />
                    {tr('viewReceipt')}
                  </a>
                </div>
              )}
            </div>

            {selectedRequest.status === 'Pending Review' && (
              <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handleRefuseReceipt(selectedRequest.id);
                    setSelectedRequestId(null);
                  }}
                  className="px-6 py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                >
                  {tr('refuseReceipt')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleApproveReceipt(selectedRequest.id);
                    setSelectedRequestId(null);
                  }}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  {tr('approveReceipt')}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
