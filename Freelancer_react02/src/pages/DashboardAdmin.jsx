import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, LayoutDashboard, Users, Wallet,
  Briefcase, Settings, Shield, TrendingUp, Menu, X, Sparkles, CheckCircle2, ChevronDown, Mail, BadgeCheck, Moon, Sun
} from 'lucide-react';
import { UserManagement } from '../components/Admin/UserManagement';
import { PaymentManagement } from '../components/Admin/PaymentManagement';
import { ProjectManagement } from '../components/Admin/ProjectManagement';
import { PlatformSettings } from '../components/Admin/PlatformSettings';
import { AdminStatistics } from '../components/Admin/AdminStatistics';
import { NotificationDropdown } from '../components/dashboard/NotificationDropdown';
import { DashboardStats } from '../components/dashboard/DashboardStats';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';
import { QuickActions } from '../components/dashboard/QuickActions';
import '../styles/DashboardAdmin.css';
import { getAdminDashboardData, getAdminStatisticsData, subscribeToDashboardData } from '../services/dashboardMetricsService';
import { getDashboardTheme, subscribeDashboardTheme, toggleDashboardTheme } from '../services/dashboardThemeService';
import { useScopedLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

const ADMIN_I18N = {
  en: {
    headerTitle: 'Admin Operations Center',
    headerSubtitle: 'Live platform command view',
    health: 'System Health 99.94%',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    superAdmin: 'Super Admin',
    profileAria: 'Open admin profile details',
    clearance: 'System clearance: Verified',
    logOut: 'Log out',
    navOverview: 'Overview',
    navStatistics: 'Statistics',
    navUsers: 'User Management',
    navSubscriptions: 'Subscriptions',
    navProjects: 'Project Management',
    navSettings: 'Platform Settings',
    adminControl: 'Admin Control',
    platformMgmt: 'Platform Management',
    proTip: 'Pro Tip',
    proTipText: 'Review payouts and flagged projects daily to reduce operational risk.',
    executiveSummary: 'Executive Summary',
    dashboardTitle: 'Platform Command Dashboard',
    dashboardDesc: 'Monitor growth, operations, and financial health from one professional control center.',
    today: 'Today',
    totalProjects: 'Total Projects',
    alerts: 'Alerts',
    pendingReview: 'Pending Review',
    engagement: 'Engagement',
    engagementNote: 'Deliverables accepted',
    disputeRate: 'Dispute Rate',
    disputeRateNote: 'Revision requests ratio',
    payoutSla: 'Payout SLA',
    payoutSlaNote: 'System processing health',
    indicators: 'Performance Indicators',
    indicatorsDesc: 'Key platform metrics refreshed in real-time.',
    statTotalUsers: 'Total Users',
    statActiveProjects: 'Active Projects',
    statTotalRevenue: 'Total Revenue',
    statGrowthRate: 'Growth Rate',
    vsLastMonth: 'vs last month',
    activityTitle: 'Recent Activity',
    viewAll: 'View All',
    noActivity: 'No activity yet. It will appear here as your workspace updates.',
    quickActionsTitle: 'Quick Actions',
    noQuickActions: 'No actions available for this section.',
    noPerformanceMetrics: 'No performance metrics available yet.',
    toggleMenu: 'Toggle menu',
    signOut: 'Sign out',
    profileSummaryAria: 'Admin profile summary',
    logoutHeader: 'Admin Panel',
    logoutTitle: 'Log out of Admin?',
    logoutDesc: 'You are about to end your admin session. You will need to log in again to access the control panel.',
    stayLoggedIn: 'Stay logged in',
  },
  fr: {
    headerTitle: 'Centre des operations Admin',
    headerSubtitle: 'Vue de commande plateforme en direct',
    health: 'Sante systeme 99.94%',
    lightMode: 'Mode clair',
    darkMode: 'Mode sombre',
    superAdmin: 'Super Admin',
    profileAria: 'Ouvrir le profil admin',
    clearance: 'Niveau systeme: Verifie',
    logOut: 'Se deconnecter',
    navOverview: 'Vue generale',
    navStatistics: 'Statistiques',
    navUsers: 'Gestion utilisateurs',
    navSubscriptions: 'Abonnements',
    navProjects: 'Gestion projets',
    navSettings: 'Parametres plateforme',
    adminControl: 'Controle Admin',
    platformMgmt: 'Gestion de plateforme',
    proTip: 'Conseil Pro',
    proTipText: 'Verifiez quotidiennement les paiements et projets signales pour reduire les risques.',
    executiveSummary: 'Resume executif',
    dashboardTitle: 'Tableau de commande plateforme',
    dashboardDesc: 'Surveillez croissance, operations et sante financiere depuis un centre professionnel.',
    today: 'Aujourd hui',
    totalProjects: 'Projets totaux',
    alerts: 'Alertes',
    pendingReview: 'En attente de revision',
    engagement: 'Engagement',
    engagementNote: 'Livrables acceptes',
    disputeRate: 'Taux de litige',
    disputeRateNote: 'Ratio des demandes de revision',
    payoutSla: 'SLA Paiement',
    payoutSlaNote: 'Sante du traitement systeme',
    indicators: 'Indicateurs de performance',
    indicatorsDesc: 'Metriques cles de la plateforme mises a jour en temps reel.',
    statTotalUsers: 'Utilisateurs totaux',
    statActiveProjects: 'Projets actifs',
    statTotalRevenue: 'Revenu total',
    statGrowthRate: 'Taux de croissance',
    vsLastMonth: 'vs mois dernier',
    activityTitle: 'Activite recente',
    viewAll: 'Voir tout',
    noActivity: 'Aucune activite pour le moment. Elle apparaitra ici avec les mises a jour.',
    quickActionsTitle: 'Actions rapides',
    noQuickActions: 'Aucune action disponible pour cette section.',
    noPerformanceMetrics: 'Aucune metrique de performance disponible pour le moment.',
    toggleMenu: 'Afficher ou masquer le menu',
    signOut: 'Se deconnecter',
    profileSummaryAria: 'Resume du profil admin',
    logoutHeader: 'Panneau Admin',
    logoutTitle: 'Se deconnecter de l admin ?',
    logoutDesc: 'Vous allez fermer votre session admin. Une nouvelle connexion sera necessaire.',
    stayLoggedIn: 'Rester connecte',
  },
  ar: {
    headerTitle: 'مركز عمليات الإدارة',
    headerSubtitle: 'عرض مباشر لإدارة المنصة',
    health: 'صحة النظام 99.94%',
    lightMode: 'الوضع الفاتح',
    darkMode: 'الوضع الداكن',
    superAdmin: 'مدير عام',
    profileAria: 'فتح تفاصيل ملف المشرف',
    clearance: 'صلاحيات النظام: موثقة',
    logOut: 'تسجيل الخروج',
    navOverview: 'نظرة عامة',
    navStatistics: 'إحصائيات',
    navUsers: 'إدارة المستخدمين',
    navSubscriptions: 'الاشتراكات',
    navProjects: 'إدارة المشاريع',
    navSettings: 'إعدادات المنصة',
    adminControl: 'تحكم الإدارة',
    platformMgmt: 'إدارة المنصة',
    proTip: 'نصيحة احترافية',
    proTipText: 'راجع المدفوعات والمشاريع المعلّمة يوميا لتقليل المخاطر التشغيلية.',
    executiveSummary: 'ملخص تنفيذي',
    dashboardTitle: 'لوحة قيادة المنصة',
    dashboardDesc: 'راقب النمو والعمليات والصحة المالية من مركز تحكم احترافي.',
    today: 'اليوم',
    totalProjects: 'إجمالي المشاريع',
    alerts: 'التنبيهات',
    pendingReview: 'بانتظار المراجعة',
    engagement: 'التفاعل',
    engagementNote: 'الأعمال المعتمدة',
    disputeRate: 'معدل النزاعات',
    disputeRateNote: 'نسبة طلبات المراجعة',
    payoutSla: 'اتفاقية سرعة الدفع',
    payoutSlaNote: 'صحة معالجة النظام',
    indicators: 'مؤشرات الأداء',
    indicatorsDesc: 'مؤشرات المنصة الرئيسية يتم تحديثها بشكل لحظي.',
    statTotalUsers: 'إجمالي المستخدمين',
    statActiveProjects: 'المشاريع النشطة',
    statTotalRevenue: 'إجمالي الإيرادات',
    statGrowthRate: 'معدل النمو',
    vsLastMonth: 'مقارنة بالشهر السابق',
    activityTitle: 'النشاط الأخير',
    viewAll: 'عرض الكل',
    noActivity: 'لا يوجد نشاط حاليا. سيظهر هنا عند تحديث مساحة العمل.',
    quickActionsTitle: 'إجراءات سريعة',
    noQuickActions: 'لا توجد إجراءات متاحة لهذا القسم.',
    noPerformanceMetrics: 'لا توجد مؤشرات أداء متاحة حاليا.',
    toggleMenu: 'تبديل القائمة',
    signOut: 'تسجيل الخروج',
    profileSummaryAria: 'ملخص ملف المشرف',
    logoutHeader: 'لوحة الإدارة',
    logoutTitle: 'تسجيل الخروج من الإدارة؟',
    logoutDesc: 'أنت على وشك إنهاء جلسة الإدارة، وستحتاج إلى تسجيل الدخول مجددا.',
    stayLoggedIn: 'البقاء متصلا',
  },
};

export default function AdminDashboard() {
  const dashboardThemeScope = 'admin';
  const [activeTab, setActiveTab] = useState('overview');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showProfileCard, setShowProfileCard] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDashboardLoading, setIsDashboardLoading] = useState(true);
  const [dashboardTheme, setDashboardTheme] = useState(() => getDashboardTheme(dashboardThemeScope));
  const [dashboardData, setDashboardData] = useState(() => getAdminDashboardData());
  const [statisticsData, setStatisticsData] = useState(() => getAdminStatisticsData());
  const { language, isRTL } = useScopedLanguage('admin');
  const [storedProfile, setStoredProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('userProfile') || '{}');
    } catch {
      return {};
    }
  });
  const profileCardRef = useRef(null);
  const profileSnapshotRef = useRef('');
  const navigate = useNavigate();

  const profileName = storedProfile?.name || localStorage.getItem('userName') || 'Administrator';
  const profileEmail = storedProfile?.email || localStorage.getItem('userEmail') || 'admin@freely.app';
  const rawProfileRole = String(storedProfile?.role || localStorage.getItem('userType') || '').toLowerCase();
  const profileRole = rawProfileRole.includes('admin') ? rawProfileRole : 'super admin';
  const copy = ADMIN_I18N[language] || ADMIN_I18N.en;
  const tr = (key) => copy[key] || ADMIN_I18N.en[key] || key;

  useEffect(() => {
    const minimumLoadingMs = 300;
    const startedAt = Date.now();
    let hasResolvedInitialLoading = false;
    let loadingTimeoutId;

    const resolveInitialLoading = () => {
      if (hasResolvedInitialLoading) {
        return;
      }
      hasResolvedInitialLoading = true;
      const elapsed = Date.now() - startedAt;
      const remaining = Math.max(0, minimumLoadingMs - elapsed);
      loadingTimeoutId = window.setTimeout(() => {
        setIsDashboardLoading(false);
      }, remaining);
    };

    const refreshDashboardData = () => {
      setDashboardData(getAdminDashboardData());
      setStatisticsData(getAdminStatisticsData());
      resolveInitialLoading();
    };

    refreshDashboardData();
    const unsubscribe = subscribeToDashboardData(refreshDashboardData);
    return () => {
      unsubscribe();
      if (loadingTimeoutId) {
        window.clearTimeout(loadingTimeoutId);
      }
    };
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeDashboardTheme(setDashboardTheme, dashboardThemeScope);
    setDashboardTheme(getDashboardTheme(dashboardThemeScope));
    return unsubscribe;
  }, [dashboardThemeScope]);

  useEffect(() => {
    const getProfileSnapshot = () => {
      const rawProfile = localStorage.getItem('userProfile') || '{}';
      const rolePhoto = localStorage.getItem('adminPhoto') || '';
      const globalPhoto = localStorage.getItem('userPhoto') || '';
      return `${rawProfile}|${rolePhoto}|${globalPhoto}`;
    };

    const syncProfileFromStorage = () => {
      const nextSnapshot = getProfileSnapshot();
      if (nextSnapshot === profileSnapshotRef.current) {
        return;
      }

      profileSnapshotRef.current = nextSnapshot;
      try {
        setStoredProfile(JSON.parse(localStorage.getItem('userProfile') || '{}'));
      } catch {
        setStoredProfile({});
      }
    };

    syncProfileFromStorage();

    const handleStorageUpdate = () => syncProfileFromStorage();
    const handleFocus = () => syncProfileFromStorage();
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncProfileFromStorage();
      }
    };

    window.addEventListener('storage', handleStorageUpdate);
    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);
    const intervalId = window.setInterval(syncProfileFromStorage, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageUpdate);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (!showProfileCard) {
      return;
    }

    const handleOutsideClick = (event) => {
      if (profileCardRef.current && !profileCardRef.current.contains(event.target)) {
        setShowProfileCard(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setShowProfileCard(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showProfileCard]);

  const handleLogout = () => {
    // Clear any stored user data if needed
    // localStorage.removeItem('user');
    navigate('/');
  };

  const stats = dashboardData.stats.map((stat) => {
    const displayLabelByKey = {
      'Total Users': tr('statTotalUsers'),
      'Active Projects': tr('statActiveProjects'),
      'Total Revenue': tr('statTotalRevenue'),
      'Platform Growth': tr('statGrowthRate'),
      'Growth Rate': tr('statGrowthRate'),
    };

    if (stat.label === 'Total Users') {
      return {
        ...stat,
        displayLabel: displayLabelByKey[stat.label] || stat.label,
        changeLabel: tr('vsLastMonth'),
        icon: <Users className="w-6 h-6 text-blue-600" />,
        bgColor: 'bg-blue-100'
      };
    }
    if (stat.label === 'Active Projects') {
      return {
        ...stat,
        displayLabel: displayLabelByKey[stat.label] || stat.label,
        changeLabel: tr('vsLastMonth'),
        icon: <Briefcase className="w-6 h-6 text-green-600" />,
        bgColor: 'bg-green-100'
      };
    }
    if (stat.label === 'Total Revenue') {
      return {
        ...stat,
        displayLabel: displayLabelByKey[stat.label] || stat.label,
        changeLabel: tr('vsLastMonth'),
        icon: <Wallet className="w-6 h-6 text-emerald-600" />,
        bgColor: 'bg-emerald-100'
      };
    }
    return {
      ...stat,
      displayLabel: displayLabelByKey[stat.label] || stat.label,
      changeLabel: tr('vsLastMonth'),
      icon: <TrendingUp className="w-6 h-6 text-orange-600" />,
      bgColor: 'bg-orange-100'
    };
  });

  const activities = dashboardData.activities;

  const quickActions = [
    {
      label: language === 'ar' ? 'إضافة مستخدم جديد' : language === 'fr' ? 'Ajouter un utilisateur' : 'Add New User',
      description: language === 'ar' ? 'إنشاء حساب مشرف أو مستخدم' : language === 'fr' ? 'Creer un compte admin ou utilisateur' : 'Create admin or user account',
      iconKey: 'add_user',
      onClick: () => setActiveTab('users')
    },
    {
      label: language === 'ar' ? 'عرض التقارير' : language === 'fr' ? 'Voir les rapports' : 'View Reports',
      description: language === 'ar' ? 'مراجعة تحليلات المنصة' : language === 'fr' ? 'Verifier les analyses de la plateforme' : 'Check platform analytics',
      iconKey: 'view_reports',
      onClick: () => setActiveTab('overview')
    },
    {
      label: language === 'ar' ? 'إدارة المشاريع' : language === 'fr' ? 'Gerer les projets' : 'Manage Projects',
      description: language === 'ar' ? 'مراجعة جميع مشاريع المنصة' : language === 'fr' ? 'Reviser tous les projets de la plateforme' : 'Review all platform projects',
      iconKey: 'manage_projects',
      onClick: () => setActiveTab('projects')
    },
    {
      label: language === 'ar' ? 'مركز الاشتراكات' : language === 'fr' ? 'Centre des abonnements' : 'Subscription Center',
      description: language === 'ar' ? 'مراجعة سجلات الاشتراك' : language === 'fr' ? 'Consulter les dossiers d abonnement' : 'Review subscription records',
      iconKey: 'payment_settings',
      onClick: () => setActiveTab('payments')
    }
  ];

  const navItems = [
    { id: 'overview', label: tr('navOverview'), icon: LayoutDashboard },
    { id: 'statistics', label: tr('navStatistics'), icon: TrendingUp },
    { id: 'users', label: tr('navUsers'), icon: Users },
    { id: 'payments', label: tr('navSubscriptions'), icon: Wallet },
    { id: 'projects', label: tr('navProjects'), icon: Briefcase },
    { id: 'settings', label: tr('navSettings'), icon: Settings }
  ];

  return (
    <div
      className={`admin-shell dashboard-theme-shell dashboard-theme-${dashboardTheme} min-h-screen ${isRTL ? 'dashboard-rtl' : ''}`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <header className="admin-topbar sticky top-0 z-50">
        <div className="dashboard-topbar-inner px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors"
                aria-label={tr('toggleMenu')}
              >
                {sidebarOpen ? <X className="w-5 h-5 text-slate-700" /> : <Menu className="w-5 h-5 text-slate-700" />}
              </button>
              <img src="/images/logo_ (2).png" alt="Freely" className="dashboard-brand-logo h-9" />
              <div>
                <p className="text-sm font-semibold text-slate-900">{tr('headerTitle')}</p>
                <p className="text-xs text-slate-500">{tr('headerSubtitle')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
              <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                {tr('health')}
              </div>
              <LanguageSwitcher scope="admin" />
              <button
                type="button"
                onClick={() => setDashboardTheme(toggleDashboardTheme(dashboardThemeScope))}
                className="dashboard-theme-toggle"
                aria-label={`Switch to ${dashboardTheme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {dashboardTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                <span className="hidden sm:inline">{dashboardTheme === 'dark' ? tr('lightMode') : tr('darkMode')}</span>
              </button>
              <NotificationDropdown scope="admin" />
              <div className="dashboard-user-menu" ref={profileCardRef}>
                <button
                  type="button"
                  className="dashboard-user-trigger"
                  onClick={() => setShowProfileCard((prev) => !prev)}
                  aria-expanded={showProfileCard}
                  aria-haspopup="dialog"
                  aria-label={tr('profileAria')}
                >
                  <div className="dashboard-admin-letter-avatar" aria-hidden="true">A</div>
                  <div className="hidden sm:block text-left">
                    <p className="dashboard-admin-name-row text-sm font-semibold text-slate-900">
                      <span>{profileName}</span>
                      <BadgeCheck className="w-4 h-4 text-sky-500" aria-hidden="true" />
                    </p>
                    <p className="text-xs text-slate-500">{tr('superAdmin')}</p>
                  </div>
                  <ChevronDown className={`dashboard-user-chevron ${showProfileCard ? 'open' : ''}`} />
                </button>

                {showProfileCard && (
                  <div className="dashboard-user-card" role="dialog" aria-label={tr('profileSummaryAria')}>
                    <div className="dashboard-user-card-head">
                      <div className="dashboard-user-avatar dashboard-user-avatar-admin" aria-hidden="true">A</div>
                      <div>
                        <p className="dashboard-user-name dashboard-admin-name-row">
                          <span>{profileName}</span>
                          <BadgeCheck className="w-4 h-4 text-sky-500" aria-hidden="true" />
                        </p>
                        <p className="dashboard-user-role">{String(profileRole).replace(/^[a-z]/, (char) => char.toUpperCase())}</p>
                      </div>
                    </div>
                    <div className="dashboard-user-meta-row">
                      <Mail className="dashboard-user-meta-icon" />
                      <span>{profileEmail}</span>
                    </div>
                    <div className="dashboard-user-meta-row">
                      <BadgeCheck className="dashboard-user-meta-icon" />
                      <span>{tr('clearance')}</span>
                    </div>
                  </div>
                )}
              </div>
              <button 
                onClick={() => setShowLogoutModal(true)} 
                className="dash-logout-btn"
                aria-label={tr('signOut')}
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">{tr('logOut')}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="dashboard-app-layout px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="dashboard-app-grid">
          <aside className={`dashboard-app-sidebar ${sidebarOpen ? 'block' : 'hidden lg:block'}`}>
            <nav className="dashboard-app-nav admin-nav rounded-2xl p-4">
              <div className="flex flex-col items-center mb-7 pb-5 border-b border-slate-200">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-800 to-slate-600 rounded-xl flex items-center justify-center mb-3 shadow-sm">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-slate-900 text-center">{tr('adminControl')}</span>
                <p className="text-xs text-slate-500 mt-2">{tr('platformMgmt')}</p>
              </div>

              <ul className="space-y-2">
                {navItems.map(item => {
                  const IconComponent = item.icon;
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => {
                          setActiveTab(item.id);
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                          activeTab === item.id
                            ? 'bg-gradient-to-r from-slate-800 to-slate-700 text-white shadow-md'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <IconComponent className="w-5 h-5 flex-shrink-0" />
                        <span className="font-medium text-sm">{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="dashboard-sidebar-tip mt-7 rounded-xl p-3 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200">
                <div className="dashboard-sidebar-tip-accent flex items-center gap-2 text-amber-700 mb-1">
                  <Sparkles className="w-4 h-4" />
                  <p className="text-xs font-semibold uppercase tracking-wide">{tr('proTip')}</p>
                </div>
                <p className="dashboard-sidebar-tip-text text-xs text-amber-800">{tr('proTipText')}</p>
              </div>
            </nav>
          </aside>

          <main className="dashboard-app-main">
            {activeTab === 'overview' && (
              <>
                <section className="admin-hero mb-7 rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
                    <div>
                      <p className="text-xs uppercase tracking-[0.15em] text-slate-500 mb-2">{tr('executiveSummary')}</p>
                      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">{tr('dashboardTitle')}</h1>
                      <p className="text-slate-600 max-w-xl">{tr('dashboardDesc')}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 w-full lg:w-auto">
                      <div className="bg-white/90 rounded-xl px-4 py-3 border border-slate-200">
                        <p className="text-xs text-slate-500">{tr('today')}</p>
                        <p className="text-sm font-semibold text-slate-900">{dashboardData.totalProjects} {tr('totalProjects')}</p>
                      </div>
                      <div className="bg-white/90 rounded-xl px-4 py-3 border border-slate-200">
                        <p className="text-xs text-slate-500">{tr('alerts')}</p>
                        <p className="text-sm font-semibold text-slate-900">{dashboardData.pendingAlerts} {tr('pendingReview')}</p>
                      </div>
                    </div>
                  </div>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
                  <div className="admin-mini-card">
                    <p className="text-xs uppercase tracking-wide text-slate-500">{tr('engagement')}</p>
                    <p className="text-xl font-bold text-slate-900 mt-1">{dashboardData.acceptedRate}%</p>
                    <p className="text-xs text-emerald-600 mt-2">{tr('engagementNote')}</p>
                  </div>
                  <div className="admin-mini-card">
                    <p className="text-xs uppercase tracking-wide text-slate-500">{tr('disputeRate')}</p>
                    <p className="text-xl font-bold text-slate-900 mt-1">{dashboardData.disputeRate}%</p>
                    <p className="text-xs text-emerald-600 mt-2">{tr('disputeRateNote')}</p>
                  </div>
                  <div className="admin-mini-card">
                    <p className="text-xs uppercase tracking-wide text-slate-500">{tr('payoutSla')}</p>
                    <p className="text-xl font-bold text-slate-900 mt-1">{dashboardData.payoutSla}%</p>
                    <p className="text-xs text-emerald-600 mt-2">{tr('payoutSlaNote')}</p>
                  </div>
                </section>

                <div className="mb-7">
                  <h2 className="text-xl font-semibold text-slate-900 mb-1">{tr('indicators')}</h2>
                  <p className="text-sm text-slate-600">{tr('indicatorsDesc')}</p>
                </div>

                <DashboardStats
                  stats={stats}
                  isLoading={isDashboardLoading}
                  labels={{
                    empty: tr('noPerformanceMetrics'),
                    changeFallback: tr('vsLastMonth'),
                  }}
                />

                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-12 lg:col-span-8">
                    <ActivityFeed
                      activities={activities}
                      limit={5}
                      isLoading={isDashboardLoading}
                      labels={{
                        title: tr('activityTitle'),
                        viewAll: tr('viewAll'),
                        empty: tr('noActivity'),
                        language,
                      }}
                    />
                  </div>

                  <div className="col-span-12 lg:col-span-4">
                    <QuickActions
                      actions={quickActions}
                      isLoading={isDashboardLoading}
                      labels={{
                        title: tr('quickActionsTitle'),
                        empty: tr('noQuickActions'),
                      }}
                    />
                  </div>
                </div>
              </>
            )}
            {activeTab === 'statistics' && <AdminStatistics data={statisticsData} isLoading={isDashboardLoading} />}
            {activeTab === 'users' && <UserManagement />}
            {activeTab === 'payments' && <PaymentManagement />}
            {activeTab === 'projects' && <ProjectManagement />}
            {activeTab === 'settings' && <PlatformSettings />}
          </main>
        </div>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div
          className="logout-modal-overlay"
          onClick={() => setShowLogoutModal(false)}
        >
          <div
            className="logout-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-modal-title"
          >
            <div className="logout-modal-header">
              <div className="logout-modal-icon-ring">
                <LogOut className="w-7 h-7" />
              </div>
              <span className="logout-modal-header-label">{tr('logoutHeader')}</span>
            </div>
            <div className="logout-modal-body">
              <h3 id="logout-modal-title" className="logout-modal-title">{tr('logoutTitle')}</h3>
              <p className="logout-modal-desc">{tr('logoutDesc')}</p>
            </div>
            <div className="logout-modal-actions">
              <button onClick={handleLogout} className="logout-modal-confirm">
                <LogOut className="w-4 h-4" />
                {tr('logOut')}
              </button>
              <button onClick={() => setShowLogoutModal(false)} className="logout-modal-cancel">
                {tr('stayLoggedIn')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

