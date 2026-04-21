/**
 * Fonction pour créer des données de test de livrable
 * À utiliser dans la console du navigateur pour tester
 */

export function createTestDeliverable() {
  const testDeliverable = {
    id: 'deliv_' + Date.now(),
    projectId: 'project_1', // Match le ChatBox qui cherche 'project_1'
    freelancerId: 'freelancer_1',
    freelancerName: 'Ali Freelancer',
    status: 'pending',
    message: 'Voici le travail complet avec les fichiers demandés. Tous les éléments ont été implémentés selon vos spécifications.',
    files: [
      {
        id: 'file_1',
        name: 'design.figma',
        size: 2048576, // 2 MB
        type: 'application/octet-stream',
        url: 'blob:...'
      },
      {
        id: 'file_2',
        name: 'source_code.zip',
        size: 5242880, // 5 MB
        type: 'application/zip',
        url: 'blob:...'
      },
      {
        id: 'file_3',
        name: 'documentation.pdf',
        size: 1024000, // ~1 MB
        type: 'application/pdf',
        url: 'blob:...'
      }
    ],
    timestamp: new Date().toISOString(),
    submittedAt: new Date().toISOString(),
    timeline: [
      {
        action: 'Livrable soumis',
        timestamp: new Date().toISOString(),
        message: 'Travail initial soumis'
      }
    ],
    clientFeedback: null,
    paymentReleased: false
  };

  // Sauvegarder dans localStorage
  const deliverables = JSON.parse(localStorage.getItem('projectDeliverables') || '[]');
  deliverables.push(testDeliverable);
  localStorage.setItem('projectDeliverables', JSON.stringify(deliverables));

  console.log('✅ Livrable de test créé!', testDeliverable);
  console.log('📍 Voir le LiveCode de test dans ChatBox -> Messages -> "📦 Livrables reçus"');
  
  return testDeliverable;
}

export function deleteAllDeliverables() {
  localStorage.removeItem('projectDeliverables');
  console.log('🗑️ Tous les livrables supprimés');
}

export function showAllDeliverables() {
  const deliverables = JSON.parse(localStorage.getItem('projectDeliverables') || '[]');
  console.log('📦 Tous les livrables:', deliverables);
  return deliverables;
}

// Usage dans la console du navigateur:
// import { createTestDeliverable, deleteAllDeliverables, showAllDeliverables } from './src/utils/deliverableTestData'
// createTestDeliverable() // Créer un livrable de test
// showAllDeliverables() // Afficher tous les livrables
// deleteAllDeliverables() // Supprimer tous les livrables
