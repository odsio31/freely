import { useState } from 'react';
import { Save, Wallet, Package, Percent, Check } from 'lucide-react';
import { useScopedLanguage } from '../../contexts/LanguageContext';

const PLATFORM_SETTINGS_I18N = {
  en: {
    platformCommission: 'Platform Commission',
    commissionPercentage: 'Commission Percentage',
    commissionHelp: 'This percentage will be deducted from each transaction as platform fee.',
    exampleCalculation: 'Example calculation:',
    projectCost: 'Project cost:',
    platformCommissionLabel: 'Platform commission',
    freelancerReceives: 'Freelancer receives:',
    saveCommissionRate: 'Save Commission Rate',
    subscriptionPlans: 'Subscription Plans',
    inactive: 'Inactive',
    free: 'Free',
    perMonth: '/month',
    edit: 'Edit',
    deactivate: 'Deactivate',
    activate: 'Activate',
    financialReports: 'Financial Reports',
    totalRevenueAllTime: 'Total Revenue (All Time)',
    thisMonth: 'This Month',
    subscriptionRevenue: 'Subscription Revenue',
    avgCommissionPerTransaction: 'Avg. Commission per Transaction',
    downloadFullReport: 'Download Full Report',
    editPlan: 'Edit',
    planName: 'Plan Name',
    pricePerMonth: 'Price (DZD/month)',
    features: 'Features',
    remove: 'Remove',
    addFeature: 'Add Feature',
    cancel: 'Cancel',
    saveChanges: 'Save Changes',
    commissionUpdated: 'Commission rate updated to {rate}%',
    basic: 'Basic',
    premium: 'Premium',
    enterprise: 'Enterprise',
    feature_post3: 'Post up to 3 projects per month',
    feature_basicFilters: 'Basic search filters',
    feature_emailSupport: 'Email support',
    feature_standardVisibility: 'Standard profile visibility',
    feature_unlimitedProjects: 'Unlimited projects',
    feature_advancedFilters: 'Advanced search filters',
    feature_prioritySupport: 'Priority support',
    feature_featuredProfile: 'Featured profile listing',
    feature_analyticsDashboard: 'Analytics dashboard',
    feature_verifiedBadge: 'Verified badge',
    feature_everythingPremium: 'Everything in Premium',
    feature_accountManager: 'Dedicated account manager',
    feature_customIntegrations: 'Custom integrations',
    feature_apiAccess: 'API access',
    feature_teamTools: 'Team collaboration tools',
    feature_whiteLabel: 'White-label options',
    newFeature: 'New feature',
  },
  fr: {
    platformCommission: 'Commission de la plateforme',
    commissionPercentage: 'Pourcentage de commission',
    commissionHelp: 'Ce pourcentage sera deduit de chaque transaction comme frais de plateforme.',
    exampleCalculation: 'Exemple de calcul :',
    projectCost: 'Cout du projet :',
    platformCommissionLabel: 'Commission de la plateforme',
    freelancerReceives: 'Le freelance recoit :',
    saveCommissionRate: 'Enregistrer la commission',
    subscriptionPlans: 'Formules d abonnement',
    inactive: 'Inactif',
    free: 'Gratuit',
    perMonth: '/mois',
    edit: 'Modifier',
    deactivate: 'Desactiver',
    activate: 'Activer',
    financialReports: 'Rapports financiers',
    totalRevenueAllTime: 'Revenu total (depuis le debut)',
    thisMonth: 'Ce mois-ci',
    subscriptionRevenue: 'Revenu des abonnements',
    avgCommissionPerTransaction: 'Commission moyenne par transaction',
    downloadFullReport: 'Telecharger le rapport complet',
    editPlan: 'Modifier',
    planName: 'Nom de la formule',
    pricePerMonth: 'Prix (DZD/mois)',
    features: 'Fonctionnalites',
    remove: 'Supprimer',
    addFeature: 'Ajouter une fonctionnalite',
    cancel: 'Annuler',
    saveChanges: 'Enregistrer',
    commissionUpdated: 'Le taux de commission a ete mis a jour a {rate}%',
    basic: 'Basique',
    premium: 'Premium',
    enterprise: 'Entreprise',
    feature_post3: 'Publier jusqu a 3 projets par mois',
    feature_basicFilters: 'Filtres de recherche de base',
    feature_emailSupport: 'Support par email',
    feature_standardVisibility: 'Visibilite standard du profil',
    feature_unlimitedProjects: 'Projets illimites',
    feature_advancedFilters: 'Filtres de recherche avances',
    feature_prioritySupport: 'Support prioritaire',
    feature_featuredProfile: 'Profil mis en avant',
    feature_analyticsDashboard: 'Tableau d analyse',
    feature_verifiedBadge: 'Badge verifie',
    feature_everythingPremium: 'Tout ce qui est inclus dans Premium',
    feature_accountManager: 'Gestionnaire de compte dedie',
    feature_customIntegrations: 'Integrations personnalisees',
    feature_apiAccess: 'Acces API',
    feature_teamTools: 'Outils de collaboration d equipe',
    feature_whiteLabel: 'Options en marque blanche',
    newFeature: 'Nouvelle fonctionnalite',
  },
  ar: {
    platformCommission: 'عمولة المنصة',
    commissionPercentage: 'نسبة العمولة',
    commissionHelp: 'سيتم خصم هذه النسبة من كل معاملة كرسوم للمنصة.',
    exampleCalculation: 'مثال على الحساب:',
    projectCost: 'تكلفة المشروع:',
    platformCommissionLabel: 'عمولة المنصة',
    freelancerReceives: 'ما يستلمه المستقل:',
    saveCommissionRate: 'حفظ نسبة العمولة',
    subscriptionPlans: 'خطط الاشتراك',
    inactive: 'غير نشط',
    free: 'مجاني',
    perMonth: '/شهريا',
    edit: 'تعديل',
    deactivate: 'إلغاء التفعيل',
    activate: 'تفعيل',
    financialReports: 'التقارير المالية',
    totalRevenueAllTime: 'إجمالي الإيرادات',
    thisMonth: 'هذا الشهر',
    subscriptionRevenue: 'إيرادات الاشتراكات',
    avgCommissionPerTransaction: 'متوسط العمولة لكل معاملة',
    downloadFullReport: 'تنزيل التقرير الكامل',
    editPlan: 'تعديل',
    planName: 'اسم الخطة',
    pricePerMonth: 'السعر (دج/شهريا)',
    features: 'المزايا',
    remove: 'حذف',
    addFeature: 'إضافة ميزة',
    cancel: 'إلغاء',
    saveChanges: 'حفظ التغييرات',
    commissionUpdated: 'تم تحديث نسبة العمولة إلى {rate}%',
    basic: 'أساسي',
    premium: 'بريميوم',
    enterprise: 'مؤسسات',
    feature_post3: 'نشر حتى 3 مشاريع شهريا',
    feature_basicFilters: 'فلاتر بحث أساسية',
    feature_emailSupport: 'دعم عبر البريد الإلكتروني',
    feature_standardVisibility: 'ظهور قياسي للملف الشخصي',
    feature_unlimitedProjects: 'مشاريع غير محدودة',
    feature_advancedFilters: 'فلاتر بحث متقدمة',
    feature_prioritySupport: 'دعم ذو أولوية',
    feature_featuredProfile: 'إبراز الملف الشخصي',
    feature_analyticsDashboard: 'لوحة تحليلات',
    feature_verifiedBadge: 'شارة موثقة',
    feature_everythingPremium: 'كل ما في بريميوم',
    feature_accountManager: 'مدير حساب مخصص',
    feature_customIntegrations: 'تكاملات مخصصة',
    feature_apiAccess: 'وصول إلى واجهة API',
    feature_teamTools: 'أدوات تعاون الفريق',
    feature_whiteLabel: 'خيارات العلامة البيضاء',
    newFeature: 'ميزة جديدة',
  },
};

const initialPlans = [
  {
    id: 1,
    nameKey: 'basic',
    price: 0,
    featureKeys: ['feature_post3', 'feature_basicFilters', 'feature_emailSupport', 'feature_standardVisibility'],
    isActive: true,
  },
  {
    id: 2,
    nameKey: 'premium',
    price: 49900,
    featureKeys: [
      'feature_unlimitedProjects',
      'feature_advancedFilters',
      'feature_prioritySupport',
      'feature_featuredProfile',
      'feature_analyticsDashboard',
      'feature_verifiedBadge',
    ],
    isActive: true,
  },
  {
    id: 3,
    nameKey: 'enterprise',
    price: 149900,
    featureKeys: [
      'feature_everythingPremium',
      'feature_accountManager',
      'feature_customIntegrations',
      'feature_apiAccess',
      'feature_teamTools',
      'feature_whiteLabel',
    ],
    isActive: true,
  },
];

export function PlatformSettings() {
  const { language } = useScopedLanguage('admin');
  const tr = (key) => PLATFORM_SETTINGS_I18N[language]?.[key] || PLATFORM_SETTINGS_I18N.en[key] || key;
  const locale = language === 'fr' ? 'fr-DZ' : language === 'ar' ? 'ar-DZ' : 'en-US';
  const [commissionRate, setCommissionRate] = useState(15);
  const [plans, setPlans] = useState(initialPlans);
  const [editingPlan, setEditingPlan] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  const formatCurrency = (value) =>
    `${new Intl.NumberFormat(locale, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Number(value) || 0)} DZD`;

  const getPlanName = (plan) => plan.customName || tr(plan.nameKey);
  const getPlanFeatures = (plan) => plan.customFeatures || plan.featureKeys.map((featureKey) => tr(featureKey));

  const handleSaveCommission = () => {
    alert(tr('commissionUpdated').replace('{rate}', commissionRate));
  };

  const handleTogglePlan = (planId) => {
    setPlans(plans.map((plan) => (plan.id === planId ? { ...plan, isActive: !plan.isActive } : plan)));
  };

  const handleEditPlan = (plan) => {
    setEditingPlan({
      ...plan,
      editableName: getPlanName(plan),
      editableFeatures: [...getPlanFeatures(plan)],
    });
    setShowEditModal(true);
  };

  const handleSavePlan = () => {
    if (!editingPlan) {
      return;
    }

    setPlans(
      plans.map((plan) =>
        plan.id === editingPlan.id
          ? {
              ...plan,
              price: editingPlan.price,
              customName: editingPlan.editableName,
              customFeatures: editingPlan.editableFeatures,
            }
          : plan
      )
    );
    setShowEditModal(false);
    setEditingPlan(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
            <Percent className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">{tr('platformCommission')}</h2>
        </div>

        <div className="max-w-md space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{tr('commissionPercentage')}</label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0"
                max="30"
                step="0.5"
                value={commissionRate}
                onChange={(event) => setCommissionRate(Number(event.target.value))}
                className="flex-1"
              />
              <div className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center font-semibold text-gray-900">
                {commissionRate}%
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">{tr('commissionHelp')}</p>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700 mb-2">{tr('exampleCalculation')}</p>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">{tr('projectCost')}</span>
                <span className="font-medium">{formatCurrency(100000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">
                  {tr('platformCommissionLabel')} ({commissionRate}%):
                </span>
                <span className="font-medium text-green-600">{formatCurrency(100000 * (commissionRate / 100))}</span>
              </div>
              <div className="flex justify-between pt-2 border-t">
                <span className="text-gray-600">{tr('freelancerReceives')}</span>
                <span className="font-semibold">{formatCurrency(100000 * (1 - commissionRate / 100))}</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleSaveCommission}
            className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <Save className="w-4 h-4" />
            {tr('saveCommissionRate')}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Package className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">{tr('subscriptionPlans')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`border-2 rounded-lg p-6 relative ${
                plan.isActive ? 'border-red-200' : 'border-gray-200 opacity-60'
              }`}
            >
              {!plan.isActive && (
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">{tr('inactive')}</span>
                </div>
              )}

              <h3 className="text-xl font-semibold text-gray-900 mb-2">{getPlanName(plan)}</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-900">
                  {plan.price === 0 ? tr('free') : formatCurrency(plan.price)}
                </span>
                {plan.price > 0 && <span className="text-gray-600 ml-2">{tr('perMonth')}</span>}
              </div>

              <ul className="space-y-2 mb-6">
                {getPlanFeatures(plan).map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEditPlan(plan)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  {tr('edit')}
                </button>
                <button
                  onClick={() => handleTogglePlan(plan.id)}
                  className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                    plan.isActive ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {plan.isActive ? tr('deactivate') : tr('activate')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">{tr('financialReports')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">{tr('totalRevenueAllTime')}</p>
            <p className="text-2xl font-semibold text-gray-900">{formatCurrency(45234500)}</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">{tr('thisMonth')}</p>
            <p className="text-2xl font-semibold text-gray-900">{formatCurrency(3456780)}</p>
          </div>
          <div className="p-4 bg-emerald-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">{tr('subscriptionRevenue')}</p>
            <p className="text-2xl font-semibold text-gray-900">{formatCurrency(1234500)}</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">{tr('avgCommissionPerTransaction')}</p>
            <p className="text-2xl font-semibold text-gray-900">{formatCurrency(67500)}</p>
          </div>
        </div>

        <div className="mt-6">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            {tr('downloadFullReport')}
          </button>
        </div>
      </div>

      {showEditModal && editingPlan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h3 className="text-xl font-semibold text-gray-900">
                {tr('editPlan')} {editingPlan.editableName}
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{tr('planName')}</label>
                <input
                  type="text"
                  value={editingPlan.editableName}
                  onChange={(event) => setEditingPlan({ ...editingPlan, editableName: event.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{tr('pricePerMonth')}</label>
                <input
                  type="number"
                  value={editingPlan.price}
                  onChange={(event) => setEditingPlan({ ...editingPlan, price: Number(event.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{tr('features')}</label>
                <div className="space-y-2">
                  {editingPlan.editableFeatures.map((feature, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={feature}
                        onChange={(event) => {
                          const nextFeatures = [...editingPlan.editableFeatures];
                          nextFeatures[index] = event.target.value;
                          setEditingPlan({ ...editingPlan, editableFeatures: nextFeatures });
                        }}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      />
                      <button
                        onClick={() => {
                          const nextFeatures = editingPlan.editableFeatures.filter((_, featureIndex) => featureIndex !== index);
                          setEditingPlan({ ...editingPlan, editableFeatures: nextFeatures });
                        }}
                        className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        {tr('remove')}
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() =>
                      setEditingPlan({
                        ...editingPlan,
                        editableFeatures: [...editingPlan.editableFeatures, tr('newFeature')],
                      })
                    }
                    className="text-sm text-red-600 hover:text-red-700"
                  >
                    + {tr('addFeature')}
                  </button>
                </div>
              </div>
            </div>
            <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingPlan(null);
                }}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {tr('cancel')}
              </button>
              <button
                onClick={handleSavePlan}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                {tr('saveChanges')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
