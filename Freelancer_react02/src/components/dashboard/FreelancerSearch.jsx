import { useEffect, useMemo, useState } from 'react';

import { useNavigate } from 'react-router-dom';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Search, MapPin, Star, MessageSquare, Wallet, Filter, X, Sparkles, ArrowUpDown, Clock3 } from 'lucide-react';
import { useMessaging } from '../../contexts/MessagingContext';
import { hydrateFreelancersWithMetrics, subscribeToFreelancerMetrics } from '../../services/freelancerRatingService';
import { useScopedLanguage } from '../../contexts/LanguageContext';


const RECENT_SEARCHES_KEY = 'clientFreelancerRecentSearches';

const FREELANCER_SEARCH_I18N = {
  en: {
    talentDiscovery: 'Talent Discovery',
    findFreelancers: 'Find Freelancers',
    searchDesc: 'Search verified professionals, apply precise filters, and shortlist faster with a cleaner hiring workflow.',
    searchPlaceholder: 'Search by name, title, or skill',
    advancedFilters: 'Advanced Filters',
    recentSearch: 'Recent Search',
    clear: 'Clear',
    skills: 'Skills',
    clearSkills: 'Clear skills',
    experience: 'Experience',
    allLevels: 'All Levels',
    entry: 'Entry Level',
    intermediate: 'Intermediate',
    expert: 'Expert',
    minRating: 'Minimum Rating',
    anyRating: 'Any Rating',
    stars: 'Stars',
    hourlyRate: 'Hourly Rate',
    anyRate: 'Any Rate',
    rate0_50: '0 - 50 DZD',
    rate50_100: '50 - 100 DZD',
    rate100: '100+ DZD',
    availability: 'Availability',
    all: 'All',
    availableNow: 'Available Now',
    busy: 'Busy',
    notAvailable: 'Not Available',
    location: 'Location',
    cityOrCountry: 'City or country',
    clearAllFilters: 'Clear all filters',
    activeSkillFilters: 'Active skill filters:',
    noSkillFilters: 'No skill filters applied',
    freelancers: 'freelancer',
    sortRelevance: 'Sort: Relevance',
    sortTopRated: 'Top Rated',
    sortMostReviewed: 'Most Reviewed',
    sortLowestRate: 'Lowest Rate',
    sortHighestRate: 'Highest Rate',
    noFreelancers: 'No freelancers match your current filters.',
    tryBroadening: 'Try broadening skills, rating, or location criteria.',
    resetFilters: 'Reset Filters',
    viewProfile: 'View Profile',
    message: 'Message',
    available: 'Available',
    busyStatus: 'Busy',
    notAvailableStatus: 'Not Available',
  },
  fr: {
    talentDiscovery: 'Découverte de talents',
    findFreelancers: 'Trouver des freelances',
    searchDesc: 'Recherchez des professionnels vérifiés, appliquez des filtres précis et présélectionnez plus rapidement avec un workflow de recrutement simplifié.',
    searchPlaceholder: 'Rechercher par nom, titre ou compétence',
    advancedFilters: 'Filtres avancés',
    recentSearch: 'Recherche récente',
    clear: 'Effacer',
    skills: 'Compétences',
    clearSkills: 'Effacer compétences',
    experience: 'Expérience',
    allLevels: 'Tous niveaux',
    entry: 'Débutant',
    intermediate: 'Intermédiaire',
    expert: 'Expert',
    minRating: 'Note minimale',
    anyRating: 'Toute note',
    stars: 'Étoiles',
    hourlyRate: 'Taux horaire',
    anyRate: 'Tout taux',
    rate0_50: '0 - 50 DZD',
    rate50_100: '50 - 100 DZD',
    rate100: '100+ DZD',
    availability: 'Disponibilité',
    all: 'Tous',
    availableNow: 'Disponible',
    busy: 'Occupé',
    notAvailable: 'Non disponible',
    location: 'Localisation',
    cityOrCountry: 'Ville ou pays',
    clearAllFilters: 'Effacer tous les filtres',
    activeSkillFilters: 'Filtres de compétences actifs :',
    noSkillFilters: 'Aucun filtre de compétence appliqué',
    freelancers: 'freelance',
    sortRelevance: 'Trier : Pertinence',
    sortTopRated: 'Mieux notés',
    sortMostReviewed: 'Les plus évalués',
    sortLowestRate: 'Taux le plus bas',
    sortHighestRate: 'Taux le plus élevé',
    noFreelancers: 'Aucun freelance ne correspond à vos filtres.',
    tryBroadening: 'Essayez d’élargir les compétences, la note ou la localisation.',
    resetFilters: 'Réinitialiser les filtres',
    viewProfile: 'Voir le profil',
    message: 'Message',
    available: 'Disponible',
    busyStatus: 'Occupé',
    notAvailableStatus: 'Non disponible',
  },
  ar: {
    talentDiscovery: 'اكتشاف المواهب',
    findFreelancers: 'ابحث عن المستقلين',
    searchDesc: 'ابحث عن محترفين موثوقين، وطبّق عوامل تصفية دقيقة، وقم بالاختيار بسرعة مع سير عمل توظيف أنظف.',
    searchPlaceholder: 'ابحث بالاسم أو المسمى أو المهارة',
    advancedFilters: 'عوامل تصفية متقدمة',
    recentSearch: 'بحث حديث',
    clear: 'مسح',
    skills: 'المهارات',
    clearSkills: 'مسح المهارات',
    experience: 'الخبرة',
    allLevels: 'كل المستويات',
    entry: 'مبتدئ',
    intermediate: 'متوسط',
    expert: 'خبير',
    minRating: 'الحد الأدنى للتقييم',
    anyRating: 'أي تقييم',
    stars: 'نجوم',
    hourlyRate: 'الأجر بالساعة',
    anyRate: 'أي أجر',
    rate0_50: '0 - 50 دج',
    rate50_100: '50 - 100 دج',
    rate100: '100+ دج',
    availability: 'التوفر',
    all: 'الكل',
    availableNow: 'متوفر الآن',
    busy: 'مشغول',
    notAvailable: 'غير متوفر',
    location: 'الموقع',
    cityOrCountry: 'مدينة أو دولة',
    clearAllFilters: 'مسح جميع الفلاتر',
    activeSkillFilters: 'فلاتر المهارات النشطة:',
    noSkillFilters: 'لا توجد فلاتر مهارات مفعلة',
    freelancers: 'مستقل',
    sortRelevance: 'الترتيب: الصلة',
    sortTopRated: 'الأعلى تقييماً',
    sortMostReviewed: 'الأكثر تقييماً',
    sortLowestRate: 'الأقل أجراً',
    sortHighestRate: 'الأعلى أجراً',
    noFreelancers: 'لا يوجد مستقلون يطابقون الفلاتر الحالية.',
    tryBroadening: 'جرّب توسيع المهارات أو التقييم أو الموقع.',
    resetFilters: 'إعادة تعيين الفلاتر',
    viewProfile: 'عرض الملف',
    message: 'مراسلة',
    available: 'متوفر',
    busyStatus: 'مشغول',
    notAvailableStatus: 'غير متوفر',
  },
};

const mockFreelancers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    title: 'Full Stack Developer',
    location: 'New York, NY',
    rating: 4.9,
    reviews: 127,
    hourlyRate: 85,
    avatar: 'https://images.unsplash.com/photo-1627634770818-eee600e6c92e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wZXIlMjB3b3JraW5nJTIwbGFwdG9wfGVufDF8fHx8MTc3MTY2ODc5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['React', 'Node.js', 'TypeScript', 'MongoDB'],
    bio: 'Experienced full-stack developer with 8+ years building scalable web applications.',
    availability: 'Available',
    experienceLevel: 'Expert',
    yearsOfExperience: 8,
  },
  {
    id: 2,
    name: 'Michael Chen',
    title: 'UI/UX Designer',
    location: 'San Francisco, CA',
    rating: 5.0,
    reviews: 94,
    hourlyRate: 75,
    avatar: 'https://images.unsplash.com/photo-1727847455678-2c54916d01a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduZXIlMjBjcmVhdGl2ZSUyMHdvcmt8ZW58MXx8fHwxNzcxNjY4Nzk3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping'],
    bio: 'Creative designer specializing in user-centered design and modern interfaces.',
    availability: 'Available',
    experienceLevel: 'Expert',
    yearsOfExperience: 6,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    title: 'Digital Marketing Specialist',
    location: 'Austin, TX',
    rating: 4.8,
    reviews: 156,
    hourlyRate: 65,
    avatar: 'https://images.unsplash.com/photo-1763950744346-02c46b1570b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXRpbmclMjBwcm9mZXNzaW9uYWwlMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzcxNjY4Nzk3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['SEO', 'Content Marketing', 'Social Media', 'Analytics'],
    bio: 'Results-driven marketer helping businesses grow their online presence.',
    availability: 'Busy',
    experienceLevel: 'Intermediate',
    yearsOfExperience: 5,
  },
  {
    id: 4,
    name: 'David Kim',
    title: 'Content Writer',
    location: 'Seattle, WA',
    rating: 4.7,
    reviews: 203,
    hourlyRate: 50,
    avatar: 'https://images.unsplash.com/photo-1605978539462-6d2a9623af19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW50JTIwd3JpdGVyJTIwdHlwaW5nfGVufDF8fHx8MTc3MTY2ODc5N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Blog Writing', 'Copywriting', 'Technical Writing', 'SEO'],
    bio: 'Professional writer crafting engaging content for web, blogs, and marketing.',
    availability: 'Available',
    experienceLevel: 'Intermediate',
    yearsOfExperience: 4,
  },
  {
    id: 5,
    name: 'Alex Thompson',
    title: 'Video Editor',
    location: 'Los Angeles, CA',
    rating: 4.9,
    reviews: 88,
    hourlyRate: 70,
    avatar: 'https://images.unsplash.com/photo-1597011984834-d65455a90361?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRvciUyMHdvcmtpbmd8ZW58MXx8fHwxNzcxNjY4Nzk4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Motion Graphics'],
    bio: 'Creative video editor specializing in promotional and commercial content.',
    availability: 'Available',
    experienceLevel: 'Expert',
    yearsOfExperience: 7,
  },
];

const allSkills = Array.from(
  new Set(mockFreelancers.flatMap((f) => f.skills))
).sort();

export function FreelancerSearch({ onMessageClick }) {
  const { language } = useScopedLanguage('client');
  const tr = (key) => FREELANCER_SEARCH_I18N[language]?.[key] || FREELANCER_SEARCH_I18N.en[key] || key;
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      const savedSearches = JSON.parse(localStorage.getItem(RECENT_SEARCHES_KEY) || '[]');
      return Array.isArray(savedSearches) ? savedSearches.slice(0, 6) : [];
    } catch {
      return [];
    }
  });
  const { startConversation } = useMessaging();
  const navigate = useNavigate();
  
  // Advanced filters
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [experienceLevel, setExperienceLevel] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [priceRange, setPriceRange] = useState('all');
  const [availability, setAvailability] = useState('all');
  const [location, setLocation] = useState('');
  const [freelancersWithRatings, setFreelancersWithRatings] = useState(() =>
    hydrateFreelancersWithMetrics(mockFreelancers)
  );

  useEffect(() => {
    const refresh = () => {
      setFreelancersWithRatings(hydrateFreelancersWithMetrics(mockFreelancers));
    };

    const unsubscribe = subscribeToFreelancerMetrics(refresh);
    refresh();
    return unsubscribe;
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(recentSearches.slice(0, 6)));
    } catch {
      // Ignore storage failures silently.
    }
  }, [recentSearches]);

  const addRecentSearch = (term) => {
    const normalizedTerm = String(term || '').trim();
    if (!normalizedTerm) {
      return;
    }

    setRecentSearches((previous) => {
      const deduplicated = previous.filter(
        (entry) => entry.toLowerCase() !== normalizedTerm.toLowerCase()
      );
      return [normalizedTerm, ...deduplicated].slice(0, 6);
    });
  };

  const applyRecentSearch = (term) => {
    setSearchQuery(term);
    addRecentSearch(term);
  };

  const toggleSkill = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleViewProfile = (freelancer) => {
    navigate(`/freelancer/${freelancer.id}`);
  };

  const handleMessage = (freelancer) => {
    // Create or open a conversation with this freelancer
    startConversation({
      name: freelancer.name,
      avatar: freelancer.name.split(' ').map(n => n[0]).join(''),
      userType: 'freelancer',
    });
    
    // Switch to messages tab
    if (onMessageClick) {
      onMessageClick();
    }
  };

  const clearAllFilters = () => {
    setSelectedSkills([]);
    setExperienceLevel('all');
    setMinRating(0);
    setPriceRange('all');
    setAvailability('all');
    setLocation('');
    setSearchQuery('');
  };

  const filteredFreelancers = freelancersWithRatings.filter((freelancer) => {
    const matchesSearch =
      searchQuery === '' ||
      freelancer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      freelancer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      freelancer.skills.some((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesSkills =
      selectedSkills.length === 0 ||
      selectedSkills.some((skill) => freelancer.skills.includes(skill));

    const matchesExperience =
      experienceLevel === 'all' || freelancer.experienceLevel === experienceLevel;

    const matchesRating = freelancer.rating >= minRating;

    const matchesPrice =
      priceRange === 'all' ||
      (priceRange === '0-50' && freelancer.hourlyRate <= 50) ||
      (priceRange === '50-100' && freelancer.hourlyRate > 50 && freelancer.hourlyRate <= 100) ||
      (priceRange === '100+' && freelancer.hourlyRate > 100);

    const matchesAvailability =
      availability === 'all' || freelancer.availability === availability;

    const matchesLocation =
      location === '' ||
      freelancer.location.toLowerCase().includes(location.toLowerCase());

    return (
      matchesSearch &&
      matchesSkills &&
      matchesExperience &&
      matchesRating &&
      matchesPrice &&
      matchesAvailability &&
      matchesLocation
    );
  });

  const activeFiltersCount =
    selectedSkills.length +
    (experienceLevel !== 'all' ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    (availability !== 'all' ? 1 : 0) +
    (location !== '' ? 1 : 0);

  const sortedFreelancers = useMemo(() => {
    const shortlist = [...filteredFreelancers];

    if (sortBy === 'rating') {
      shortlist.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
      return shortlist;
    }

    if (sortBy === 'reviews') {
      shortlist.sort((a, b) => Number(b.reviews || 0) - Number(a.reviews || 0));
      return shortlist;
    }

    if (sortBy === 'price_low') {
      shortlist.sort((a, b) => Number(a.hourlyRate || 0) - Number(b.hourlyRate || 0));
      return shortlist;
    }

    if (sortBy === 'price_high') {
      shortlist.sort((a, b) => Number(b.hourlyRate || 0) - Number(a.hourlyRate || 0));
      return shortlist;
    }

    return shortlist;
  }, [filteredFreelancers, sortBy]);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-cyan-50/60 shadow-[0_20px_45px_-32px_rgba(15,23,42,0.6)] p-6 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-cyan-700 font-semibold bg-cyan-100/80 px-3 py-1 rounded-full border border-cyan-200 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              {tr('talentDiscovery')}
            </p>
            <h2 className="text-2xl font-semibold text-slate-900">{tr('findFreelancers')}</h2>
            <p className="text-slate-600 mt-1.5 max-w-2xl">
              {tr('searchDesc')}
            </p>

          </div>
        </div>

        <div className="mt-6 flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder={tr('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  addRecentSearch(searchQuery);
                }
              }}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-300 rounded-xl bg-white hover:bg-slate-50 transition-colors relative"
          >
            <Filter className="w-5 h-5" />
            {tr('advancedFilters')}
            {activeFiltersCount > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-cyan-700 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        {recentSearches.length > 0 && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-white/90 px-4 py-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                <Clock3 className="w-3.5 h-3.5" />
                {tr('recentSearch')}
              </span>
              {recentSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => applyRecentSearch(term)}
                  className="px-3 py-1.5 rounded-full text-xs border border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-400 hover:text-cyan-700 transition-colors"
                >
                  {term}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setRecentSearches([])}
                className="ml-auto text-xs font-medium text-slate-500 hover:text-slate-700"
              >
                {tr('clear')}
              </button>
            </div>
          </div>
        )}

        {showFilters && (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white/90 p-4 sm:p-5 space-y-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-medium text-slate-700">{tr('skills')}</label>
                {selectedSkills.length > 0 && (
                  <button
                    onClick={() => setSelectedSkills([])}
                    className="text-xs text-cyan-700 hover:text-cyan-800"
                  >
                    {tr('clearSkills')}
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {allSkills.map((skill) => (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                      selectedSkills.includes(skill)
                        ? 'bg-cyan-700 text-white border-cyan-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-cyan-400 hover:text-cyan-700'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{tr('experience')}</label>
                <select
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                >
                  <option value="all">{tr('allLevels')}</option>
                  <option value="Entry">{tr('entry')}</option>
                  <option value="Intermediate">{tr('intermediate')}</option>
                  <option value="Expert">{tr('expert')}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{tr('minRating')}</label>
                <select
                  value={minRating}
                  onChange={(e) => setMinRating(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                >
                  <option value="0">{tr('anyRating')}</option>
                  <option value="4">4+ {tr('stars')}</option>
                  <option value="4.5">4.5+ {tr('stars')}</option>
                  <option value="4.8">4.8+ {tr('stars')}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{tr('hourlyRate')}</label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                >
                  <option value="all">{tr('anyRate')}</option>
                  <option value="0-50">{tr('rate0_50')}</option>
                  <option value="50-100">{tr('rate50_100')}</option>
                  <option value="100+">{tr('rate100')}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{tr('availability')}</label>
                <select
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                >
                  <option value="all">{tr('all')}</option>
                  <option value="Available">{tr('availableNow')}</option>
                  <option value="Busy">{tr('busy')}</option>
                  <option value="Not Available">{tr('notAvailable')}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{tr('location')}</label>
                <input
                  type="text"
                  placeholder={tr('cityOrCountry')}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
              </div>
            </div>

            {activeFiltersCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-sm text-cyan-700 hover:text-cyan-800 font-medium"
              >
                {tr('clearAllFilters')}
              </button>
            )}
          </div>
        )}
      </section>

      <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 sm:px-5 py-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        {selectedSkills.length > 0 ? (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-slate-600">{tr('activeSkillFilters')}</span>
            {selectedSkills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm"
              >
                {skill}
                <button onClick={() => toggleSkill(skill)} className="hover:text-cyan-900">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        ) : (
          <span className="text-sm text-slate-500">{tr('noSkillFilters')}</span>
        )}

          <div className="flex items-center gap-3">
            <p className="text-sm text-slate-600 font-medium">
              {sortedFreelancers.length} {tr('freelancers')}{sortedFreelancers.length !== 1 ? 's' : ''}
            </p>
            <div className="relative">
              <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="pl-9 pr-8 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-700 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              >
                <option value="relevance">{tr('sortRelevance')}</option>
                <option value="rating">{tr('sortTopRated')}</option>
                <option value="reviews">{tr('sortMostReviewed')}</option>
                <option value="price_low">{tr('sortLowestRate')}</option>
                <option value="price_high">{tr('sortHighestRate')}</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {sortedFreelancers.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="text-slate-700 font-medium">{tr('noFreelancers')}</p>
            <p className="text-sm text-slate-500 mt-1">{tr('tryBroadening')}</p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-4 inline-flex items-center px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {tr('resetFilters')}
            </button>
          </div>
        )}

        {sortedFreelancers.map((freelancer) => (
          <article
            key={freelancer.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-[0_16px_32px_-26px_rgba(15,23,42,0.7)] p-5 sm:p-6 transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_38px_-24px_rgba(8,145,178,0.35)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[96px_minmax(0,1fr)_180px] gap-5 lg:gap-6 items-start">
              <ImageWithFallback
                src={freelancer.avatar}
                alt={freelancer.name}
                className="w-24 h-24 rounded-xl object-cover justify-self-center lg:justify-self-start"
              />

              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{freelancer.name}</h3>
                    <p className="text-slate-600">{freelancer.title?.[language] || freelancer.title?.en || freelancer.title}</p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-sm text-amber-800">
                    <Star className="w-4 h-4 text-amber-500 fill-current" />
                    <span className="font-semibold">{freelancer.rating}</span>
                    <span className="text-amber-700/80">({freelancer.reviews})</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-sm text-slate-600 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {freelancer.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1">
                    <Wallet className="w-3.5 h-3.5" />
                    {freelancer.hourlyRate} DZD/hr
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1">
                    {freelancer.experienceLevel}
                    <span className="text-slate-400">•</span>
                    {freelancer.yearsOfExperience}y
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      freelancer.availability === 'Available'
                        ? 'bg-emerald-100 text-emerald-700'
                        : freelancer.availability === 'Busy'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {freelancer.availability}
                  </span>
                </div>

                <p className="text-slate-700 mb-4">{freelancer.bio?.[language] || freelancer.bio?.en || freelancer.bio}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {freelancer.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs border border-cyan-200 bg-cyan-50 text-cyan-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 lg:items-stretch">
                <button
                  onClick={() => handleViewProfile(freelancer)}
                  className="w-full px-4 py-2 bg-cyan-700 text-white rounded-lg hover:bg-cyan-800 transition-colors"
                >
                  {tr('viewProfile')}
                </button>
                <button
                  onClick={() => handleMessage(freelancer)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  {tr('message')}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}