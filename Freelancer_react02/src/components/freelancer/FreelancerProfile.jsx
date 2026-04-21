import { useEffect, useRef, useState } from 'react';
import { useScopedLanguage } from '../../contexts/LanguageContext';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Edit2, Save, MapPin, Mail, Phone, Briefcase, Star, DollarSign, Calendar, Clock } from 'lucide-react';
import { hydrateFreelancersWithMetrics, subscribeToFreelancerMetrics, updateFreelancerProfileMetrics } from '../../services/freelancerRatingService';
import { getFreelancerProfileStats, subscribeToDashboardData } from '../../services/dashboardMetricsService';

const mockReviews = [
  {
    id: 1,
    clientName: 'John Doe',
    rating: 5,
    comment: 'Excellent work! Sarah delivered a high-quality e-commerce platform ahead of schedule. Great communication and technical skills.',
    projectTitle: 'E-commerce Website Development',
    date: '2026-02-10',
  },
  {
    id: 2,
    clientName: 'Jane Smith',
    rating: 5,
    comment: 'Outstanding developer! The mobile app she built exceeded our expectations. Highly recommend!',
    projectTitle: 'Mobile App Development',
    date: '2026-01-28',
  },
  {
    id: 3,
    clientName: 'Mike Johnson',
    rating: 4,
    comment: 'Very professional and skilled. Great experience working together on this project.',
    projectTitle: 'Web Application',
    date: '2026-01-15',
  },
];

const FREELANCER_PROFILE_I18N = {
  en: {
    myProfile: 'My Profile',
    editProfile: 'Edit Profile',
    cancel: 'Cancel',
    saveChanges: 'Save Changes',
    name: 'Name',
    title: 'Title',
    email: 'Email',
    phone: 'Phone',
    location: 'Location',
    bio: 'Bio',
    hourlyRate: 'Hourly Rate',
    categories: 'Categories',
    addCategory: 'Add Category',
    skills: 'Skills',
    addSkill: 'Add Skill',
    yearsOfExperience: 'Years of Experience',
    subscription: 'Subscription',
    daysRemaining: 'days remaining',
    stats: 'Profile Stats',
    projects: 'Projects',
    memberSince: 'Member since',
    reviews: 'Reviews',
    rating: 'Rating',
  },
  fr: {
    myProfile: 'Mon profil',
    editProfile: 'Modifier le profil',
    cancel: 'Annuler',
    saveChanges: 'Enregistrer',
    name: 'Nom',
    title: 'Titre',
    email: 'Email',
    phone: 'Téléphone',
    location: 'Localisation',
    bio: 'Bio',
    hourlyRate: 'Taux horaire',
    categories: 'Catégories',
    addCategory: 'Ajouter une catégorie',
    skills: 'Compétences',
    addSkill: 'Ajouter une compétence',
    yearsOfExperience: 'Années d’expérience',
    subscription: 'Abonnement',
    daysRemaining: 'jours restants',
    stats: 'Statistiques du profil',
    projects: 'Projets',
    memberSince: 'Membre depuis',
    reviews: 'Avis',
    rating: 'Note',
  },
  ar: {
    myProfile: 'ملفي الشخصي',
    editProfile: 'تعديل الملف',
    cancel: 'إلغاء',
    saveChanges: 'حفظ التغييرات',
    name: 'الاسم',
    title: 'المسمى الوظيفي',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    location: 'الموقع',
    bio: 'نبذة',
    hourlyRate: 'الأجر بالساعة',
    categories: 'الفئات',
    addCategory: 'إضافة فئة',
    skills: 'المهارات',
    addSkill: 'إضافة مهارة',
    yearsOfExperience: 'سنوات الخبرة',
    subscription: 'الاشتراك',
    daysRemaining: 'يوم متبق',
    stats: 'إحصائيات الملف',
    projects: 'المشاريع',
    memberSince: 'عضو منذ',
    reviews: 'تقييمات',
    rating: 'التقييم',
  },
};

Object.assign(FREELANCER_PROFILE_I18N.en, {
  freelancerProfile: 'Freelancer Profile',
  fullName: 'Full Name',
  professionalTitle: 'Professional Title',
  salary: 'Salary (DZD/hr)',
  reviewCountLabel: 'reviews',
  yearsExperience: 'years experience',
  freelancerAccount: 'Freelancer Account',
  subscriptionStatus: 'Subscription Status',
  monthlyPlan: 'Monthly Plan - 1000 DZ/month',
  active: 'Active',
  expired: 'Expired',
  timeRemaining: 'Time Remaining',
  expiresOn: 'Expires on',
  about: 'About',
  addCategoryPlaceholder: 'Add a category',
  addSkillPlaceholder: 'Add a skill',
  add: 'Add',
  portfolioProjectsLabel: 'Projects in Portfolio',
  averageRatingLabel: 'Average Rating',
  successRateLabel: 'Success Rate',
  clientReviews: 'Client Reviews',
});

Object.assign(FREELANCER_PROFILE_I18N.fr, {
  freelancerProfile: 'Profil freelance',
  fullName: 'Nom complet',
  professionalTitle: 'Titre professionnel',
  salary: 'Tarif (DZD/h)',
  reviewCountLabel: 'avis',
  yearsExperience: 'ans d experience',
  freelancerAccount: 'Compte freelance',
  subscriptionStatus: 'Statut de l abonnement',
  monthlyPlan: 'Forfait mensuel - 1000 DZ/mois',
  active: 'Actif',
  expired: 'Expire',
  timeRemaining: 'Temps restant',
  expiresOn: 'Expire le',
  about: 'A propos',
  addCategoryPlaceholder: 'Ajouter une categorie',
  addSkillPlaceholder: 'Ajouter une competence',
  add: 'Ajouter',
  portfolioProjectsLabel: 'Projets dans le portfolio',
  averageRatingLabel: 'Note moyenne',
  successRateLabel: 'Taux de reussite',
  clientReviews: 'Avis des clients',
});

Object.assign(FREELANCER_PROFILE_I18N.ar, {
  freelancerProfile: 'ملف المستقل',
  fullName: 'الاسم الكامل',
  professionalTitle: 'المسمى المهني',
  salary: 'الاجر (دز/ساعة)',
  reviewCountLabel: 'تقييمات',
  yearsExperience: 'سنوات خبرة',
  freelancerAccount: 'حساب مستقل',
  subscriptionStatus: 'حالة الاشتراك',
  monthlyPlan: 'خطة شهرية - 1000 دز/شهر',
  active: 'نشط',
  expired: 'منتهي',
  timeRemaining: 'الوقت المتبقي',
  expiresOn: 'ينتهي في',
  about: 'نبذة',
  addCategoryPlaceholder: 'اضف فئة',
  addSkillPlaceholder: 'اضف مهارة',
  add: 'اضافة',
  portfolioProjectsLabel: 'المشاريع في المعرض',
  averageRatingLabel: 'متوسط التقييم',
  successRateLabel: 'معدل النجاح',
  clientReviews: 'تقييمات العملاء',
});

export function FreelancerProfile() {
  const { language } = useScopedLanguage('freelancer');
  const tr = (key) => FREELANCER_PROFILE_I18N[language]?.[key] || FREELANCER_PROFILE_I18N.en[key] || key;
  const locale = language === 'fr' ? 'fr-FR' : language === 'ar' ? 'ar-DZ' : 'en-US';
  const [isEditing, setIsEditing] = useState(false);
  const freelancerId = 1;
  
  // Calculate subscription days remaining
  const subscriptionEndDate = new Date('2026-03-25'); // Example end date
  const today = new Date();
  const daysRemaining = Math.ceil((subscriptionEndDate - today) / (1000 * 60 * 60 * 24));
  const subscriptionProgress = Math.max(0, Math.min(100, (daysRemaining / 30) * 100));

  const [profile, setProfile] = useState({
    name: 'Sarah Johnson',
    title: 'Full Stack Developer',
    email: 'sarah.johnson@example.com',
    phone: '+213 555 123 456',
    location: 'Algiers, Algeria',
    bio: 'Experienced full-stack developer with 8+ years of expertise in building scalable web applications. Specialized in React, Node.js, and modern JavaScript frameworks. Passionate about creating clean, efficient, and user-friendly solutions.',
    avatar: 'https://images.unsplash.com/photo-1627634770818-eee600e6c92e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wZXIlMjB3b3JraW5nJTIwbGFwdG9wfGVufDF8fHx8MTc3MTY2ODc5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    hourlyRate: 8500, // DZD
    categories: ['Web Development', 'App Development', 'UI/UX Design'],
    skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'PostgreSQL', 'AWS'],
    yearsOfExperience: 8,
  });

  const [editedProfile, setEditedProfile] = useState(profile);
  const [newCategory, setNewCategory] = useState('');
  const [newSkill, setNewSkill] = useState('');
  const [liveMetricsVersion, setLiveMetricsVersion] = useState(0);
  const [freelancerStats, setFreelancerStats] = useState(() =>
    getFreelancerProfileStats({ id: freelancerId, name: profile.name })
  );
  const avatarInputRef = useRef(null);

  const handleSave = () => {
    updateFreelancerProfileMetrics(freelancerId, {
      name: editedProfile.name,
      title: editedProfile.title,
      avatar: editedProfile.avatar,
      hourlyRate: editedProfile.hourlyRate,
    });
    setProfile(editedProfile);
    setIsEditing(false);
    setNewCategory('');
    setNewSkill('');
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
    setNewCategory('');
    setNewSkill('');
  };

  useEffect(() => {
    const refresh = () => {
      setLiveMetricsVersion((prev) => prev + 1);
    };

    const unsubscribe = subscribeToFreelancerMetrics(refresh);
    return unsubscribe;
  }, []);

  useEffect(() => {
    const refreshStats = () => {
      setFreelancerStats(getFreelancerProfileStats({ id: freelancerId, name: profile.name }));
    };

    refreshStats();
    const unsubscribe = subscribeToDashboardData(refreshStats);
    return unsubscribe;
  }, [freelancerId, profile.name]);

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        return;
      }
      setEditedProfile({ ...editedProfile, avatar: result });
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const baseAverageRating = (
    mockReviews.reduce((acc, review) => acc + review.rating, 0) / mockReviews.length
  ).toFixed(1);

  const [liveFreelancer] = hydrateFreelancersWithMetrics([
    {
      id: freelancerId,
      rating: Number(baseAverageRating),
      reviews: mockReviews.length,
      hourlyRate: profile.hourlyRate,
      avatar: profile.avatar,
      name: profile.name,
      title: profile.title,
    },
  ]);
  void liveMetricsVersion;

  const averageRating = liveFreelancer?.rating?.toFixed?.(1) || baseAverageRating;
  const reviewCount = liveFreelancer?.reviews || mockReviews.length;
  const displayedHourlyRate = liveFreelancer?.hourlyRate || profile.hourlyRate;

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">{tr('freelancerProfile')}</h2>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              {tr('editProfile')}
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleCancel}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {tr('cancel')}
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                {tr('saveChanges')}
              </button>
            </div>
          )}
        </div>

        <div className="p-6">
          {/* Avatar and Basic Info */}
          <div className="flex items-start gap-6 mb-8">
            <div className="relative">
              <ImageWithFallback
                src={isEditing ? editedProfile.avatar : profile.avatar}
                alt={profile.name}
                className="w-32 h-32 rounded-full object-cover"
              />
              {isEditing && (
                <>
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    className="absolute bottom-0 right-0 w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center hover:bg-emerald-700 transition-colors"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </>
              )}
            </div>
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {tr('fullName')}
                    </label>
                    <input
                      type="text"
                      value={editedProfile.name}
                      onChange={(e) =>
                        setEditedProfile({ ...editedProfile, name: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {tr('professionalTitle')}
                    </label>
                    <input
                      type="text"
                      value={editedProfile.title}
                      onChange={(e) =>
                        setEditedProfile({ ...editedProfile, title: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {tr('salary')}
                    </label>
                    <input
                      type="number"
                      value={editedProfile.hourlyRate}
                      onChange={(e) =>
                        setEditedProfile({ ...editedProfile, hourlyRate: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {tr('yearsOfExperience')}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={editedProfile.yearsOfExperience}
                      onChange={(e) =>
                        setEditedProfile({
                          ...editedProfile,
                          yearsOfExperience: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">{profile.name}</h3>
                  <p className="text-lg text-gray-600 mt-1">{profile.title}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 text-yellow-400 fill-current" />
                      <span className="font-semibold text-gray-900">{averageRating}</span>
                      <span className="text-gray-600">({reviewCount} {tr('reviewCountLabel')})</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-700">
                      <DollarSign className="w-5 h-5" />
                      <span className="font-semibold">{displayedHourlyRate.toLocaleString()} DZD/hr</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Calendar className="w-5 h-5" />
                      <span>{profile.yearsOfExperience} {tr('yearsExperience')}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              {isEditing ? (
                <input
                  type="email"
                  value={editedProfile.email}
                  onChange={(e) =>
                    setEditedProfile({ ...editedProfile, email: e.target.value })
                  }
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              ) : (
                <span className="text-gray-700">{profile.email}</span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400" />
              {isEditing ? (
                <input
                  type="tel"
                  value={editedProfile.phone}
                  onChange={(e) =>
                    setEditedProfile({ ...editedProfile, phone: e.target.value })
                  }
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              ) : (
                <span className="text-gray-700">{profile.phone}</span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400" />
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.location}
                  onChange={(e) =>
                    setEditedProfile({ ...editedProfile, location: e.target.value })
                  }
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              ) : (
                <span className="text-gray-700">{profile.location}</span>
              )}
            </div>
            <div className="flex items-center gap-3">
            <Briefcase className="w-5 h-5 text-gray-400" />
            <span className="text-gray-700">{tr('freelancerAccount')}</span>
          </div>
        </div>

          {/* Subscription Information */}
          <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-lg p-6 mb-8 border border-emerald-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                  <h4 className="text-lg font-semibold text-gray-900">{tr('subscriptionStatus')}</h4>
                </div>
                <p className="text-sm text-gray-600">{tr('monthlyPlan')}</p>
              </div>
              <div className={`px-4 py-2 rounded-full text-sm font-semibold ${
                daysRemaining > 7 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
              }`}>
                {daysRemaining > 0 ? tr('active') : tr('expired')}
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span className="text-gray-700">{tr('timeRemaining')}</span>
                </div>
                <span className="font-semibold text-gray-900">{daysRemaining} {tr('daysRemaining')}</span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className={`h-2.5 rounded-full transition-all ${
                    daysRemaining > 7 ? 'bg-green-500' : 'bg-orange-500'
                  }`}
                  style={{ width: `${subscriptionProgress}%` }}
                ></div>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">{tr('expiresOn')}</span>
                <span className="font-medium text-gray-900">
                  {subscriptionEndDate.toLocaleDateString(locale, { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">{tr('about')}</h4>
            {isEditing ? (
              <textarea
                value={editedProfile.bio}
                onChange={(e) =>
                  setEditedProfile({ ...editedProfile, bio: e.target.value })
                }
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
              />
            ) : (
              <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
            )}
          </div>

          {/* Categories */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">{tr('categories')}</h4>
            {isEditing ? (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder={tr('addCategoryPlaceholder')}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const value = newCategory.trim();
                      if (!value || editedProfile.categories.includes(value)) {
                        setNewCategory('');
                        return;
                      }
                      setEditedProfile({
                        ...editedProfile,
                        categories: [...editedProfile.categories, value],
                      });
                      setNewCategory('');
                    }}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    {tr('add')}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {editedProfile.categories.map((category) => (
                    <span
                      key={category}
                      className="flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full font-medium"
                    >
                      {category}
                      <button
                        type="button"
                        onClick={() =>
                          setEditedProfile({
                            ...editedProfile,
                            categories: editedProfile.categories.filter(
                              (item) => item !== category
                            ),
                          })
                        }
                        className="text-emerald-700 hover:text-emerald-900"
                      >
                        x
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {profile.categories.map((category) => (
                  <span
                    key={category}
                    className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full font-medium"
                  >
                    {category}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Skills */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">{tr('skills')}</h4>
            {isEditing ? (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder={tr('addSkillPlaceholder')}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const value = newSkill.trim();
                      if (!value || editedProfile.skills.includes(value)) {
                        setNewSkill('');
                        return;
                      }
                      setEditedProfile({
                        ...editedProfile,
                        skills: [...editedProfile.skills, value],
                      });
                      setNewSkill('');
                    }}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    {tr('add')}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {editedProfile.skills.map((skill) => (
                    <span
                      key={skill}
                      className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() =>
                          setEditedProfile({
                            ...editedProfile,
                            skills: editedProfile.skills.filter((item) => item !== skill),
                          })
                        }
                        className="text-gray-500 hover:text-gray-700"
                      >
                        x
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t">
            <div className="text-center">
              <div className="text-2xl font-semibold text-gray-900">{freelancerStats.portfolioProjects}</div>
              <div className="text-sm text-gray-600 mt-1">{tr('portfolioProjectsLabel')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-gray-900">{averageRating}</div>
              <div className="text-sm text-gray-600 mt-1">{tr('averageRatingLabel')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-gray-900">{freelancerStats.successRate}%</div>
              <div className="text-sm text-gray-600 mt-1">{tr('successRateLabel')}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900">{tr('clientReviews')}</h3>
        </div>
        <div className="p-6 space-y-6">
          {mockReviews.map((review) => (
            <div key={review.id} className="border-b last:border-b-0 pb-6 last:pb-0">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-gray-900">{review.clientName}</h4>
                  <p className="text-sm text-gray-600">{review.projectTitle}</p>
                </div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-700 mb-2">{review.comment}</p>
              <p className="text-xs text-gray-500">{review.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

