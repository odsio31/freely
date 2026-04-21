import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { NotificationProvider } from "./contexts/NotificationContext";
import { SubscriptionProvider } from "./contexts/SubscriptionContext";
import { DeliverableProvider } from "./contexts/DeliverableContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { SubscriptionGuard, ProtectedRoute } from "./components/SubscriptionGuard";
import Home from "./pages/home";
import ChooseRole from "./pages/ChooseRole";
import LoginRegister from "./pages/LoginRegister";
import Subscription from "./pages/Subscription";
import AboutUs from "./pages/aboutUs";
import OurServices from "./pages/ourServices";
import ContactUs from "./pages/ContactUs";
import DashboardAdmin from "./pages/DashboardAdmin";
import DashboardClient from "./pages/DashboardClient";
import DashboardFreelancer from "./pages/DashboardFreelancer";
import FAQ from "./pages/FAQ";
import HelpAndSupport from "./pages/HelpAndSupport";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/terms";
import Careers from "./pages/Careers";
import Press from "./pages/Press";
import PressArticle1 from "./pages/press/PressArticle1";
import PressArticle2 from "./pages/press/PressArticle2";
import PressArticle3 from "./pages/press/PressArticle3";
import FreelancerPublicProfile from "./pages/FreelancerPublicProfile";
import CategoryArticle from "./pages/CategoryArticle";
import AIChatbotAssistant from "./components/dashboard/AIChatbotAssistant";

function LoginRegisterAliasRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/login${search}`} replace />;
}

function App() {
  return (
    <LanguageProvider>
      <NotificationProvider>
        <SubscriptionProvider>
          <DeliverableProvider>
            <SubscriptionGuard>
              <BrowserRouter>
                <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/choose-role" element={<ChooseRole />} />
                <Route path="/login" element={<LoginRegister />} />
                <Route path="/login_register" element={<LoginRegisterAliasRedirect />} />
                <Route path="/subscription" element={<Subscription />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/services" element={<OurServices />} />
                <Route path="/contact" element={<ContactUs />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/help" element={<HelpAndSupport />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/press" element={<Press />} />
                <Route path="/press/article-1" element={<PressArticle1 />} />
                <Route path="/press/article-2" element={<PressArticle2 />} />
                <Route path="/press/article-3" element={<PressArticle3 />} />
                <Route path="/freelancer/:id" element={<FreelancerPublicProfile />} />
                <Route path="/category/:id" element={<CategoryArticle />} />
                <Route path="/category-article" element={<Navigate to="/services" replace />} />
                <Route path="/ai-assistant" element={<Navigate to="/" replace />} />

                <Route
                  path="/dashboard"
                  element={<ProtectedRoute requireSubscription={false}><DashboardClient /></ProtectedRoute>}
                />
                <Route
                  path="/dashboard-client"
                  element={<ProtectedRoute requireSubscription={false}><DashboardClient /></ProtectedRoute>}
                />
                <Route
                  path="/dashboard-freelancer"
                  element={<ProtectedRoute requireSubscription={false}><DashboardFreelancer /></ProtectedRoute>}
                />
                <Route
                  path="/freelancer-dashboard"
                  element={<ProtectedRoute requireSubscription={false}><DashboardFreelancer /></ProtectedRoute>}
                />
                <Route
                  path="/dashboard-admin"
                  element={<ProtectedRoute requireSubscription={false}><DashboardAdmin /></ProtectedRoute>}
                />
                <Route
                  path="/admin-dashboard"
                  element={<ProtectedRoute requireSubscription={false}><DashboardAdmin /></ProtectedRoute>}
                />

                <Route path="/dashboard/client" element={<DashboardClient />} />
                <Route path="/dashboard/freelancer" element={<DashboardFreelancer />} />
                <Route path="/dashboard/admin" element={<DashboardAdmin />} />
                <Route
                  path="/DashboardFreelancer"
                  element={<ProtectedRoute requireSubscription={false}><DashboardFreelancer /></ProtectedRoute>}
                />
                </Routes>
                <AIChatbotAssistant />
              </BrowserRouter>
            </SubscriptionGuard>
          </DeliverableProvider>
        </SubscriptionProvider>
      </NotificationProvider>
    </LanguageProvider>
  );
}

export default App;
