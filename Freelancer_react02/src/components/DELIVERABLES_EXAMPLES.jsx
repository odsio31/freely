/* ==========================================
   EXEMPLE D'INTÉGRATION COMPLÈTE
   DU SYSTÈME DE LIVRAISON
   =========================================== */

import { useState } from 'react';
import { useDeliverable } from '../contexts/DeliverableContext';
import SubmitWorkModal from '../components/SubmitWorkModal';
import ReviewDeliverable from '../components/ReviewDeliverable';
import '../styles/deliverable.css';

/**
 * CET EXEMPLE MONTRE COMMENT INTÉGRER COMPLÈTEMENT
 * LE SYSTÈME DE LIVRAISON DANS VOS DASHBOARDS
 */

// ==========================================
// 1️⃣ EXEMPLE: DASHBOARD FREELANCER
// ==========================================

export function FreelancerDashboardWithDeliverable() {
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const { submitDeliverable, getFreelancerDeliverables } = useDeliverable();

  // Récupérer les livrables du freelancer actuel
  const myDeliverables = getFreelancerDeliverables('freelancer_1');

  const handleSubmitWork = (files, message) => {
    if (!selectedProject) return;

    // Soumettre le livrable
    const deliverable = submitDeliverable(
      selectedProject.id,
      'freelancer_1',
      'My Freelancer', // Use real profile data
      files,
      message
    );

    // Ajouter un message au chat
    const conversations = JSON.parse(
      localStorage.getItem('conversations') || '{}'
    );
    if (!conversations[selectedProject.chatId]) {
      conversations[selectedProject.chatId] = [];
    }

    conversations[selectedProject.chatId].push({
      id: Date.now(),
      sender: 'freelancer_1',
      message: `📦 Work submitted: ${message}`,
      timestamp: new Date().toISOString(),
      type: 'system',
      deliverableId: deliverable.id
    });

    localStorage.setItem('conversations', JSON.stringify(conversations));
    setShowSubmitModal(false);
  };

  return (
    <div className="freelancer-dashboard">
      <h1>Freelancer Dashboard</h1>

      {/* Section Projets */}
      <div className="projects-section">
        <h2>My Projects</h2>
        <div className="project-list">
          {/* Afficher les projets */}
          <div className="project-card selected">
            <h3>Build a website</h3>
            <p>Status: In progress</p>
            <p>Budget: 5000 DA</p>

            <button
              onClick={() => {
                setSelectedProject({
                  id: 'proj_1',
                  title: 'Build a website',
                  chatId: 'chat_1'
                });
                setShowSubmitModal(true);
              }}
              className="btn btn-primary"
              style={{ marginTop: '12px' }}
            >
              📦 Submit work
            </button>
          </div>
        </div>
      </div>

      {/* Section Livrables */}
      <div className="deliverables-history">
        <h2>Deliverables History</h2>
        {myDeliverables && myDeliverables.length > 0 ? (
          <div className="deliverables-list">
            {myDeliverables.map((deliverable) => (
              <div key={deliverable.id} className="deliverable-item">
                <div className="deliverable-header">
                  <h4>{deliverable.projectId}</h4>
                  <span className={`status-badge status-${deliverable.status}`}>
                    {deliverable.status.toUpperCase()}
                  </span>
                </div>
                <p className="deliverable-message">{deliverable.message}</p>
                <p className="deliverable-time">
                  {new Date(deliverable.timestamp).toLocaleDateString('en-US')}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p>No deliverables yet</p>
        )}
      </div>

      {/* Modal de soumission */}
      {showSubmitModal && (
        <SubmitWorkModal
          projectId={selectedProject?.id}
          onSubmitted={() => setShowSubmitModal(false)}
          onClose={() => setShowSubmitModal(false)}
        />
      )}
    </div>
  );
}

// ==========================================
// 2️⃣ EXEMPLE: CHAT AVEC LIVRABLES
// ==========================================

export function ChatBoxWithDeliverables({ projectId, clientId }) {
  const { getProjectDeliverables } = useDeliverable();
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Récupérer les livrables pour ce projet
  const deliverables = getProjectDeliverables(projectId);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: clientId,
      message: inputValue,
      timestamp: new Date().toISOString()
    };

    setMessages([...messages, newMessage]);
    setInputValue('');
  };

  return (
    <div className="chatbox-container">
      {/* Messages */}
      <div className="messages-area">
        {messages.map((msg) => (
          <div key={msg.id} className="message">
            <p>{msg.message}</p>
            <small>
              {new Date(msg.timestamp).toLocaleTimeString('en-US')}
            </small>
          </div>
        ))}

        {/* AFFICHER LES LIVRABLES SI PRÉSENTS */}
        {deliverables && deliverables.length > 0 && (
          <div className="deliverables-in-chat">
            <h3>📦 Received deliverables</h3>
            {deliverables.map((deliverable) => (
              <ReviewDeliverable
                key={deliverable.id}
                deliverable={deliverable}
              />
            ))}
          </div>
        )}
      </div>

      {/* Input */}
      <div className="chat-input">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') handleSendMessage();
          }}
          placeholder="Write your message..."
        />
        <button onClick={handleSendMessage} className="btn btn-primary">
          Send
        </button>
      </div>
    </div>
  );
}

// ==========================================
// 3️⃣ EXEMPLE: PANEL CLIENT AVEC NOTIFICATION
// ==========================================

export function ClientDashboardWithNotifications() {
  const { getProjectDeliverables } = useDeliverable();
  const [projects, setProjects] = useState([
    { id: 'proj_1', title: 'Build a website', freelancer: 'Ali' },
    { id: 'proj_2', title: 'UI/UX Redesign', freelancer: 'Fatou' }
  ]);

  // Compter les livrables en attente
  const pendingDeliverables = () => {
    let count = 0;
    projects.forEach((proj) => {
      const delivs = getProjectDeliverables(proj.id);
      delivs?.forEach((deliv) => {
        if (deliv.status === 'pending') count++;
      });
    });
    return count;
  };

  return (
    <div className="client-dashboard">
      {/* Notification */}
      {pendingDeliverables() > 0 && (
        <div className="notification-banner" style={{
          background: '#fef3c7',
          border: '1px solid #fcd34d',
          padding: '12px',
          borderRadius: '8px',
          marginBottom: '20px',
          display: 'flex',
          gap: '8px'
        }}>
          <span>📦</span>
          <span>
            You have <strong>{pendingDeliverables()}</strong> deliverable(s) pending
            review
          </span>
        </div>
      )}

      {/* Projets */}
      <h1>My Projects</h1>
      <div className="projects-grid">
        {projects.map((proj) => {
          const delivs = getProjectDeliverables(proj.id);
          const pendingCount = delivs?.filter(
            (d) => d.status === 'pending'
          ).length || 0;

          return (
            <div key={proj.id} className="project-card">
              <h3>{proj.title}</h3>
              <p>Freelancer: {proj.freelancer}</p>

              {pendingCount > 0 && (
                <div
                  className="badge"
                  style={{
                    background: '#fed7aa',
                    color: '#92400e',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    marginTop: '8px'
                  }}
                >
                  {pendingCount} deliverable(s) to review
                </div>
              )}

              <button className="btn btn-primary" style={{ marginTop: '12px' }}>
                View details
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// 4️⃣ EXEMPLE: HISTORIQUE COMPLET DES LIVRABLES
// ==========================================

export function DeliverablesHistory() {
  const { deliverables: allDeliverables } = useDeliverable();

  const getStatusColor = (status) => {
    const colors = {
      pending: '#fef3c7',
      accepted: '#dcfce7',
      revision: '#fed7aa',
      rejected: '#fee2e2'
    };
    return colors[status] || '#f3f4f6';
  };

  return (
    <div className="deliverables-history-view">
      <h1>History of all deliverables</h1>

      {allDeliverables && allDeliverables.length > 0 ? (
        <table className="deliverables-table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Freelancer</th>
              <th>Status</th>
              <th>Submitted on</th>
              <th>Files</th>
            </tr>
          </thead>
          <tbody>
            {allDeliverables.map((deliv) => (
              <tr key={deliv.id}>
                <td>{deliv.projectId}</td>
                <td>{deliv.freelancerName}</td>
                <td>
                  <span
                    className={`status-badge status-${deliv.status}`}
                    style={{ background: getStatusColor(deliv.status) }}
                  >
                    {deliv.status}
                  </span>
                </td>
                <td>
                  {new Date(deliv.timestamp).toLocaleDateString('en-US')}
                </td>
                <td>{deliv.files?.length || 0} file(s)</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No deliverables yet</p>
      )}
    </div>
  );
}

// STEP 5: INTEGRATION IN APP.JSX
// ==========================================

// HERE IS HOW TO UPDATE YOUR APP.JSX:
//
// import { DeliverableProvider } from './contexts/DeliverableContext';
// import { NotificationProvider } from './contexts/NotificationContext';
// import { SubscriptionProvider } from './contexts/SubscriptionContext';
//
// export default function App() {
//   return (
//     <NotificationProvider>
//       <SubscriptionProvider>
//         <DeliverableProvider>
//           Your content
//         </DeliverableProvider>
//       </SubscriptionProvider>
//     </NotificationProvider>
//   );
// }

// ==========================================
// INCLUDED CSS STYLES
// ==========================================

/*
The file src/styles/deliverable.css contains:
- Modal and overlay styles
- Form and upload area styles
- Files list and checklist styles
- Review deliverable styles
- Timeline and status badge styles
- Responsive mobile design
*/

export default FreelancerDashboardWithDeliverable;
