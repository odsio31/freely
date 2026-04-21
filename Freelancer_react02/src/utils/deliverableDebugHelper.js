/**
 * DELIVERABLE SYSTEM DEBUG HELPER
 * ===============================
 * Outils pour tester et déboguer le système de livraison
 * 
 * Utilisation dans la console du navigateur:
 * import { deliverableTestHelper } from './src/utils/deliverableDebugHelper';
 * 
 * Ou directement:
 * Store this in window for easy access:
 * window.deliverableTestHelper = deliverableTestHelper;
 */

/**
 * Crée un test de livrable complet avec fichiers simulés
 * @param {string} projectId - ID du projet
 * @param {string} freelancerId - ID du freelancer
 * @param {string} freelancerName - Nom du freelancer
 * @returns {object} Le livrable créé
 */
export const createTestDeliverable = (
  projectId = 'project_test_1',
  freelancerId = 'freelancer_1',
  freelancerName = 'Freelancer Test'
) => {
  const deliverable = {
    id: `deliverable_${Date.now()}`,
    projectId,
    freelancerId,
    freelancerName,
    status: 'pending',
    message: `Livrable de test créé le ${new Date().toLocaleString('fr-FR')}`,
    files: [
      {
        id: 'file_1',
        name: 'design_mockup.psd',
        size: '45 MB',
        type: 'image/psd',
        url: '/downloads/design_mockup.psd'
      },
      {
        id: 'file_2',
        name: 'specifications.pdf',
        size: '2.5 MB',
        type: 'application/pdf',
        url: '/downloads/specifications.pdf'
      },
      {
        id: 'file_3',
        name: 'preview.jpg',
        size: '1.2 MB',
        type: 'image/jpeg',
        url: '/downloads/preview.jpg'
      }
    ],
    timeline: [
      {
        action: 'Travail soumis',
        timestamp: new Date().toISOString(),
        actor: freelancerId
      }
    ],
    clientFeedback: null,
    paymentReleased: false,
    timestamp: new Date().toISOString()
  };

  // Sauvegarder dans localStorage
  const deliverables = JSON.parse(
    localStorage.getItem('projectDeliverables') || '[]'
  );
  deliverables.push(deliverable);
  localStorage.setItem('projectDeliverables', JSON.stringify(deliverables));

  console.log('✅ Livrable de test créé:', deliverable);
  return deliverable;
};

/**
 * Accepte un livrable de test et libère le paiement
 * @param {string} deliverableId - ID du livrable
 * @param {string} clientFeedback - Feedback optionnel
 */
export const acceptTestDeliverable = (
  deliverableId,
  clientFeedback = 'Test acceptation - Excellent travail!'
) => {
  const deliverables = JSON.parse(
    localStorage.getItem('projectDeliverables') || '[]'
  );

  const found = deliverables.find((d) => d.id === deliverableId);
  if (!found) {
    console.error('❌ Livrable non trouvé:', deliverableId);
    return null;
  }

  // Mettre à jour le statut
  found.status = 'accepted';
  found.clientFeedback = clientFeedback;
  found.paymentReleased = true;

  // Ajouter à la timeline
  found.timeline.push({
    action: 'Travail accepté',
    timestamp: new Date().toISOString(),
    actor: 'client'
  });

  found.timeline.push({
    action: 'Paiement libéré',
    timestamp: new Date().toISOString(),
    actor: 'client'
  });

  // Sauvegarder
  localStorage.setItem('projectDeliverables', JSON.stringify(deliverables));

  console.log('✅ Livrable accepté:', found);
  return found;
};

/**
 * Rejette un livrable et demande une révision
 * @param {string} deliverableId - ID du livrable
 * @param {string} feedback - Feedback pour la révision
 */
export const requestRevision = (
  deliverableId,
  feedback = 'Test révision - Veuillez ajuster les couleurs'
) => {
  const deliverables = JSON.parse(
    localStorage.getItem('projectDeliverables') || '[]'
  );

  const found = deliverables.find((d) => d.id === deliverableId);
  if (!found) {
    console.error('❌ Livrable non trouvé:', deliverableId);
    return null;
  }

  // Mettre à jour le statut
  found.status = 'revision';
  found.clientFeedback = feedback;

  // Ajouter à la timeline
  found.timeline.push({
    action: 'Révision demandée',
    timestamp: new Date().toISOString(),
    actor: 'client'
  });

  // Sauvegarder
  localStorage.setItem('projectDeliverables', JSON.stringify(deliverables));

  console.log('✅ Révision demandée:', found);
  return found;
};

/**
 * Obtient un livrable par ID
 * @param {string} deliverableId - ID du livrable
 * @returns {object|null} Le livrable ou null
 */
export const getDeliverableById = (deliverableId) => {
  const deliverables = JSON.parse(
    localStorage.getItem('projectDeliverables') || '[]'
  );
  const found = deliverables.find((d) => d.id === deliverableId);

  if (found) {
    console.log('✅ Livrable trouvé:', found);
  } else {
    console.warn('⚠️ Livrable non trouvé:', deliverableId);
  }

  return found || null;
};

/**
 * Obtient tous les livrables d'un projet
 * @param {string} projectId - ID du projet
 * @returns {array} Livrables du projet
 */
export const getProjectDeliverables = (projectId) => {
  const deliverables = JSON.parse(
    localStorage.getItem('projectDeliverables') || '[]'
  );
  const filtered = deliverables.filter((d) => d.projectId === projectId);

  console.log(`✅ ${filtered.length} livrable(s) pour le projet ${projectId}:`, filtered);
  return filtered;
};

/**
 * Affiche tous les livrables stockés
 */
export const showAllDeliverables = () => {
  const deliverables = JSON.parse(
    localStorage.getItem('projectDeliverables') || '[]'
  );

  console.log('📋 TOUS LES LIVRABLES STOCKÉS:');
  console.table(
    deliverables.map((d) => ({
      id: d.id,
      project: d.projectId,
      freelancer: d.freelancerName,
      status: d.status,
      files: d.files.length,
      paymentReleased: d.paymentReleased
    }))
  );

  return deliverables;
};

/**
 * Affiche les statistiques des livrables
 */
export const getDeliverableStats = () => {
  const deliverables = JSON.parse(
    localStorage.getItem('projectDeliverables') || '[]'
  );

  const stats = {
    total: deliverables.length,
    pending: deliverables.filter((d) => d.status === 'pending').length,
    accepted: deliverables.filter((d) => d.status === 'accepted').length,
    revision: deliverables.filter((d) => d.status === 'revision').length,
    rejected: deliverables.filter((d) => d.status === 'rejected').length,
    paymentReleased: deliverables.filter((d) => d.paymentReleased).length,
    totalFiles: deliverables.reduce((sum, d) => sum + (d.files?.length || 0), 0)
  };

  console.log('📊 STATISTIQUES DES LIVRABLES:');
  console.table(stats);

  return stats;
};

/**
 * Simule le workflow complet d'un livrable
 * De la soumission à l'acceptation
 */
export const simulateFullWorkflow = () => {
  console.log('🚀 Simulation du workflow complet...\n');

  // 1. Créer un livrable
  console.log('1️⃣ Création du livrable...');
  const deliverable = createTestDeliverable(
    'project_workflow_test',
    'freelancer_2',
    'Sara'
  );
  const deliverableId = deliverable.id;

  console.log('\n2️⃣ Affichage du livrable en attente...');
  getDeliverableById(deliverableId);

  console.log('\n3️⃣ Commande client: demander une révision...');
  requestRevision(
    deliverableId,
    'Veuillez augmenter la taille du logo et ajuster les couleurs'
  );

  console.log('\n4️⃣ Affichage après révision demandée...');
  getDeliverableById(deliverableId);

  console.log('\n5️⃣ Simulation: Freelancer resoummet après révision...');
  const updatedDeliverables = JSON.parse(
    localStorage.getItem('projectDeliverables') || '[]'
  );
  const updated = updatedDeliverables.find((d) => d.id === deliverableId);
  if (updated) {
    updated.message = 'Version révisée - Corrections apportées';
    updated.status = 'pending'; // Redevient en attente
    updated.timeline.push({
      action: 'Itération révisée soumise',
      timestamp: new Date().toISOString(),
      actor: 'freelancer'
    });
    localStorage.setItem('projectDeliverables', JSON.stringify(updatedDeliverables));
  }

  console.log('\n6️⃣ Client accepte le livrable...');
  acceptTestDeliverable(deliverableId, 'Parfait! Excellent travail, merci!');

  console.log('\n7️⃣ Affichage final du livrable accepté...');
  getDeliverableById(deliverableId);

  console.log('\n✅ Workflow complet simulé avec succès!');
};

/**
 * Nettoie tous les livrables de test
 */
export const clearAllDeliverables = () => {
  localStorage.removeItem('projectDeliverables');
  console.log('🧹 Tous les livrables ont été supprimés');
};

/**
 * Simulate file upload errors (for testing error handling)
 */
export const simulateUploadError = () => {
  console.log('❌ Simulation d\'erreur d\'upload...');
  throw new Error('Erreur de mise en ligne des fichiers - localStorage plein');
};

/**
 * Vérifie l'intégrité des données des livrables
 */
export const validateDeliverables = () => {
  const deliverables = JSON.parse(
    localStorage.getItem('projectDeliverables') || '[]'
  );

  console.log('🔍 Vérification de l\'intégrité...\n');

  const issues = [];

  deliverables.forEach((deliv, index) => {
    // Vérifier les champs obligatoires
    if (!deliv.id) issues.push(`Livrable ${index}: ID manquant`);
    if (!deliv.projectId) issues.push(`Livrable ${index}: projectId manquant`);
    if (!deliv.freelancerId) issues.push(`Livrable ${index}: freelancerId manquant`);
    if (!deliv.status || !['pending', 'accepted', 'revision', 'rejected'].includes(deliv.status)) {
      issues.push(`Livrable ${index}: statut invalide`);
    }
    if (!Array.isArray(deliv.files)) {
      issues.push(`Livrable ${index}: fichiers non valides`);
    }
    if (!Array.isArray(deliv.timeline)) {
      issues.push(`Livrable ${index}: timeline non valide`);
    }
  });

  if (issues.length === 0) {
    console.log('✅ Tous les livrables sont valides!');
  } else {
    console.log('⚠️ Problèmes détectés:');
    issues.forEach((issue) => console.log(`  - ${issue}`));
  }

  return {
    isValid: issues.length === 0,
    issues,
    count: deliverables.length
  };
};

/**
 * Exporte les livrables en JSON pour backup
 */
export const exportDeliverables = () => {
  const deliverables = JSON.parse(
    localStorage.getItem('projectDeliverables') || '[]'
  );

  const json = JSON.stringify(deliverables, null, 2);
  console.log('📤 Données complètes des livrables:');
  console.log(json);

  // Également copier dans le presse-papiers
  navigator.clipboard.writeText(json).catch(() => {
    console.log('(Copie au presse-papiers non disponible)');
  });

  return deliverables;
};

/**
 * Importe les livrables depuis JSON
 */
export const importDeliverables = (jsonString) => {
  try {
    const deliverables = JSON.parse(jsonString);
    localStorage.setItem('projectDeliverables', JSON.stringify(deliverables));
    console.log('✅ Livrables importés:', deliverables.length);
    return deliverables;
  } catch (error) {
    console.error('❌ Erreur lors de l\'import:', error.message);
    return null;
  }
};

/**
 * Helper pour les tests rapides - affiche un menu
 */
export const deliverableTestHelper = {
  // Créer
  create: createTestDeliverable,
  createTest: () => createTestDeliverable(),

  // Modifier
  accept: acceptTestDeliverable,
  reject: requestRevision,

  // Consulter
  get: getDeliverableById,
  getProject: getProjectDeliverables,
  showAll: showAllDeliverables,
  stats: getDeliverableStats,

  // Workflow
  workflow: simulateFullWorkflow,

  // Maintenance
  clear: clearAllDeliverables,
  validate: validateDeliverables,
  export: exportDeliverables,
  import: importDeliverables,

  // Info
  help: () => {
    console.log(`
╔════════════════════════════════════════════════════════════════╗
║         DELIVERABLE TEST HELPER - COMMANDES DISPONIBLES        ║
╚════════════════════════════════════════════════════════════════╝

📦 CRÉER:
  deliverableTestHelper.create()          - Créer un livrable de test
  deliverableTestHelper.createTest()      - Alias de create()

✅ ACCEPTER:
  deliverableTestHelper.accept(id, feedback)  - Accepter un livrable

⚠️  RÉVISION:
  deliverableTestHelper.reject(id, feedback)  - Demander une révision

📋 CONSULTER:
  deliverableTestHelper.get(id)           - Obtenir un livrable par ID
  deliverableTestHelper.getProject(id)    - Obtenir les livrables d'un projet
  deliverableTestHelper.showAll()         - Afficher tous les livrables
  deliverableTestHelper.stats()           - Afficher les statistiques

🚀 WORKFLOW:
  deliverableTestHelper.workflow()        - Simuler un workflow complet

🧹 MAINTENANCE:
  deliverableTestHelper.clear()           - Supprimer tous les livrables
  deliverableTestHelper.validate()        - Vérifier l'intégrité
  deliverableTestHelper.export()          - Exporter en JSON
  deliverableTestHelper.import(json)      - Importer depuis JSON

💡 EXEMPLE D'UTILISATION:
  1. deliverableTestHelper.create()
  2. deliverableTestHelper.showAll()
  3. deliverableTestHelper.workflow()
  4. deliverableTestHelper.stats()
    `);
  }
};

// Export pour les tests
export default deliverableTestHelper;
