export const PUBLICATION_COMMENT_EVENT = 'publication-comment-created';
const STORAGE_KEY = 'project_publications_v1';
const UPDATE_EVENT = 'project-publications-updated';

const FREELANCER_DIRECTORY = [
  { id: 1, name: 'Sarah Johnson' },
  { id: 2, name: 'Michael Chen' },
  { id: 3, name: 'Emily Rodriguez' },
  { id: 4, name: 'David Kim' },
  { id: 5, name: 'Alex Thompson' },
];

export const PROJECT_CATEGORIES = [
  'General',
  'Web Development',
  'App Development',
  'UI/UX Design',
  'Graphic Design',
  'Digital Marketing',
  'Technical Writing',
  'Video Editing',
];

function findFreelancerByName(name) {
  const normalizedName = String(name || '').trim().toLowerCase();
  if (!normalizedName) {
    return null;
  }
  return FREELANCER_DIRECTORY.find(
    (freelancer) => freelancer.name.trim().toLowerCase() === normalizedName
  ) || null;
}

export function getFreelancerByName(name) {
  return findFreelancerByName(name);
}

const initialProjects = [
  {
    id: 1,
    title: 'Website Redesign',
    description: 'Redesign our company website to improve user experience and modernize the look.',
    category: 'Web Development',
    budget: 3000,
    deadline: '2024-07-15',
    status: 'Open',
    client: 'Acme Corp',
    postedAt: '2024-06-01',
  },
  {
    id: 2,
    title: 'Mobile App UI/UX',
    description: 'Design UI/UX for a new mobile application targeting young professionals.',
    category: 'Design',
    budget: 2000,
    deadline: '2024-07-10',
    status: 'Open',
    client: 'Beta Solutions',
    postedAt: '2024-06-03',
  },
  {
    id: 3,
    title: 'SEO Optimization',
    description: 'Optimize our website for search engines to increase organic traffic.',
    category: 'Marketing',
    budget: 1500,
    deadline: '2024-07-20',
    status: 'Open',
    client: 'Gamma LLC',
    postedAt: '2024-06-05',
  },
  {
    id: 4,
    title: 'Technical Blog Writing',
    description: 'Write technical blog posts about our SaaS platform and industry trends.',
    category: 'Writing',
    budget: 800,
    deadline: '2024-07-12',
    status: 'Open',
    client: 'Delta Tech',
    postedAt: '2024-06-07',
  },
  {
    id: 5,
    title: 'Product Promo Video',
    description: 'Create a short promotional video for our new product launch.',
    category: 'Video Production',
    budget: 1200,
    deadline: '2024-07-18',
    status: 'Open',
    client: 'Epsilon Media',
    postedAt: '2024-06-09'
  },
  {
    id: 6,
    title: 'Product Demo Video Editing',
    description: 'Looking for a skilled video editor to create a professional product demo video. Need motion graphics, color grading, and sound design.',
    category: 'Video Editing',
    budget: { min: 150000, max: 200000 },
    deadline: '2026-03-10',
    clientName: 'Tech Startup Inc.',
    postedAt: '2026-02-20T08:45:00.000Z',
    postedDate: '2026-02-20',
    status: 'Open',
    comments: []
  }
];


function toIsoStringOrNull(value) {
  if (!value) {
    return null;
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date.toISOString();
}

function normalizeProject(project, fallbackIndex) {
  const rawBudget = project?.budget;
  const isNumericBudget = typeof rawBudget === 'number' && Number.isFinite(rawBudget);
  const minBudget = isNumericBudget
    ? Number(rawBudget)
    : Number(rawBudget?.min ?? 0) || 0;
  const maxBudget = isNumericBudget
    ? Number(rawBudget)
    : Number(rawBudget?.max ?? 0) || 0;
  const postedAt =
    toIsoStringOrNull(project?.postedAt) ||
    toIsoStringOrNull(project?.postedDate) ||
    new Date().toISOString();

  return {
    id: Number(project?.id ?? fallbackIndex + 1),
    title: project?.title ?? '',
    description: project?.description ?? '',
    category: project?.category ?? 'General',
    budget: { min: minBudget, max: maxBudget },
    deadline: project?.deadline ?? '',
    clientName: project?.clientName ?? 'Client',
    postedAt,
    postedDate: project?.postedDate ?? postedAt.split('T')[0],
    status: project?.status ?? 'Open',
    comments: Array.isArray(project?.comments) ? project.comments : [],
  };
}

function normalizeComments(comments) {
  return comments.map((comment) => {
    const matchedFreelancer = findFreelancerByName(comment.author);
    const createdAt =
      toIsoStringOrNull(comment?.createdAt) ||
      toIsoStringOrNull(comment?.timestamp) ||
      new Date().toISOString();

    return {
      ...comment,
      freelancerId: comment.freelancerId || matchedFreelancer?.id || null,
      createdAt,
      timestamp: createdAt,
    };
  });
}

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProjects));
      return initialProjects.map((project, index) => ({
        ...normalizeProject(project, index),
        comments: normalizeComments(Array.isArray(project.comments) ? project.comments : []),
      }));
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProjects));
      return initialProjects.map((project, index) => ({
        ...normalizeProject(project, index),
        comments: normalizeComments(Array.isArray(project.comments) ? project.comments : []),
      }));
    }

    return parsed.map((project, index) => ({
      ...normalizeProject(project, index),
      comments: normalizeComments(Array.isArray(project.comments) ? project.comments : []),
    }));
  } catch {
    return initialProjects.map((project, index) => ({
      ...normalizeProject(project, index),
      comments: normalizeComments(Array.isArray(project.comments) ? project.comments : []),
    }));
  }
}

function writeStorage(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

export function getPublications() {
  return readStorage();
}

export function addClientPublication(projectData) {
  const projects = readStorage();
  const nextId = Math.max(0, ...projects.map((project) => project.id)) + 1;

  const publication = {
    id: nextId,
    title: projectData.title,
    description: projectData.description,
    category: projectData.category || 'General',
    budget: projectData.budget,
    deadline: projectData.deadline,
    clientName: projectData.clientName || 'You',
    postedAt: new Date().toISOString(),
    postedDate: new Date().toISOString().split('T')[0],
    status: 'Open',
    comments: [],
  };

  writeStorage([publication, ...projects]);
}

export function addCommentToPublication(projectId, commentData) {
  const projects = readStorage();
  let createdComment = null;
  let projectTitle = '';

  const updated = projects.map((project) => {
    if (project.id !== projectId) {
      return project;
    }

    projectTitle = project.title;
    const nextCommentId = Math.max(0, ...project.comments.map((comment) => comment.id)) + 1;
    createdComment = {
      id: nextCommentId,
      author: commentData.author,
      avatar: commentData.avatar,
      freelancerId: commentData.freelancerId || null,
      content: commentData.content,
      createdAt: new Date().toISOString(),
      timestamp: new Date().toISOString(),
      isFreelancer: Boolean(commentData.isFreelancer),
    };

    return {
      ...project,
      comments: [
        ...project.comments,
        createdComment,
      ],
    };
  });

  writeStorage(updated);

  if (createdComment) {
    window.dispatchEvent(
      new CustomEvent(PUBLICATION_COMMENT_EVENT, {
        detail: {
          projectId,
          projectTitle,
          comment: createdComment,
        },
      })
    );
  }
}

export function subscribeToPublicationsUpdate(callback) {
  const handler = () => callback(getPublications());
  window.addEventListener(UPDATE_EVENT, handler);
  return () => window.removeEventListener(UPDATE_EVENT, handler);
}
