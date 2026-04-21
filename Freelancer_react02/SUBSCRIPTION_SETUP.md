# Guide d'intégration du système d'abonnement automatique

## 📋 Vue d'ensemble

Le système d'abonnement automatique comprend:
1. **30 jours d'accès** après activation
2. **Notification 5 jours avant expiration**
3. **Blocage automatique d'accès** après expiration
4. **Conservation des données** lors du renouvellement

---

## 🔧 Fonctionnalités implémentées

### 1. SubscriptionService (`src/services/subscriptionService.js`)
Service utilitaire qui gère:
- Création d'abonnement (30 jours)
- Vérification de l'état (actif/expiré)
- Calcul du temps restant
- Notifications 5 jours avant expiration
- Renouvellement avec conservation des données

### 2. SubscriptionContext (`src/contexts/SubscriptionContext.jsx`)
Hook React qui fournit:
```jsx
const {
  subscription,           // Objet complet de l'abonnement
  isActive,              // Boolean - abonnement actif?
  timeRemaining,         // {days, hours, minutes, totalMs, isExpiring, isExpired}
  shouldNotify,          // Boolean - afficher notification?
  isLoading,             // Boolean - en cours de vérification?
  activateSubscription,  // Function - créer un nouvel abonnement
  renewSubscription,     // Function - renouveler (conservation données)
  dismissNotification,   // Function - marquer notification comme reçue
  notifyExpirationNotification, // Function - signaler affichage notification
  getHistory             // Function - obtenir historique abonnements
} = useSubscription();
```

### 3. SubscriptionGuard & ProtectedRoute
- **SubscriptionGuard**: Wrapper globale qui affiche les notifications
- **ProtectedRoute**: Composante qui protège les routes nécessitant un abonnement

---

## 📱 Utilisation dans les pages

### Exemple 1: Afficher le statut d'abonnement
```jsx
import { useSubscription, SubscriptionStatus } from "../contexts/SubscriptionContext";

function Dashboard() {
  const { timeRemaining, isActive } = useSubscription();

  return (
    <div>
      {isActive && <SubscriptionStatus />}
      <p>Vous avez {timeRemaining?.days} jours restants</p>
    </div>
  );
}
```

### Exemple 2: Protéger une route
Dans `App.jsx`, les routes dashboard sont déjà protégées:
```jsx
<Route path="/dashboard-client" element={
  <ProtectedRoute>
    <DashboardClient />
  </ProtectedRoute>
} />
```

Si l'abonnement expire:
- Page affichera "Accès refusé"
- Lien de renouvellement à `/subscription`

### Exemple 3: Utiliser le hook dans un composant
```jsx
import { useSubscription } from "../contexts/SubscriptionContext";

function MyComponent() {
  const { isActive, timeRemaining } = useSubscription();

  if (!isActive) {
    return <p>Veuillez activer votre abonnement</p>;
  }

  return (
    <div>
      <h2>Bienvenue!</h2>
      <p>Temps restant: {timeRemaining.days} jours</p>
    </div>
  );
}
```

---

## 🔔 Système de notifications

### Notification automatique 5 jours avant expiration
- Affichée automatiquement via `SubscriptionGuard`
- Titre: "⏰ Votre abonnement expire bientôt!"
- Message: Affiche jours et heures restants
- Son de notification joué

### Notification d'expiration
- Si l'utilisateur a un abonnement expiré
- Affichée lors du changement de tab
- Titre: "❌ Abonnement expiré"

### Notification de renouvellement
- Affichée après activation/renouvellement
- Titre: "✅ Abonnement activé/renouvelé!"
- Message: Explique les 30 jours et notification 5j avant

---

## 💾 Structure des données localStorage

### Abonnement actuel
```javascript
localStorage.setItem('userSubscription', JSON.stringify({
  id: 'sub_1234567890',
  userId: 'user_123',
  userType: 'freelancer',
  status: 'active', // ou 'expired'
  amount: 3000,
  currency: 'DZD',
  startDate: '2026-02-27T10:00:00.000Z',
  expirationDate: '2026-03-29T10:00:00.000Z',
  notificationDate: '2026-03-24T10:00:00.000Z', // 5j avant expiration
  notificationSent: false,
  autoRenew: false
}))
```

### Historique
```javascript
localStorage.setItem('subscriptionHistory', JSON.stringify([
  { ...oldSubscription, renewedAt: '2026-02-27T...' },
  { ...olderSubscription, renewedAt: '2026-01-27T...' }
]))
```

---

## 🔑 Points d'intégration clés

### 1. Page de connexion
Après connexion, initialiser l'utilisateur:
```jsx
function LoginRegister() {
  const { activateSubscription } = useSubscription();

  const handleLogin = (userId, userType) => {
    localStorage.setItem('userId', userId);
    localStorage.setItem('userType', userType);
    // L'abonnement existe? Il sera chargé automatiquement
  };

  return <form onSubmit={handleLogin}>{...}</form>;
}
```

### 2. Page Subscription (déjà modifiée)
- Utilise `activateSubscription()` pour nouvel utilisateur
- Utilise `renewSubscription()` pour renouvellement
- Notifications intégrées via `addNotification()`

### 3. Dashboard pages
Ils sont protégés par défaut. Pour statut optionnel:
```jsx
import { SubscriptionStatus } from "../components/SubscriptionGuard";

function ClientDashboard() {
  return (
    <div>
      <SubscriptionStatus /> {/* Affiche le temps restant */}
      {/* ... contenu ... */}
    </div>
  );
}
```

---

## ⏰ Flux automatique

### Minute 1 (Nouvel utilisateur)
1. Utilisateur active abonnement → `activateSubscription()`
2. Date expiration = Maintenant + 30j
3. Date notification = Expiration - 5j
4. Abonnement stocké en localStorage

### Jour 26
1. Vérification chaque minute via `SubscriptionContext`
2. Aucune action, temps restant = 4 jours

### Jour 26 (5j avant)
1. `shouldNotifyExpiration()` retourne true
2. Notification affichée automatiquement
3. `notificationSent` = true
4. Plus d'affichage de cette notification

### Jour 31 (après expiration)
1. Vérification automatique
2. Date actuelle > date expiration
3. Status = 'expired'
4. L'utilisateur est redirigé si accède aux routes protégées
5. Lien pour renouveler l'abonnement

### Renouvellement
1. Utilisateur clique "Renouveler" → `/subscription`
2. `renewSubscription()` crée nouvel abonnement
3. Anciens données conservées en `subscriptionHistory`
4. Nouvelle date expiration = Maintenant + 30j
5. Accès restauré aux dashboards

---

## 🛡️ Sécurité des données

**Au renouvellement:**
- ✅ Données utilisateur conservées (projets, portefeuille, messages, etc.)
- ✅ Historique d'abonnement sauvegardé
- ✅ Compteur de renouvellements suivi
- ✅ Dates de service conservées

**À l'expiration:**
- 🔐 Accès aux dashboards bloqué
- 📍 Données non supprimées (localStorage)
- 🔄 Possibilité de renouvellement complet

---

## 🧪 Test du système

### Test 1: Activation
```javascript
// Dans la console du navigateur
const { activateSubscription } = useSubscription();
activateSubscription('test-user', 'freelancer');
console.log(localStorage.getItem('userSubscription'));
// Vérifier la date expiration (maintenant + 30j)
```

### Test 2: Notification
```javascript
// Modifier la date notification pour tester immédiatement
const sub = JSON.parse(localStorage.getItem('userSubscription'));
sub.notificationDate = new Date(); // notification immédiate
sub.notificationSent = false;
localStorage.setItem('userSubscription', JSON.stringify(sub));
// Rafraîchir la page
```

### Test 3: Expiration
```javascript
// Simuler expiration
const sub = JSON.parse(localStorage.getItem('userSubscription'));
sub.expirationDate = new Date().toISOString(); // maintenant
localStorage.setItem('userSubscription', JSON.stringify(sub));
// Essayer d'accéder à /dashboard-client
// Devrait afficher "Accès refusé"
```

---

## 📝 Résumé des changements

| Fichier | Action | Raison |
|---------|--------|--------|
| `src/services/subscriptionService.js` | ✨ Créé | Service métier abonnements |
| `src/contexts/SubscriptionContext.jsx` | ✨ Créé | Hook React abonnement |
| `src/components/SubscriptionGuard.jsx` | ✨ Créé | Protection routes + notifications |
| `src/app.jsx` | 📝 Modifié | Intégration providers + routes protégées |
| `src/pages/Subscription.jsx` | 📝 Modifié | Utilise activate/renew + notifications |

---

## 🎯 Prochaines étapes

1. **Backend (optionnel)**: Valider les paiements côté serveur
2. **Email**: Envoyer rappels d'expiration par email
3. **Facturation**: Générer factures automatiquement
4. **Analytics**: Tracker conversions renouvellements
5. **AutoRenew**: Ajouter renouvellement automatique via carte bancaire

---

Generated: 2026-02-27
