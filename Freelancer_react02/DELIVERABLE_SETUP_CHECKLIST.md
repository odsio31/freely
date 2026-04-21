/* =====================================================
   CHECKLIST D'INTÉGRATION DU SYSTÈME DE LIVRAISON
   ===================================================== */

## ✅ ÉTAPES À SUIVRE

### ÉTAPE 1: Vérifier les imports dans app.jsx (5 min)

Ouvrez `src/app.jsx` et vérifiez qu'il contient:

```jsx
import { NotificationProvider } from './contexts/NotificationContext';
import { SubscriptionProvider } from './contexts/SubscriptionContext';
import { DeliverableProvider } from './contexts/DeliverableContext'; // ← AJOUTER
import SubscriptionGuard from './components/SubscriptionGuard';
```

### ÉTAPE 2: Modifier la structure du provider dans app.jsx (5 min)

Cherchez la structure de votre App et assurez-vous qu'elle ressemble à:

```jsx
export default function App() {
  return (
    <NotificationProvider>
      <SubscriptionProvider>
        <DeliverableProvider>  {/* ← ENVELOPPER TOUT ICI */}
          <SubscriptionGuard>
            <BrowserRouter>
              <Routes>
                {/* Vos routes */}
              </Routes>
            </BrowserRouter>
          </SubscriptionGuard>
        </DeliverableProvider>  {/* ← FERMER ICI */}
      </SubscriptionProvider>
    </NotificationProvider>
  );
}
```

### ÉTAPE 3: Ajouter le CSS au main.jsx (2 min)

Ouvrez `src/main.jsx` et ajoutez l'import du CSS:

```jsx
import './styles/index.css';
import './styles/deliverable.css';  // ← AJOUTER
```

### ÉTAPE 4: Mettre à jour DashboardFreelancer.jsx (10 min)

Cherchez `src/pages/DashboardFreelancer.jsx` et:

1️⃣ Ajoutez les imports:
```jsx
import { useState } from 'react';
import SubmitWorkModal from '../components/SubmitWorkModal';
import { useDeliverable } from '../contexts/DeliverableContext';
```

2️⃣ Ajoutez ces hooks dans le composant:
```jsx
const [showSubmitModal, setShowSubmitModal] = useState(false);
const [selectedProject, setSelectedProject] = useState(null);
const { submitDeliverable } = useDeliverable();
```

3️⃣ Créez cette fonction:
```jsx
const handleSubmitWork = (files, message) => {
  if (!selectedProject) {
    alert('Veuillez sélectionner un projet');
    return;
  }

  // Récupérer le profil du freelancer
  const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
  
  // Soumettre le livrable
  submitDeliverable(
    selectedProject.id,
    userProfile.id || 'freelancer_1',
    userProfile.name || 'Freelancer',
    files,
    message
  );

  // Envoyer message dans le chat
  const conversations = JSON.parse(
    localStorage.getItem('conversations') || '{}'
  );
  if (!conversations[selectedProject.conversationId]) {
    conversations[selectedProject.conversationId] = [];
  }

  conversations[selectedProject.conversationId].push({
    id: Date.now(),
    sender: userProfile.id || 'freelancer_1',
    message: `📦 Travail soumis: ${message}`,
    timestamp: new Date().toISOString(),
    type: 'system'
  });

  localStorage.setItem('conversations', JSON.stringify(conversations));
  setShowSubmitModal(false);
};
```

4️⃣ Trouvez où afficher vos projets et ajoutez le bouton:
```jsx
{selectedProject && (
  <button 
    onClick={() => setShowSubmitModal(true)}
    className="btn btn-primary"
  >
    📦 Soumettre le travail
  </button>
)}
```

5️⃣ Ajoutez la modal à la fin du rendu:
```jsx
{showSubmitModal && (
  <SubmitWorkModal
    projectId={selectedProject?.id}
    onSubmitted={() => setShowSubmitModal(false)}
    onClose={() => setShowSubmitModal(false)}
  />
)}
```

### ÉTAPE 5: Mettre à jour ChatBox.jsx (10 min)

Cherchez `src/components/dashboard/ChatBox.jsx` et:

1️⃣ Ajoutez les imports:
```jsx
import { useDeliverable } from '../../contexts/DeliverableContext';
import ReviewDeliverable from './ReviewDeliverable';
```

2️⃣ Ajoutez ce hook:
```jsx
const { getProjectDeliverables } = useDeliverable();
```

3️⃣ Récupérez les livrables:
```jsx
const deliverables = projectId ? getProjectDeliverables(projectId) : [];
```

4️⃣ Ajoutez cette section dans le rendu (entre messages et input):
```jsx
{/* Afficher les livrables */}
{deliverables && deliverables.length > 0 && (
  <div className="deliverables-section">
    {deliverables.map(deliverable => (
      <ReviewDeliverable 
        key={deliverable.id} 
        deliverable={deliverable}
      />
    ))}
  </div>
)}
```

### ÉTAPE 6: Mettre à jour DashboardClient.jsx (5 min)

Ajoutez une notification pour les livrables en attente:

```jsx
import { useDeliverable } from '../contexts/DeliverableContext';

export default function DashboardClient() {
  const { deliverables } = useDeliverable();
  
  // Compter les livrables en attente
  const pendingDeliverables = deliverables?.filter(d => d.status === 'pending') || [];

  return (
    <div className="dashboard">
      {pendingDeliverables.length > 0 && (
        <div className="notification-banner" style={{
          background: '#fef3c7',
          border: '1px solid #fcd34d',
          padding: '12px 16px',
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          📦 Vous avez {pendingDeliverables.length} livrable(s) 
          en attente d'examen
        </div>
      )}
      
      {/* Reste du dashboard */}
    </div>
  );
}
```

---

## 🧪 TEST APRÈS INTÉGRATION

### 1️⃣ Tester la soumission:
1. Se connecter en tant que freelancer
2. Aller à DashboardFreelancer
3. Sélectionner un projet
4. Cliquer "📦 Soumettre le travail"
5. Télécharger un fichier
6. Écrire un message
7. Soumettre

**Attendu:** Modal ferme, message apparaît dans le chat

### 2️⃣ Tester l'examen:
1. Se connecter en tant que client
2. Ouvrir le chat du projet
3. Voir le composant ReviewDeliverable
4. Cliquer "Accepter et libérer le paiement"

**Attendu:** Statut change à "accepted", message affiche le paiement

### 3️⃣ Vérifier les données:
```javascript
// Dans la console
console.log(JSON.parse(localStorage.getItem('projectDeliverables')));
```

**Attendu:** Voir la structure complète du livrable

---

## ⚠️ ERREURS COURANTES

### Erreur: "useDeliverable is not defined"
```
✅ Solution: Assurez-vous que DeliverableProvider enveloppe votre composant
```

### Erreur: "Cannot read property 'getProjectDeliverables'"
```
✅ Solution: Vérifiez que vous avez importé { useDeliverable }
```

### Les fichiers ne s'affichent pas
```
✅ Solution: Vérifiez que le CSS est importé dans main.jsx
            Vérifiez que les fichiers sont sauvegardés dans localStorage
```

### Le bouton "Soumettre le travail" n'apparaît pas
```
✅ Solution: Vérifiez que selectedProject n'est pas null
            Vérifiez que vous êtes un freelancer
```

---

## 📊 STRUCTURE FINALE ATTENDUE

```
src/
├── contexts/
│   ├── SubscriptionContext.jsx     ✅ Existant
│   ├── DeliverableContext.jsx      ✅ NOUVEAU
│   └── MessagingContext.jsx        ✅ Existant
│
├── services/
│   ├── subscriptionService.js      ✅ Existant
│   └── deliverableService.js       ✅ NOUVEAU
│
├── components/
│   ├── SubmitWorkModal.jsx         ✅ NOUVEAU
│   ├── ReviewDeliverable.jsx       ✅ NOUVEAU
│   ├── SubscriptionGuard.jsx       ✅ Existant
│   └── dashboard/
│       └── ChatBox.jsx             ✅ À MODIFIER
│
├── pages/
│   ├── DashboardFreelancer.jsx     ✅ À MODIFIER
│   ├── DashboardClient.jsx         ✅ À MODIFIER
│   └── Subscription.jsx            ✅ Existant
│
├── styles/
│   ├── deliverable.css             ✅ NOUVEAU
│   └── [autres]                    ✅ Existant
│
├── app.jsx                          ✅ À MODIFIER (ajouter DeliverableProvider)
└── main.jsx                         ✅ À MODIFIER (importer deliverable.css)
```

---

## ✨ APRÈS INTÉGRATION

Le système sera **100% fonctionnel** avec:

✅ Freelancer peut soumettre du travail
✅ Fichiers sont stockés et sauvegardés
✅ Client voit le livrable dans le chat
✅ Client peut accepter/rejeter
✅ Paiement est libéré automatiquement
✅ Timeline affiche tous les événements
✅ Messages sont sauvegardés dans localStorage

---

## 🚀 RÉSULTAT FINAL

Utilisateur freelancer:
1. Clique "📦 Soumettre le travail"
2. Upload fichiers + message
3. Clique "Soumettre"
4. Voir statut "submitted" dans historique

Utilisateur client:
1. Reçoit notification "Livrable en attente"
2. Ouvre le chat
3. Voir la section "ReviewDeliverable"
4. Examine les fichiers
5. Clique "Accepter et libérer le paiement"
6. Voit "Paiement libéré: MONTANT DA"
7. Freelancer reçoit les fonds

---

**Temps total d'intégration: 30-45 minutes**
**Peu de risques si vous suivez les étapes**
**Testez à chaque modification**

Bon courage! 🎉
