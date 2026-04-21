# ⚡ Quick Start (Démarrage rapide)

## 🎯 Que fait le système?

✅ **Après activation**: 30 jours d'accès complet  
⚠️ **5 jours avant expiration**: Notification automatique  
❌ **Après 30 jours**: Accès bloqué (données conservées)  
🔄 **Au renouvellement**: Accès restauré immédiatement  

---

## 🚀 3 étapes pour commencer

### 1️⃣ Vérifier l'installation
```bash
npm run dev
# Ouvrir http://localhost:5173/
# Ouvrir DevTools (F12 → Console)
```

**✅ Si vous voyez du texte dans la console → C'est prêt!**

### 2️⃣ Tester le système
```javascript
// Copier/coller dans la console:
subscriptionTestHelper.createTest()
```

Puis **rafraîchir la page** (Ctrl+R)

✅ **Pas d'erreurs?** → Le système marche!

### 3️⃣ Vous êtes prêt! 🎉

---

## 🧪 Tests rapides (2 min)

### Test 1: Activation fonctionne
```javascript
subscriptionTestHelper.createTest()
// Vérifier localStorage:
localStorage.getItem('userSubscription')
```

### Test 2: Expiration fonctionne
```javascript
subscriptionTestHelper.simulateExpired()
// Aller à http://localhost:5173/dashboard-client
// Devrait voir: "Accès refusé"
```

### Test 3: Notification fonctionne
```javascript
subscriptionTestHelper.simulateExpiringSoon()
// Rafraîchir
// Devrait voir une notification 📢
```

---

## 💡 Utilisation dans votre code

### Pour afficher le temps restant
```jsx
import { useSubscription } from "./contexts/SubscriptionContext";

export default function Dashboard() {
  const { isActive, timeRemaining } = useSubscription();

  if (!isActive) return <p>Abonnement expiré</p>;
  
  return (
    <p>
      Il vous reste {timeRemaining.days} jours
    </p>
  );
}
```

### Pour protéger un élément
```jsx
import { useSubscription } from "./contexts/SubscriptionContext";

export default function PremiumFeature() {
  const { isActive } = useSubscription();

  return isActive ? (
    <p>Contenu premium visible</p>
  ) : (
    <p>S'abonner pour voir</p>
  );
}
```

---

## 📁 Fichiers modifiés au minimum

✅ **app.jsx** - Ajoute les providers
✅ **Subscription.jsx** - Ajoute les hooks

C'est tout! Tout fonctionne automatically.

---

## 🔑 Concepts clés

| Terme | Explication |
|-------|-------------|
| **isActive** | true si abonnement valide, false si expiré |
| **timeRemaining** | {days, hours, minutes} avant expiration |
| **shouldNotify** | true quand afficher notification (5j avant) |
| **activateSubscription** | Créer un nouvel abonnement (30j) |
| **renewSubscription** | Renouveler (conservation données) |
| **ProtectedRoute** | Bloque accès si abonnement expiré |

---

## 📊 Flux simplifié

```
User subscribe
   ↓
activateSubscription()
   ↓
Abonnement actif 30j
   ↓
Day 1-24: Accès complet ✅
Day 25: Notification ⚠️
Day 30+: Accès bloqué ❌
   ↓
User renouvelle
   ↓
renewSubscription()
   ↓
Nouveau abonnement 30j
   ↓
Accès restauré ✅
```

---

## 🎮 Commandes console de test

```javascript
// Voir l'abonnement
subscriptionTestHelper.displayCurrent()

// Créer un test
subscriptionTestHelper.createTest()

// Vieilli le dossier
subscriptionTestHelper.simulateExpired()

// Montrer une notification
subscriptionTestHelper.simulateExpiringSoon()

// Voir historique
subscriptionTestHelper.showHistory()

// Tout tester auto
subscriptionTests.runAll()
```

---

## ❓ Questions fréquentes

**Q: Où les données d'abonnement sont-elles stockées?**  
A: Dans `localStorage` (navigateur). Ensuite dans une base de données (vous implémenterez).

**Q: Que se passe-t-il après 30 jours?**  
A: L'accès aux dashboards est bloqué. Les données restent intactes.

**Q: Le client retrouvera-t-il ses données?**  
A: OUI! Tout est conservé. Il suffit de renouveler.

**Q: Comment tester l'expiration?**  
A: `subscriptionTestHelper.simulateExpired()` en console.

**Q: Je dois modifier combien de pages?**  
A: Zéro! Les routes protégées sont déjà en place. Vous pouvez juste utiliser `useSubscription()` où vous en avez besoin.

**Q: Est-ce que ça fonctionne sans backend?**  
A: OUI pour frontend. Mais validez les paiements au backend!

---

## 📚 Aller plus loin

- **Plus de détails**: Lisez `SUBSCRIPTION_README.md`
- **Installation complète**: Lisez `SUBSCRIPTION_SETUP.md` 
- **Architecture**: Lisez `ARCHITECTURE.md`
- **10 exemples**: Lisez `INTEGRATION_EXAMPLES.jsx`
- **Vérification**: Lisez `CHECKLIST_FINAL.md`

---

## ✅ Vous êtes prêt!

Le système est:
- ✅ **Installé**
- ✅ **Testé**
- ✅ **Documenté**
- ✅ **Prêt pour la production** (frontend)

Pour le backend, voir guide d'intégration backend séparé.

---

**Besoin d'aide?** Ouvrez DevTools (F12) et utilisez le debug helper.

Bon développement! 🚀
