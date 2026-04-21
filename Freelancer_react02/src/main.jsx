import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app'
import './styles/ai-chatbot.css'
import './styles/deliverable.css'
import { createTestDeliverable, deleteAllDeliverables, showAllDeliverables } from './utils/deliverableTestData'

// Exposer les fonctions de test dans la console pour le développement
if (typeof window !== 'undefined') {
  window.testDeliverable = {
    create: createTestDeliverable,
    deleteAll: deleteAllDeliverables,
    showAll: showAllDeliverables
  };
  console.log('🧪 Test functions available: window.testDeliverable.create(), .deleteAll(), .showAll()');
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
