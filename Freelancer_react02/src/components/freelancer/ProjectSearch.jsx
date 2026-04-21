import { useEffect, useState } from 'react';
import { Search, Filter, X, Wallet, Calendar, MessageSquare, TrendingUp, TrendingDown } from 'lucide-react';
import {
  addCommentToPublication,
  getPublications,
  PROJECT_CATEGORIES,
  subscribeToPublicationsUpdate,
} from '../../services/projectPublicationService';
import { useScopedLanguage } from '../../contexts/LanguageContext';

const PROJECT_SEARCH_I18N = {
  en: {
    findClientProjects: 'Find Client Projects',
    searchPlaceholder: 'Search projects by title, description, or category...',
    filters: 'Filters',
    category: 'Category',
    allCategories: 'All Categories',
    minBudget: 'Min Budget (DZD)',
    maxBudget: 'Max Budget (DZD)',
    minBudgetPlaceholder: 'e.g., 100000',
    maxBudgetPlaceholder: 'e.g., 500000',
    sortBy: 'Sort By',
    newestFirst: 'Newest First',
    oldestFirst: 'Oldest First',
    lowestBudget: 'Lowest Budget',
    highestBudget: 'Highest Budget',
    mostComments: 'Most Comments',
    leastComments: 'Least Comments',
    clearAllFilters: 'Clear all filters',
    clearFilters: 'Clear filters',
    foundProjects: 'Found {count} {label}',
    projectSingular: 'project',
    projectPlural: 'projects',
    postedBy: 'Posted by',
    clientFallback: 'Client',
    published: 'Published',
    deadline: 'Deadline',
    commentSingular: 'comment',
    commentPlural: 'comments',
    activeDiscussion: 'Active Discussion',
    lowCompetition: 'Low Competition',
    writeComment: 'Write Comment',
    noProjects: 'No projects found matching your criteria.',
    publicationComments: 'Publication Comments',
    budget: 'Budget',
    existingComments: 'Existing comments',
    noCommentsYet: 'No comments yet on this publication.',
    yourComment: 'Your Comment *',
    commentPlaceholder: 'Write your comment about this client publication...',
    commentHelp: 'Keep your comment clear and specific so the client can evaluate your fit quickly.',
    cancel: 'Cancel',
    postComment: 'Post Comment',
    justNow: 'just now',
    recently: 'recently',
    minuteAgo: 'minute ago',
    minutesAgo: 'minutes ago',
    hourAgo: 'hour ago',
    hoursAgo: 'hours ago',
    dayAgo: 'day ago',
    daysAgo: 'days ago',
    webDevelopment: 'Web Development',
    appDevelopment: 'App Development',
    uiUxDesign: 'UI/UX Design',
    graphicDesign: 'Graphic Design',
    videoEditing: 'Video Editing',
    logoDesign: 'Logo Design',
    writing: 'Writing',
    photoshop: 'Photoshop',
  },
  fr: {
    findClientProjects: 'Trouver des projets clients',
    searchPlaceholder: 'Rechercher par titre, description ou categorie...',
    filters: 'Filtres',
    category: 'Categorie',
    allCategories: 'Toutes les categories',
    minBudget: 'Budget minimum (DZD)',
    maxBudget: 'Budget maximum (DZD)',
    minBudgetPlaceholder: 'ex. 100000',
    maxBudgetPlaceholder: 'ex. 500000',
    sortBy: 'Trier par',
    newestFirst: 'Les plus recents',
    oldestFirst: 'Les plus anciens',
    lowestBudget: 'Budget le plus bas',
    highestBudget: 'Budget le plus eleve',
    mostComments: 'Le plus de commentaires',
    leastComments: 'Le moins de commentaires',
    clearAllFilters: 'Effacer tous les filtres',
    clearFilters: 'Effacer les filtres',
    foundProjects: '{count} {label} trouves',
    projectSingular: 'projet',
    projectPlural: 'projets',
    postedBy: 'Publie par',
    clientFallback: 'Client',
    published: 'Publie',
    deadline: 'Date limite',
    commentSingular: 'commentaire',
    commentPlural: 'commentaires',
    activeDiscussion: 'Discussion active',
    lowCompetition: 'Faible concurrence',
    writeComment: 'Ecrire un commentaire',
    noProjects: 'Aucun projet ne correspond aux criteres.',
    publicationComments: 'Commentaires de la publication',
    budget: 'Budget',
    existingComments: 'Commentaires existants',
    noCommentsYet: 'Aucun commentaire sur cette publication pour le moment.',
    yourComment: 'Votre commentaire *',
    commentPlaceholder: 'Ecrivez votre commentaire sur cette publication client...',
    commentHelp: 'Gardez un commentaire clair et precis pour aider le client a evaluer votre profil rapidement.',
    cancel: 'Annuler',
    postComment: 'Publier le commentaire',
    justNow: 'a l instant',
    recently: 'recemment',
    minuteAgo: 'minute plus tot',
    minutesAgo: 'minutes plus tot',
    hourAgo: 'heure plus tot',
    hoursAgo: 'heures plus tot',
    dayAgo: 'jour plus tot',
    daysAgo: 'jours plus tot',
    webDevelopment: 'Developpement web',
    appDevelopment: 'Developpement d applications',
    uiUxDesign: 'Design UI/UX',
    graphicDesign: 'Design graphique',
    videoEditing: 'Montage video',
    logoDesign: 'Creation de logo',
    writing: 'Redaction',
    photoshop: 'Photoshop',
  },
  ar: {
    findClientProjects: 'البحث عن مشاريع العملاء',
    searchPlaceholder: 'ابحث بالمسمى أو الوصف أو الفئة...',
    filters: 'الفلاتر',
    category: 'الفئة',
    allCategories: 'كل الفئات',
    minBudget: 'الحد الأدنى للميزانية (دج)',
    maxBudget: 'الحد الأقصى للميزانية (دج)',
    minBudgetPlaceholder: 'مثال: 100000',
    maxBudgetPlaceholder: 'مثال: 500000',
    sortBy: 'ترتيب حسب',
    newestFirst: 'الأحدث أولا',
    oldestFirst: 'الأقدم أولا',
    lowestBudget: 'أقل ميزانية',
    highestBudget: 'أعلى ميزانية',
    mostComments: 'الأكثر تعليقا',
    leastComments: 'الأقل تعليقا',
    clearAllFilters: 'مسح كل الفلاتر',
    clearFilters: 'مسح الفلاتر',
    foundProjects: 'تم العثور على {count} {label}',
    projectSingular: 'مشروع',
    projectPlural: 'مشاريع',
    postedBy: 'نشر بواسطة',
    clientFallback: 'عميل',
    published: 'نشر',
    deadline: 'آخر موعد',
    commentSingular: 'تعليق',
    commentPlural: 'تعليقات',
    activeDiscussion: 'نقاش نشط',
    lowCompetition: 'منافسة منخفضة',
    writeComment: 'كتابة تعليق',
    noProjects: 'لا توجد مشاريع مطابقة للمعايير.',
    publicationComments: 'تعليقات المنشور',
    budget: 'الميزانية',
    existingComments: 'التعليقات الحالية',
    noCommentsYet: 'لا توجد تعليقات على هذا المنشور بعد.',
    yourComment: 'تعليقك *',
    commentPlaceholder: 'اكتب تعليقك حول هذا المنشور...',
    commentHelp: 'اجعل تعليقك واضحا ومحددا حتى يتمكن العميل من تقييم مدى ملاءمتك بسرعة.',
    cancel: 'إلغاء',
    postComment: 'نشر التعليق',
    justNow: 'الآن',
    recently: 'مؤخرا',
    minuteAgo: 'منذ دقيقة',
    minutesAgo: 'منذ دقائق',
    hourAgo: 'منذ ساعة',
    hoursAgo: 'منذ ساعات',
    dayAgo: 'منذ يوم',
    daysAgo: 'منذ أيام',
    webDevelopment: 'تطوير الويب',
    appDevelopment: 'تطوير التطبيقات',
    uiUxDesign: 'تصميم واجهات وتجربة المستخدم',
    graphicDesign: 'التصميم الجرافيكي',
    videoEditing: 'مونتاج الفيديو',
    logoDesign: 'تصميم الشعارات',
    writing: 'الكتابة',
    photoshop: 'فوتوشوب',
  },
};

const ALL_CATEGORIES_VALUE = 'all';

function getTextValue(value, language) {
  if (typeof value === 'string') {
    return value;
  }

  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return (
      value[language] ||
      value.en ||
      value.fr ||
      value.ar ||
      Object.values(value).find((entry) => typeof entry === 'string') ||
      ''
    );
  }

  return value == null ? '' : String(value);
}

function getCommentsCount(project) {
  return Array.isArray(project?.comments) ? project.comments.length : 0;
}

export function ProjectSearch() {
  const { language } = useScopedLanguage('freelancer');
  const tr = (key) => PROJECT_SEARCH_I18N[language]?.[key] || PROJECT_SEARCH_I18N.en[key] || key;
  const locale = language === 'fr' ? 'fr-DZ' : language === 'ar' ? 'ar-DZ' : 'en-US';
  const freelancerGradientStyle = {
    background: 'linear-gradient(78deg, rgba(42, 123, 155, 1) 22%, rgba(87, 199, 133, 1) 61%, rgba(83, 237, 160, 1) 100%)',
  };

  const [publications, setPublications] = useState(() => getPublications());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES_VALUE);
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [comment, setComment] = useState('');
  const [timeTick, setTimeTick] = useState(0);

  const translateCategory = (category) => {
    const categoryMap = {
      'Web Development': tr('webDevelopment'),
      'App Development': tr('appDevelopment'),
      'UI/UX Design': tr('uiUxDesign'),
      'Graphic Design': tr('graphicDesign'),
      'Video Editing': tr('videoEditing'),
      'Logo Design': tr('logoDesign'),
      Writing: tr('writing'),
      Photoshop: tr('photoshop'),
    };

    return categoryMap[category] || category;
  };

  const formatRelativeTime = (dateValue) => {
    if (!dateValue) {
      return tr('recently');
    }

    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) {
      return String(dateValue);
    }

    const diffMs = Date.now() - date.getTime();
    const minutes = Math.floor(diffMs / (1000 * 60));
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (minutes < 1) return tr('justNow');
    if (minutes < 60) return `${minutes} ${minutes === 1 ? tr('minuteAgo') : tr('minutesAgo')}`;
    if (hours < 24) return `${hours} ${hours === 1 ? tr('hourAgo') : tr('hoursAgo')}`;
    return `${days} ${days === 1 ? tr('dayAgo') : tr('daysAgo')}`;
  };

  const formatCountLabel = (count, singularKey, pluralKey) => {
    const label = count === 1 ? tr(singularKey) : tr(pluralKey);
    return `${count} ${label}`;
  };

  useEffect(() => {
    const unsubscribe = subscribeToPublicationsUpdate((nextPublications) => {
      setPublications(nextPublications);
      setSelectedProject((currentSelectedProject) =>
        currentSelectedProject
          ? nextPublications.find((project) => project.id === currentSelectedProject.id) ?? null
          : null
      );
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeTick((value) => value + 1);
    }, 30000);

    return () => window.clearInterval(interval);
  }, []);

  const availableCategories = [
    ALL_CATEGORIES_VALUE,
    ...new Set(
      [...PROJECT_CATEGORIES, ...publications.map((project) => getTextValue(project.category, language))]
        .map((category) => translateCategory(getTextValue(category, language)).trim())
        .filter(Boolean)
    ),
  ];

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();

  const filteredAndSortedProjects = publications
    .filter((project) => {
      const projectTitle = getTextValue(project.title, language);
      const projectDescription = getTextValue(project.description, language);
      const projectCategory = translateCategory(getTextValue(project.category, language));

      const matchesSearch =
        normalizedSearchQuery === '' ||
        projectTitle.toLowerCase().includes(normalizedSearchQuery) ||
        projectDescription.toLowerCase().includes(normalizedSearchQuery) ||
        projectCategory.toLowerCase().includes(normalizedSearchQuery);

      const matchesCategory = selectedCategory === ALL_CATEGORIES_VALUE || projectCategory === selectedCategory;

      const matchesPrice =
        (priceRange.min === '' || (project.budget?.max ?? 0) >= Number(priceRange.min)) &&
        (priceRange.max === '' || (project.budget?.min ?? 0) <= Number(priceRange.max));

      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.postedAt || b.postedDate).getTime() - new Date(a.postedAt || a.postedDate).getTime();
        case 'oldest':
          return new Date(a.postedAt || a.postedDate).getTime() - new Date(b.postedAt || b.postedDate).getTime();
        case 'price-low':
          return (a.budget?.min ?? 0) - (b.budget?.min ?? 0);
        case 'price-high':
          return (b.budget?.max ?? 0) - (a.budget?.max ?? 0);
        case 'demand-high':
          return getCommentsCount(b) - getCommentsCount(a);
        case 'demand-low':
          return getCommentsCount(a) - getCommentsCount(b);
        default:
          return 0;
      }
    });

  const handleSendComment = (projectId) => {
    if (!comment.trim()) {
      return;
    }

    let storedProfile = {};
    try {
      storedProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
    } catch {
      storedProfile = {};
    }

    const fallbackName = 'Sarah Johnson';
    const commentAuthor = storedProfile.name || fallbackName;

    addCommentToPublication(projectId, {
      author: commentAuthor,
      avatar:
        (commentAuthor || 'FR')
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0].toUpperCase())
          .join('') || 'FR',
      freelancerId: Number(storedProfile.id) || 1,
      content: comment,
      isFreelancer: true,
    });
    setComment('');
    setSelectedProject(null);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory(ALL_CATEGORIES_VALUE);
    setPriceRange({ min: '', max: '' });
    setSortBy('newest');
  };

  const activeFiltersCount =
    (selectedCategory !== ALL_CATEGORIES_VALUE ? 1 : 0) +
    (priceRange.min !== '' || priceRange.max !== '' ? 1 : 0) +
    (sortBy !== 'newest' ? 1 : 0);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">{tr('findClientProjects')}</h2>

        <div className="flex gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={tr('searchPlaceholder')}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors relative"
          >
            <Filter className="w-5 h-5" />
            {tr('filters')}
            {activeFiltersCount > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-teal-600 text-white text-xs rounded-full flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        {showFilters && (
          <div className="pt-4 border-t space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{tr('category')}</label>
                <select
                  value={selectedCategory}
                  onChange={(event) => setSelectedCategory(event.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  {availableCategories.map((category) => (
                    <option key={category} value={category}>
                      {category === ALL_CATEGORIES_VALUE ? tr('allCategories') : category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{tr('minBudget')}</label>
                <input
                  type="number"
                  placeholder={tr('minBudgetPlaceholder')}
                  value={priceRange.min}
                  onChange={(event) => setPriceRange({ ...priceRange, min: event.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{tr('maxBudget')}</label>
                <input
                  type="number"
                  placeholder={tr('maxBudgetPlaceholder')}
                  value={priceRange.max}
                  onChange={(event) => setPriceRange({ ...priceRange, max: event.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{tr('sortBy')}</label>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value="newest">{tr('newestFirst')}</option>
                  <option value="oldest">{tr('oldestFirst')}</option>
                  <option value="price-low">{tr('lowestBudget')}</option>
                  <option value="price-high">{tr('highestBudget')}</option>
                  <option value="demand-high">{tr('mostComments')}</option>
                  <option value="demand-low">{tr('leastComments')}</option>
                </select>
              </div>
            </div>

            {activeFiltersCount > 0 && (
              <button onClick={clearFilters} className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                {tr('clearAllFilters')}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          {tr('foundProjects')
            .replace('{count}', String(filteredAndSortedProjects.length))
            .replace(
              '{label}',
              filteredAndSortedProjects.length === 1 ? tr('projectSingular') : tr('projectPlural')
            )}
        </p>
        {selectedCategory !== ALL_CATEGORIES_VALUE && (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm">
            {selectedCategory}
            <button onClick={() => setSelectedCategory(ALL_CATEGORIES_VALUE)}>
              <X className="w-3 h-3" />
            </button>
          </span>
        )}
      </div>

      <div className="space-y-4">
        {filteredAndSortedProjects.map((project) => {
          const projectCategory = translateCategory(getTextValue(project.category, language));
          const commentsCount = getCommentsCount(project);

          return (
            <div key={project.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{getTextValue(project.title, language)}</h3>
                    <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs font-medium">
                      {projectCategory}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    {tr('postedBy')} {getTextValue(project.clientName, language) || tr('clientFallback')}
                  </p>
                  <p className="text-xs text-gray-500">
                    {tr('published')} {formatRelativeTime(project.postedAt || project.postedDate)}
                  </p>
                </div>
              </div>

              <p className="text-gray-700 mb-4">{getTextValue(project.description, language)}</p>

              <div className="flex items-center gap-6 text-sm text-gray-600 mb-4 flex-wrap">
                <div className="flex items-center gap-1">
                  <Wallet className="w-4 h-4" />
                  <span className="font-medium">
                    {(project.budget?.min ?? 0).toLocaleString(locale)} - {(project.budget?.max ?? 0).toLocaleString(locale)} DZD
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {tr('deadline')}: {project.deadline || '-'}
                </div>
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-4 h-4" />
                  {formatCountLabel(commentsCount, 'commentSingular', 'commentPlural')}
                </div>
                <div className="flex items-center gap-1 min-h-[20px]">
                  {commentsCount > 8 ? (
                    <>
                      <TrendingUp className="w-4 h-4 text-orange-500" />
                      <span className="text-orange-600 font-medium">{tr('activeDiscussion')}</span>
                    </>
                  ) : commentsCount < 2 ? (
                    <>
                      <TrendingDown className="w-4 h-4 text-green-500" />
                      <span className="text-green-600 font-medium">{tr('lowCompetition')}</span>
                    </>
                  ) : null}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="flex items-center gap-2 px-4 py-2 text-white rounded-lg transition-opacity hover:opacity-90"
                  style={freelancerGradientStyle}
                >
                  <MessageSquare className="w-4 h-4" />
                  {tr('writeComment')}
                </button>
              </div>
            </div>
          );
        })}

        {filteredAndSortedProjects.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">{tr('noProjects')}</p>
            <button onClick={clearFilters} className="mt-4 text-teal-600 hover:text-teal-700 font-medium">
              {tr('clearFilters')}
            </button>
          </div>
        )}
      </div>

      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex items-center justify-between sticky top-0 bg-white">
              <h3 className="text-xl font-semibold text-gray-900">{tr('publicationComments')}</h3>
              <button
                onClick={() => {
                  setSelectedProject(null);
                  setComment('');
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">{getTextValue(selectedProject.title, language)}</h4>
                <p className="text-sm text-gray-600 mb-2">{getTextValue(selectedProject.description, language)}</p>
                <div className="flex items-center gap-4 text-sm text-gray-600 flex-wrap">
                  <span>
                    {tr('budget')}: {(selectedProject.budget?.min ?? 0).toLocaleString(locale)} -{' '}
                    {(selectedProject.budget?.max ?? 0).toLocaleString(locale)} DZD
                  </span>
                  <span>
                    {tr('deadline')}: {selectedProject.deadline || '-'}
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <h5 className="text-sm font-semibold text-gray-900 mb-3">{tr('existingComments')}</h5>
                <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
                  {getCommentsCount(selectedProject) > 0 ? (
                    selectedProject.comments.map((item) => (
                      <div key={item.id} className="rounded-lg border border-gray-200 p-3">
                        <div className="flex items-center gap-2 mb-1 text-sm">
                          <span className="font-medium text-gray-900">{item.author}</span>
                          <span className="text-gray-500">{formatRelativeTime(item.createdAt || item.timestamp)}</span>
                        </div>
                        <p className="text-sm text-gray-700">{item.content}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">{tr('noCommentsYet')}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{tr('yourComment')}</label>
                <textarea
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder={tr('commentPlaceholder')}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                />
                <p className="text-xs text-gray-500 mt-2">{tr('commentHelp')}</p>
              </div>
            </div>

            <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
              <button
                onClick={() => {
                  setSelectedProject(null);
                  setComment('');
                }}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {tr('cancel')}
              </button>
              <button
                onClick={() => handleSendComment(selectedProject.id)}
                disabled={!comment.trim()}
                className="px-6 py-2 text-white rounded-lg transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                style={freelancerGradientStyle}
              >
                {tr('postComment')}
              </button>
            </div>
          </div>
        </div>
      )}

      <span className="sr-only" aria-hidden="true">
        {timeTick}
      </span>
    </div>
  );
}
