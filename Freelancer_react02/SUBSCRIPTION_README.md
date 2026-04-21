# 🎯 Système d'Abonnement Automatique - Guide Complet

## 📋 Rappel de votre demande

> Je veux le contrôle automatique de l'abonnement donc après 30 jours l'utilisateur sera perdre l'accès à son compte mais quand il abonne à neuf il trouve son compte telle qu'elle avec son historique et envoie une notification avant 5 jours de fin d'abonnement

**✅ Système implémenté:**
- ✅ 30 jours d'accès après activation
- ✅ Blocage automatique après expiration
- ✅ Conservation des données lors du renouvellement
- ✅ Notificationu 5 jours avant expiration
- ✅ Vérification automatique continues

---

## 🚀 Démarrage rapide

### 1. **Activation initiale**
```
Utilisateur → /subscription → Upload reçu → .activateSubscription()
                                            ↓
                              Abonnement actif pour 30 jours
                              Date expiration = 30 jours
                              Date notification = 25 jours
```

### 2. **Jour 26 (5 jours avant expiration)**
```
Vérification automatique → shouldNotify = true
                          ↓
                   Notification affichée
                   "⏰ Votre abonnement expire bientôt!"
                   "Il vous reste 5 jour(s)"
```

### 3. **Jour 31 (après expiration)**
```
Vérification automatique → isActive = false
                          ↓
                   Accès bloqué aux dashboards
                   "Accès refusé - Renouvelez"
```

### 4. **Renouvellement**
```
Utilisateur → /subscription → .renewSubscription()
                              ↓
                   Nouvel abonnement (30j)
                   Anciennes données conservées
                   Historique mis à jour
                   Accès restauré
```

---

## 📁 Fichiers créés/modifiés

| Fichier | Type | Description |
|---------|------|-------------|
| [src/services/subscriptionService.js](src/services/subscriptionService.js) | ✨ Nouveau | Logique métier des abonnements |
| [src/contexts/SubscriptionContext.jsx](src/contexts/SubscriptionContext.jsx) | ✨ Nouveau | Hook React pour abonnements |
| [src/components/SubscriptionGuard.jsx](src/components/SubscriptionGuard.jsx) | ✨ Nouveau | Composants de protection + notifications |
| [src/styles/subscription-system.css](src/styles/subscription-system.css) | ✨ Nouveau | Styles pour le système |
| [src/utils/subscriptionDebugHelper.js](src/utils/subscriptionDebugHelper.js) | ✨ Nouveau | Outils de test/débogage |
| [src/app.jsx](src/app.jsx) | 📝 Modifié | Intégration providers + routes protégées |
| [src/pages/Subscription.jsx](src/pages/Subscription.jsx) | 📝 Modifié | Intégration activate/renew + notifications |

---

## 🔧 Installation et utilisation

### Étape 1: Vérifier l'intégration dans `app.jsx`
```jsx
// Déjà fait! Les providers sont en place:
import { SubscriptionProvider } from "./contexts/SubscriptionContext";
import { SubscriptionGuard, ProtectedRoute } from "./components/SubscriptionGuard";

// Dans le render:
<NotificationProvider>
  <SubscriptionProvider>
    <SubscriptionGuard>
      <BrowserRouter>
        <Routes>
          {/* Routes protégées */}
          <Route path="/dashboard-client" element={
            <ProtectedRoute><DashboardClient /></ProtectedRoute>
          } />
```

### Étape 2: Utiliser dans vos composants
```jsx
import { useSubscription } from "../contexts/SubscriptionContext";

function MonComposant() {
  const {
    subscription,    // Données d'abonnement
    isActive,        // true/false
    timeRemaining,   // {days, hours, minutes}
    shouldNotify,    // Afficher notification?
    activateSubscription,  // Créer abonnement
    renewSubscription      // Renouveler
  } = useSubscription();

  if (!isActive) {
    return <a href="/subscription">S'abonner</a>;
  }

  return <p>Temps restant: {timeRemaining.days} jours</p>;
}
```

### Étape 3: Afficher le statut (optionnel)
```jsx
import { SubscriptionStatus } from "../components/SubscriptionGuard";

// Dans un composant:
<SubscriptionStatus />
```

---

## 📊 Flux de données

```
┌─────────────────────────────────────────┐
│        App.jsx (Root)                   │
├─────────────────────────────────────────┤
│ ↓ ↓ ↓                                   │
│ NotificationProvider                    │
│ ↓ ↓ ↓                                   │
│ SubscriptionProvider                    │
│ ↓ ↓ ↓                                   │
│ SubscriptionGuard (affiche notifications)
│ ↓ ↓ ↓                                   │
│ BrowserRouter + Routes                  │
│ ├─ /subscription (Subscription.jsx)    │
│ ├─ /dashboard-*                         │
│     ├─ ProtectedRoute                   │
│     └─ Check isActive                   │
│         ├─ true → Affiche page          │
│         └─ false → "Accès refusé"       │
└─────────────────────────────────────────┘

subscriptionService.js (localStorage)
    ↓
SubscriptionContext (React state)
    ↓
useSubscription() hook
    ↓
Composants (utilisation dans pages)
```

---

## 💾 Données stockées en localStorage

### userSubscription (abonnement actuel)
```javascript
{
  id: "sub_1234567890",
  userId: "user_123",
  userType: "freelancer",
  status: "active", // ou "expired"
  amount: 3000,
  currency: "DZD",
  startDate: "2026-02-27T10:00:00.000Z",
  expirationDate: "2026-03-29T10:00:00.000Z",
  notificationDate: "2026-03-24T10:00:00.000Z",
  notificationSent: false,
  autoRenew: false
}
```

### subscriptionHistory (renouvellements antérieurs)
```javascript
[
  {
    id: "sub_old_1",
    userId: "user_123",
    startDate: "2026-01-27T...",
    expirationDate: "2026-02-26T...",
    renewedAt: "2026-02-27T10:00:00.000Z",
    status: "expired"
  }
]
```

---

## 🧪 Tests rapides

### Ouvrir la console du navigateur (F12) et taper:

**1. Afficher l'abonnement actuel:**
```javascript
subscriptionTestHelper.displayCurrent()
```

**2. Créer un abonnement de test:**
```javascript
subscriptionTestHelper.createTest()
```

**3. Simuler expiration imminente (pour tester notification):**
```javascript
subscriptionTestHelper.simulateExpiringSoon()
// Puis rafraîchir la page
```

**4. Simuler expiration:**
```javascript
subscriptionTestHelper.simulateExpired()
// Puis essayer d'accéder à /dashboard-client
```

**5. Voir l'historique:**
```javascript
subscriptionTestHelper.showHistory()
```

**6. Exécuter tous les tests:**
```javascript
subscriptionTests.runAll()
```

---

## 🔐 Sécurité et conservation des données

### À l'activation
✅ Nouvelles données créées
✅ ID utilisateur stocké
✅ Type de compte enregistré

### À l'expiration
✅ Accès bloqué aux dashboards
✅ Données NOT supprimées
✅ Historique conservé
❌ Pas d'accès aux fonctionnalités premium

### Au renouvellement
✅ Nouvel abonnement créé
✅ Anciennes données restaurées
✅ Historique mis à jour
✅ Accès complètement restauré
✅ Les projets/messages restent intacts

---

## ⚙️ Configuration personnalisée

### Changer la durée d'abonnement
Dans `subscriptionService.js`, ligne où se crée l'abonnement:
```javascript
// Changer 30 par le nombre de jours désiré
const expirationDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
```

### Changer le délai de notification
```javascript
// Changer 5 par le nombre de jours désiré
const notificationDate = new Date(expirationDate.getTime() - 5 * 24 * 60 * 60 * 1000);
```

### Changer la fréquence de vérification
Dans `SubscriptionContext.jsx`, ligne interval:
```javascript
// Changer 60000 (1 minute) par le temps en ms
const interval = setInterval(() => { ... }, 60000);
```

---

## 🎨 Personnalisation des notifications

### Modifier le message de notification
Dans `SubscriptionGuard.jsx`:
```jsx
addNotification({
  title: '⏰ Votre abonnement expire bientôt!',
  message: `Personnalisez ce texte... ${daysLeft} jour(s)`,
  type: 'warning'
});
```

### Ajouter des actions personnalisées
```jsx
const handleExpiring = () => {
  // Votre logique...
};

if (shouldNotify && !hasNotified) {
  // Afficher une modal, envoyer email, etc.
  handleExpiring();
}
```

---

## 🐛 Débogage

### Afficher les logs détaillés
```javascript
// Dans la console
localStorage.getItem('userSubscription')
localStorage.getItem('subscriptionHistory')
```

### Vérifier l'état du contexte
```javascript
// Dans React DevTools (extension navigateur)
// Chercher <SubscriptionProvider>
// Voir le state dans l'onglet "Props"
```

### Forcer une vérification
```javascript
// Importer le service
import { subscriptionService } from "src/services/subscriptionService";

// Vérifier manuellement
subscriptionService.checkAndUpdateSubscriptionStatus()
```

---

## 📋 Checklist d'intégration

- [x] `src/services/subscriptionService.js` créé
- [x] `src/contexts/SubscriptionContext.jsx` créé
- [x] `src/components/SubscriptionGuard.jsx` créé
- [x] `src/styles/subscription-system.css` créé
- [x] `src/app.jsx` modifié (providers + routes protégées)
- [x] `src/pages/Subscription.jsx` modifié (hooks intégrés)
- [ ] Import du CSS dans votre projet (optionnel)
- [ ] Tester avec les outils de débogage
- [ ] Adapter les routes selon vos besoins

---

## 📞 Support et assistance

### Erreurs courantes

**"useSubscription is not defined"**
- Vérifier que le composant est à l'intérieur d'une `<SubscriptionProvider>`

**Notifications non affichées**
- Vérifier que vous avez une `<NotificationProvider>` au-dessus

**L'abonnement ne se renouvelle pas**
- Vérifier que vous appelez `renewSubscription()` au lieu de `activateSubscription()`

**Les données ne sont pas conservées**
- C'est normal si vous avez vidé localStorage manuellement
- Utiliser `subscriptionTestHelper.reset()` uniquement pour les tests

---

## 🎓 Prochaines étapes (optionnel)

1. **Backend API**
   - Valider les paiements côté serveur
   - Stocker les abonnements en base de données
   - Envoyer les notifications par email

2. **Paiement automatique**
   - Intégrer Stripe ou autre processeur
   - Auto-renouvellement via carte bancaire
   - Gestion des remboursements

3. **Analytics**
   - Tracker taux de conversion
   - Monitorer les expirations
   - Analyser les renouvellements

4. **Email**
   - Confirmation d'activation
   - Rappel avant expiration
   - Notification de renouvellement

---

**Créé le:** 27 Février 2026
**Dernière mise à jour:** 27 Février 2026
**Version:** 1.0.0
