╔══════════════════════════════════════════════════════════════════════════════╗
║                                                                              ║
║              🔗 CONNEXIONS ENTRE COMPOSANTS - GUIDE ARCHITECTURE             ║
║                                                                              ║
║     Comment tous les composants fonctionnent ensemble et s'échangent       ║
║     les données. Important pour comprendre le flux complet du système.    ║
║                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════╝


═════════════════════════════════════════════════════════════════════════════════
📊 FLUX DE DONNÉES COMPLET
═════════════════════════════════════════════════════════════════════════════════

                                      ┌─────────────────┐
                                      │   Freelancer    │
                                      └────────┬────────┘
                                               │
                                    Click "📦 Soumettre"
                                               │
                                               ▼
                              ┌──────────────────────────────┐
                              │   SubmitWorkModal            │
                              │  (Modal Component)           │
                              ├──────────────────────────────┤
                              │ - Upload files               │
                              │ - Write message              │
                              │ - Validate form              │
                              └────────────┬─────────────────┘
                                          │
                          submitDeliverable()
                          (service function)
                                          │
                                          ▼
                             ┌────────────────────────────┐
                             │  deliverableService.js     │
                             │  (Business Logic)          │
                             ├────────────────────────────┤
                             │ - Create deliverable obj   │
                             │ - Add timeline entry       │
                             │ - Call context hook        │
                             └────────────┬───────────────┘
                                          │
                          submitDeliverable() hook
                                          │
                                          ▼
                    ┌────────────────────────────────────┐
                    │  DeliverableContext.jsx            │
                    │  (React State Management)          │
                    ├────────────────────────────────────┤
                    │ - Update state                     │
                    │ - Trigger re-render                │
                    └────────────┬───────────────────────┘
                                 │
                 localStorage.setItem('projectDeliverables')
                                 │
                                 ▼
                    ┌────────────────────┐
                    │   localStorage     │
                    │  (Data Persistence)│
                    └────────────┬───────┘
                                 │
                                 │ (Freelancer messages to client via ChatBox)
                                 │
                                 ▼
                               ┌─────────────────┐
                               │    Client       │
                               └────────┬────────┘
                                        │
                         Opens ChatBox with deliverable
                                        │
                                        ▼
                             ┌─────────────────────────────┐
                             │  ChatBox Component          │
                             │  (from dashboard)           │
                             ├─────────────────────────────┤
                             │ - useDeliverable hook       │
                             │ - getProjectDeliverables()  │
                             │ - Maps to ReviewDeliverable │
                             └────────────┬────────────────┘
                                          │
                                          ▼
                          ┌──────────────────────────────┐
                          │  ReviewDeliverable           │
                          │  (Client Review Component)   │
                          ├──────────────────────────────┤
                          │ - Display files              │
                          │ - Show timeline              │
                          │ - Accept/Reject buttons      │
                          └────────────┬─────────────────┘
                                       │
                      Client clicks "Accept & Release Payment"
                                       │
                                       ▼
                        ┌─────────────────────────────┐
                        │  acceptDeliverable()        │
                        │  (service function)         │
                        └────────────┬────────────────┘
                                     │
               Updates status, adds timeline, releases payment
                                     │
                                     ▼
                       ┌──────────────────────────┐
                       │   DeliverableContext     │
                       │  (Updates state)         │
                       └────────────┬─────────────┘
                                    │
                        localStorage updated
                                    │
                                    ▼
                    ┌──────────────────────────┐
                    │  ReviewDeliverable       │
                    │  re-renders with new    │
                    │  status: "accepted"     │
                    └──────────────────────────┘


═════════════════════════════════════════════════════════════════════════════════
📁 HIÉRARCHIE DES COMPOSANTS
═════════════════════════════════════════════════════════════════════════════════

App (app.jsx)
├─ NotificationProvider
│  ├─ SubscriptionProvider
│  │  └─ DeliverableProvider          ← NOUVELLE COUCHE
│  │     ├─ SubscriptionGuard
│  │     │  └─ BrowserRouter
│  │     │     └─ Routes
│  │     │        ├─ DashboardFreelancer
│  │     │        │  ├─ useState (showSubmitModal)
│  │     │        │  ├─ useDeliverable hook
│  │     │        │  └─ SubmitWorkModal (conditionally)
│  │     │        │
│  │     │        └─ DashboardClient
│  │     │           ├─ useDeliverable hook
│  │     │           └─ Notification banner (pending count)
│  │     │              └─ ChatBox
│  │     │                 ├─ useDeliverable hook
│  │     │                 ├─ getProjectDeliverables()
│  │     │                 └─ ReviewDeliverable (mapped)
│  │     │                    └─ useDeliverable hook
│  │     │                       └─ acceptDeliverable()


═════════════════════════════════════════════════════════════════════════════════
🔌 INJECTION DE DÉPENDANCES (Hooks)
═════════════════════════════════════════════════════════════════════════════════

Où utiliser quel hook:

DashboardFreelancer.jsx:
├─ useState(showSubmitModal)  ← Gère l'ouverture de la modal
├─ useState(selectedProject)  ← Gère le projet sélectionné
└─ useDeliverable()           ← submitDeliverable() pour soummission
   └─ {submitDeliverable}     ← Fonction utilisée

SubmitWorkModal.jsx:
└─ Props provenant de DashboardFreelancer
   ├─ projectId
   ├─ onSubmitted
   └─ onClose

ChatBox.jsx:
├─ Props (projectId) du composant parent
└─ useDeliverable()
   ├─ getProjectDeliverables() ← Récupère les livrables
   └─ deliverables            ← Array pour le map

ReviewDeliverable.jsx:
├─ Props (deliverable) du ChatBox
└─ useDeliverable()
   ├─ acceptDeliverable()     ← Client accepte
   ├─ rejectDeliverable()     ← Client rejette
   └─ releasePayment()        ← Libère le paiement


═════════════════════════════════════════════════════════════════════════════════
💾 FLUX DE DONNÉES AVEC localStorage
═════════════════════════════════════════════════════════════════════════════════

KEY: 'projectDeliverables'
TYPE: Array de livrables

OPÉRATIONS:

1. WRITE (Créer/Mettre à jour):
   ┌─────────────────────────────────┐
   │ submitDeliverable() ou accept   │
   │ (service function)              │
   └────────────┬────────────────────┘
                │
                ▼
   ┌─────────────────────────────────┐
   │ deliverableTestHelper.create()  │
   │ const data = [...old, newOne]   │
   └────────────┬────────────────────┘
                │
                ▼
   ┌─────────────────────────────────┐
   │ Context reads & updates:        │
   │ setDeliverables(data)           │
   └────────────┬────────────────────┘
                │
                ▼
   ┌─────────────────────────────────┐
   │ useEffect => re-render          │
   │ Components get new data         │
   └─────────────────────────────────┘

2. READ (Récupérer):
   Component calls useDeliverable()
        │
        ├─ deliverables (full array)
        ├─ getProjectDeliverables(id) (filtered)
        └─ getFreelancerDeliverables(id) (filtered)

3. PERSISTENCE:
   Quand user refresh page:
   ├─ DeliverableContext useEffect
   ├─ localStorage.getItem('projectDeliverables')
   ├─ setDeliverables(fromStorage)
   └─ Components re-render avec les données


═════════════════════════════════════════════════════════════════════════════════
🔄 CYCLE DE VIE D'UN LIVRABLE
═════════════════════════════════════════════════════════════════════════════════

1. SOUMISSION (Freelancer)
   ┌──────────────────────────────────────┐
   │ Status: 'pending'                    │
   │ Créé par: submitDeliverable service  │
   │ Événement timeline: 'Travail soumis' │
   │ Client notification: ⏳ En attente   │
   └──────────────────────────────────────┘

2. EXAMEN (Client)
   ┌──────────────────────────────────────┐
   │ Client voit ReviewDeliverable        │
   │ Examine les fichiers                 │
   │ Écrit du feedback                    │
   │ Clique: Accept OU Reject             │
   └──────────────────────────────────────┘

3. ACCEPTATION (Success path)
   ┌──────────────────────────────────────┐
   │ Status: 'accepted'                   │
   │ paymentReleased: true                │
   │ clientFeedback: "Excellentes!"       │
   │ Timeline: 'Travail accepté'          │
   │ Timeline: 'Paiement libéré'          │
   │ Freelancer notification: ✅ Accepté │
   └──────────────────────────────────────┘

3b. RÉVISION (Revision path)
   ┌──────────────────────────────────────┐
   │ Status: 'revision'                   │
   │ clientFeedback: "Refaire les..."     │
   │ Timeline: 'Révision demandée'        │
   │ Freelancer resoummet → revient à 1   │
   └──────────────────────────────────────┘

3c. REJET (Reject path)
   ┌──────────────────────────────────────┐
   │ Status: 'rejected'                   │
   │ clientFeedback: "N'accepte pas"      │
   │ Timeline: 'Travail rejeté'           │
   │ paymentReleased: false               │
   └──────────────────────────────────────┘


═════════════════════════════════════════════════════════════════════════════════
🔗 CONNEXIONS AUX SYSTÈMES EXISTANTS
═════════════════════════════════════════════════════════════════════════════════

1. SUBSCRIPTION SYSTEM
   ├─ SubscriptionContext (existant)
   ├─ SubscriptionGuard protège les routes
   ├─ DeliverableProvider est DEDANS SubscriptionProvider
   └─ → Livrable impossible si pas d'abonnement actif

2. MESSAGING SYSTEM
   ├─ MessagingContext (existant)
   ├─ ChatBox affiche les messages
   ├─ ReviewDeliverable s'affiche DANS ChatBox
   ├─ Soumission ajoute un message système
   └─ → Notification de livrable dans le chat

3. NOTIFICATION SYSTEM
   ├─ NotificationContext (existant)
   ├─ SubmitWorkModal peut utiliser pour confirmation
   ├─ ReviewDeliverable affiche "Paiement libéré"
   └─ → Notifications via l'existant

4. USER PROFILES
   ├─ localStorage 'userProfile' (utilisateur actuel)
   ├─ Utilisé dans submitDeliverable()
   ├─ Affiche freelancerName dans ReviewDeliverable
   └─ → Lien utilisateur-livrable


═════════════════════════════════════════════════════════════════════════════════
📋 DONNÉES ÉCHANGÉES ENTRE COMPOSANTS
═════════════════════════════════════════════════════════════════════════════════

SubmitWorkModal → DeliverableContext:
  {
    projectId: string,
    freelancerId: string,
    freelancerName: string,
    files: [{name, size, type}],
    message: string
  }

DeliverableContext → ReviewDeliverable:
  {
    id, projectId, freelancerId, freelancerName,
    status, message, files, timeline, clientFeedback,
    paymentReleased, timestamp
  }

ReviewDeliverable → DeliverableContext:
  On Accept:
    {
      deliverableId: string,
      clientFeedback: string,
      shouldReleasePayment: boolean
    }

  On Reject:
    {
      deliverableId: string,
      clientFeedback: string
    }

DeliverableContext → ChatBox:
  Array de livrables pour le projectId


═════════════════════════════════════════════════════════════════════════════════
🎯 POINTS D'INTÉGRATION CLÉS
═════════════════════════════════════════════════════════════════════════════════

1. app.jsx
   ├─ Ajouter l'import DeliverableProvider
   ├─ Envelopper le contenu
   └─ Effect: Rend le hook useDeliverable disponible partout

2. DashboardFreelancer.jsx
   ├─ Appeler useDeliverable()
   ├─ Afficher le bouton "📦 Soumettre"
   ├─ Afficher la SubmitWorkModal
   └─ Effect: Freelancer peut soumettre du travail

3. ChatBox.jsx
   ├─ Appeler useDeliverable()
   ├─ Récupérer les livrables du projet
   ├─ Mapper ReviewDeliverable
   └─ Effect: Client voit les livrables soumis

4. DashboardClient.jsx (optionnel)
   ├─ Notification des livrables en attente
   └─ Effect: Client informé immédiatement

5. main.jsx
   ├─ Importer le CSS
   └─ Effect: Styling appliqué


═════════════════════════════════════════════════════════════════════════════════
🔍 COMMENT VÉRIFIER LES CONNEXIONS
═════════════════════════════════════════════════════════════════════════════════

Dans la console (F12):

1. Vérifier le Context:
   JSON.parse(localStorage.getItem('projectDeliverables'))
   → Si vide: []
   → Si avec données: [{...livrable...}, {...}]

2. Vérifier le Hook:
   (Dans DashboardFreelancer)
   const { deliverables } = useDeliverable();
   console.log('Deliverables:', deliverables);

3. Vérifier la soumission:
   import { deliverableTestHelper } from './src/utils/deliverableDebugHelper.js';
   deliverableTestHelper.create();
   // Puis vérifier localStorage

4. Vérifier le flux complet:
   deliverableTestHelper.workflow();
   → Logs détaillés du cycle complet


═════════════════════════════════════════════════════════════════════════════════
✅ CHECKLIST DE CONNEXION
═════════════════════════════════════════════════════════════════════════════════

Après intégration, vérifier:

☐ DeliverableProvider enveloppe toute l'app
☐ useDeliverable() retourne les fonctions
☐ submitDeliverable() crée un livrable
☐ Livrable sauvegardé dans localStorage
☐ ReviewDeliverable reçoit le livrable
☐ acceptDeliverable() met à jour le livrable
☐ Timeline mise à jour
☐ Styles CSS appliqués
☐ Messages affichés dans le chat
☐ Notifications visibles si configurées

→ Si tous OK: Les connexions fonctionnent parfaitement! ✅


═════════════════════════════════════════════════════════════════════════════════

Maintenant vous comprenez comment tout s'interconnecte! 🎉

La logique est simple:
1. Freelancer soumet → Sauvegardé
2. Client voit dans chat → Examine
3. Client accepte → Paiement libéré

Tout passe par DeliverableContext qui gère l'état global.
localStorage persiste les données.
Les composants se re-parent automatiquement!

═════════════════════════════════════════════════════════════════════════════════
