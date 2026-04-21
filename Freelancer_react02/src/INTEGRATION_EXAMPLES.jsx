/**
 * Exemples d'intégration du système d'abonnement
 * Copier-coller ces snippets dans vos composants selon les besoins
 */

// ============================================
// EXEMPLE 1: Dashboard avec affichage du statut
// ============================================
/*
import { useSubscription, SubscriptionStatus } from "../contexts/SubscriptionContext";

function MyDashboard() {
  const { isActive, timeRemaining } = useSubscription();

  if (!isActive) {
    return (
      <div>
        <h1>Accès refusé</h1>
        <p>Votre abonnement a expiré. Renouvelez-le pour continuer.</p>
        <a href="/subscription">Renouveler l'abonnement</a>
      </div>
    );
  }

  return (
    <div>
      <SubscriptionStatus />
      
      <h1>Mon Dashboard</h1>
      
      {timeRemaining?.isExpiring && (
        <div style={{
          padding: "12px",
          backgroundColor: "#fff3cd",
          borderRadius: "4px",
          marginBottom: "20px"
        }}>
          <strong>⏰ Attention!</strong> Votre abonnement expire dans {timeRemaining?.days} jour(s)
        </div>
      )}
      
      ... contenu du dashboard ...
    </div>
  );
}

export default MyDashboard;
*/

// ============================================
// EXEMPLE 2: Header avec indicateur d'abonnement
// ============================================
/*
import { useSubscription } from "../contexts/SubscriptionContext";
import { Clock, AlertCircle } from "lucide-react";

function Header() {
  const { subscription, timeRemaining, isActive } = useSubscription();

  return (
    <header className="header">
      <div className="header-left">
        <h1>Mon Application</h1>
      </div>

      <div className="header-right">
        {subscription && (
          <div className="subscription-indicator">
            {isActive ? (
              <div className="active-sub">
                <Clock className="w-4 h-4" />
                <span>{timeRemaining?.days} jour(s)</span>
              </div>
            ) : (
              <div className="expired-sub">
                <AlertCircle className="w-4 h-4" />
                <span>Expiré</span>
                <a href="/subscription">Renouveler</a>
              </div>
            )}
          </div>
        )}
        
        <button>Profil</button>
      </div>
    </header>
  );
}

export default Header;
*/

// ============================================
// EXEMPLE 3: Composant avec timer compte-à-rebours
// ============================================
/*
import { useSubscription } from "../contexts/SubscriptionContext";
import { useEffect, useState } from "react";

function SubscriptionTimer() {
  const { timeRemaining } = useSubscription();
  const [displayTime, setDisplayTime] = useState(timeRemaining);

  useEffect(() => {
    const timer = setInterval(() => {
      setDisplayTime(prev => {
        if (prev.totalMs <= 0) return prev;
        return {
          ...prev,
          totalMs: prev.totalMs - 1000,
          seconds: (prev.seconds - 1 + 60) % 60
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!displayTime) return null;

  return (
    <div className="subscription-timer">
      <div className="timer-item">
        <div className="timer-value">{displayTime.days}</div>
        <div className="timer-label">Jours</div>
      </div>
      <div className="timer-item">
        <div className="timer-value">{displayTime.hours}</div>
        <div className="timer-label">Heures</div>
      </div>
      <div className="timer-item">
        <div className="timer-value">{displayTime.minutes}</div>
        <div className="timer-label">Minutes</div>
      </div>
    </div>
  );
}

export default SubscriptionTimer;
*/

// ============================================
// EXEMPLE 4: Liste des abonnements antérieurs
// ============================================
/*
import { useSubscription } from "../contexts/SubscriptionContext";
import { CheckCircle, AlertCircle } from "lucide-react";

function SubscriptionHistory() {
  const { getHistory } = useSubscription();
  const history = getHistory();

  if (history.length === 0) {
    return <p>Aucun historique d'abonnement</p>;
  }

  return (
    <div className="subscription-history">
      <h3>Historique des abonnements</h3>
      
      {history.map(sub => (
        <div key={sub.id} className="history-item">
          <div className="item-date">
            {new Date(sub.startDate).toLocaleDateString('fr-FR')} - 
            {new Date(sub.renewedAt).toLocaleDateString('fr-FR')}
          </div>
          <div className="item-status renewed">
            <CheckCircle className="w-4 h-4" />
            Abonnement renouvelé
          </div>
          <div className="item-amount">
            {sub.amount} {sub.currency} / mois
          </div>
        </div>
      ))}
    </div>
  );
}

export default SubscriptionHistory;
*/

// ============================================
// EXEMPLE 5: Notification personnalisée
// ============================================
/*
import { useSubscription } from "../contexts/SubscriptionContext";
import { useNotification } from "../contexts/NotificationContext";
import { useEffect } from "react";

function CustomExpirationAlert() {
  const { timeRemaining, shouldNotify } = useSubscription();
  const { addNotification } = useNotification();

  useEffect(() => {
    if (shouldNotify && timeRemaining?.days === 4) {
      addNotification({
        title: "🚨 Renouvellement important",
        message: "Vous avez 4 jours pour renouveler votre abonnement. Agissez maintenant!",
        type: "warning"
      });
    }
  }, [timeRemaining, shouldNotify, addNotification]);

  return null;
}

export default CustomExpirationAlert;
*/

// ============================================
// EXEMPLE 6: Bouton de renouvellement rapide
// ============================================
/*
import { useNavigate } from "react-router-dom";
import { useSubscription } from "../contexts/SubscriptionContext";
import { RotateCcw } from "lucide-react";

function RenewButton() {
  const { timeRemaining, isActive } = useSubscription();
  const navigate = useNavigate();

  // Afficher le bouton si abonnement expirés ou expire bientôt
  const showButton = !isActive || (timeRemaining?.days <= 7 && timeRemaining?.days > 0);

  if (!showButton) return null;

  return (
    <button 
      onClick={() => navigate("/subscription")}
      className="renew-button"
      style={{
        background: timeRemaining?.days <= 3 ? '#ff9800' : '#667eea',
        color: 'white',
        padding: '10px 20px',
        borderRadius: '6px',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontWeight: '600'
      }}
    >
      <RotateCcw className="w-4 h-4" />
      {isActive ? 'Renouveler bientôt' : 'Renouveler maintenant'}
    </button>
  );
}

export default RenewButton;
*/

// ============================================
// EXEMPLE 7: Protection de contenus premium
// ============================================
/*
import { useSubscription } from "../contexts/SubscriptionContext";
import { Lock } from "lucide-react";

function PremiumFeature({ children }) {
  const { isActive } = useSubscription();

  if (!isActive) {
    return (
      <div className="premium-locked">
        <Lock className="w-8 h-8" />
        <h3>Fonctionnalité Premium</h3>
        <p>Activez votre abonnement pour accéder à cette fonctionnalité</p>
        <a href="/subscription" className="btn">S'abonner maintenant</a>
      </div>
    );
  }

  return <>{children}</>;
}

export default PremiumFeature;
*/

// ============================================
// EXEMPLE 8: Formulaire de renouvellement
// ============================================
/*
import { useSubscription } from "../contexts/SubscriptionContext";
import { useNotification } from "../contexts/NotificationContext";

function RenewalForm() {
  const { subscription, renewSubscription } = useSubscription();
  const { addNotification } = useNotification();

  const handleManualRenewal = () => {
    const userId = localStorage.getItem('userId');
    const userType = localStorage.getItem('userType');

    if (userId && userType) {
      renewSubscription(userId, userType, 3000);
      
      addNotification({
        title: "✅ Succès!",
        message: "Votre abonnement a été renouvelé pour 30 jours",
        type: "success"
      });
    }
  };

  return (
    <div className="renewal-form">
      <h2>Renouveler votre abonnement</h2>
      <p>Montant: 3000 DA/mois</p>
      <button onClick={handleManualRenewal}>Renouveler</button>
    </div>
  );
}

export default RenewalForm;
*/

// ============================================
// EXEMPLE 9: Middleware de protection
// ============================================
/*
import { useSubscription } from "../contexts/SubscriptionContext";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function useRequireSubscription() {
  const { isActive, isLoading } = useSubscription();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !isActive) {
      navigate("/subscription", { 
        replace: true,
        state: { from: window.location.pathname }
      });
    }
  }, [isActive, isLoading, navigate]);

  return { isActive, isLoading };
}

// Utilisation
function ProtectedPage() {
  const { isLoading } = useRequireSubscription();

  if (isLoading) return <div>Vérification...</div>;

  return <div>Contenu protégé</div>;
}
*/

// ============================================
// EXEMPLE 10: Gestion des erreurs d'accès
// ============================================
/*
import { useSubscription } from "../contexts/SubscriptionContext";

function FeatureWithFallback({ children, fallbackMessage }) {
  const { isActive } = useSubscription();

  try {
    if (!isActive) {
      return (
        <div className="access-denied">
          <p>{fallbackMessage || "Cette fonctionnalité nécessite un abonnement actif"}</p>
          <a href="/subscription">S'abonner</a>
        </div>
      );
    }

    return <>{children}</>;
  } catch (error) {
    console.error("Erreur d'accès:", error);
    return <div>Une erreur s'est produite</div>;
  }
}

export default FeatureWithFallback;
*/
