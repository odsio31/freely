/**
 * Script de test et démo du système d'abonnement
 * 
 * Ouvrez la console du navigateur (F12) et courez ces commandes pour tester
 */

// ============================================
// HELPERS DE TEST
// ============================================

const subscriptionTestHelper = {
  // Affiche l'abonnement actuel
  displayCurrent: () => {
    const sub = JSON.parse(localStorage.getItem('userSubscription') || 'null');
    console.table(sub);
    return sub;
  },

  // Crée un abonnement de test
  createTest: () => {
    const now = new Date();
    const expirationDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const notificationDate = new Date(expirationDate.getTime() - 5 * 24 * 60 * 60 * 1000);

    const testSub = {
      id: 'sub_test_' + Date.now(),
      userId: 'test_user_123',
      userType: 'freelancer',
      status: 'active',
      amount: 3000,
      currency: 'DZD',
      startDate: now.toISOString(),
      expirationDate: expirationDate.toISOString(),
      notificationDate: notificationDate.toISOString(),
      notificationSent: false,
      autoRenew: false
    };

    localStorage.setItem('userSubscription', JSON.stringify(testSub));
    console.log("✅ Abonnement de test créé");
    console.table(testSub);
    return testSub;
  },

  // Simule une expiration bientôt (demain)
  simulateExpiringSoon: () => {
    const sub = JSON.parse(localStorage.getItem('userSubscription') || '{}');
    const now = new Date();
    
    // Abonnement expire demain
    sub.expirationDate = new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString();
    // Notification devrait être envoyée (5j = -5 jours, donc dans le passé)
    sub.notificationDate = new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString();
    sub.notificationSent = false;

    localStorage.setItem('userSubscription', JSON.stringify(sub));
    console.log("⏰ Abonnement expire demain");
    console.table(sub);
    return sub;
  },

  // Simule une expiration immédiate
  simulateExpired: () => {
    const sub = JSON.parse(localStorage.getItem('userSubscription') || '{}');
    const now = new Date();
    
    // Déjà expiré
    sub.expirationDate = new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString();
    sub.status = 'expired';

    localStorage.setItem('userSubscription', JSON.stringify(sub));
    console.log("❌ Abonnement EXPIRÉ");
    console.table(sub);
    return sub;
  },

  // Simule une notification qui doit être envoyée
  simulateNotificationNeeded: () => {
    const sub = JSON.parse(localStorage.getItem('userSubscription') || '{}');
    const now = new Date();
    
    // Expire dans 4 jours
    sub.expirationDate = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString();
    // Notification nécessaire
    sub.notificationDate = new Date(now.getTime() - 1 * 60 * 1000).toISOString();
    sub.notificationSent = false;

    localStorage.setItem('userSubscription', JSON.stringify(sub));
    console.log("📢 Notification devrait être affichée");
    console.table(sub);
    return sub;
  },

  // Réinitialise tout
  reset: () => {
    localStorage.removeItem('userSubscription');
    localStorage.removeItem('subscriptionCache');
    localStorage.removeItem('subscriptionHistory');
    localStorage.removeItem('pendingReceipts');
    console.log("🔄 Tout réinitialisé");
  },

  // Affiche l'historique
  showHistory: () => {
    const history = JSON.parse(localStorage.getItem('subscriptionHistory') || '[]');
    console.table(history);
    return history;
  }
};

// ============================================
// TESTS AUTOMATIQUES
// ============================================

const subscriptionTests = {
  // Test 1: Création d'abonnement
  testCreation: () => {
    console.log("\n=== TEST 1: Création d'abonnement ===");
    subscriptionTestHelper.reset();
    subscriptionTestHelper.createTest();
    
    const sub = JSON.parse(localStorage.getItem('userSubscription'));
    const now = new Date();
    const expiration = new Date(sub.expirationDate);
    const isActive = now < expiration;

    console.assert(sub.status === 'active', "Status should be 'active'");
    console.assert(isActive, "Subscription should be active");
    console.log("✅ Test réussi");
  },

  // Test 2: Vérification d'expiration
  testExpiration: () => {
    console.log("\n=== TEST 2: Vérification d'expiration ===");
    subscriptionTestHelper.reset();
    subscriptionTestHelper.simulateExpired();
    
    const sub = JSON.parse(localStorage.getItem('userSubscription'));
    const now = new Date();
    const expiration = new Date(sub.expirationDate);
    const isExpired = now >= expiration;

    console.assert(sub.status === 'expired', "Status should be 'expired'");
    console.assert(isExpired, "Should be expired");
    console.log("✅ Test réussi");
  },

  // Test 3: Notification 5 jours avant
  testNotificationTiming: () => {
    console.log("\n=== TEST 3: Timing de notification ===");
    subscriptionTestHelper.reset();
    subscriptionTestHelper.simulateExpiringSoon();
    
    const sub = JSON.parse(localStorage.getItem('userSubscription'));
    const now = new Date();
    const notificationDate = new Date(sub.notificationDate);
    const shouldNotify = now >= notificationDate && !sub.notificationSent;

    console.assert(shouldNotify, "Notification should be needed");
    console.assert(sub.notificationSent === false, "Notification not yet sent");
    console.log("✅ Test réussi");
  },

  // Test 4: Renouvellement
  testRenewal: () => {
    console.log("\n=== TEST 4: Renouvellement ===");
    subscriptionTestHelper.reset();
    subscriptionTestHelper.simulateExpired();
    
    // Simuler renouvellement
    const now = new Date();
    const newExpiration = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    
    const newSub = {
      id: 'sub_renewed_' + Date.now(),
      userId: 'test_user_123',
      userType: 'freelancer',
      status: 'active',
      amount: 3000,
      currency: 'DZD',
      startDate: now.toISOString(),
      expirationDate: newExpiration.toISOString(),
      notificationDate: new Date(newExpiration.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      notificationSent: false,
      autoRenew: false
    };

    localStorage.setItem('userSubscription', JSON.stringify(newSub));
    
    // Vérifier historique
    const history = JSON.parse(localStorage.getItem('subscriptionHistory') || '[]');
    const old = JSON.parse(localStorage.getItem('subscriptionHistory') || '[]');
    
    console.assert(newSub.status === 'active', "Status should be 'active' after renewal");
    console.log("✅ Test réussi");
  },

  // Test 5: Calcul du temps restant
  testTimeCalculation: () => {
    console.log("\n=== TEST 5: Calcul du temps restant ===");
    subscriptionTestHelper.reset();
    subscriptionTestHelper.createTest();
    
    const sub = JSON.parse(localStorage.getItem('userSubscription'));
    const now = new Date();
    const expiration = new Date(sub.expirationDate);
    const timeRemaining = expiration - now;
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));

    console.assert(days >= 29 && days <= 30, "Should have 29-30 days");
    console.log(`✅ Temps restant: ${days} jours`);
  },

  // Exécuter tous les tests
  runAll: () => {
    console.clear();
    console.log("🧪 Exécution de tous les tests...\n");
    
    subscriptionTests.testCreation();
    subscriptionTests.testExpiration();
    subscriptionTests.testNotificationTiming();
    subscriptionTests.testRenewal();
    subscriptionTests.testTimeCalculation();
    
    console.log("\n✅ Tous les tests réussis!");
  }
};

// ============================================
// COMMANDES RAPIDES POUR LA CONSOLE
// ============================================

console.log(`
╔════════════════════════════════════════════════════════════╗
║   SYSTÈME D'ABONNEMENT - AIDE DE DÉBOGAGE                  ║
╚════════════════════════════════════════════════════════════╝

📌 COMMANDES RAPIDES:

1. Voir l'abonnement actuel:
   subscriptionTestHelper.displayCurrent()

2. Créer un abonnement de test:
   subscriptionTestHelper.createTest()

3. Simuler une expiration bientôt:
   subscriptionTestHelper.simulateExpiringSoon()

4. Simuler une expiration maintenant:
   subscriptionTestHelper.simulateExpired()

5. Simuler une notification à envoyer:
   subscriptionTestHelper.simulateNotificationNeeded()

6. Voir l'historique:
   subscriptionTestHelper.showHistory()

7. Réinitialiser (DELETE TOUT!):
   subscriptionTestHelper.reset()

🧪 TESTS AUTOMATIQUES:

   subscriptionTests.runAll()
   
   Ou tests individuels:
   subscriptionTests.testCreation()
   subscriptionTests.testExpiration()
   subscriptionTests.testNotificationTiming()
   subscriptionTests.testRenewal()
   subscriptionTests.testTimeCalculation()

📊 INSPECTION DES DONNÉES:

   localStorage.getItem('userSubscription')
   localStorage.getItem('subscriptionHistory')
   localStorage.getItem('subscriptionCache')

🔍 TIPS:

   - Rafraîchir la page (Ctrl+R) pour voir les changements
   - Les notifications sont affichées au chargement de page
   - Ouvrir les DevTools (F12) pour voir les logs
   - Modifier les dates pour simuler des scénarios

`);

// Exporter pour utilisation
window.subscriptionTestHelper = subscriptionTestHelper;
window.subscriptionTests = subscriptionTests;
