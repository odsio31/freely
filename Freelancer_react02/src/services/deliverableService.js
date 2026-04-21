/**
 * Service de gestion des livraisons de projets
 * Permet aux freelancers de soumettre le travail et aux clients d'accepter/refuser
 */

const DELIVERABLES_KEY = 'projectDeliverables';
const DELIVERABLES_UPDATE_EVENT = 'project-deliverables-updated';

function notifyDeliverablesUpdated() {
  window.dispatchEvent(new Event(DELIVERABLES_UPDATE_EVENT));
}

export const deliverableService = {
  /**
   * Créer une nouvelle livraison
   */
  submitDeliverable: (projectId, freelancerId, freelancerName, files, message) => {
    const deliverable = {
      id: 'deliv_' + Date.now(),
      projectId,
      freelancerId,
      freelancerName,
      status: 'pending', // pending, accepted, rejected, revision
      submittedAt: new Date().toISOString(),
      submittedBy: 'freelancer',
      message: message,
      files: files.map(f => ({
        id: 'file_' + Date.now() + Math.random(),
        name: f.name,
        size: f.size,
        type: f.type,
        url: f.url, // Simule une URL (en prod: upload à serveur)
        uploadedAt: new Date().toISOString()
      })),
      clientReview: null,
      clientDecision: null,
      clientFeedback: null,
      reviewedAt: null,
      timeline: []
    };

    // Ajouter à la liste des livraisons
    const deliverables = JSON.parse(localStorage.getItem(DELIVERABLES_KEY) || '[]');
    deliverables.push(deliverable);
    localStorage.setItem(DELIVERABLES_KEY, JSON.stringify(deliverables));
    notifyDeliverablesUpdated();

    // Ajouter à la timeline
    deliverableService.addTimeline(deliverable.id, {
      action: 'submitted',
      actor: 'freelancer',
      actorName: freelancerName,
      message: 'Submitted work for review',
      timestamp: new Date().toISOString()
    });

    return deliverable;
  },

  /**
   * Accepter une livraison (client)
   */
  acceptDeliverable: (deliverableId, clientFeedback = '', shouldRelasePayment = true) => {
    const deliverables = JSON.parse(localStorage.getItem(DELIVERABLES_KEY) || '[]');
    const deliverable = deliverables.find(d => d.id === deliverableId);

    if (!deliverable) return null;

    deliverable.status = 'accepted';
    deliverable.clientDecision = 'accepted';
    deliverable.clientReview = 'accepted';
    deliverable.clientFeedback = clientFeedback;
    deliverable.reviewedAt = new Date().toISOString();

    localStorage.setItem(DELIVERABLES_KEY, JSON.stringify(deliverables));
    notifyDeliverablesUpdated();

    // Ajouter à la timeline
    deliverableService.addTimeline(deliverableId, {
      action: 'accepted',
      actor: 'client',
      actorName: 'Client',
      message: clientFeedback || 'Accepted the work',
      timestamp: new Date().toISOString()
    });

    // Marquer paiement comme libéré (si applicable)
    if (shouldRelasePayment) {
      deliverableService.releasePayment(deliverableId);
    }

    return deliverable;
  },

  /**
   * Rejeter une livraison (client)
   */
  rejectDeliverable: (deliverableId, clientFeedback) => {
    const deliverables = JSON.parse(localStorage.getItem(DELIVERABLES_KEY) || '[]');
    const deliverable = deliverables.find(d => d.id === deliverableId);

    if (!deliverable) return null;

    deliverable.status = 'revision';
    deliverable.clientDecision = 'rejected';
    deliverable.clientFeedback = clientFeedback;
    deliverable.reviewedAt = new Date().toISOString();

    localStorage.setItem(DELIVERABLES_KEY, JSON.stringify(deliverables));
    notifyDeliverablesUpdated();

    // Ajouter à la timeline
    deliverableService.addTimeline(deliverableId, {
      action: 'rejected',
      actor: 'client',
      actorName: 'Client',
      message: `Revision request: ${clientFeedback}`,
      timestamp: new Date().toISOString()
    });

    return deliverable;
  },

  /**
   * Obtenir une livraison spécifique
   */
  getDeliverable: (deliverableId) => {
    const deliverables = JSON.parse(localStorage.getItem(DELIVERABLES_KEY) || '[]');
    return deliverables.find(d => d.id === deliverableId);
  },

  /**
   * Obtenir les livraisons d'un projet
   */
  getProjectDeliverables: (projectId) => {
    const deliverables = JSON.parse(localStorage.getItem(DELIVERABLES_KEY) || '[]');
    return deliverables.filter(d => d.projectId === projectId);
  },

  /**
   * Obtenir les livraisons d'un freelancer
   */
  getFreelancerDeliverables: (freelancerId) => {
    const deliverables = JSON.parse(localStorage.getItem(DELIVERABLES_KEY) || '[]');
    return deliverables.filter(d => d.freelancerId === freelancerId);
  },

  /**
   * Libérer le paiement
   */
  releasePayment: (deliverableId) => {
    const deliverables = JSON.parse(localStorage.getItem(DELIVERABLES_KEY) || '[]');
    const deliverable = deliverables.find(d => d.id === deliverableId);

    if (!deliverable) return null;

    deliverable.paymentStatus = 'released';
    deliverable.paymentReleasedAt = new Date().toISOString();

    localStorage.setItem(DELIVERABLES_KEY, JSON.stringify(deliverables));
    notifyDeliverablesUpdated();

    // Ajouter à la timeline
    deliverableService.addTimeline(deliverableId, {
      action: 'payment_released',
      actor: 'admin',
      actorName: 'System',
      message: 'Payment released to freelancer',
      timestamp: new Date().toISOString()
    });

    return deliverable;
  },

  /**
   * Ajouter un événement à la timeline
   */
  addTimeline: (deliverableId, timelineEvent) => {
    const deliverables = JSON.parse(localStorage.getItem(DELIVERABLES_KEY) || '[]');
    const deliverable = deliverables.find(d => d.id === deliverableId);

    if (!deliverable) return null;

    if (!deliverable.timeline) {
      deliverable.timeline = [];
    }

    deliverable.timeline.push(timelineEvent);
    localStorage.setItem(DELIVERABLES_KEY, JSON.stringify(deliverables));
    notifyDeliverablesUpdated();

    return deliverable;
  },

  /**
   * Obtenir tous les fichiers d'une livraison
   */
  getFiles: (deliverableId) => {
    const deliverable = deliverableService.getDeliverable(deliverableId);
    return deliverable?.files || [];
  },

  /**
   * Télécharger un fichier
   */
  downloadFile: (deliverableId, fileId) => {
    const files = deliverableService.getFiles(deliverableId);
    return files.find(f => f.id === fileId);
  },

  /**
   * Nettoyer les livraisons (pour tests)
   */
  clearAll: () => {
    localStorage.removeItem(DELIVERABLES_KEY);
    notifyDeliverablesUpdated();
  }
};

export function subscribeToDeliverablesUpdate(callback) {
  const handler = () => callback();
  window.addEventListener(DELIVERABLES_UPDATE_EVENT, handler);
  return () => window.removeEventListener(DELIVERABLES_UPDATE_EVENT, handler);
}
