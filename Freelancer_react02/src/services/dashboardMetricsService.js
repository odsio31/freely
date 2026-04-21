import { getPublications, subscribeToPublicationsUpdate } from './projectPublicationService';
import { subscribeToDeliverablesUpdate } from './deliverableService';

const DELIVERABLES_KEY = 'projectDeliverables';
const USER_PROFILE_KEY = 'userProfile';
const PORTFOLIO_PROJECTS_KEY = 'freelancer-portfolio-projects-v1';
const PORTFOLIO_UPDATE_EVENT = 'freelancer-portfolio-updated';

function readDeliverables() {
  try {
    const raw = localStorage.getItem(DELIVERABLES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readUserProfile() {
  try {
    const raw = localStorage.getItem(USER_PROFILE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function toNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : 0;
}

function readPortfolioProjects() {
  try {
    const raw = localStorage.getItem(PORTFOLIO_PROJECTS_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // Ignore malformed storage and fall back to defaults.
  }

  return [
    { id: 1 },
    { id: 2 },
    { id: 3 },
  ];
}

function getProjectMidBudget(project) {
  const min = toNumber(project?.budget?.min);
  const max = toNumber(project?.budget?.max);
  if (min === 0 && max === 0) {
    return 0;
  }
  return Math.round((min + max) / 2);
}

function formatCurrency(value) {
  const normalizedValue = Math.round(Number(value) || 0);
  return `${new Intl.NumberFormat('fr-DZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(normalizedValue)} DZD`;
}

function formatRelativeTime(dateValue) {
  if (!dateValue) {
    return 'recently';
  }

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return String(dateValue);
  }

  const diffMs = Date.now() - date.getTime();
  const minutes = Math.floor(diffMs / (1000 * 60));
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (minutes < 1) {
    return 'just now';
  }
  if (minutes < 60) {
    return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
  }
  if (hours < 24) {
    return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  }
  return `${days} day${days === 1 ? '' : 's'} ago`;
}

function calcDeltaPercent(current, previous) {
  if (previous <= 0) {
    return current > 0 ? 100 : 0;
  }
  return Math.round(((current - previous) / previous) * 100);
}

function countInWindow(items, dateSelector, startDate, endDate) {
  return items.filter((item) => {
    const date = new Date(dateSelector(item));
    if (Number.isNaN(date.getTime())) {
      return false;
    }
    return date >= startDate && date < endDate;
  }).length;
}

function getGrowthFromProjectDates(publications) {
  const now = new Date();
  const last30Start = new Date(now);
  last30Start.setDate(now.getDate() - 30);

  const prev30Start = new Date(now);
  prev30Start.setDate(now.getDate() - 60);

  const currentCount = countInWindow(
    publications,
    (project) => project.postedAt || project.postedDate,
    last30Start,
    now
  );
  const previousCount = countInWindow(
    publications,
    (project) => project.postedAt || project.postedDate,
    prev30Start,
    last30Start
  );

  return calcDeltaPercent(currentCount, previousCount);
}

function getClientName(profile) {
  return profile?.name || 'John Doe';
}

function getFreelancerIdentity(profile) {
  return {
    id: Number(profile?.id) || 1,
    name: profile?.name || 'Sarah Johnson',
  };
}

export function getClientProfileStats() {
  const publications = getPublications();
  const profile = readUserProfile();
  const clientName = getClientName(profile);

  const myProjects = publications.filter(
    (project) => project.clientName === clientName || project.clientName === 'You'
  );

  const activeContracts = myProjects.filter(
    (project) => project.status === 'Open' || project.status === 'In Progress'
  ).length;

  const budgetCommitted = myProjects.reduce(
    (sum, project) => sum + getProjectMidBudget(project),
    0
  );

  return {
    projectsPosted: myProjects.length,
    activeContracts,
    budgetCommitted,
    budgetCommittedLabel: formatCurrency(budgetCommitted),
  };
}

export function getFreelancerProfileStats(identity = {}) {
  const publications = getPublications();
  const deliverables = readDeliverables();
  const portfolioProjects = readPortfolioProjects();
  const profile = readUserProfile();
  const freelancer = {
    ...getFreelancerIdentity(profile),
    ...identity,
  };

  const myDeliverables = deliverables.filter(
    (deliverable) =>
      Number(deliverable.freelancerId) === Number(freelancer.id) ||
      String(deliverable.freelancerName) === String(freelancer.name)
  );

  const acceptedDeliverables = myDeliverables.filter(
    (deliverable) => deliverable.status === 'accepted'
  );

  const reviewedDeliverables = myDeliverables.filter(
    (deliverable) => deliverable.status === 'accepted' || deliverable.status === 'revision'
  );

  const successRate = reviewedDeliverables.length
    ? Math.round((acceptedDeliverables.length / reviewedDeliverables.length) * 100)
    : 0;

  const happyClients = new Set(
    acceptedDeliverables
      .map((deliverable) =>
        publications.find((project) => project.id === deliverable.projectId)?.clientName
      )
      .filter(Boolean)
  ).size;

  return {
    projectsCompleted: acceptedDeliverables.length,
    portfolioProjects: portfolioProjects.length,
    happyClients,
    successRate,
  };
}

export function getClientDashboardData() {
  const publications = getPublications();
  const deliverables = readDeliverables();
  const profile = readUserProfile();
  const clientName = getClientName(profile);

  const myProjects = publications.filter(
    (project) => project.clientName === clientName || project.clientName === 'You'
  );

  const activeProjects = myProjects.filter(
    (project) => project.status === 'Open' || project.status === 'In Progress'
  );

  const budgetCommitted = myProjects.reduce((sum, project) => sum + getProjectMidBudget(project), 0);

  const freelancerNames = new Set();
  myProjects.forEach((project) => {
    project.comments.forEach((comment) => {
      if (comment.isFreelancer && comment.author) {
        freelancerNames.add(comment.author);
      }
    });
  });

  const myProjectIds = new Set(myProjects.map((project) => project.id));
  const myDeliverables = deliverables.filter((deliverable) => myProjectIds.has(deliverable.projectId));
  const reviewedDeliverables = myDeliverables.filter(
    (deliverable) => deliverable.status === 'accepted' || deliverable.status === 'revision'
  );
  const acceptedCount = reviewedDeliverables.filter((deliverable) => deliverable.status === 'accepted').length;
  const completionRate = reviewedDeliverables.length
    ? Math.round((acceptedCount / reviewedDeliverables.length) * 100)
    : 0;

  const recentProjects = countInWindow(
    myProjects,
    (project) => project.postedAt || project.postedDate,
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    new Date()
  );
  const previousProjects = countInWindow(
    myProjects,
    (project) => project.postedAt || project.postedDate,
    new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  );

  const stats = [
    {
      label: 'Active Projects',
      value: String(activeProjects.length),
      change: calcDeltaPercent(recentProjects, previousProjects),
      rawChange: calcDeltaPercent(recentProjects, previousProjects),
    },
    {
      label: 'Budget Committed',
      value: formatCurrency(budgetCommitted),
      change: myProjects.length,
      rawChange: myProjects.length,
    },
    {
      label: 'Freelancers Engaged',
      value: String(freelancerNames.size),
      change: freelancerNames.size,
      rawChange: freelancerNames.size,
    },
    {
      label: 'Approval Rate',
      value: `${completionRate}%`,
      change: completionRate,
      rawChange: completionRate,
    },
  ];

  const deliverableEvents = myDeliverables
    .map((deliverable) => ({
      title:
        deliverable.status === 'accepted'
          ? 'Deliverable approved'
          : deliverable.status === 'revision'
          ? 'Revision requested'
          : 'Deliverable submitted',
      description: `${deliverable.freelancerName || 'Freelancer'} updated project #${deliverable.projectId}`,
      time: formatRelativeTime(deliverable.reviewedAt || deliverable.submittedAt),
      type: deliverable.status === 'revision' ? 'warning' : 'success',
      sortDate: new Date(deliverable.reviewedAt || deliverable.submittedAt).getTime(),
    }))
    .filter((item) => !Number.isNaN(item.sortDate));

  const commentEvents = myProjects.flatMap((project) =>
    project.comments
      .filter((comment) => comment.isFreelancer)
      .map((comment) => ({
        title: 'New freelancer comment',
        description: `${comment.author} commented on ${project.title}`,
        time: formatRelativeTime(comment.createdAt || comment.timestamp),
        type: 'message',
        sortDate: new Date(comment.createdAt || comment.timestamp).getTime(),
      }))
  ).filter((item) => !Number.isNaN(item.sortDate));

  const activities = [...deliverableEvents, ...commentEvents]
    .sort((a, b) => b.sortDate - a.sortDate)
    .slice(0, 5)
    .map(({ sortDate, ...activity }) => activity);

  return {
    profileName: clientName,
    stats,
    activities,
  };
}

export function getFreelancerDashboardData() {
  const publications = getPublications();
  const deliverables = readDeliverables();
  const profile = readUserProfile();
  const freelancer = getFreelancerIdentity(profile);

  const myComments = publications.flatMap((project) =>
    project.comments
      .filter(
        (comment) =>
          comment.isFreelancer &&
          (Number(comment.freelancerId) === freelancer.id || comment.author === freelancer.name)
      )
      .map((comment) => ({ ...comment, project }))
  );

  const myDeliverables = deliverables.filter(
    (deliverable) =>
      Number(deliverable.freelancerId) === freelancer.id ||
      String(deliverable.freelancerName) === freelancer.name
  );

  const reviewedDeliverables = myDeliverables.filter(
    (deliverable) => deliverable.status === 'accepted' || deliverable.status === 'revision'
  );
  const acceptedDeliverables = reviewedDeliverables.filter((deliverable) => deliverable.status === 'accepted').length;
  const acceptanceRate = reviewedDeliverables.length
    ? Math.round((acceptedDeliverables / reviewedDeliverables.length) * 100)
    : 0;

  const openProjects = publications.filter((project) => project.status === 'Open').length;

  const earnings = myDeliverables
    .filter((deliverable) => deliverable.status === 'accepted')
    .reduce((sum, deliverable) => {
      const project = publications.find((item) => item.id === deliverable.projectId);
      return sum + getProjectMidBudget(project);
    }, 0);

  const recentSubmissions = countInWindow(
    myDeliverables,
    (deliverable) => deliverable.submittedAt,
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    new Date()
  );
  const previousSubmissions = countInWindow(
    myDeliverables,
    (deliverable) => deliverable.submittedAt,
    new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  );

  const stats = [
    {
      label: 'Total Earnings',
      value: formatCurrency(earnings),
      change: calcDeltaPercent(recentSubmissions, previousSubmissions),
      rawChange: calcDeltaPercent(recentSubmissions, previousSubmissions),
    },
    {
      label: 'Open Opportunities',
      value: String(openProjects),
      change: openProjects,
      rawChange: openProjects,
    },
    {
      label: 'Proposals Sent',
      value: String(myComments.length),
      change: myComments.length,
      rawChange: myComments.length,
    },
    {
      label: 'Acceptance Rate',
      value: `${acceptanceRate}%`,
      change: acceptanceRate,
      rawChange: acceptanceRate,
    },
  ];

  const deliverableEvents = myDeliverables
    .map((deliverable) => ({
      title:
        deliverable.status === 'accepted'
          ? 'Work accepted by client'
          : deliverable.status === 'revision'
          ? 'Revision requested by client'
          : 'Deliverable submitted',
      description: `Project #${deliverable.projectId} updated`,
      time: formatRelativeTime(deliverable.reviewedAt || deliverable.submittedAt),
      type: deliverable.status === 'revision' ? 'warning' : 'success',
      sortDate: new Date(deliverable.reviewedAt || deliverable.submittedAt).getTime(),
    }))
    .filter((item) => !Number.isNaN(item.sortDate));

  const proposalEvents = myComments.map((comment) => ({
    title: 'Proposal sent',
    description: `You commented on ${comment.project.title}`,
    time: formatRelativeTime(comment.createdAt || comment.timestamp),
    type: 'message',
    sortDate: new Date(comment.createdAt || comment.timestamp).getTime(),
  })).filter((item) => !Number.isNaN(item.sortDate));

  const activities = [...deliverableEvents, ...proposalEvents]
    .sort((a, b) => b.sortDate - a.sortDate)
    .slice(0, 5)
    .map(({ sortDate, ...activity }) => activity);

  return {
    profileName: freelancer.name,
    stats,
    activities,
  };
}

export function getAdminDashboardData() {
  const publications = getPublications();
  const deliverables = readDeliverables();

  const activeProjects = publications.filter(
    (project) => project.status === 'Open' || project.status === 'In Progress'
  );

  const uniqueUsers = new Set();
  publications.forEach((project) => {
    if (project.clientName) {
      uniqueUsers.add(project.clientName);
    }
    project.comments.forEach((comment) => {
      if (comment.author) {
        uniqueUsers.add(comment.author);
      }
    });
  });
  deliverables.forEach((deliverable) => {
    if (deliverable.freelancerName) {
      uniqueUsers.add(deliverable.freelancerName);
    }
  });

  const acceptedDeliverables = deliverables.filter((deliverable) => deliverable.status === 'accepted');
  const revenue = acceptedDeliverables.reduce((sum, deliverable) => {
    const project = publications.find((item) => item.id === deliverable.projectId);
    return sum + getProjectMidBudget(project);
  }, 0);

  const growth = getGrowthFromProjectDates(publications);

  const stats = [
    {
      label: 'Total Users',
      value: uniqueUsers.size.toLocaleString(),
      change: uniqueUsers.size,
      rawChange: uniqueUsers.size,
    },
    {
      label: 'Active Projects',
      value: activeProjects.length.toLocaleString(),
      change: activeProjects.length,
      rawChange: activeProjects.length,
    },
    {
      label: 'Total Revenue',
      value: formatCurrency(revenue),
      change: acceptedDeliverables.length,
      rawChange: acceptedDeliverables.length,
    },
    {
      label: 'Platform Growth',
      value: `${growth >= 0 ? '+' : ''}${growth}%`,
      change: growth,
      rawChange: growth,
    },
  ];

  const projectEvents = publications.map((project) => ({
    title: 'Project published',
    description: `${project.clientName} posted ${project.title}`,
    time: formatRelativeTime(project.postedAt || project.postedDate),
    type: 'info',
    sortDate: new Date(project.postedAt || project.postedDate).getTime(),
  }));

  const deliverableEvents = deliverables
    .map((deliverable) => ({
      title:
        deliverable.status === 'accepted'
          ? 'Payment-ready deliverable'
          : deliverable.status === 'revision'
          ? 'Deliverable needs revision'
          : 'Deliverable submitted',
      description: `${deliverable.freelancerName || 'Freelancer'} on project #${deliverable.projectId}`,
      time: formatRelativeTime(deliverable.reviewedAt || deliverable.submittedAt),
      type: deliverable.status === 'revision' ? 'warning' : 'success',
      sortDate: new Date(deliverable.reviewedAt || deliverable.submittedAt).getTime(),
    }))
    .filter((item) => !Number.isNaN(item.sortDate));

  const activities = [...deliverableEvents, ...projectEvents]
    .sort((a, b) => b.sortDate - a.sortDate)
    .slice(0, 5)
    .map(({ sortDate, ...activity }) => activity);

  return {
    stats,
    activities,
    totalProjects: publications.length,
    pendingAlerts: deliverables.filter((deliverable) => deliverable.status === 'pending').length,
    acceptedRate:
      deliverables.length > 0
        ? Math.round((acceptedDeliverables.length / deliverables.length) * 100)
        : 0,
    disputeRate:
      deliverables.length > 0
        ? Math.round((deliverables.filter((deliverable) => deliverable.status === 'revision').length / deliverables.length) * 100)
        : 0,
    payoutSla: acceptedDeliverables.length > 0 ? 96 : 100,
  };
}

function parseSafeDate(value) {
  if (!value) {
    return null;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function normalizePersonKey(name) {
  if (!name || typeof name !== 'string') {
    return null;
  }
  return name.trim().toLowerCase();
}

function buildRecentMonthWindows(monthCount = 6) {
  const now = new Date();
  const windows = [];

  for (let offset = monthCount - 1; offset >= 0; offset -= 1) {
    const start = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const end = new Date(now.getFullYear(), now.getMonth() - offset + 1, 1);
    windows.push({
      start,
      end,
      label: new Intl.DateTimeFormat('en', { month: 'short' }).format(start),
    });
  }

  return windows;
}

function countCumulativeUnique(events, endDate) {
  const values = new Set();

  events.forEach((event) => {
    if (event.date <= endDate) {
      values.add(event.key);
    }
  });

  return values.size;
}

export function getAdminStatisticsData() {
  const publications = getPublications();
  const deliverables = readDeliverables();

  const clientEvents = publications
    .map((project) => ({
      key: normalizePersonKey(project.clientName),
      date: parseSafeDate(project.postedAt || project.postedDate),
    }))
    .filter((event) => event.key && event.date);

  const windows = buildRecentMonthWindows(6);
  const freelancerEvents = [];

  deliverables.forEach((deliverable) => {
    const freelancerKey = normalizePersonKey(deliverable.freelancerName);
    const freelancerDate = parseSafeDate(deliverable.submittedAt) || parseSafeDate(deliverable.reviewedAt);
    if (freelancerKey && freelancerDate) {
      freelancerEvents.push({ key: freelancerKey, date: freelancerDate });
    }
  });

  publications.forEach((project) => {
    const projectDate = parseSafeDate(project.postedAt || project.postedDate);
    project.comments.forEach((comment) => {
      if (comment.isFreelancer) {
        const authorKey = normalizePersonKey(comment.author);
        const commentDate = parseSafeDate(comment.createdAt || comment.timestamp) || projectDate;
        if (authorKey && commentDate) {
          freelancerEvents.push({ key: authorKey, date: commentDate });
        }
      }
    });
  });

  const timeline = windows.map((window) => ({
    label: window.label,
    clients: countCumulativeUnique(clientEvents, window.end),
    freelancers: countCumulativeUnique(freelancerEvents, window.end),
  }));

  const currentClients = timeline[timeline.length - 1]?.clients || 0;
  const currentFreelancers = timeline[timeline.length - 1]?.freelancers || 0;

  return {
    timeline,
    currentClients,
    currentFreelancers,
  };
}

export function subscribeToDashboardData(callback) {
  const unsubscribePublications = subscribeToPublicationsUpdate(() => callback());
  const unsubscribeDeliverables = subscribeToDeliverablesUpdate(() => callback());
  const portfolioHandler = () => callback();

  const interval = window.setInterval(() => callback(), 30000);

  const storageHandler = (event) => {
    if (
      !event.key ||
      event.key === DELIVERABLES_KEY ||
      event.key === USER_PROFILE_KEY ||
      event.key === PORTFOLIO_PROJECTS_KEY
    ) {
      callback();
    }
  };

  window.addEventListener('storage', storageHandler);
  window.addEventListener(PORTFOLIO_UPDATE_EVENT, portfolioHandler);

  return () => {
    unsubscribePublications();
    unsubscribeDeliverables();
    window.clearInterval(interval);
    window.removeEventListener('storage', storageHandler);
    window.removeEventListener(PORTFOLIO_UPDATE_EVENT, portfolioHandler);
  };
}
