import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { deliverableService, subscribeToDeliverablesUpdate } from '../services/deliverableService';

const DeliverableContext = createContext();
const DELIVERABLES_STORAGE_KEY = 'projectDeliverables';

export const DeliverableProvider = ({ children }) => {
  const [deliverables, setDeliverables] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const syncDeliverables = useCallback(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(DELIVERABLES_STORAGE_KEY) || '[]');
      setDeliverables(Array.isArray(saved) ? saved : []);
    } catch {
      setDeliverables([]);
    }
  }, []);

  useEffect(() => {
    syncDeliverables();

    const handleStorage = (event) => {
      if (!event.key || event.key === DELIVERABLES_STORAGE_KEY) {
        syncDeliverables();
      }
    };

    const unsubscribe = subscribeToDeliverablesUpdate(syncDeliverables);
    window.addEventListener('storage', handleStorage);

    return () => {
      unsubscribe();
      window.removeEventListener('storage', handleStorage);
    };
  }, [syncDeliverables]);

  const submitDeliverable = useCallback((projectId, freelancerId, freelancerName, files, message) => {
    setIsLoading(true);
    try {
      const newDeliverable = deliverableService.submitDeliverable(
        projectId,
        freelancerId,
        freelancerName,
        files,
        message
      );

      syncDeliverables();
      return newDeliverable;
    } finally {
      setIsLoading(false);
    }
  }, [syncDeliverables]);

  const acceptDeliverable = useCallback((deliverableId, clientFeedback = '', releasePayment = true) => {
    setIsLoading(true);
    try {
      const updated = deliverableService.acceptDeliverable(
        deliverableId,
        clientFeedback,
        releasePayment
      );

      syncDeliverables();
      return updated;
    } finally {
      setIsLoading(false);
    }
  }, [syncDeliverables]);

  const rejectDeliverable = useCallback((deliverableId, feedback) => {
    setIsLoading(true);
    try {
      const updated = deliverableService.rejectDeliverable(deliverableId, feedback);

      syncDeliverables();
      return updated;
    } finally {
      setIsLoading(false);
    }
  }, [syncDeliverables]);

  const getDeliverable = useCallback((deliverableId) => {
    return deliverableService.getDeliverable(deliverableId);
  }, []);

  const getProjectDeliverables = useCallback((projectId) => {
    return deliverableService.getProjectDeliverables(projectId);
  }, []);

  const getLatestDeliverable = useCallback((projectId) => {
    const projectDeliverables = deliverableService.getProjectDeliverables(projectId);
    return projectDeliverables.length > 0
      ? projectDeliverables[projectDeliverables.length - 1]
      : null;
  }, []);

  const value = {
    deliverables,
    isLoading,
    submitDeliverable,
    acceptDeliverable,
    rejectDeliverable,
    getDeliverable,
    getProjectDeliverables,
    getLatestDeliverable
  };

  return (
    <DeliverableContext.Provider value={value}>
      {children}
    </DeliverableContext.Provider>
  );
};

export const useDeliverable = () => {
  const context = useContext(DeliverableContext);
  if (!context) {
    throw new Error('useDeliverable must be used inside DeliverableProvider');
  }
  return context;
};
