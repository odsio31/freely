import { Shield, Lock, Eye, FileText, Users, AlertCircle } from 'lucide-react';
import '../styles/tailwind.css';
import '../styles/home.css';
import '../styles/privacy.css';
import HomeFooter from '../components/HomeFooter';

export default function PrivacyPolicy() {
  return (
    <div className="privacy-page public-page">
      <div className="upbar">
        <a href="/" className="logoo">
          <img src="/images/freely-removebg-preview (1) (1).png" alt="" />
        </a>

        <div className="home">
          <div className="navbar">
            <div className="menu">
              <a className="menu2" href="/about">About us</a>
              <a className="menu2" href="/services">our services</a>
              <a className="menu2" href="/contact">contact us</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="container public-main" style={{ height: 'auto' }}>
        {/* Hero Section */}
        <section className="public-hero">
          <div className="text-center">
            <Shield className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Your privacy is important to us. Learn how we collect, use, and protect your information.
            </p>
            <p className="public-hero-meta">Last Updated: March 1, 2026</p>
          </div>
        </section>

        {/* Quick Links */}
        <section className="public-section">
          <div className="public-links-row">
            <a href="#collection" className="text-blue-600 hover:text-blue-700">Information We Collect</a>
            <span className="text-gray-300">•</span>
            <a href="#usage" className="text-blue-600 hover:text-blue-700">How We Use Your Data</a>
            <span className="text-gray-300">•</span>
            <a href="#sharing" className="text-blue-600 hover:text-blue-700">Data Sharing</a>
            <span className="text-gray-300">•</span>
            <a href="#security" className="text-blue-600 hover:text-blue-700">Security</a>
            <span className="text-gray-300">•</span>
            <a href="#rights" className="text-blue-600 hover:text-blue-700">Your Rights</a>
          </div>
        </section>

        {/* Content */}
        <section className="public-section">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Introduction */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Introduction</h2>
              <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                <p>
                  Freely ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform.
                </p>
                <p>
                  By using Freely, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our services.
                </p>
              </div>
            </div>

            {/* Information Collection */}
            <div id="collection" className="public-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Information We Collect</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Personal Information</h3>
                  <p>When you register or use our services, we may collect:</p>
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Name, email address, and contact information</li>
                    <li>Profile information, including biography and skills</li>
                    <li>Payment information and billing details</li>
                    <li>Identity verification documents</li>
                    <li>Communication preferences</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Automatically Collected Information</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Device information (IP address, browser type, operating system)</li>
                    <li>Usage data (pages visited, features used, time spent)</li>
                    <li>Cookies and similar tracking technologies</li>
                    <li>Location data (with your permission)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* How We Use Information */}
            <div id="usage" className="public-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Eye className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">How We Use Your Information</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>We use the collected information for:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Service Provision:</strong> To create and manage your account, process transactions, and provide customer support</li>
                  <li><strong>Platform Improvement:</strong> To analyze usage patterns, improve features, and develop new services</li>
                  <li><strong>Communication:</strong> To send updates, newsletters, marketing materials, and important notices</li>
                  <li><strong>Security:</strong> To detect and prevent fraud, abuse, and security incidents</li>
                  <li><strong>Compliance:</strong> To comply with legal obligations and enforce our terms of service</li>
                  <li><strong>Personalization:</strong> To customize your experience and show relevant content</li>
                </ul>
              </div>
            </div>

            {/* Data Sharing */}
            <div id="sharing" className="public-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">How We Share Your Information</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>We may share your information with:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Other Users:</strong> Profile information is visible to other users to facilitate collaboration</li>
                  <li><strong>Service Providers:</strong> Third-party companies that help us operate the platform (payment processors, hosting providers)</li>
                  <li><strong>Business Transfers:</strong> In case of merger, acquisition, or sale of assets</li>
                  <li><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
                  <li><strong>With Your Consent:</strong> Any other sharing will be done only with your explicit permission</li>
                </ul>
                <p className="mt-4 font-semibold">
                  We never sell your personal information to third parties for their marketing purposes.
                </p>
              </div>
            </div>

            {/* Security */}
            <div id="security" className="public-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <Lock className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Data Security</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>We implement industry-standard security measures to protect your information:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>SSL/TLS encryption for data transmission</li>
                  <li>Encrypted storage of sensitive information</li>
                  <li>Regular security audits and vulnerability assessments</li>
                  <li>Access controls and authentication requirements</li>
                  <li>Employee training on data protection</li>
                  <li>Incident response and breach notification procedures</li>
                </ul>
                <p className="mt-4">
                  While we strive to protect your information, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.
                </p>
              </div>
            </div>

            {/* Your Rights */}
            <div id="rights" className="public-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Your Privacy Rights</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Access:</strong> Request a copy of your personal data</li>
                  <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                  <li><strong>Deletion:</strong> Request deletion of your data (subject to legal obligations)</li>
                  <li><strong>Portability:</strong> Receive your data in a portable format</li>
                  <li><strong>Opt-Out:</strong> Unsubscribe from marketing communications</li>
                  <li><strong>Restrict Processing:</strong> Limit how we use your information</li>
                  <li><strong>Object:</strong> Object to certain types of processing</li>
                </ul>
                <p className="mt-4">
                  To exercise these rights, contact us at privacy@Freely.com
                </p>
              </div>
            </div>

            {/* Additional Sections */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies and Tracking</h2>
                <p className="text-gray-700">
                  We use cookies and similar technologies to enhance your experience, analyze usage, and deliver personalized content. You can control cookie preferences through your browser settings.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Children's Privacy</h2>
                <p className="text-gray-700">
                  Our services are not intended for users under 18 years old. We do not knowingly collect information from children. If you believe we have collected data from a child, please contact us immediately.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">International Data Transfers</h2>
                <p className="text-gray-700">
                  Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your data in accordance with this Privacy Policy.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Policy</h2>
                <p className="text-gray-700">
                  We may update this Privacy Policy from time to time. We will notify you of significant changes via email or through the platform. Continued use of our services after changes constitutes acceptance of the updated policy.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
                <p className="text-gray-700 mb-4">
                  If you have questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="bg-gray-50 rounded-lg p-4 space-y-1 text-gray-700">
                  <p><strong>Email:</strong> privacy@Freely.com</p>
                  <p><strong>Address:</strong> 123 Innovation Street, Algiers, 16000, Algeria</p>
                  <p><strong>Phone:</strong> +213 23 45 67 89</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>


      <HomeFooter />
</div>
  );
}



