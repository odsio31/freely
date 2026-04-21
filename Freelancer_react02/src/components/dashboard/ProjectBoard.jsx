import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, MessageSquare, Calendar, Wallet, X } from 'lucide-react';
import {
  addClientPublication,
  addCommentToPublication,
  getFreelancerByName,
  getPublications,
  PROJECT_CATEGORIES,
  subscribeToPublicationsUpdate,
} from '../../services/projectPublicationService';
import { useScopedLanguage } from '../../contexts/LanguageContext';

const PROJECT_BOARD_I18N = {
  en: {
    myProjects: 'My Projects',
    postNewProject: 'Post New Project',
    totalProjects: 'Total Projects',
    totalComments: 'Total Comments',
    withDeadline: 'With Deadline',
    published: 'Published',
    notSpecified: 'Not specified',
    deadline: 'Deadline',
    comments: 'Comments',
    comment: 'Comment',
    hideComments: 'Hide Comments',
    viewComments: 'View Comments',
    commentsFromFreelancers: 'Comments from Freelancers',
    noCommentsYet: 'No comments yet. Freelancers can comment on your project to show interest.',
    addComment: 'Add a comment...',
    send: 'Send',
    cancel: 'Cancel',
    category: 'Category',
    title: 'Title',
    description: 'Description',
    budget: 'Budget',
    post: 'Post',
    close: 'Close',
    reply: 'Reply',
    replyToComments: 'Reply to comments...',
    noProjectsYet: "You haven't posted any projects yet.",
    postFirstProject: 'Post Your First Project',
    postProject: 'Post Project',
    postNewProjectTitle: 'Post New Project',
    projectTitle: 'Project Title',
    projectTitlePlaceholder: 'e.g., Build a mobile app for food delivery',
    describeProject: 'Describe your project in detail...',
  },
  fr: {
    myProjects: 'Mes projets',
    postNewProject: 'Publier un projet',
    totalProjects: 'Projets totaux',
    totalComments: 'Commentaires totaux',
    withDeadline: 'Avec échéance',
    published: 'Publié',
    notSpecified: 'Non spécifié',
    deadline: 'Échéance',
    comments: 'Commentaires',
    comment: 'Commentaire',
    hideComments: 'Masquer les commentaires',
    viewComments: 'Voir les commentaires',
    commentsFromFreelancers: 'Commentaires des freelances',
    noCommentsYet: 'Aucun commentaire pour le moment. Les freelances peuvent commenter votre projet pour montrer leur intérêt.',
    addComment: 'Ajouter un commentaire...',
    send: 'Envoyer',
    cancel: 'Annuler',
    category: 'Catégorie',
    title: 'Titre',
    description: 'Description',
    budget: 'Budget',
    post: 'Publier',
    close: 'Fermer',
    reply: 'Repondre',
    replyToComments: 'Repondre aux commentaires...',
    noProjectsYet: 'Vous n avez encore publie aucun projet.',
    postFirstProject: 'Publier votre premier projet',
    postProject: 'Publier le projet',
    postNewProjectTitle: 'Publier un nouveau projet',
    projectTitle: 'Titre du projet',
    projectTitlePlaceholder: 'ex., Creer une application mobile de livraison',
    describeProject: 'Decrivez votre projet en detail...',
  },
  ar: {
    myProjects: 'مشاريعي',
    postNewProject: 'نشر مشروع جديد',
    totalProjects: 'إجمالي المشاريع',
    totalComments: 'إجمالي التعليقات',
    withDeadline: 'بموعد نهائي',
    published: 'تم النشر',
    notSpecified: 'غير محدد',
    deadline: 'الموعد النهائي',
    comments: 'تعليقات',
    comment: 'تعليق',
    hideComments: 'إخفاء التعليقات',
    viewComments: 'عرض التعليقات',
    commentsFromFreelancers: 'تعليقات من المستقلين',
    noCommentsYet: 'لا توجد تعليقات بعد. يمكن للمستقلين التعليق على مشروعك لإظهار الاهتمام.',
    addComment: 'أضف تعليقًا...',
    send: 'إرسال',
    cancel: 'إلغاء',
    category: 'الفئة',
    title: 'العنوان',
    description: 'الوصف',
    budget: 'الميزانية',
    post: 'نشر',
    close: 'إغلاق',
    reply: 'رد',
    replyToComments: 'الرد على التعليقات...',
    noProjectsYet: 'لم تقم بنشر اي مشروع بعد.',
    postFirstProject: 'انشر مشروعك الاول',
    postProject: 'نشر المشروع',
    postNewProjectTitle: 'نشر مشروع جديد',
    projectTitle: 'عنوان المشروع',
    projectTitlePlaceholder: 'مثال: بناء تطبيق توصيل طعام',
    describeProject: 'صف مشروعك بالتفصيل...',
  },
};

export function ProjectBoard() {
  const { language } = useScopedLanguage('client');
  const tr = (key) => PROJECT_BOARD_I18N[language]?.[key] || PROJECT_BOARD_I18N.en[key] || key;
  const clientGradientStyle = {
    background: 'linear-gradient(78deg, rgba(42, 123, 155, 1) 22%, rgba(87, 199, 133, 1) 61%, rgba(83, 237, 160, 1) 100%)',
  };

  const navigate = useNavigate();
  const [projects, setProjects] = useState(() => getPublications());
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    category: 'General',
    budget: '',
    deadline: '',
  });
  const [timeTick, setTimeTick] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeTick((value) => value + 1);
    }, 30000);

    return () => window.clearInterval(interval);
  }, []);

  const formatRelativeTime = (dateValue) => {
    if (!dateValue) {
      return tr('published').toLowerCase();
    }

    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) {
      return String(dateValue);
    }

    const diffMs = Date.now() - date.getTime();
    const minutes = Math.floor(diffMs / (1000 * 60));
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes} min`;
    if (hours < 24) return `${hours} h`;
    return `${days} d`;
  };

  useEffect(() => {
    const refreshProjects = () => {
      const nextProjects = getPublications();
      setProjects(nextProjects);
      if (selectedProject) {
        const updatedProject = nextProjects.find((project) => project.id === selectedProject.id);
        setSelectedProject(updatedProject ?? null);
      }
    };

    const unsubscribe = subscribeToPublicationsUpdate((nextProjects) => {
      setProjects(nextProjects);
      if (selectedProject) {
        const updatedProject = nextProjects.find((project) => project.id === selectedProject.id);
        setSelectedProject(updatedProject ?? null);
      }
    });

    const autoRefreshInterval = window.setInterval(refreshProjects, 30000);

    return () => {
      unsubscribe();
      window.clearInterval(autoRefreshInterval);
    };
  }, [selectedProject]);

  const summaryStats = useMemo(() => {
    const totalProjects = projects.length;
    const totalComments = projects.reduce(
      (sum, project) => sum + (Array.isArray(project.comments) ? project.comments.length : 0),
      0
    );
    const withDeadline = projects.filter((project) => {
      if (!project.deadline) {
        return false;
      }
      return !Number.isNaN(new Date(project.deadline).getTime());
    }).length;

    return {
      totalProjects,
      totalComments,
      withDeadline,
    };
  }, [projects]);

  const formatBudget = (budget) => {
    if (!budget) {
      return 'Not specified';
    }
    return `${budget.min.toLocaleString()} - ${budget.max.toLocaleString()} DZD`;
  };

  const parseBudget = (budgetText) => {
    const numbers = String(budgetText)
      .replaceAll(',', '')
      .match(/\d+/g)
      ?.map(Number);

    if (!numbers || numbers.length === 0) {
      return { min: 0, max: 0 };
    }

    if (numbers.length === 1) {
      return { min: numbers[0], max: numbers[0] };
    }

    return {
      min: Math.min(numbers[0], numbers[1]),
      max: Math.max(numbers[0], numbers[1]),
    };
  };

  const handlePostProject = () => {
    if (newProject.title && newProject.description) {
      addClientPublication({
        title: newProject.title,
        description: newProject.description,
        category: newProject.category,
        budget: parseBudget(newProject.budget),
        deadline: newProject.deadline,
        clientName: 'You',
      });
      setNewProject({ title: '', description: '', category: 'General', budget: '', deadline: '' });
      setShowNewProjectModal(false);
    }
  };

  const handleAddComment = (projectId) => {
    if (newComment.trim()) {
      addCommentToPublication(projectId, {
        author: 'You',
        avatar: 'CL',
        content: newComment,
        isFreelancer: false,
      });
      setNewComment('');
    }
  };

  const openFreelancerProfile = (comment) => {
    if (!comment?.isFreelancer) {
      return;
    }

    const freelancerId = comment.freelancerId || getFreelancerByName(comment.author)?.id;
    if (freelancerId) {
      navigate(`/freelancer/${freelancerId}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">{tr('myProjects')}</h2>
          <button
            onClick={() => setShowNewProjectModal(true)}
            className="flex items-center gap-2 px-4 py-2 text-white rounded-lg transition-opacity hover:opacity-90"
            style={clientGradientStyle}
          >
            <Plus className="w-5 h-5" />
            {tr('postNewProject')}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-semibold text-blue-600">
              {summaryStats.totalProjects}
            </div>
            <div className="text-sm text-gray-600 mt-1">{tr('totalProjects')}</div>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <div className="text-2xl font-semibold text-yellow-600">
              {summaryStats.totalComments}
            </div>
            <div className="text-sm text-gray-600 mt-1">{tr('totalComments')}</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-semibold text-green-600">
              {summaryStats.withDeadline}
            </div>
            <div className="text-sm text-gray-600 mt-1">{tr('withDeadline')}</div>
          </div>
        </div>
      </div>

      {/* Project List */}
      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
            {/* Project Header */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {project.title?.[language] || project.title?.en || project.title}
                    </h3>
                    <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs font-medium">
                      {tr('category')}: {project.category?.[language] || project.category?.en || project.category}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{tr('published')} {formatRelativeTime(project.postedAt || project.postedDate)}</p>
                </div>
              </div>

              <p className="text-gray-700 mb-4">{project.description?.[language] || project.description?.en || project.description}</p>

              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Wallet className="w-4 h-4" />
                  {tr('budget')}: {formatBudget(project.budget)}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {tr('deadline')}: {project.deadline}
                </div>
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-4 h-4" />
                  {project.comments.length} {tr('comment')}{project.comments.length !== 1 ? 's' : ''}
                </div>
              </div>

              {/* Toggle Comments Button */}
              <button
                onClick={() =>
                  setSelectedProject(selectedProject?.id === project.id ? null : project)
                }
                className="mt-4 text-teal-600 hover:text-teal-700 font-medium text-sm"
              >
                {selectedProject?.id === project.id ? tr('hideComments') : tr('viewComments')}
              </button>
            </div>

            {/* Comments Section */}
            {selectedProject?.id === project.id && (
              <div className="border-t bg-gray-50 p-6">
                <h4 className="font-semibold text-gray-900 mb-4">
                  {tr('commentsFromFreelancers')}
                </h4>

                {/* Comments List */}
                <div className="space-y-4 mb-4">
                  {project.comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-medium">{comment.avatar}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {comment.isFreelancer ? (
                            <button
                              onClick={() => openFreelancerProfile(comment)}
                              className="font-medium text-teal-700 hover:text-teal-800 hover:underline"
                              title="Open freelancer profile"
                            >
                              {comment.author}
                            </button>
                          ) : (
                            <span className="font-medium text-gray-900">{comment.author}</span>
                          )}
                          {comment.isFreelancer && (
                            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded-full">
                              Freelancer
                            </span>
                          )}
                          <span className="text-sm text-gray-500">{formatRelativeTime(comment.createdAt || comment.timestamp)}</span>
                        </div>
                        <p className="text-gray-700">{comment.content}</p>
                      </div>
                    </div>
                  ))}

                  {project.comments.length === 0 && (
                    <p className="text-gray-500 text-center py-4">
                      {tr('noCommentsYet')}
                    </p>
                  )}
                </div>

                {/* Add Comment */}
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder={tr('replyToComments')}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddComment(project.id)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                  <button
                    onClick={() => handleAddComment(project.id)}
                    className="px-4 py-2 text-white rounded-lg transition-opacity hover:opacity-90"
                    style={clientGradientStyle}
                  >
                    {tr('reply')}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {projects.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <p className="text-gray-500 mb-4">{tr('noProjectsYet')}</p>
            <button
              onClick={() => setShowNewProjectModal(true)}
              className="px-6 py-3 text-white rounded-lg transition-opacity hover:opacity-90"
              style={clientGradientStyle}
            >
              {tr('postFirstProject')}
            </button>
          </div>
        )}
      </div>

      <span className="sr-only" aria-hidden="true">{timeTick}</span>

      {/* New Project Modal */}
      {showNewProjectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex items-center justify-between sticky top-0 bg-white">
              <h3 className="text-xl font-semibold text-gray-900">{tr('postNewProjectTitle')}</h3>
              <button
                onClick={() => setShowNewProjectModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {tr('projectTitle')} *
                </label>
                <input
                  type="text"
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  placeholder={tr('projectTitlePlaceholder')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {tr('Description')} *
                </label>
                <textarea
                  value={newProject.description}
                  onChange={(e) =>
                    setNewProject({ ...newProject, description: e.target.value })
                  }
                  placeholder={tr('describeProject')}
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {tr('Category')}
                  </label>
                  <select
                    value={newProject.category}
                    onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  >
                    {PROJECT_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{tr('Budget')}</label>
                  <input
                    type="text"
                    value={newProject.budget}
                    onChange={(e) => setNewProject({ ...newProject, budget: e.target.value })}
                    placeholder={tr('e.g., 200,000 - 500,000 DZD')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {tr('Deadline')}
                  </label>
                  <input
                    type="date"
                    value={newProject.deadline}
                    onChange={(e) => setNewProject({ ...newProject, deadline: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </div>

            </div>

            <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
              <button
                onClick={() => setShowNewProjectModal(false)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {tr('Cancel')}
              </button>
              <button
                onClick={handlePostProject}
                className="px-6 py-2 text-white rounded-lg transition-opacity hover:opacity-90"
                style={clientGradientStyle}
              >
                {tr('postProject')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
