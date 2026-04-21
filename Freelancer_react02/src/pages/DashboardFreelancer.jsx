import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Home, User, Search, MessageSquare, LogOut, FolderOpen, Briefcase,
  Wallet, TrendingUp, Clock, Menu, X, Sparkles, CheckCircle2, ChevronDown, Mail, BadgeCheck, Moon, Sun
} from 'lucide-react';
import { FreelancerProfile } from '../components/freelancer/FreelancerProfile';
import { FreelancerPortfolio } from '../components/freelancer/FreelancerPortfolio';
import { ProjectSearch } from '../components/freelancer/ProjectSearch';
import { ChatBox } from '../components/dashboard/ChatBox';
import { NotificationDropdown } from '../components/dashboard/NotificationDropdown';
import { DashboardStats } from '../components/dashboard/DashboardStats';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';
import { QuickActions } from '../components/dashboard/QuickActions';
import { NotificationProvider, useNotifications } from '../contexts/NotificationContext';
import { MessagingProvider, getUnreadMessageCount, subscribeToMessagingUpdates } from '../contexts/MessagingContext';
import { getFreelancerDashboardData, subscribeToDashboardData } from '../services/dashboardMetricsService';
import { getDashboardTheme, subscribeDashboardTheme, toggleDashboardTheme } from '../services/dashboardThemeService';
import { useScopedLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import '../styles/DashboardFreelancer.css';

const FREELANCER_I18N = {
  en: {
    studioTitle: 'Freelancer Studio',
    studioSubtitle: 'Projects, proposals and delivery hub',
    activeBadge: 'Freelancer mode active',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    freelancer: 'Freelancer',
    openProfileDetails: 'Open profile details',
    workspaceStatus: 'Workspace status: Active',
    logOut: 'Log out',
    dashboardTitle: 'Freelancer Dashboard',
    sidebarSubtitle: 'Manage opportunities, portfolio, and delivery',
    navOverview: 'Overview',
    navProfile: 'My Profile',
    navSearch: 'Find Projects',
    navPortfolio: 'Portfolio',
    navMessages: 'Messages',
    focus: 'Focus',
    focusText: 'Prioritize high-fit projects and keep your portfolio fresh to improve acceptance rate.',
    overviewKicker: 'Freelancer Overview',
    welcomeBack: 'Welcome back,',
    heroText: 'Track opportunities, proposals, and delivery progress from a clean and focused professional workspace.',
    opportunityPulse: 'Opportunity Pulse',
    openProjects: 'open projects',
    messageActivity: 'Message Activity',
    activeThreads: 'active threads',
    deliveryVelocity: 'Delivery Velocity',
    deliveryVelocityValue: 'High',
    deliveryVelocityNote: 'Consistent submissions and feedback loop',
    proposalStrength: 'Proposal Strength',
    proposalStrengthNote: 'Proposals currently tracked',
    acceptanceQuality: 'Acceptance Quality',
    acceptanceQualityNote: 'Based on reviewed deliverables',
    performanceSnapshot: 'Performance Snapshot',
    performanceDesc: 'Live freelancer metrics from your platform activity.',
    statTotalEarnings: 'Total Earnings',
    statOpenOpportunities: 'Open Opportunities',
    statProposalsSent: 'Proposals Sent',
    statAcceptanceRate: 'Acceptance Rate',
    vsLastMonth: 'vs last month',
    quickFind: 'Find Projects',
    quickFindDesc: 'Browse new project opportunities',
    quickPortfolio: 'Update Portfolio',
    quickPortfolioDesc: 'Showcase your latest work',
    quickMessages: 'Check Messages',
    quickMessagesDesc: 'Communicate with clients',
    quickProfile: 'My Profile',
    quickProfileDesc: 'View your profile settings',
    activityTitle: 'Recent Activity',
    viewAll: 'View All',
    noActivity: 'No activity yet. It will appear here as your workspace updates.',
    quickActionsTitle: 'Quick Actions',
    noQuickActions: 'No actions available for this section.',
    noPerformanceMetrics: 'No performance metrics available yet.',
    toggleNavigation: 'Toggle navigation',
    newMessageFrom: 'New message from',
    profileSummaryAria: 'Freelancer profile summary',
    logoutHeader: 'Freelancer Account',
    logoutTitle: 'Log out?',
    logoutDesc: 'You are about to end your session. Any unsaved work or active project changes may be lost.',
    stayLoggedIn: 'Stay logged in',
  },
  fr: {
    studioTitle: 'Studio Freelance',
    studioSubtitle: 'Projets, propositions et livraison',
    activeBadge: 'Mode freelance actif',
    lightMode: 'Mode clair',
    darkMode: 'Mode sombre',
    freelancer: 'Freelance',
    openProfileDetails: 'Ouvrir les details du profil',
    workspaceStatus: 'Statut de l espace: Actif',
    logOut: 'Se deconnecter',
    dashboardTitle: 'Tableau de bord Freelance',
    sidebarSubtitle: 'Gerer opportunites, portfolio et livraison',
    navOverview: 'Vue generale',
    navProfile: 'Mon profil',
    navSearch: 'Trouver des projets',
    navPortfolio: 'Portfolio',
    navMessages: 'Messages',
    focus: 'Priorite',
    focusText: 'Ciblez les projets adaptes et gardez votre portfolio a jour pour augmenter les validations.',
    overviewKicker: 'Apercu Freelance',
    welcomeBack: 'Bon retour,',
    heroText: 'Suivez opportunites, propositions et progression de livraison depuis un espace clair et professionnel.',
    opportunityPulse: 'Dynamique des opportunites',
    openProjects: 'projets ouverts',
    messageActivity: 'Activite messages',
    activeThreads: 'conversations actives',
    deliveryVelocity: 'Vitesse de livraison',
    deliveryVelocityValue: 'Elevee',
    deliveryVelocityNote: 'Soumissions regulieres et boucle de retour continue',
    proposalStrength: 'Force des propositions',
    proposalStrengthNote: 'Propositions actuellement suivies',
    acceptanceQuality: 'Qualite d acceptation',
    acceptanceQualityNote: 'Basee sur les livrables revises',
    performanceSnapshot: 'Apercu des performances',
    performanceDesc: 'Indicateurs freelance en direct selon votre activite.',
    statTotalEarnings: 'Gains totaux',
    statOpenOpportunities: 'Opportunites ouvertes',
    statProposalsSent: 'Propositions envoyees',
    statAcceptanceRate: 'Taux d acceptation',
    vsLastMonth: 'vs mois dernier',
    quickFind: 'Trouver des projets',
    quickFindDesc: 'Parcourir les nouvelles opportunites',
    quickPortfolio: 'Mettre a jour le portfolio',
    quickPortfolioDesc: 'Mettre en avant vos derniers travaux',
    quickMessages: 'Verifier les messages',
    quickMessagesDesc: 'Communiquer avec les clients',
    quickProfile: 'Mon profil',
    quickProfileDesc: 'Voir les parametres du profil',
    activityTitle: 'Activite recente',
    viewAll: 'Voir tout',
    noActivity: 'Aucune activite pour le moment. Elle apparaitra ici avec les mises a jour.',
    quickActionsTitle: 'Actions rapides',
    noQuickActions: 'Aucune action disponible pour cette section.',
    noPerformanceMetrics: 'Aucune metrique de performance disponible pour le moment.',
    toggleNavigation: 'Afficher ou masquer la navigation',
    newMessageFrom: 'Nouveau message de',
    profileSummaryAria: 'Resume du profil freelance',
    logoutHeader: 'Compte Freelance',
    logoutTitle: 'Se deconnecter ?',
    logoutDesc: 'Vous allez terminer votre session. Les modifications non enregistrees peuvent etre perdues.',
    stayLoggedIn: 'Rester connecte',
  },
  ar: {
    studioTitle: 'استوديو المستقل',
    studioSubtitle: 'المشاريع والعروض ومركز التسليم',
    activeBadge: 'وضع المستقل مفعل',
    lightMode: 'الوضع الفاتح',
    darkMode: 'الوضع الداكن',
    freelancer: 'مستقل',
    openProfileDetails: 'فتح تفاصيل الملف الشخصي',
    workspaceStatus: 'حالة المساحة: نشط',
    logOut: 'تسجيل الخروج',
    dashboardTitle: 'لوحة تحكم المستقل',
    sidebarSubtitle: 'إدارة الفرص والملف الشخصي والتسليم',
    navOverview: 'نظرة عامة',
    navProfile: 'ملفي الشخصي',
    navSearch: 'البحث عن مشاريع',
    navPortfolio: 'معرض الأعمال',
    navMessages: 'الرسائل',
    focus: 'تركيز',
    focusText: 'ركز على المشاريع المناسبة وحافظ على تحديث معرض أعمالك لرفع نسبة القبول.',
    overviewKicker: 'ملخص المستقل',
    welcomeBack: 'مرحبا بعودتك،',
    heroText: 'تابع الفرص والعروض وتقدم التسليم من مساحة احترافية واضحة.',
    opportunityPulse: 'حركة الفرص',
    openProjects: 'مشاريع مفتوحة',
    messageActivity: 'نشاط الرسائل',
    activeThreads: 'محادثات نشطة',
    deliveryVelocity: 'سرعة التسليم',
    deliveryVelocityValue: 'مرتفعة',
    deliveryVelocityNote: 'تسليمات منتظمة ودورة ملاحظات مستمرة',
    proposalStrength: 'قوة العروض',
    proposalStrengthNote: 'العروض التي يتم تتبعها حاليا',
    acceptanceQuality: 'جودة القبول',
    acceptanceQualityNote: 'بناء على الأعمال المسلمة والمراجعة',
    performanceSnapshot: 'لقطة الأداء',
    performanceDesc: 'مؤشرات المستقل المباشرة حسب نشاطك.',
    statTotalEarnings: 'إجمالي الأرباح',
    statOpenOpportunities: 'الفرص المفتوحة',
    statProposalsSent: 'العروض المرسلة',
    statAcceptanceRate: 'معدل القبول',
    vsLastMonth: 'مقارنة بالشهر السابق',
    quickFind: 'البحث عن مشاريع',
    quickFindDesc: 'استعراض الفرص الجديدة',
    quickPortfolio: 'تحديث معرض الأعمال',
    quickPortfolioDesc: 'عرض أحدث أعمالك',
    quickMessages: 'متابعة الرسائل',
    quickMessagesDesc: 'التواصل مع العملاء',
    quickProfile: 'ملفي الشخصي',
    quickProfileDesc: 'عرض إعدادات الملف الشخصي',
    activityTitle: 'النشاط الأخير',
    viewAll: 'عرض الكل',
    noActivity: 'لا يوجد نشاط حاليا. سيظهر هنا عند تحديث مساحة العمل.',
    quickActionsTitle: 'إجراءات سريعة',
    noQuickActions: 'لا توجد إجراءات متاحة لهذا القسم.',
    noPerformanceMetrics: 'لا توجد مؤشرات أداء متاحة حاليا.',
    toggleNavigation: 'تبديل التنقل',
    newMessageFrom: 'رسالة جديدة من',
    profileSummaryAria: 'ملخص ملف المستقل',
    logoutHeader: 'حساب المستقل',
    logoutTitle: 'تسجيل الخروج؟',
    logoutDesc: 'أنت على وشك إنهاء الجلسة. قد يتم فقدان التعديلات غير المحفوظة.',
    stayLoggedIn: 'البقاء متصلا',
  },
};

function FreelancerDashboardContent() {
  const dashboardThemeScope = 'freelancer';
  const freelancerGradientStyle = {
    background: 'linear-gradient(78deg, rgba(42, 123, 155, 1) 22%, rgba(87, 199, 133, 1) 61%, rgba(83, 237, 160, 1) 100%)',
  };

  const [activeTab, setActiveTab] = useState('overview');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showProfileCard, setShowProfileCard] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDashboardLoading, setIsDashboardLoading] = useState(true);
  const [dashboardTheme, setDashboardTheme] = useState(() => getDashboardTheme(dashboardThemeScope));
  const [dashboardData, setDashboardData] = useState(() => getFreelancerDashboardData());
  const [unreadMessageCount, setUnreadMessageCount] = useState(() => getUnreadMessageCount('freelancer'));
  const { language, isRTL } = useScopedLanguage('freelancer');
  const [storedProfile, setStoredProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('userProfile') || '{}');
    } catch {
      return {};
    }
  });
  const profileCardRef = useRef(null);
  const profileSnapshotRef = useRef('');
  const { addNotification } = useNotifications();
  const navigate = useNavigate();

  const profileName = storedProfile?.name || dashboardData.profileName || 'Freelancer User';
  const profileEmail = storedProfile?.email || localStorage.getItem('userEmail') || 'freelancer@freely.app';
  const profileRole = storedProfile?.role || localStorage.getItem('userType') || 'freelancer';
  const defaultProfilePhoto = '/images/v3.png';
  const profilePhoto =
    storedProfile?.photo ||
    storedProfile?.freelancerPhoto ||
    storedProfile?.avatar ||
    storedProfile?.image ||
    localStorage.getItem('freelancerPhoto') ||
    localStorage.getItem('userPhoto') ||
    defaultProfilePhoto;

  const copy = FREELANCER_I18N[language] || FREELANCER_I18N.en;
  const tr = (key) => copy[key] || FREELANCER_I18N.en[key] || key;

  const handleProfileImageError = (event) => {
    event.currentTarget.src = defaultProfilePhoto;
  };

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
      setDashboardData(getFreelancerDashboardData());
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
    const syncUnreadMessageCount = () => {
      setUnreadMessageCount(getUnreadMessageCount('freelancer'));
    };

    syncUnreadMessageCount();
    const unsubscribe = subscribeToMessagingUpdates(syncUnreadMessageCount);
    return unsubscribe;
  }, []);

  useEffect(() => {
    const getProfileSnapshot = () => {
      const rawProfile = localStorage.getItem('userProfile') || '{}';
      const rolePhoto = localStorage.getItem('freelancerPhoto') || '';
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

  const handleNewMessage = ({ senderName, message }) => {
    addNotification({
      title: `${tr('newMessageFrom')} ${senderName}`,
      message: message,
      type: 'message'
    });
  };

  const stats = dashboardData.stats.map((stat) => {
    const displayLabelByKey = {
      'Total Earnings': tr('statTotalEarnings'),
      'Open Opportunities': tr('statOpenOpportunities'),
      'Proposals Sent': tr('statProposalsSent'),
      'Acceptance Rate': tr('statAcceptanceRate'),
    };

    if (stat.label === 'Total Earnings') {
      return {
        ...stat,
        displayLabel: displayLabelByKey[stat.label] || stat.label,
        changeLabel: tr('vsLastMonth'),
        icon: <Wallet className="w-6 h-6 text-green-600" />,
        bgColor: 'bg-green-100'
      };
    }
    if (stat.label === 'Open Opportunities') {
      return {
        ...stat,
        displayLabel: displayLabelByKey[stat.label] || stat.label,
        changeLabel: tr('vsLastMonth'),
        icon: <Briefcase className="w-6 h-6 text-blue-600" />,
        bgColor: 'bg-blue-100'
      };
    }
    if (stat.label === 'Proposals Sent') {
      return {
        ...stat,
        displayLabel: displayLabelByKey[stat.label] || stat.label,
        changeLabel: tr('vsLastMonth'),
        icon: <MessageSquare className="w-6 h-6 text-yellow-600" />,
        bgColor: 'bg-yellow-100'
      };
    }
    return {
      ...stat,
      displayLabel: displayLabelByKey[stat.label] || stat.label,
      changeLabel: tr('vsLastMonth'),
      icon: <Clock className="w-6 h-6 text-teal-600" />,
      bgColor: 'bg-teal-100'
    };
  });

  const activities = dashboardData.activities;
  const messageCount = activities.filter((activity) => activity.type === 'message').length;

  const quickActions = [
    {
      label: tr('quickFind'),
      description: tr('quickFindDesc'),
      iconKey: 'find_projects',
      onClick: () => setActiveTab('search')
    },
    {
      label: tr('quickPortfolio'),
      description: tr('quickPortfolioDesc'),
      iconKey: 'update_portfolio',
      onClick: () => setActiveTab('portfolio')
    },
    {
      label: tr('quickMessages'),
      description: tr('quickMessagesDesc'),
      iconKey: 'view_messages',
      onClick: () => setActiveTab('messages')
    },
    {
      label: tr('quickProfile'),
      description: tr('quickProfileDesc'),
      iconKey: 'my_profile',
      onClick: () => setActiveTab('profile')
    }
  ];

  return (
    <MessagingProvider onNewMessage={handleNewMessage} currentRole="freelancer">
      <div
        className={`freelancer-shell dashboard-theme-shell dashboard-theme-${dashboardTheme} min-h-screen ${isRTL ? 'dashboard-rtl' : ''}`}
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <header className="freelancer-topbar sticky top-0 z-50">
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
                  <p className="text-sm font-semibold text-slate-900">{tr('studioTitle')}</p>
                  <p className="text-xs text-slate-500">{tr('studioSubtitle')}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:gap-6">
                <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  {tr('activeBadge')}
                </div>
                <LanguageSwitcher scope="freelancer" />
                <button
                  type="button"
                  onClick={() => setDashboardTheme(toggleDashboardTheme(dashboardThemeScope))}
                  className="dashboard-theme-toggle"
                  aria-label={`Switch to ${dashboardTheme === 'dark' ? 'light' : 'dark'} mode`}
                >
                  {dashboardTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  <span className="hidden sm:inline">{dashboardTheme === 'dark' ? tr('lightMode') : tr('darkMode')}</span>
                </button>
                <NotificationDropdown scope="freelancer" />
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
                      <p className="text-xs text-slate-500">{tr('freelancer')}</p>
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
                          <p className="dashboard-user-role">{String(profileRole).replace(/^[a-z]/, (char) => char.toUpperCase())}</p>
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
                  aria-label={tr('logOut')}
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
              <nav className="dashboard-app-nav freelancer-nav rounded-2xl p-4">
                <div className="flex flex-col items-center mb-7 pb-5 border-b border-slate-200">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 shadow-sm" style={freelancerGradientStyle}>
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-bold text-slate-900 text-center">{tr('dashboardTitle')}</span>
                  <p className="text-xs text-slate-500 mt-2">{tr('sidebarSubtitle')}</p>
                </div>
                <ul className="space-y-2">
                  {[
                    { id: 'overview', label: tr('navOverview'), icon: Home },
                    { id: 'profile', label: tr('navProfile'), icon: User },
                    { id: 'search', label: tr('navSearch'), icon: Search },
                    { id: 'portfolio', label: tr('navPortfolio'), icon: FolderOpen },
                    { id: 'messages', label: tr('navMessages'), icon: MessageSquare }
                  ].map(item => {
                    const IconComponent = item.icon;
                    return (
                      <li key={item.id}>
                        <button
                          onClick={() => {
                            setActiveTab(item.id);
                            setSidebarOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                            activeTab === item.id ? 'text-white shadow-md' : 'text-slate-700 hover:bg-slate-100'
                          }`}
                          style={activeTab === item.id ? freelancerGradientStyle : undefined}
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

                <div className="dashboard-sidebar-tip mt-7 rounded-xl p-3 bg-gradient-to-r from-sky-50 to-cyan-50 border border-sky-200">
                  <div className="dashboard-sidebar-tip-accent flex items-center gap-2 text-sky-700 mb-1">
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
                  <section className="freelancer-hero mb-7 rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
                      <div>
                        <p className="text-xs uppercase tracking-[0.16em] text-slate-500 mb-2">{tr('overviewKicker')}</p>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">{tr('welcomeBack')} {dashboardData.profileName}</h1>
                        <p className="text-slate-600 max-w-2xl">{tr('heroText')}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3 w-full lg:w-auto">
                        <div className="bg-white/90 rounded-xl px-4 py-3 border border-slate-200">
                          <p className="text-xs text-slate-500">{tr('opportunityPulse')}</p>
                          <p className="text-sm font-semibold text-slate-900">{stats[1]?.value || '0'} {tr('openProjects')}</p>
                        </div>
                        <div className="bg-white/90 rounded-xl px-4 py-3 border border-slate-200">
                          <p className="text-xs text-slate-500">{tr('messageActivity')}</p>
                          <p className="text-sm font-semibold text-slate-900">{messageCount} {tr('activeThreads')}</p>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
                    <div className="freelancer-mini-card">
                      <p className="text-xs uppercase tracking-wide text-slate-500">{tr('deliveryVelocity')}</p>
                      <p className="text-xl font-bold text-slate-900 mt-1">{tr('deliveryVelocityValue')}</p>
                      <p className="text-xs text-cyan-700 mt-2">{tr('deliveryVelocityNote')}</p>
                    </div>
                    <div className="freelancer-mini-card">
                      <p className="text-xs uppercase tracking-wide text-slate-500">{tr('proposalStrength')}</p>
                      <p className="text-xl font-bold text-slate-900 mt-1">{stats[2]?.value || '0'}</p>
                      <p className="text-xs text-emerald-600 mt-2">{tr('proposalStrengthNote')}</p>
                    </div>
                    <div className="freelancer-mini-card">
                      <p className="text-xs uppercase tracking-wide text-slate-500">{tr('acceptanceQuality')}</p>
                      <p className="text-xl font-bold text-slate-900 mt-1">{stats[3]?.value || '0%'}</p>
                      <p className="text-xs text-emerald-600 mt-2">{tr('acceptanceQualityNote')}</p>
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
              {activeTab === 'profile' && <FreelancerProfile />}
              {activeTab === 'search' && <ProjectSearch />}
              {activeTab === 'portfolio' && <FreelancerPortfolio />}
              {activeTab === 'messages' && <ChatBox scope="freelancer" />}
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
    </MessagingProvider>
  );
}

export default function FreelancerDashboard() {
  return (
    <NotificationProvider>
      <FreelancerDashboardContent />
    </NotificationProvider>
  );
}
