/**
 * EXEMPLE COMPLET: Intégration dans une page existante
 * 
 * Cet exemple montre comment intégrer le système d'abonnement
 * dans une page existante (par ex. DashboardClient.jsx)
 */

// ============================================
// AVANT (Original)
// ============================================
/*
import { useState } from "react";

function MyDashboard() {
  return (
    <div className="dashboard">
      <h1>Mon Dashboard</h1>
      <p>Contenu du dashboard...</p>
    </div>
  );
}

export default MyDashboard;
*/

// ============================================
// APRÈS (Avec abonnement intégré)
// ============================================

import { useState } from "react";
import { useSubscription, SubscriptionStatus } from "../contexts/SubscriptionContext";
import { Clock, AlertCircle } from "lucide-react";

function MyDashboard() {
  // 1️⃣ AJOUTER LE HOOK
  const { isActive, timeRemaining, subscription } = useSubscription();

  // 2️⃣ GÉRER LE CAS OÙ ABONNEMENT EST EXPIRÉ
  if (!isActive) {
    return (
      <div className="dashboard-expired">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
        <h2>Abonnement expiré</h2>
        <p>Votre accès au tableau de bord a expiré</p>
        <a href="/subscription" className="btn btn-primary">
          Renouveler l'abonnement
        </a>
      </div>
    );
  }

  // 3️⃣ AFFICHER LE STATUT (OPTIONNEL)
  const daysLeft = timeRemaining?.days || 0;
  const isExpiringSoon = daysLeft <= 7 && daysLeft > 0;

  return (
    <div className="dashboard">
      {/* Barre de statut d'abonnement */}
      <SubscriptionStatus />

      {/* Alerte si expiration bientôt */}
      {isExpiringSoon && (
        <div className="alert alert-warning">
          <Clock className="w-4 h-4 inline mr-2" />
          <strong>Attention!</strong> Votre abonnement expire dans {daysLeft} jour(s).
          <a href="/subscription" className="ml-2 underline">
            Renouveler maintenant
          </a>
        </div>
      )}

      {/* Contenu principal */}
      <div className="dashboard-header">
        <h1>Mon Dashboard</h1>
        {subscription && (
          <p className="text-sm text-gray-600">
            Abonnement: {subscription.userType} | 
            Valide jusqu'au {new Date(subscription.expirationDate).toLocaleDateString('fr-FR')}
          </p>
        )}
      </div>

      {/* Contenu existant du dashboard */}
      <div className="dashboard-content">
        <section className="stats">
          <StatCard title="Projets" value={5} />
          <StatCard title="Revenus" value="2500 DA" />
          <StatCard title="Avis" value="4.8/5" />
        </section>

        <section className="projects">
          <h2>Mes Projets</h2>
          {/* Votre liste de projets ... */}
        </section>
      </div>
    </div>
  );
}

// Composant auxiliaire
function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <h3>{title}</h3>
      <p className="stat-value">{value}</p>
    </div>
  );
}

// ============================================
// CAS D'USAGE AVANCÉ
// ============================================

/**
 * Exemple: Afficher différent contenu selon abonnement
 */
function AdvancedDashboard() {
  const { isActive, timeRemaining } = useSubscription();

  if (!isActive) {
    return <UpgradePage />;
  }

  // Contenu premium accessible
  return (
    <div className="premium-dashboard">
      <PremiumFeature1 />
      <PremiumFeature2 />
      {timeRemaining?.days <= 3 && <UpgradePrompt />}
    </div>
  );
}

/**
 * Exemple: Composant avec contenus conditionnel
 */
function MyComponent() {
  const { isActive, timeRemaining } = useSubscription();

  return (
    <div>
      {isActive ? (
        <div className="premium">
          <h2>Fonctionnalité Premium 🎉</h2>
          <p>Vous avez accès à toutes les fonctionnalités!</p>
          {timeRemaining?.days <= 5 && (
            <p className="warning">
              ⚠️ Votre accès expire dans {timeRemaining.days} jour(s)
            </p>
          )}
        </div>
      ) : (
        <div className="expired">
          <h2>Fonctionnalité Premium 🔒</h2>
          <p>Activez votre abonnement pour y accéder</p>
          <a href="/subscription">S'abonner</a>
        </div>
      )}
    </div>
  );
}

/**
 * Exemple: Hook personnalisé pour vérifier permissions
 */
function useCanAccessFeature(featureName) {
  const { isActive, subscription } = useSubscription();

  return {
    canAccess: isActive,
    isPremium: subscription?.status === 'active',
    userType: subscription?.userType
  };
}

// Utilisation du hook
function RestrictedFeature() {
  const { canAccess } = useCanAccessFeature('advanced-analytics');

  if (!canAccess) {
    return <LockedFeature />;
  }

  return <AdvancedAnalytics />;
}

/**
 * Exemple: Différencier actions selon abonnement
 */
function ActionButton() {
  const { isActive } = useSubscription();

  const handleClick = () => {
    if (!isActive) {
      // Montrer modal d'upgrade
      showUpgradeModal('Cette action est réservée aux abonnés premium');
      return;
    }

    // Permettre l'action
    performAction();
  };

  return (
    <button 
      onClick={handleClick}
      className={isActive ? 'btn-primary' : 'btn-disabled'}
    >
      {isActive ? 'Accéder à la fonctionnalité' : 'S\'abonner pour accéder'}
    </button>
  );
}

// ============================================
// EXEMPLE: PAGE COMPLÈTE
// ============================================

/**
 * Page de dashboard complète avec abonnement intégré
 */
function CompleteDashboard() {
  const { isActive, timeRemaining, subscription } = useSubscription();

  if (!isActive) {
    return (
      <div className="dashboard-container">
        <div className="expired-banner">
          <h1>Accès temporairement désactivé</h1>
          <p>Votre abonnement a expiré le {new Date(subscription?.expirationDate).toLocaleDateString('fr-FR')}</p>
          <a href="/subscription" className="btn btn-lg btn-primary">
            Renouveler mon abonnement
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header avec statut */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1>Dashboard</h1>
          <p>Bienvenue {subscription?.userId}</p>
        </div>
        <div className="header-right">
          {/* Afficher le compte-à-rebours */}
          <div className="subscription-countdown">
            <div className="countdown-item">
              <span className="number">{timeRemaining?.days}</span>
              <span className="label">jours</span>
            </div>
            <div className="countdown-item">
              <span className="number">{timeRemaining?.hours}</span>
              <span className="label">heures</span>
            </div>
          </div>
        </div>
      </header>

      {/* Alerte si abonnement expire bientôt */}
      {timeRemaining?.days <= 5 && (
        <div className="alert alert-warning sticky">
          <AlertCircle className="w-5 h-5" />
          <span>
            ⚠️ Votre abonnement expire dans {timeRemaining.days} jour(s). 
            <a href="/subscription" className="ml-2 font-bold">Renouveler</a>
          </span>
        </div>
      )}

      {/* Contenu principal */}
      <main className="dashboard-main">
        <section className="welcome-section">
          <h2>Bienvenue sur votre tableau de bord</h2>
          <p>Abonnement valide jusqu'au {new Date(subscription?.expirationDate).toLocaleDateString('fr-FR')}</p>
        </section>

        <section className="features-grid">
          <FeatureCard
            title="Mes Projets"
            description={`${5} projets en cours`}
            icon="📋"
            accessible={isActive}
          />
          <FeatureCard
            title="Mes Clients"
            description={`${3} clients existants`}
            icon="👥"
            accessible={isActive}
          />
          <FeatureCard
            title="Statistiques"
            description="Voir mes performances"
            icon="📊"
            accessible={isActive}
          />
          <FeatureCard
            title="Paiements"
            description={`${14200} DA reçus`}
            icon="💰"
            accessible={isActive}
          />
        </section>
      </main>

      {/* Footer avec info abonnement */}
      <footer className="dashboard-footer">
        <p>Abonnement: {subscription?.status} | Montant: {subscription?.amount} DA/mois</p>
        <button onClick={() => window.location.href = '/subscription'}>
          Gérer mon abonnement
        </button>
      </footer>
    </div>
  );
}

// Composant FeatureCard
function FeatureCard({ title, description, icon, accessible }) {
  return (
    <div className={`feature-card ${accessible ? 'active' : 'locked'}`}>
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {!accessible && (
        <a href="/subscription" className="cta">
          Débloquer
        </a>
      )}
    </div>
  );
}

// ============================================
// EXPORT
// ============================================

export default MyDashboard;

/*
// Alternative exports possibles:
export { MyDashboard, AdvancedDashboard, CompleteDashboard };
*/
