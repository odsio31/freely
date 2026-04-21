import { useMemo, useState } from 'react';
import { Search, Eye, Trash2, CheckCircle } from 'lucide-react';
import { useScopedLanguage } from '../../contexts/LanguageContext';

const PROJECT_MANAGEMENT_I18N = {
  en: {
    projectManagement: 'Project Management',
    searchPlaceholder: 'Search projects...',
    allCategories: 'All Categories',
    allStatus: 'All Status',
    totalProjects: 'Total Projects',
    openProjects: 'Open Projects',
    pendingApproval: 'Pending Approval',
    completed: 'Completed',
    project: 'Project',
    client: 'Client',
    category: 'Category',
    budget: 'Budget',
    proposals: 'Proposals',
    postedDate: 'Posted Date',
    status: 'Status',
    actions: 'Actions',
    viewDetails: 'View Details',
    approve: 'Approve',
    remove: 'Remove',
    noProjects: 'No projects found matching your criteria.',
    projectDetails: 'Project Details',
    title: 'Title',
    description: 'Description',
    budgetRange: 'Budget Range',
    proposalsReceived: 'Proposals Received',
    close: 'Close',
    approveProject: 'Approve Project',
    removeProject: 'Remove Project',
    confirmRemoveProject: 'Are you sure you want to remove this project? This action cannot be undone.',
    open: 'Open',
    inProgress: 'In Progress',
    pendingApprovalStatus: 'Pending Approval',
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
    projectManagement: 'Gestion des projets',
    searchPlaceholder: 'Rechercher des projets...',
    allCategories: 'Toutes les categories',
    allStatus: 'Tous les statuts',
    totalProjects: 'Projets totaux',
    openProjects: 'Projets ouverts',
    pendingApproval: 'En attente d approbation',
    completed: 'Termines',
    project: 'Projet',
    client: 'Client',
    category: 'Categorie',
    budget: 'Budget',
    proposals: 'Propositions',
    postedDate: 'Date de publication',
    status: 'Statut',
    actions: 'Actions',
    viewDetails: 'Voir les details',
    approve: 'Approuver',
    remove: 'Supprimer',
    noProjects: 'Aucun projet ne correspond aux criteres.',
    projectDetails: 'Details du projet',
    title: 'Titre',
    description: 'Description',
    budgetRange: 'Fourchette de budget',
    proposalsReceived: 'Propositions recues',
    close: 'Fermer',
    approveProject: 'Approuver le projet',
    removeProject: 'Supprimer le projet',
    confirmRemoveProject: 'Voulez-vous vraiment supprimer ce projet ? Cette action est definitive.',
    open: 'Ouvert',
    inProgress: 'En cours',
    pendingApprovalStatus: 'En attente d approbation',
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
    projectManagement: 'إدارة المشاريع',
    searchPlaceholder: 'ابحث عن المشاريع...',
    allCategories: 'كل الفئات',
    allStatus: 'كل الحالات',
    totalProjects: 'إجمالي المشاريع',
    openProjects: 'المشاريع المفتوحة',
    pendingApproval: 'بانتظار الموافقة',
    completed: 'مكتملة',
    project: 'المشروع',
    client: 'العميل',
    category: 'الفئة',
    budget: 'الميزانية',
    proposals: 'العروض',
    postedDate: 'تاريخ النشر',
    status: 'الحالة',
    actions: 'الإجراءات',
    viewDetails: 'عرض التفاصيل',
    approve: 'موافقة',
    remove: 'حذف',
    noProjects: 'لا توجد مشاريع مطابقة للمعايير.',
    projectDetails: 'تفاصيل المشروع',
    title: 'العنوان',
    description: 'الوصف',
    budgetRange: 'نطاق الميزانية',
    proposalsReceived: 'العروض المستلمة',
    close: 'إغلاق',
    approveProject: 'اعتماد المشروع',
    removeProject: 'حذف المشروع',
    confirmRemoveProject: 'هل تريد حذف هذا المشروع؟ لا يمكن التراجع عن هذا الإجراء.',
    open: 'مفتوح',
    inProgress: 'قيد التنفيذ',
    pendingApprovalStatus: 'بانتظار الموافقة',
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

const mockProjects = [
  {
    id: 1,
    title: 'E-commerce Website Development',
    description: 'Looking for an experienced developer to build a modern e-commerce platform...',
    client: 'John Doe',
    category: 'Web Development',
    budget: { min: 500000, max: 800000 },
    status: 'Open',
    postedDate: '2026-02-15',
    proposalsCount: 12,
  },
  {
    id: 2,
    title: 'Mobile App UI/UX Design',
    description: 'Need a creative designer to create modern and intuitive UI/UX...',
    client: 'Jane Smith',
    category: 'UI/UX Design',
    budget: { min: 250000, max: 350000 },
    status: 'In Progress',
    postedDate: '2026-02-18',
    proposalsCount: 8,
  },
  {
    id: 3,
    title: 'Product Demo Video Editing',
    description: 'Looking for a skilled video editor to create a professional product demo...',
    client: 'Tech Startup Inc.',
    category: 'Video Editing',
    budget: { min: 150000, max: 200000 },
    status: 'Open',
    postedDate: '2026-02-20',
    proposalsCount: 15,
  },
  {
    id: 4,
    title: 'Inappropriate Project Content',
    description: 'This project contains inappropriate content and should be reviewed...',
    client: 'Suspicious User',
    category: 'Writing',
    budget: { min: 50000, max: 100000 },
    status: 'Pending Approval',
    postedDate: '2026-02-22',
    proposalsCount: 0,
  },
  {
    id: 5,
    title: 'Company Logo and Branding',
    description: 'Need a creative logo designer to create a unique and memorable logo...',
    client: 'StartUp Ventures',
    category: 'Logo Design',
    budget: { min: 100000, max: 150000 },
    status: 'Open',
    postedDate: '2026-02-21',
    proposalsCount: 20,
  },
  {
    id: 6,
    title: 'Mobile App Development - iOS & Android',
    description: 'Building a social networking mobile application...',
    client: 'Social Media Co.',
    category: 'App Development',
    budget: { min: 600000, max: 900000 },
    status: 'Completed',
    postedDate: '2026-02-19',
    proposalsCount: 18,
  },
];

const ALL_VALUE = 'all';

export function ProjectManagement() {
  const { language } = useScopedLanguage('admin');
  const tr = (key) => PROJECT_MANAGEMENT_I18N[language]?.[key] || PROJECT_MANAGEMENT_I18N.en[key] || key;
  const locale = language === 'fr' ? 'fr-DZ' : language === 'ar' ? 'ar-DZ' : 'en-US';
  const [projects, setProjects] = useState(mockProjects);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(ALL_VALUE);
  const [statusFilter, setStatusFilter] = useState(ALL_VALUE);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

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

  const translateStatus = (status) => {
    const statusMap = {
      Open: tr('open'),
      'In Progress': tr('inProgress'),
      Completed: tr('completed'),
      'Pending Approval': tr('pendingApprovalStatus'),
    };

    return statusMap[status] || status;
  };

  const formatDate = (value) => {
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

  const filteredProjects = projects.filter((project) => {
    const searchText = searchQuery.toLowerCase();
    const matchesSearch =
      searchText === '' ||
      project.title.toLowerCase().includes(searchText) ||
      project.client.toLowerCase().includes(searchText) ||
      project.description.toLowerCase().includes(searchText) ||
      translateCategory(project.category).toLowerCase().includes(searchText);
    const matchesCategory = categoryFilter === ALL_VALUE || project.category === categoryFilter;
    const matchesStatus = statusFilter === ALL_VALUE || project.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleApproveProject = (projectId) => {
    setProjects(projects.map((project) => (project.id === projectId ? { ...project, status: 'Open' } : project)));
  };

  const handleRemoveProject = (projectId) => {
    if (confirm(tr('confirmRemoveProject'))) {
      setProjects(projects.filter((project) => project.id !== projectId));
    }
  };

  const categories = useMemo(() => [...new Set(projects.map((project) => project.category))], [projects]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">{tr('projectManagement')}</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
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
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value={ALL_VALUE}>{tr('allCategories')}</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {translateCategory(category)}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value={ALL_VALUE}>{tr('allStatus')}</option>
            <option value="Open">{tr('open')}</option>
            <option value="In Progress">{tr('inProgress')}</option>
            <option value="Completed">{tr('completed')}</option>
            <option value="Pending Approval">{tr('pendingApprovalStatus')}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">{tr('totalProjects')}</p>
          <p className="text-2xl font-semibold text-gray-900">{projects.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">{tr('openProjects')}</p>
          <p className="text-2xl font-semibold text-green-600">{projects.filter((project) => project.status === 'Open').length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">{tr('pendingApproval')}</p>
          <p className="text-2xl font-semibold text-yellow-600">
            {projects.filter((project) => project.status === 'Pending Approval').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">{tr('completed')}</p>
          <p className="text-2xl font-semibold text-blue-600">{projects.filter((project) => project.status === 'Completed').length}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('project')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('client')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('category')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('budget')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('proposals')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('postedDate')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('status')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{tr('actions')}</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProjects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="max-w-xs">
                      <p className="text-sm font-medium text-gray-900 truncate">{project.title}</p>
                      <p className="text-sm text-gray-500 truncate">{project.description}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{project.client}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs">
                      {translateCategory(project.category)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {project.budget.min.toLocaleString(locale)} - {project.budget.max.toLocaleString(locale)} DZD
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{project.proposalsCount}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{formatDate(project.postedDate)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        project.status === 'Open'
                          ? 'bg-green-100 text-green-800'
                          : project.status === 'In Progress'
                          ? 'bg-blue-100 text-blue-800'
                          : project.status === 'Completed'
                          ? 'bg-gray-100 text-gray-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {translateStatus(project.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSelectedProject(project);
                          setShowDetailsModal(true);
                        }}
                        className="text-blue-600 hover:text-blue-700"
                        title={tr('viewDetails')}
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      {project.status === 'Pending Approval' && (
                        <button
                          onClick={() => handleApproveProject(project.id)}
                          className="text-green-600 hover:text-green-700"
                          title={tr('approve')}
                        >
                          <CheckCircle className="w-5 h-5" />
                        </button>
                      )}
                      <button
                        onClick={() => handleRemoveProject(project.id)}
                        className="text-red-600 hover:text-red-700"
                        title={tr('remove')}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProjects.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-gray-500">{tr('noProjects')}</p>
          </div>
        )}
      </div>

      {showDetailsModal && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h3 className="text-xl font-semibold text-gray-900">{tr('projectDetails')}</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{tr('title')}</label>
                <p className="text-gray-900">{selectedProject.title}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{tr('description')}</label>
                <p className="text-gray-700">{selectedProject.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{tr('client')}</label>
                  <p className="text-gray-900">{selectedProject.client}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{tr('category')}</label>
                  <p className="text-gray-900">{translateCategory(selectedProject.category)}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{tr('budgetRange')}</label>
                  <p className="text-gray-900">
                    {selectedProject.budget.min.toLocaleString(locale)} - {selectedProject.budget.max.toLocaleString(locale)} DZD
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{tr('postedDate')}</label>
                  <p className="text-gray-900">{formatDate(selectedProject.postedDate)}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{tr('status')}</label>
                  <span
                    className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      selectedProject.status === 'Open'
                        ? 'bg-green-100 text-green-800'
                        : selectedProject.status === 'In Progress'
                        ? 'bg-blue-100 text-blue-800'
                        : selectedProject.status === 'Completed'
                        ? 'bg-gray-100 text-gray-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {translateStatus(selectedProject.status)}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{tr('proposalsReceived')}</label>
                  <p className="text-gray-900">{selectedProject.proposalsCount}</p>
                </div>
              </div>
            </div>
            <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
              <button
                onClick={() => setShowDetailsModal(false)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {tr('close')}
              </button>
              {selectedProject.status === 'Pending Approval' && (
                <button
                  onClick={() => {
                    handleApproveProject(selectedProject.id);
                    setShowDetailsModal(false);
                  }}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  {tr('approveProject')}
                </button>
              )}
              <button
                onClick={() => {
                  handleRemoveProject(selectedProject.id);
                  setShowDetailsModal(false);
                }}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                {tr('removeProject')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
