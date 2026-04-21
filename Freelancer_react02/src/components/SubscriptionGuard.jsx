import React, { useEffect, useState } from 'react';
import { useSubscription } from '../contexts/SubscriptionContext';
import { useNotifications } from '../contexts/NotificationContext';
import { AlertCircle, Clock } from 'lucide-react';

/**
 * Composant qui vérifie automatiquement l'accès utilisateur
 * et affiche une notification 5 jours avant expiration
 */
export const SubscriptionGuard = ({ children }) => {
  const { subscription, isActive, timeRemaining, shouldNotify, notifyExpirationNotification } = useSubscription();
  const { addNotification } = useNotifications();
  const [hasNotified, setHasNotified] = useState(false);

  // Afficher la notification 5 jours avant expiration
  useEffect(() => {
    if (shouldNotify && !hasNotified) {
      const daysLeft = timeRemaining?.days || 0;
      const hoursLeft = timeRemaining?.hours || 0;

      addNotification({
        title: '⏰ Your subscription is expiring soon!',
        message: `You have ${daysLeft} day(s) and ${hoursLeft} hour(s) left. Renew your subscription to keep access.`,
        type: 'warning',
        description: 'Expiration approaching'
      });

      notifyExpirationNotification();
      setHasNotified(true);
    }
  }, [shouldNotify, hasNotified, timeRemaining, addNotification, notifyExpirationNotification]);

  // Vérifier si l'abonnement a expiré lors d'une action
  useEffect(() => {
    const handlePageVisibility = () => {
      if (document.hidden === false) {
        // Vérifier l'abonnement quand l'utilisateur revient au tab
        if (!isActive && subscription?.status === 'active') {
          addNotification({
            title: '❌ Subscription expired',
            message: 'Your subscription has expired. You no longer have access to your account.',
            type: 'error'
          });
        }
      }
    };

    document.addEventListener('visibilitychange', handlePageVisibility);
    return () => document.removeEventListener('visibilitychange', handlePageVisibility);
  }, [isActive, subscription, addNotification]);

  return <>{children}</>;
};

/**
 * Composant d'affichage du statut d'abonnement
 */
export const SubscriptionStatus = () => {
  const { subscription, isActive, timeRemaining } = useSubscription();

  if (!subscription) {
    return null;
  }

  if (!isActive) {
    return (
      <div className="subscription-status expired">
        <AlertCircle className="w-5 h-5" />
        <span>Subscription expired - Renew to regain access</span>
      </div>
    );
  }

  const daysLeft = timeRemaining?.days || 0;
  const isExpiring = daysLeft <= 5 && daysLeft > 0;

  return (
    <div className={`subscription-status ${isExpiring ? 'expiring' : 'active'}`}>
      <Clock className="w-5 h-5" />
      <span>
        {daysLeft <= 0 
          ? 'Last day!' 
          : `${daysLeft} day${daysLeft > 1 ? 's' : ''} left`}
      </span>
    </div>
  );
};

/**
 * Composant de protection des routes - empêche l'accès si abonnement expiré
 */
export const ProtectedRoute = ({ children, requireSubscription = true }) => {
  const { isActive, isLoading } = useSubscription();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Checking subscription...</p>
        </div>
      </div>
    );
  }

  if (requireSubscription && !isActive) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Access denied</h1>
          <p className="text-gray-600 mb-6">
            Your subscription has expired. Please renew your subscription to access your account.
          </p>
          <a 
            href="/subscription" 
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Renew subscription
          </a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
