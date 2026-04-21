import { useEffect, useRef, useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Plus, X, Image as ImageIcon, Edit2, Trash2, CalendarDays, Building2, FolderKanban, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { useScopedLanguage } from '../../contexts/LanguageContext';

const PORTFOLIO_PROJECTS_KEY = 'freelancer-portfolio-projects-v1';
const PORTFOLIO_UPDATE_EVENT = 'freelancer-portfolio-updated';

const mockPortfolioProjects = [
  {
    id: 1,
    title: 'E-commerce Platform Redesign',
    description: 'Complete redesign and development of a modern e-commerce platform with payment integration, inventory management, and admin dashboard.',
    category: 'Web Development',
    client: 'TechStore Inc.',
    completionDate: '2026-02-01',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1694599048261-a1de00f0117e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc3MTY1OTI0OXww&ixlib=rb-4.1.0&q=80&w=1080',
        caption: 'Homepage design',
      },
      {
        url: 'https://images.unsplash.com/photo-1583932692875-a42450d50acf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBwb3J0Zm9saW8lMjBwcm9qZWN0fGVufDF8fHx8MTc3MTc0MjM1NXww&ixlib=rb-4.1.0&q=80&w=1080',
        caption: 'Product page',
      },
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
  },
  {
    id: 2,
    title: 'Mobile Fitness App',
    description: 'iOS and Android fitness tracking application with workout plans, nutrition tracking, and social features.',
    category: 'App Development',
    client: 'FitLife Co.',
    completionDate: '2026-01-15',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzcxNzIzNDg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
        caption: 'App interface',
      },
    ],
    technologies: ['React Native', 'Firebase', 'Redux'],
  },
  {
    id: 3,
    title: 'Brand Identity & Logo Design',
    description: 'Complete brand identity design including logo, color palette, typography, and brand guidelines for a startup company.',
    category: 'Graphic Design',
    client: 'StartUp Ventures',
    completionDate: '2025-12-20',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1640975972263-1f73398e943b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZGluZyUyMGxvZ28lMjBkZXNpZ258ZW58MXx8fHwxNzcxNjg4NzA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
        caption: 'Logo design',
      },
    ],
    technologies: ['Adobe Illustrator', 'Figma'],
  },
];

const technologyOptions = [
  'React',
  'Node.js',
  'TypeScript',
  'JavaScript',
  'Next.js',
  'Vue.js',
  'React Native',
  'Firebase',
  'MongoDB',
  'MySQL',
  'PostgreSQL',
  'Figma',
  'Adobe Illustrator',
  'Adobe XD',
  'Stripe',
  'Redux',
  'Tailwind CSS',
  'PHP',
];

const portfolioCategoryLabels = {
  'Web Development': {
    en: 'Web Development',
    fr: 'Developpement web',
    ar: 'تطوير الويب',
  },
  'App Development': {
    en: 'App Development',
    fr: 'Developpement d applications',
    ar: 'تطوير التطبيقات',
  },
  'Graphic Design': {
    en: 'Graphic Design',
    fr: 'Design graphique',
    ar: 'التصميم الجرافيكي',
  },
  'Video Editing': {
    en: 'Video Editing',
    fr: 'Montage video',
    ar: 'مونتاج الفيديو',
  },
  'Logo Design': {
    en: 'Logo Design',
    fr: 'Creation de logo',
    ar: 'تصميم الشعارات',
  },
  'UI/UX Design': {
    en: 'UI/UX Design',
    fr: 'Design UI/UX',
    ar: 'تصميم واجهات وتجربة المستخدم',
  },
  Writing: {
    en: 'Writing',
    fr: 'Redaction',
    ar: 'الكتابة',
  },
  Photoshop: {
    en: 'Photoshop',
    fr: 'Photoshop',
    ar: 'فوتوشوب',
  },
};

const portfolioCategoryOptions = Object.keys(portfolioCategoryLabels);

const PORTFOLIO_I18N = {
  en: {
    showcase: 'Freelancer Showcase',
    myPortfolio: 'My Portfolio',
    portfolioDesc: 'Present polished case studies, highlight business impact, and show clients the quality of your delivery.',
    projects: 'projects',
    assets: 'assets',
    categories: 'categories',
    addProject: 'Add Project',
    asset: 'asset',
    image: 'image',
    images: 'images',
    confidentialClient: 'Confidential Client',
    exploreImages: 'Explore images',
    noPortfolioProjects: 'No portfolio projects yet.',
    addFirstProject: 'Add Your First Project',
    imageOf: 'Image {current} of {total}',
    closeViewer: 'Close viewer',
    previousImage: 'Previous image',
    nextImage: 'Next image',
    addProjectTitle: 'Add Portfolio Project',
    editProjectTitle: 'Edit Portfolio Project',
    projectTitle: 'Project Title',
    projectTitlePlaceholder: 'e.g., E-commerce Website Redesign',
    description: 'Description',
    descriptionPlaceholder: 'Describe the project and your role...',
    category: 'Category',
    clientName: 'Client Name',
    clientPlaceholder: 'Client or company name',
    completionDate: 'Completion Date',
    technologies: 'Technologies/Tools * (Choose at least one)',
    addCustomTechnology: 'Add custom technology',
    chooseTechnology: 'Please choose at least one technology.',
    projectImages: 'Project Images * (Min 1, Max 5 images)',
    clickToUpload: 'Click to upload images ({count}/5)',
    uploadHint: 'PNG, JPG up to 10MB | Min 1, Max 5',
    cancel: 'Cancel',
    updateProject: 'Update Project',
    add: 'Add',
    confirmDeleteProject: 'Are you sure you want to delete this project?',
  },
  fr: {
    showcase: 'Vitrine freelance',
    myPortfolio: 'Mon portfolio',
    portfolioDesc: 'Presentez des etudes de cas soignees, montrez l impact metier et la qualite de votre execution.',
    projects: 'projets',
    assets: 'elements',
    categories: 'categories',
    addProject: 'Ajouter un projet',
    asset: 'element',
    image: 'image',
    images: 'images',
    confidentialClient: 'Client confidentiel',
    exploreImages: 'Explorer les images',
    noPortfolioProjects: 'Aucun projet dans le portfolio pour le moment.',
    addFirstProject: 'Ajouter votre premier projet',
    imageOf: 'Image {current} sur {total}',
    closeViewer: 'Fermer la visionneuse',
    previousImage: 'Image precedente',
    nextImage: 'Image suivante',
    addProjectTitle: 'Ajouter un projet au portfolio',
    editProjectTitle: 'Modifier le projet du portfolio',
    projectTitle: 'Titre du projet',
    projectTitlePlaceholder: 'ex., Refonte d un site e-commerce',
    description: 'Description',
    descriptionPlaceholder: 'Decrivez le projet et votre role...',
    category: 'Categorie',
    clientName: 'Nom du client',
    clientPlaceholder: 'Client ou entreprise',
    completionDate: 'Date de fin',
    technologies: 'Technologies/Outils * (Choisissez-en au moins un)',
    addCustomTechnology: 'Ajouter une technologie',
    chooseTechnology: 'Veuillez choisir au moins une technologie.',
    projectImages: 'Images du projet * (Min 1, Max 5 images)',
    clickToUpload: 'Cliquez pour telecharger des images ({count}/5)',
    uploadHint: 'PNG, JPG jusqu a 10 Mo | Min 1, Max 5',
    cancel: 'Annuler',
    updateProject: 'Mettre a jour le projet',
    add: 'Ajouter',
    confirmDeleteProject: 'Voulez-vous vraiment supprimer ce projet ?',
  },
  ar: {
    showcase: 'واجهة اعمال المستقل',
    myPortfolio: 'معرض اعمالي',
    portfolioDesc: 'اعرض دراسات حالة مصقولة وابرز الاثر العملي وجودة التنفيذ للعملاء.',
    projects: 'مشاريع',
    assets: 'عناصر',
    categories: 'فئات',
    addProject: 'اضافة مشروع',
    asset: 'عنصر',
    image: 'صورة',
    images: 'صور',
    confidentialClient: 'عميل سري',
    exploreImages: 'استعراض الصور',
    noPortfolioProjects: 'لا توجد مشاريع في المعرض بعد.',
    addFirstProject: 'اضف مشروعك الاول',
    imageOf: 'الصورة {current} من {total}',
    closeViewer: 'اغلاق العارض',
    previousImage: 'الصورة السابقة',
    nextImage: 'الصورة التالية',
    addProjectTitle: 'اضافة مشروع الى المعرض',
    editProjectTitle: 'تعديل مشروع المعرض',
    projectTitle: 'عنوان المشروع',
    projectTitlePlaceholder: 'مثال: اعادة تصميم متجر الكتروني',
    description: 'الوصف',
    descriptionPlaceholder: 'صف المشروع ودورك فيه...',
    category: 'الفئة',
    clientName: 'اسم العميل',
    clientPlaceholder: 'العميل او الشركة',
    completionDate: 'تاريخ الانتهاء',
    technologies: 'التقنيات/الادوات * (اختر واحدة على الاقل)',
    addCustomTechnology: 'اضافة تقنية مخصصة',
    chooseTechnology: 'يرجى اختيار تقنية واحدة على الاقل.',
    projectImages: 'صور المشروع * (الحد الادنى 1 والحد الاقصى 5)',
    clickToUpload: 'اضغط لرفع الصور ({count}/5)',
    uploadHint: 'PNG و JPG حتى 10 ميغابايت | من 1 الى 5',
    cancel: 'الغاء',
    updateProject: 'تحديث المشروع',
    add: 'اضافة',
    confirmDeleteProject: 'هل تريد حذف هذا المشروع؟',
  },
};

export function FreelancerPortfolio() {
  const { language } = useScopedLanguage('freelancer');
  const tr = (key) => PORTFOLIO_I18N[language]?.[key] || PORTFOLIO_I18N.en[key] || key;
  const locale = language === 'fr' ? 'fr-FR' : language === 'ar' ? 'ar-DZ' : 'en-US';
  const translateCategory = (category) =>
    portfolioCategoryLabels[category]?.[language] ||
    portfolioCategoryLabels[category]?.en ||
    category;
  const [projects, setProjects] = useState(() => {
    try {
      const raw = localStorage.getItem(PORTFOLIO_PROJECTS_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : mockPortfolioProjects;
    } catch {
      return mockPortfolioProjects;
    }
  });
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [portfolioViewer, setPortfolioViewer] = useState(null);
  const [technologyCatalog, setTechnologyCatalog] = useState(technologyOptions);
  const [customTechnology, setCustomTechnology] = useState('');
  const fileInputRef = useRef(null);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    category: 'Web Development',
    client: '',
    completionDate: '',
    technologies: [],
  });

  useEffect(() => {
    localStorage.setItem(PORTFOLIO_PROJECTS_KEY, JSON.stringify(projects));
    window.dispatchEvent(new Event(PORTFOLIO_UPDATE_EVENT));
  }, [projects]);

  const toggleTechnology = (tech) => {
    setNewProject((prev) => ({
      ...prev,
      technologies: prev.technologies.includes(tech)
        ? prev.technologies.filter((item) => item !== tech)
        : [...prev.technologies, tech],
    }));
  };

  const handleAddCustomTechnology = () => {
    const normalized = customTechnology.trim();
    if (!normalized) {
      return;
    }

    const exists = technologyCatalog.some(
      (item) => item.toLowerCase() === normalized.toLowerCase()
    );

    if (!exists) {
      setTechnologyCatalog((prev) => [...prev, normalized]);
    }

    setNewProject((prev) => ({
      ...prev,
      technologies: prev.technologies.includes(normalized)
        ? prev.technologies
        : [...prev.technologies, normalized],
    }));
    setCustomTechnology('');
  };

  const handleImageUpload = (e) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setUploadedImages((prev) => [
            ...prev,
            { url: reader.result, caption: file.name },
          ]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleRemoveImage = (index) => {
    setUploadedImages(uploadedImages.filter((_, i) => i !== index));
  };

  const handleAddProject = () => {
    if (newProject.title && newProject.description && newProject.technologies.length >= 1 && uploadedImages.length >= 1 && uploadedImages.length <= 5) {
      const project = {
        id: projects.length + 1,
        ...newProject,
        completionDate: newProject.completionDate || new Date().toISOString().split('T')[0],
        images: uploadedImages,
        technologies: newProject.technologies,
      };
      setProjects([project, ...projects]);
      setNewProject({
        title: '',
        description: '',
        category: 'Web Development',
        client: '',
        completionDate: '',
        technologies: [],
      });
      setUploadedImages([]);
      setShowAddModal(false);
    }
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setNewProject({
      title: project.title,
      description: project.description,
      category: project.category,
      client: project.client || '',
      completionDate: project.completionDate,
      technologies: project.technologies || [],
    });
    setUploadedImages(project.images);
    setShowEditModal(true);
  };

  const handleUpdateProject = () => {
    if (newProject.title && newProject.description && newProject.technologies.length >= 1 && uploadedImages.length >= 1 && uploadedImages.length <= 5 && editingProject) {
      const updatedProject = {
        ...editingProject,
        ...newProject,
        images: uploadedImages,
        technologies: newProject.technologies,
      };
      setProjects(projects.map(p => p.id === editingProject.id ? updatedProject : p));
      setNewProject({
        title: '',
        description: '',
        category: 'Web Development',
        client: '',
        completionDate: '',
        technologies: [],
      });
      setUploadedImages([]);
      setShowEditModal(false);
      setEditingProject(null);
    }
  };

  const handleDeleteProject = (id) => {
    if (confirm(tr('confirmDeleteProject'))) {
      setProjects(projects.filter((p) => p.id !== id));
    }
  };

  const totalAssets = projects.reduce((sum, project) => sum + project.images.length, 0);
  const activeCategories = new Set(projects.map((project) => project.category)).size;

  const formatCompletionDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value;
    }
    return date.toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const openPortfolioViewer = (project, startIndex = 0) => {
    if (!project?.images?.length) {
      return;
    }

    setPortfolioViewer({
      projectTitle: project.title,
      images: project.images,
      imageIndex: Math.max(0, Math.min(startIndex, project.images.length - 1)),
    });
  };

  const closePortfolioViewer = () => setPortfolioViewer(null);

  const showPreviousImage = () => {
    setPortfolioViewer((current) => {
      if (!current || current.images.length <= 1) {
        return current;
      }

      const previousIndex =
        (current.imageIndex - 1 + current.images.length) % current.images.length;
      return { ...current, imageIndex: previousIndex };
    });
  };

  const showNextImage = () => {
    setPortfolioViewer((current) => {
      if (!current || current.images.length <= 1) {
        return current;
      }

      const nextIndex = (current.imageIndex + 1) % current.images.length;
      return { ...current, imageIndex: nextIndex };
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="portfolio-showcase-card rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-cyan-50/60 shadow-[0_20px_45px_-32px_rgba(15,23,42,0.6)] p-6 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
          <div>
            <p className="portfolio-showcase-kicker inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-cyan-700 font-semibold bg-cyan-100/80 px-3 py-1 rounded-full border border-cyan-200 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              {tr('showcase')}
            </p>
            <h2 className="portfolio-showcase-title text-2xl font-semibold text-slate-900">{tr('myPortfolio')}</h2>
            <p className="portfolio-showcase-desc text-slate-600 mt-1.5 max-w-2xl">
              {tr('portfolioDesc')}
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <div className="portfolio-showcase-chip inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/85 px-3 py-2 text-xs text-slate-700">
                <FolderKanban className="w-4 h-4 text-cyan-700" />
                {projects.length} {tr('projects')}
              </div>
              <div className="portfolio-showcase-chip inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/85 px-3 py-2 text-xs text-slate-700">
                <ImageIcon className="w-4 h-4 text-emerald-700" />
                {totalAssets} {tr('assets')}
              </div>
              <div className="portfolio-showcase-chip inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/85 px-3 py-2 text-xs text-slate-700">
                <Building2 className="w-4 h-4 text-indigo-700" />
                {activeCategories} {tr('categories')}
              </div>
            </div>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="portfolio-showcase-cta inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-700 to-emerald-600 text-white rounded-xl hover:opacity-95 transition-all shadow-[0_14px_28px_-18px_rgba(6,78,99,0.9)]"
          >
            <Plus className="w-5 h-5" />
            {tr('addProject')}
          </button>
        </div>
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <article key={project.id} className="bg-white rounded-2xl border border-slate-200 shadow-[0_16px_30px_-28px_rgba(15,23,42,0.85)] overflow-hidden group transition-all hover:-translate-y-1 hover:shadow-[0_22px_44px_-28px_rgba(2,132,199,0.35)]">
            {/* Main Image */}
            <div className="relative h-64 overflow-hidden">
              <ImageWithFallback
                src={project.images[0].url}
                alt={project.title}
                onClick={() => openPortfolioViewer(project, 0)}
                watermark
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleEditProject(project)}
                  className="p-2 bg-white/95 rounded-lg shadow-lg border border-slate-200 hover:bg-slate-100 transition-colors"
                >
                  <Edit2 className="w-4 h-4 text-gray-700" />
                </button>
                <button
                  onClick={() => handleDeleteProject(project.id)}
                  className="p-2 bg-white/95 rounded-lg shadow-lg border border-slate-200 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
              <div className="absolute left-3 bottom-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-black/55 text-white backdrop-blur-sm">
                  <ImageIcon className="w-3.5 h-3.5" />
                  {project.images.length} {project.images.length === 1 ? tr('asset') : tr('assets')}
                </span>
              </div>
            </div>

            {/* Project Info */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-600 inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-500" />
                    {project.client || tr('confidentialClient')}
                  </p>
                </div>
                <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-xs font-semibold border border-cyan-200">
                  {translateCategory(project.category)}
                </span>
              </div>

              <p className="text-gray-700 text-sm mb-4 line-clamp-2">{project.description}</p>

              {/* Technologies */}
              {project.technologies && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {/* Image Count and Date */}
              <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4" />
                  {project.images.length} {project.images.length === 1 ? tr('image') : tr('images')}
                </div>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="w-4 h-4" />
                  {formatCompletionDate(project.completionDate)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => openPortfolioViewer(project, 0)}
                className="mt-4 text-sm text-cyan-700 hover:text-cyan-800 hover:underline"
              >
                {tr('exploreImages')}
              </button>
            </div>
          </article>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">{tr('noPortfolioProjects')}</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-cyan-700 to-emerald-600 text-white rounded-xl hover:opacity-95 transition-all"
          >
            {tr('addFirstProject')}
          </button>
        </div>
      )}

      {/* Portfolio Image Viewer */}
      {portfolioViewer && (
        <div className="fixed inset-0 z-50 bg-black/80 p-4 sm:p-6">
          <div className="h-full max-w-6xl mx-auto flex flex-col">
            <div className="flex items-center justify-between text-white mb-4">
              <div>
                <h3 className="text-lg font-semibold">{portfolioViewer.projectTitle}</h3>
                <p className="text-sm text-white/80">
                  {tr('imageOf')
                    .replace('{current}', String(portfolioViewer.imageIndex + 1))
                    .replace('{total}', String(portfolioViewer.images.length))}
                </p>
              </div>
              <button
                type="button"
                onClick={closePortfolioViewer}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                aria-label={tr('closeViewer')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 rounded-xl overflow-hidden bg-black/40 border border-white/20">
              <ImageWithFallback
                src={portfolioViewer.images[portfolioViewer.imageIndex].url}
                alt={
                  portfolioViewer.images[portfolioViewer.imageIndex].caption ||
                  portfolioViewer.projectTitle
                }
                watermark
                className="w-full h-full object-contain"
              />

              {portfolioViewer.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPreviousImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/45 text-white hover:bg-black/60 transition-colors"
                    aria-label={tr('previousImage')}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/45 text-white hover:bg-black/60 transition-colors"
                    aria-label={tr('nextImage')}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {portfolioViewer.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                {portfolioViewer.images.map((image, index) => (
                  <button
                    key={`${image.url}-${index}`}
                    type="button"
                    onClick={() =>
                      setPortfolioViewer((current) =>
                        current ? { ...current, imageIndex: index } : current
                      )
                    }
                    className={`overflow-hidden rounded-lg border-2 transition-colors ${
                      portfolioViewer.imageIndex === index
                        ? 'border-cyan-400'
                        : 'border-transparent hover:border-white/50'
                    }`}
                  >
                    <ImageWithFallback
                      src={image.url}
                      alt={image.caption || `${portfolioViewer.projectTitle} ${index + 1}`}
                      watermark
                      className="w-full h-14 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add Project Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex items-center justify-between sticky top-0 bg-white z-10">
              <h3 className="text-xl font-semibold text-gray-900">{tr('addProjectTitle')}</h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setUploadedImages([]);
                  setNewProject({
                    title: '',
                    description: '',
                    category: 'Web Development',
                    client: '',
                    completionDate: '',
                    technologies: [],
                  });
                  setCustomTechnology('');
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Project Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {tr('projectTitle')} *
                </label>
                <input
                  type="text"
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  placeholder={tr('projectTitlePlaceholder')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {tr('description')} *
                </label>
                <textarea
                  value={newProject.description}
                  onChange={(e) =>
                    setNewProject({ ...newProject, description: e.target.value })
                  }
                  placeholder={tr('descriptionPlaceholder')}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Category and Client */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {tr('category')} *
                  </label>
                  <select
                    value={newProject.category}
                    onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  >
                    {portfolioCategoryOptions.map((category) => (
                      <option key={category} value={category}>
                        {translateCategory(category)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {tr('clientName')}
                  </label>
                  <input
                    type="text"
                    value={newProject.client}
                    onChange={(e) => setNewProject({ ...newProject, client: e.target.value })}
                    placeholder={tr('clientPlaceholder')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Completion Date */}
              <div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {tr('completionDate')}
                  </label>
                  <input
                    type="date"
                    value={newProject.completionDate}
                    onChange={(e) =>
                      setNewProject({ ...newProject, completionDate: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Technologies */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {tr('technologies')}
                </label>
                <div className="flex flex-wrap gap-2 p-3 border border-gray-300 rounded-lg bg-gray-50">
                  {technologyCatalog.map((tech) => {
                    const isSelected = newProject.technologies.includes(tech);
                    return (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => toggleTechnology(tech)}
                        className={`px-3 py-1.5 rounded-full text-sm transition-colors border ${
                          isSelected
                            ? 'bg-cyan-600 text-white border-cyan-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-cyan-500 hover:text-cyan-700'
                        }`}
                      >
                        {tech}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={customTechnology}
                    onChange={(e) => setCustomTechnology(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustomTechnology();
                      }
                    }}
                    placeholder={tr('addCustomTechnology')}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomTechnology}
                    className="px-3 py-2 rounded-lg border border-cyan-300 text-cyan-700 bg-cyan-50 hover:bg-cyan-100 transition-colors"
                  >
                    {tr('add')}
                  </button>
                </div>
                {newProject.technologies.length === 0 && (
                  <p className="mt-2 text-xs text-red-600">{tr('chooseTechnology')}</p>
                )}
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {tr('projectImages')}
                </label>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  multiple
                  accept="image/*"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadedImages.length >= 5}
                  className="w-full px-4 py-8 border-2 border-dashed border-gray-300 rounded-lg hover:border-cyan-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">
                    {tr('clickToUpload').replace('{count}', String(uploadedImages.length))}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{tr('uploadHint')}</p>
                </button>

                {/* Image Preview */}
                {uploadedImages.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    {uploadedImages.map((image, index) => (
                      <div key={index} className="relative group">
                        <ImageWithFallback
                          src={image.url}
                          alt={`Upload ${index + 1}`}
                          watermark
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setUploadedImages([]);
                  setNewProject({
                    title: '',
                    description: '',
                    category: 'Web Development',
                    client: '',
                    completionDate: '',
                    technologies: [],
                  });
                  setCustomTechnology('');
                }}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {tr('cancel')}
              </button>
              <button
                onClick={handleAddProject}
                disabled={!newProject.title || !newProject.description || newProject.technologies.length < 1 || uploadedImages.length < 1 || uploadedImages.length > 5}
                className="px-6 py-2 bg-gradient-to-r from-cyan-700 to-emerald-600 text-white rounded-lg hover:opacity-95 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {tr('addProject')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Project Modal */}
      {showEditModal && editingProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex items-center justify-between sticky top-0 bg-white z-10">
              <h3 className="text-xl font-semibold text-gray-900">{tr('editProjectTitle')}</h3>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingProject(null);
                  setUploadedImages([]);
                  setNewProject({
                    title: '',
                    description: '',
                    category: 'Web Development',
                    client: '',
                    completionDate: '',
                    technologies: [],
                  });
                  setCustomTechnology('');
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Project Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {tr('projectTitle')} *
                </label>
                <input
                  type="text"
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  placeholder={tr('projectTitlePlaceholder')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {tr('description')} *
                </label>
                <textarea
                  value={newProject.description}
                  onChange={(e) =>
                    setNewProject({ ...newProject, description: e.target.value })
                  }
                  placeholder={tr('descriptionPlaceholder')}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Category and Client */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {tr('category')} *
                  </label>
                  <select
                    value={newProject.category}
                    onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  >
                    {portfolioCategoryOptions.map((category) => (
                      <option key={category} value={category}>
                        {translateCategory(category)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {tr('clientName')}
                  </label>
                  <input
                    type="text"
                    value={newProject.client}
                    onChange={(e) => setNewProject({ ...newProject, client: e.target.value })}
                    placeholder={tr('clientPlaceholder')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Completion Date */}
              <div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {tr('completionDate')}
                  </label>
                  <input
                    type="date"
                    value={newProject.completionDate}
                    onChange={(e) =>
                      setNewProject({ ...newProject, completionDate: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Technologies */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {tr('technologies')}
                </label>
                <div className="flex flex-wrap gap-2 p-3 border border-gray-300 rounded-lg bg-gray-50">
                  {technologyCatalog.map((tech) => {
                    const isSelected = newProject.technologies.includes(tech);
                    return (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => toggleTechnology(tech)}
                        className={`px-3 py-1.5 rounded-full text-sm transition-colors border ${
                          isSelected
                            ? 'bg-cyan-600 text-white border-cyan-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-cyan-500 hover:text-cyan-700'
                        }`}
                      >
                        {tech}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={customTechnology}
                    onChange={(e) => setCustomTechnology(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustomTechnology();
                      }
                    }}
                    placeholder={tr('addCustomTechnology')}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomTechnology}
                    className="px-3 py-2 rounded-lg border border-cyan-300 text-cyan-700 bg-cyan-50 hover:bg-cyan-100 transition-colors"
                  >
                    {tr('add')}
                  </button>
                </div>
                {newProject.technologies.length === 0 && (
                  <p className="mt-2 text-xs text-red-600">{tr('chooseTechnology')}</p>
                )}
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {tr('projectImages')}
                </label>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  multiple
                  accept="image/*"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadedImages.length >= 5}
                  className="w-full px-4 py-8 border-2 border-dashed border-gray-300 rounded-lg hover:border-cyan-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">
                    {tr('clickToUpload').replace('{count}', String(uploadedImages.length))}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{tr('uploadHint')}</p>
                </button>

                {/* Image Preview */}
                {uploadedImages.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    {uploadedImages.map((image, index) => (
                      <div key={index} className="relative group">
                        <ImageWithFallback
                          src={image.url}
                          alt={`Upload ${index + 1}`}
                          watermark
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingProject(null);
                  setUploadedImages([]);
                  setNewProject({
                    title: '',
                    description: '',
                    category: 'Web Development',
                    client: '',
                    completionDate: '',
                    technologies: [],
                  });
                  setCustomTechnology('');
                }}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {tr('cancel')}
              </button>
              <button
                onClick={handleUpdateProject}
                disabled={!newProject.title || !newProject.description || newProject.technologies.length < 1 || uploadedImages.length < 1 || uploadedImages.length > 5}
                className="px-6 py-2 bg-gradient-to-r from-cyan-700 to-emerald-600 text-white rounded-lg hover:opacity-95 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {tr('updateProject')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
