import { useEffect, useRef, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Home, User, Search, Briefcase, MessageSquare, LogOut,
  Wallet, TrendingUp, Menu, X, Sparkles, CheckCircle2, ChevronDown, Mail, BadgeCheck, Moon, Sun
} from 'lucide-react';
import { ClientProfile } from '../components/dashboard/ClientProfile';
import { FreelancerSearch } from '../components/dashboard/FreelancerSearch';
import { ProjectBoard } from '../components/dashboard/ProjectBoard';
import { ChatBox } from '../components/dashboard/ChatBox';
import { NotificationDropdown } from '../components/dashboard/NotificationDropdown';
import { DashboardStats } from '../components/dashboard/DashboardStats';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';
import { QuickActions } from '../components/dashboard/QuickActions';
import { NotificationProvider, useNotifications } from '../contexts/NotificationContext';
import { MessagingProvider, getUnreadMessageCount, subscribeToMessagingUpdates } from '../contexts/MessagingContext';
import { getDashboardTheme, subscribeDashboardTheme, toggleDashboardTheme } from '../services/dashboardThemeService';
import { useScopedLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import api from '../services/api';
import '../styles/DashboardClient.css';

const CLIENT_I18N = {
  en: {
    workspaceTitle: 'Client Workspace',
    workspaceSubtitle: 'Project orchestration and hiring',
    workspaceBadge: 'Client workspace active',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    clientAccount: 'Client Account',
    openProfileDetails: 'Open profile details',
    workspaceStatus: 'Workspace status: Active',
    signOut: 'Sign out',
    logOut: 'Log out',
    clientDashboard: 'Client Dashboard',
    sidebarSubtitle: 'Manage hiring, delivery and communication',
    navOverview: 'Overview',
    navProfile: 'My Profile',
    navSearch: 'Find Freelancers',
    navProjects: 'My Projects',
    navMessages: 'Messages',
    focus: 'Focus',
    focusText: 'Review proposals early and keep conversations centralized to speed up project delivery.',
    overviewKicker: 'Client Overview',
    welcomeBack: 'Welcome back,',
    heroText: 'Track your active projects, manage freelancer relationships, and keep delivery momentum from one polished workspace.',
    hiringPulse: 'Hiring Pulse',
    activeContacts: 'active contacts',
    projectHealth: 'Project Health',
    liveProjects: 'live projects',
    deliveryRhythm: 'Delivery Rhythm',
    deliveryValue: 'Fast',
    deliveryNote: 'Projects and reviews stay organized',
    communication: 'Communication',
    communicationNote: 'Recent message-driven updates',
    executionQuality: 'Execution Quality',
    executionNote: 'Approval performance from real platform data',
    performanceSnapshot: 'Performance Snapshot',
    performanceDesc: 'Live client metrics based on your current workspace activity.',
    statActiveProjects: 'Active Projects',
    statBudgetCommitted: 'Budget Committed',
    statFreelancersEngaged: 'Freelancers Engaged',
    statCompletionRate: 'Completion Rate',
    vsLastMonth: 'vs last month',
    quickPost: 'Post New Project',
    quickPostDesc: 'Create a new project for freelancers',
    quickFind: 'Find Freelancers',
    quickFindDesc: 'Browse and hire top talent',
    quickMessages: 'View Messages',
    quickMessagesDesc: 'Check your communications',
    quickProfile: 'My Profile',
    quickProfileDesc: 'View and edit your profile',
    activityTitle: 'Recent Activity',
    viewAll: 'View All',
    noActivity: 'No activity yet. It will appear here as your workspace updates.',
    quickActionsTitle: 'Quick Actions',
    noQuickActions: 'No actions available for this section.',
    noPerformanceMetrics: 'No performance metrics available yet.',
    toggleNavigation: 'Toggle navigation',
    profileSummaryAria: 'Client profile summary',
    logoutHeader: 'Client Account',
    logoutTitle: 'Log out?',
    logoutDesc: 'You are about to end your session. Any unsaved work or active project changes may be lost.',
    stayLoggedIn: 'Stay logged in',
  },
  fr: {
    workspaceTitle: 'Espace Client',
    workspaceSubtitle: 'Orchestration des projets et recrutement',
    workspaceBadge: 'Espace client actif',
    lightMode: 'Mode clair',
    darkMode: 'Mode sombre',
    clientAccount: 'Compte Client',
    openProfileDetails: 'Ouvrir les details du profil',
    workspaceStatus: 'Statut de l espace: Actif',
    signOut: 'Se deconnecter',
    logOut: 'Se deconnecter',
    clientDashboard: 'Tableau de bord Client',
    sidebarSubtitle: 'Gerer recrutement, livraison et communication',
    navOverview: 'Vue generale',
    navProfile: 'Mon profil',
    navSearch: 'Trouver des freelances',
    navProjects: 'Mes projets',
    navMessages: 'Messages',
    focus: 'Priorite',
    focusText: 'Examinez les propositions tot et centralisez les conversations pour accelerer la livraison.',
    overviewKicker: 'Apercu Client',
    welcomeBack: 'Bon retour,',
    heroText: 'Suivez vos projets actifs, gerez les freelances et maintenez le rythme de livraison depuis un espace professionnel.',
    hiringPulse: 'Dynamique de recrutement',
    activeContacts: 'contacts actifs',
    projectHealth: 'Sante des projets',
    liveProjects: 'projets en cours',
    deliveryRhythm: 'Rythme de livraison',
    deliveryValue: 'Rapide',
    deliveryNote: 'Projets et revisions restent bien organises',
    communication: 'Communication',
    communicationNote: 'Mises a jour recentes via messages',
    executionQuality: 'Qualite d execution',
    executionNote: 'Performance d approbation basee sur les donnees reelles',
    performanceSnapshot: 'Apercu des performances',
    performanceDesc: 'Indicateurs client en temps reel selon votre activite.',
    statActiveProjects: 'Projets actifs',
    statBudgetCommitted: 'Budget engage',
    statFreelancersEngaged: 'Freelances engages',
    statCompletionRate: 'Taux de completion',
    vsLastMonth: 'vs mois dernier',
    quickPost: 'Publier un projet',
    quickPostDesc: 'Creer un nouveau projet pour les freelances',
    quickFind: 'Trouver des freelances',
    quickFindDesc: 'Parcourir et recruter les meilleurs talents',
    quickMessages: 'Voir les messages',
    quickMessagesDesc: 'Consulter vos communications',
    quickProfile: 'Mon profil',
    quickProfileDesc: 'Voir et modifier votre profil',
    activityTitle: 'Activite recente',
    viewAll: 'Voir tout',
    noActivity: 'Aucune activite pour le moment. Elle apparaitra ici avec les mises a jour.',
    quickActionsTitle: 'Actions rapides',
    noQuickActions: 'Aucune action disponible pour cette section.',
    noPerformanceMetrics: 'Aucune metrique de performance disponible pour le moment.',
    toggleNavigation: 'Afficher ou masquer la navigation',
    profileSummaryAria: 'Resume du profil client',
    logoutHeader: 'Compte Client',
    logoutTitle: 'Se deconnecter ?',
    logoutDesc: 'Vous allez terminer votre session. Les modifications non enregistrees peuvent etre perdues.',
    stayLoggedIn: 'Rester connecte',
  },
  ar: {
    workspaceTitle: 'مساحة العميل',
    workspaceSubtitle: 'تنسيق المشاريع والتوظيف',
    workspaceBadge: 'مساحة العميل مفعلة',
    lightMode: 'الوضع الفاتح',
    darkMode: 'الوضع الداكن',
    clientAccount: 'حساب العميل',
    openProfileDetails: 'فتح تفاصيل الملف الشخصي',
    workspaceStatus: 'حالة المساحة: نشط',
    signOut: 'تسجيل الخروج',
    logOut: 'تسجيل الخروج',
    clientDashboard: 'لوحة تحكم العميل',
    sidebarSubtitle: 'إدارة التوظيف والتسليم والتواصل',
    navOverview: 'نظرة عامة',
    navProfile: 'ملفي الشخصي',
    navSearch: 'البحث عن مستقلين',
    navProjects: 'مشاريعي',
    navMessages: 'الرسائل',
    focus: 'تركيز',
    focusText: 'راجع العروض مبكرا واجمع المحادثات في مكان واحد لتسريع التسليم.',
    overviewKicker: 'ملخص العميل',
    welcomeBack: 'مرحبا بعودتك،',
    heroText: 'تابع مشاريعك النشطة وادِر علاقة المستقلين وحافظ على سرعة التسليم من مساحة احترافية.',
    hiringPulse: 'حركة التوظيف',
    activeContacts: 'جهات اتصال نشطة',
    projectHealth: 'صحة المشاريع',
    liveProjects: 'مشاريع جارية',
    deliveryRhythm: 'إيقاع التسليم',
    deliveryValue: 'سريع',
    deliveryNote: 'المشاريع والمراجعات تبقى منظمة',
    communication: 'التواصل',
    communicationNote: 'تحديثات حديثة مرتبطة بالرسائل',
    executionQuality: 'جودة التنفيذ',
    executionNote: 'أداء الاعتماد بناء على بيانات المنصة الفعلية',
    performanceSnapshot: 'لقطة الأداء',
    performanceDesc: 'مؤشرات العميل الحية اعتمادا على نشاطك الحالي.',
    statActiveProjects: 'المشاريع النشطة',
    statBudgetCommitted: 'الميزانية الملتزم بها',
    statFreelancersEngaged: 'المستقلون المتعاقد معهم',
    statCompletionRate: 'معدل الإكمال',
    vsLastMonth: 'مقارنة بالشهر السابق',
    quickPost: 'نشر مشروع جديد',
    quickPostDesc: 'إنشاء مشروع جديد للمستقلين',
    quickFind: 'البحث عن مستقلين',
    quickFindDesc: 'تصفح واستقطب أفضل المواهب',
    quickMessages: 'عرض الرسائل',
    quickMessagesDesc: 'متابعة المحادثات',
    quickProfile: 'ملفي الشخصي',
    quickProfileDesc: 'عرض وتعديل الملف الشخصي',
    activityTitle: 'النشاط الأخير',
    viewAll: 'عرض الكل',
    noActivity: 'لا يوجد نشاط حاليا. سيظهر هنا عند تحديث مساحة العمل.',
    quickActionsTitle: 'إجراءات سريعة',
    noQuickActions: 'لا توجد إجراءات متاحة لهذا القسم.',
    noPerformanceMetrics: 'لا توجد مؤشرات أداء متاحة حاليا.',
    toggleNavigation: 'تبديل التنقل',
    profileSummaryAria: 'ملخص ملف العميل',
    logoutHeader: 'حساب العميل',
    logoutTitle: 'تسجيل الخروج؟',
    logoutDesc: 'أنت على وشك إنهاء الجلسة. قد يتم فقدان التعديلات غير المحفوظة.',
    stayLoggedIn: 'البقاء متصلا',
  },
};

function DashboardContent() {
  const dashboardThemeScope = 'client';
  const clientGradientStyle = {
    background: 'linear-gradient(78deg, rgba(42, 123, 155, 1) 22%, rgba(87, 199, 133, 1) 61%, rgba(83, 237, 160, 1) 100%)',
  };

  const [activeTab, setActiveTab]             = useState('overview');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showProfileCard, setShowProfileCard] = useState(false);
  const [sidebarOpen, setSidebarOpen]         = useState(false);
  const [isDashboardLoading, setIsDashboardLoading] = useState(true);
  const [dashboardTheme, setDashboardTheme]   = useState(() => getDashboardTheme(dashboardThemeScope));
  const [unreadMessageCount, setUnreadMessageCount] = useState(() => getUnreadMessageCount('client'));

  // ── API state ──────────────────────────────────────────────────────────────
  const [user, setUser]         = useState(() => {
    try { return JSON.parse(localStorage.getItem('userProfile') || '{}'); } catch { return {}; }
  });
  const [projects, setProjects]   = useState([]);
  const [activities, setActivities] = useState([]);

  const { language, isRTL } = useScopedLanguage('client');
  const profileCardRef  = useRef(null);
  const { addNotification } = useNotifications();
  const location  = useNavigate();
  const navigate  = useNavigate();
  const loc       = useLocation();

  // ── derived profile values from real API user ──────────────────────────────
  const defaultProfilePhoto = '/images/v2.png';
  const profileName  = user?.full_name  || user?.name     || user?.username || 'Client User';
  const profileEmail = user?.email      || 'client@freely.app';
  const profileRole  = user?.role       || 'client';
  const profilePhoto = user?.avatar_url || user?.photo    || user?.avatar   || defaultProfilePhoto;

  const copy = CLIENT_I18N[language] || CLIENT_I18N.en;
  const tr   = (key) => copy[key] || CLIENT_I18N.en[key] || key;

  const handleProfileImageError = (e) => { e.currentTarget.src = defaultProfilePhoto; };

  // ── open messages tab from router state ────────────────────────────────────
  useEffect(() => {
    if (loc.state?.openMessaging) setActiveTab('messages');
  }, [loc.state]);

  // ── theme subscription (unchanged) ────────────────────────────────────────
  useEffect(() => {
    const unsubscribe = subscribeDashboardTheme(setDashboardTheme, dashboardThemeScope);
    setDashboardTheme(getDashboardTheme(dashboardThemeScope));
    return unsubscribe;
  }, [dashboardThemeScope]);

  // ── unread message count (unchanged — MessagingContext not yet migrated) ───
  useEffect(() => {
    const sync = () => setUnreadMessageCount(getUnreadMessageCount('client'));
    sync();
    const unsubscribe = subscribeToMessagingUpdates(sync);
    return unsubscribe;
  }, []);

  // ── MAIN DATA LOAD from Django API ────────────────────────────────────────
  const loadDashboardData = useCallback(async () => {
    try {
      const [userData, projectsData, notifData] = await Promise.all([
        api.auth.me.get(),
        api.projects.list(),
        api.notifications.list(),
      ]);

      // User
      setUser(userData);
      localStorage.setItem('userProfile', JSON.stringify(userData));

      // Projects
      const projectList = projectsData?.results ?? projectsData ?? [];
      setProjects(projectList);

      // Activities — map notifications to the shape ActivityFeed expects
      const notifList = notifData?.results ?? notifData ?? [];
      setActivities(
        notifList.slice(0, 10).map((n) => ({
          id:      n.id,
          type:    n.type || 'message',
          message: n.message,
          title:   n.title,
          time:    n.created_at,
          read:    n.is_read,
        }))
      );
    } catch (err) {
      console.error('Dashboard load error:', err);
    } finally {
      setIsDashboardLoading(false);
    }
  }, []);

  useEffect(() => {
    setIsDashboardLoading(true);
    loadDashboardData();
  }, [loadDashboardData]);

  // ── profile card outside-click / escape ───────────────────────────────────
  useEffect(() => {
    if (!showProfileCard) return;
    const handleOutsideClick = (e) => {
      if (profileCardRef.current && !profileCardRef.current.contains(e.target))
        setShowProfileCard(false);
    };
    const handleEscape = (e) => { if (e.key === 'Escape') setShowProfileCard(false); };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showProfileCard]);

  // ── logout ────────────────────────────────────────────────────────────────
  const handleLogout = async () => {
    try { await api.auth.logout(); } catch { /* ignore */ }
    navigate('/');
  };

  const handleNewMessage = ({ senderName, message }) => {
    addNotification({ title: `New message from ${senderName}`, message, type: 'message' });
  };

  // ── compute stats from real project data ──────────────────────────────────
  const activeProjects    = projects.filter(p => ['open', 'in_progress'].includes(p.status));
  const completedProjects = projects.filter(p => p.status === 'completed');
  const totalBudget       = activeProjects.reduce((s, p) => s + parseFloat(p.budget_max || 0), 0);
  const uniqueFreelancers = new Set(
    activeProjects.filter(p => p.assigned_freelancer?.id).map(p => p.assigned_freelancer.id)
  ).size;
  const completionRate = projects.length > 0
    ? Math.round((completedProjects.length / projects.length) * 100)
    : 0;

  const messageCount = activities.filter(a => a.type === 'message' || a.type === 'new_message').length;

  const rawStats = [
    { label: 'Active Projects',      value: activeProjects.length,                              change: '+0' },
    { label: 'Budget Committed',     value: `${Math.round(totalBudget).toLocaleString()} DZD`,  change: '+0' },
    { label: 'Freelancers Engaged',  value: uniqueFreelancers,                                  change: '+0' },
    { label: 'Completion Rate',      value: `${completionRate}%`,                               change: '+0%' },
  ];

  const displayLabelByKey = {
    'Active Projects':     tr('statActiveProjects'),
    'Budget Committed':    tr('statBudgetCommitted'),
    'Freelancers Engaged': tr('statFreelancersEngaged'),
    'Completion Rate':     tr('statCompletionRate'),
  };

  const stats = rawStats.map((stat) => {
    if (stat.label === 'Active Projects') return {
      ...stat, displayLabel: displayLabelByKey[stat.label], changeLabel: tr('vsLastMonth'),
      icon: <Briefcase className="w-6 h-6 text-blue-600" />, bgColor: 'bg-blue-100',
    };
    if (stat.label === 'Budget Committed') return {
      ...stat, displayLabel: displayLabelByKey[stat.label], changeLabel: tr('vsLastMonth'),
      isBudgetCommitted: true,
      icon: <Wallet className="w-6 h-6 text-emerald-600" />, bgColor: 'bg-emerald-100',
    };
    if (stat.label === 'Freelancers Engaged') return {
      ...stat, displayLabel: displayLabelByKey[stat.label], changeLabel: tr('vsLastMonth'),
      icon: <User className="w-6 h-6 text-green-600" />, bgColor: 'bg-green-100',
    };
    return {
      ...stat, displayLabel: displayLabelByKey[stat.label], changeLabel: tr('vsLastMonth'),
      icon: <TrendingUp className="w-6 h-6 text-orange-600" />, bgColor: 'bg-orange-100',
    };
  });

  const quickActions = [
    { label: tr('quickPost'),     description: tr('quickPostDesc'),     iconKey: 'post_project',     onClick: () => setActiveTab('projects') },
    { label: tr('quickFind'),     description: tr('quickFindDesc'),     iconKey: 'find_freelancers',  onClick: () => setActiveTab('search')   },
    { label: tr('quickMessages'), description: tr('quickMessagesDesc'), iconKey: 'view_messages',    onClick: () => setActiveTab('messages') },
    { label: tr('quickProfile'),  description: tr('quickProfileDesc'),  iconKey: 'my_profile',       onClick: () => setActiveTab('profile')  },
  ];

  // ── render (identical to original) ────────────────────────────────────────
  return (
    <MessagingProvider onNewMessage={handleNewMessage} currentRole="client">
      <div
        className={`client-shell dashboard-theme-shell dashboard-theme-${dashboardTheme} min-h-screen ${isRTL ? 'dashboard-rtl' : ''}`}
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <header className="client-topbar sticky top-0 z-50">
          <div className="dashboard-topbar-inner px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="lg:hidden p-2 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors"
                  aria-label={tr('toggleNavigation')}
                >
                  {sidebarOpen ? <X className="w-5 h-5 text-slate-700" /> : <Menu className="w-5 h-5 text-slate-700" />}
                </button>
                <img src="/images/logo_ (2).png" alt="Freely" className="dashboard-brand-logo h-10" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">{tr('workspaceTitle')}</p>
                  <p className="text-xs text-slate-500">{tr('workspaceSubtitle')}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:gap-6">
                <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  {tr('workspaceBadge')}
                </div>
                <LanguageSwitcher scope="client" />
                <button
                  type="button"
                  onClick={() => setDashboardTheme(toggleDashboardTheme(dashboardThemeScope))}
                  className="dashboard-theme-toggle"
                  aria-label={`Switch to ${dashboardTheme === 'dark' ? 'light' : 'dark'} mode`}
                >
                  {dashboardTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  <span className="hidden sm:inline">{dashboardTheme === 'dark' ? tr('lightMode') : tr('darkMode')}</span>
                </button>
                <NotificationDropdown scope="client" />
                <div className="dashboard-user-menu" ref={profileCardRef}>
                  <button
                    type="button"
                    className="dashboard-user-trigger"
                    onClick={() => setShowProfileCard((prev) => !prev)}
                    aria-expanded={showProfileCard}
                    aria-haspopup="dialog"
                    aria-label={tr('openProfileDetails')}
                  >
                    <img
                      src={profilePhoto}
                      alt={profileName}
                      onError={handleProfileImageError}
                      className="w-11 h-11 rounded-xl object-cover shadow-sm border border-white/70"
                    />
                    <div className="hidden sm:block text-left">
                      <p className="text-sm font-semibold text-slate-900">{profileName}</p>
                      <p className="text-xs text-slate-500">{tr('clientAccount')}</p>
                    </div>
                    <ChevronDown className={`dashboard-user-chevron ${showProfileCard ? 'open' : ''}`} />
                  </button>

                  {showProfileCard && (
                    <div className="dashboard-user-card" role="dialog" aria-label={tr('profileSummaryAria')}>
                      <div className="dashboard-user-card-head">
                        <img
                          src={profilePhoto}
                          alt={profileName}
                          onError={handleProfileImageError}
                          className="dashboard-user-photo"
                        />
                        <div>
                          <p className="dashboard-user-name">{profileName}</p>
                          <p className="dashboard-user-role">{String(profileRole).replace(/^[a-z]/, c => c.toUpperCase())}</p>
                        </div>
                      </div>
                      <div className="dashboard-user-meta-row">
                        <Mail className="dashboard-user-meta-icon" />
                        <span>{profileEmail}</span>
                      </div>
                      <div className="dashboard-user-meta-row">
                        <BadgeCheck className="dashboard-user-meta-icon" />
                        <span>{tr('workspaceStatus')}</span>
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
              <nav className="dashboard-app-nav client-nav rounded-2xl p-4">
                <div className="flex flex-col items-center mb-7 pb-5 border-b border-slate-200">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 shadow-sm" style={clientGradientStyle}>
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-bold text-slate-900 text-center">{tr('clientDashboard')}</span>
                  <p className="text-xs text-slate-500 mt-2">{tr('sidebarSubtitle')}</p>
                </div>
                <ul className="space-y-2">
                  {[
                    { id: 'overview',  label: tr('navOverview'),  icon: Home          },
                    { id: 'profile',   label: tr('navProfile'),   icon: User          },
                    { id: 'search',    label: tr('navSearch'),    icon: Search        },
                    { id: 'projects',  label: tr('navProjects'),  icon: Briefcase     },
                    { id: 'messages',  label: tr('navMessages'),  icon: MessageSquare },
                  ].map(item => {
                    const IconComponent = item.icon;
                    return (
                      <li key={item.id}>
                        <button
                          onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                            activeTab === item.id ? 'text-white shadow-md' : 'text-slate-700 hover:bg-slate-100'
                          }`}
                          style={activeTab === item.id ? clientGradientStyle : undefined}
                        >
                          <IconComponent className="w-5 h-5 flex-shrink-0" />
                          <span className="font-medium text-sm">{item.label}</span>
                          {item.id === 'messages' && unreadMessageCount > 0 && (
                            <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                              {unreadMessageCount}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <div className="dashboard-sidebar-tip mt-7 rounded-xl p-3 bg-gradient-to-r from-cyan-50 to-emerald-50 border border-cyan-200">
                  <div className="dashboard-sidebar-tip-accent flex items-center gap-2 text-cyan-700 mb-1">
                    <Sparkles className="w-4 h-4" />
                    <p className="text-xs font-semibold uppercase tracking-wide">{tr('focus')}</p>
                  </div>
                  <p className="dashboard-sidebar-tip-text text-xs text-slate-700">{tr('focusText')}</p>
                </div>
              </nav>
            </aside>

            <main className="dashboard-app-main">
              {activeTab === 'overview' && (
                <>
                  <section className="client-hero mb-7 rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
                      <div>
                        <p className="text-xs uppercase tracking-[0.16em] text-slate-500 mb-2">{tr('overviewKicker')}</p>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">{tr('welcomeBack')} {profileName}</h1>
                        <p className="text-slate-600 max-w-2xl">{tr('heroText')}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3 w-full lg:w-auto">
                        <div className="bg-white/90 rounded-xl px-4 py-3 border border-slate-200">
                          <p className="text-xs text-slate-500">{tr('hiringPulse')}</p>
                          <p className="text-sm font-semibold text-slate-900">{uniqueFreelancers} {tr('activeContacts')}</p>
                        </div>
                        <div className="bg-white/90 rounded-xl px-4 py-3 border border-slate-200">
                          <p className="text-xs text-slate-500">{tr('projectHealth')}</p>
                          <p className="text-sm font-semibold text-slate-900">{activeProjects.length} {tr('liveProjects')}</p>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
                    <div className="client-mini-card">
                      <p className="text-xs uppercase tracking-wide text-slate-500">{tr('deliveryRhythm')}</p>
                      <p className="text-xl font-bold text-slate-900 mt-1">{tr('deliveryValue')}</p>
                      <p className="text-xs text-emerald-600 mt-2">{tr('deliveryNote')}</p>
                    </div>
                    <div className="client-mini-card">
                      <p className="text-xs uppercase tracking-wide text-slate-500">{tr('communication')}</p>
                      <p className="text-xl font-bold text-slate-900 mt-1">{messageCount}</p>
                      <p className="text-xs text-cyan-700 mt-2">{tr('communicationNote')}</p>
                    </div>
                    <div className="client-mini-card">
                      <p className="text-xs uppercase tracking-wide text-slate-500">{tr('executionQuality')}</p>
                      <p className="text-xl font-bold text-slate-900 mt-1">{completionRate}%</p>
                      <p className="text-xs text-emerald-600 mt-2">{tr('executionNote')}</p>
                    </div>
                  </section>

                  <div className="mb-7">
                    <h2 className="text-xl font-semibold text-slate-900 mb-1">{tr('performanceSnapshot')}</h2>
                    <p className="text-sm text-slate-600">{tr('performanceDesc')}</p>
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
              {activeTab === 'profile'  && <ClientProfile />}
              {activeTab === 'search'   && <FreelancerSearch onMessageClick={() => setActiveTab('messages')} />}
              {activeTab === 'projects' && <ProjectBoard />}
              {activeTab === 'messages' && <ChatBox scope="client" />}
            </main>
          </div>
        </div>

        {/* Logout Modal */}
        {showLogoutModal && (
          <div className="logout-modal-overlay" onClick={() => setShowLogoutModal(false)}>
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
    </MessagingProvider>
  );
}

export default function Dashboard() {
  return (
    <NotificationProvider>
      <DashboardContent />
    </NotificationProvider>
  );
}