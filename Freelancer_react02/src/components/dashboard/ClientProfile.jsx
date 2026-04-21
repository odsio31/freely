import { useEffect, useState } from 'react';
import { useScopedLanguage } from '../../contexts/LanguageContext';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Edit2, Save, MapPin, Mail, Phone, Briefcase, Calendar, Clock } from 'lucide-react';
import { getClientProfileStats, subscribeToDashboardData } from '../../services/dashboardMetricsService';

const CLIENT_PROFILE_I18N = {
  en: {
    myProfile: 'My Profile',
    editProfile: 'Edit Profile',
    cancel: 'Cancel',
    saveChanges: 'Save Changes',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    location: 'Location',
    company: 'Company',
    bio: 'Bio',
    subscription: 'Subscription',
    daysRemaining: 'days remaining',
    stats: 'Profile Stats',
    projects: 'Projects',
    memberSince: 'Member since',
  },
  fr: {
    myProfile: 'Mon profil',
    editProfile: 'Modifier le profil',
    cancel: 'Annuler',
    saveChanges: 'Enregistrer',
    name: 'Nom',
    email: 'Email',
    phone: 'Téléphone',
    location: 'Localisation',
    company: 'Entreprise',
    bio: 'Bio',
    subscription: 'Abonnement',
    daysRemaining: 'jours restants',
    stats: 'Statistiques du profil',
    projects: 'Projets',
    memberSince: 'Membre depuis',
  },
  ar: {
    myProfile: 'ملفي الشخصي',
    editProfile: 'تعديل الملف',
    cancel: 'إلغاء',
    saveChanges: 'حفظ التغييرات',
    name: 'الاسم',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    location: 'الموقع',
    company: 'الشركة',
    bio: 'نبذة',
    subscription: 'الاشتراك',
    daysRemaining: 'يوم متبق',
    stats: 'إحصائيات الملف',
    projects: 'المشاريع',
    memberSince: 'عضو منذ',
  },
};

Object.assign(CLIENT_PROFILE_I18N.en, {
  fullName: 'Full Name',
  clientAccount: 'Client Account',
  subscriptionStatus: 'Subscription Status',
  monthlyPlan: 'Monthly Plan - 1000 DZ/month',
  active: 'Active',
  expired: 'Expired',
  timeRemaining: 'Time Remaining',
  expiresOn: 'Expires on',
  about: 'About',
  projectsPosted: 'Projects Posted',
  budgetCommitted: 'Budget Committed',
});

Object.assign(CLIENT_PROFILE_I18N.fr, {
  fullName: 'Nom complet',
  clientAccount: 'Compte client',
  subscriptionStatus: 'Statut de l abonnement',
  monthlyPlan: 'Forfait mensuel - 1000 DZ/mois',
  active: 'Actif',
  expired: 'Expire',
  timeRemaining: 'Temps restant',
  expiresOn: 'Expire le',
  about: 'A propos',
  projectsPosted: 'Projets publies',
  budgetCommitted: 'Budget engage',
});

Object.assign(CLIENT_PROFILE_I18N.ar, {
  fullName: 'الاسم الكامل',
  clientAccount: 'حساب عميل',
  subscriptionStatus: 'حالة الاشتراك',
  monthlyPlan: 'خطة شهرية - 1000 دز/شهر',
  active: 'نشط',
  expired: 'منتهي',
  timeRemaining: 'الوقت المتبقي',
  expiresOn: 'ينتهي في',
  about: 'نبذة',
  projectsPosted: 'المشاريع المنشورة',
  budgetCommitted: 'الميزانية الملتزم بها',
});

export function ClientProfile() {
  const { language } = useScopedLanguage('client');
  const tr = (key) => CLIENT_PROFILE_I18N[language]?.[key] || CLIENT_PROFILE_I18N.en[key] || key;
  const locale = language === 'fr' ? 'fr-FR' : language === 'ar' ? 'ar-DZ' : 'en-US';
  const [isEditing, setIsEditing] = useState(false);
  const [clientStats, setClientStats] = useState(() => getClientProfileStats());
  
  // Calculate subscription days remaining
  const subscriptionEndDate = new Date('2026-03-25'); // Example end date
  const today = new Date();
  const daysRemaining = Math.ceil((subscriptionEndDate - today) / (1000 * 60 * 60 * 24));
  const subscriptionProgress = Math.max(0, Math.min(100, (daysRemaining / 30) * 100));

  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    company: 'Tech Innovations Inc.',
    bio: 'Experienced project manager looking to collaborate with talented freelancers on innovative web and mobile applications. Passionate about creating user-friendly digital solutions.',
    avatar: 'https://images.unsplash.com/photo-1758876204244-930299843f07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlcnNvbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzcxNTc3OTAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  });

  const [editedProfile, setEditedProfile] = useState(profile);

  useEffect(() => {
    const refreshStats = () => {
      setClientStats(getClientProfileStats());
    };

    refreshStats();
    const unsubscribe = subscribeToDashboardData(refreshStats);
    return unsubscribe;
  }, []);

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm">
      {/* Header */}
      <div className="px-6 py-4 border-b flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">{tr('myProfile')}</h2>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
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
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              {tr('saveChanges')}
            </button>
          </div>
        )}
      </div>

      {/* Profile Content */}
      <div className="p-6">
        {/* Avatar and Basic Info */}
        <div className="flex items-start gap-6 mb-8">
          <div className="relative">
            <ImageWithFallback
              src={profile.avatar}
              alt={profile.name}
              className="w-24 h-24 rounded-full object-cover"
            />
            {isEditing && (
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Edit2 className="w-4 h-4" />
              </button>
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company
                  </label>
                  <input
                    type="text"
                    value={editedProfile.company}
                    onChange={(e) =>
                      setEditedProfile({ ...editedProfile, company: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-2xl font-semibold text-gray-900">{profile.name}</h3>
                <p className="text-gray-600 mt-1">{profile.company}</p>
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
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            ) : (
              <span className="text-gray-700">{profile.location}</span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Briefcase className="w-5 h-5 text-gray-400" />
            <span className="text-gray-700">{tr('clientAccount')}</span>
          </div>
        </div>

        {/* Subscription Information */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 mb-8 border border-blue-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-blue-600" />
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
                  <Clock className="w-4 h-4 text-blue-600" />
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
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-3">{tr('about')}</h4>
          {isEditing ? (
            <textarea
              value={editedProfile.bio}
              onChange={(e) =>
                setEditedProfile({ ...editedProfile, bio: e.target.value })
              }
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          ) : (
            <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t">
          <div className="text-center">
            <div className="text-2xl font-semibold text-gray-900">{clientStats.projectsPosted}</div>
            <div className="text-sm text-gray-600 mt-1">{tr('projectsPosted')}</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold text-gray-900">{clientStats.budgetCommittedLabel}</div>
            <div className="text-sm text-gray-600 mt-1">{tr('budgetCommitted')}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
