import { FileText, AlertTriangle, DollarSign, Shield, Ban, CheckCircle } from 'lucide-react';
import '../styles/home.css';
import '../styles/terms.css';
import HomeFooter from '../components/HomeFooter';

export default function Terms() {
  return (
    <div className="terms-page public-page">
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

      <div className="container public-main" style={{ height: 'auto' }}>
        {/* Hero Section */}
        <section className="public-hero">
          <div className="text-center">
            <FileText className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Terms of Service</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Please read these terms carefully before using Freely
            </p>
            <p className="public-hero-meta">Effective Date: March 1, 2026</p>
          </div>
        </section>

        {/* Quick Navigation */}
        <section className="public-section">
          <div className="public-links-row">
            <a href="#acceptance" className="text-blue-600 hover:text-blue-700">Acceptance</a>
            <span className="text-gray-300">•</span>
            <a href="#accounts" className="text-blue-600 hover:text-blue-700">User Accounts</a>
            <span className="text-gray-300">•</span>
            <a href="#services" className="text-blue-600 hover:text-blue-700">Services</a>
            <span className="text-gray-300">•</span>
            <a href="#payments" className="text-blue-600 hover:text-blue-700">Payments</a>
            <span className="text-gray-300">•</span>
            <a href="#conduct" className="text-blue-600 hover:text-blue-700">User Conduct</a>
            <span className="text-gray-300">•</span>
            <a href="#termination" className="text-blue-600 hover:text-blue-700">Termination</a>
          </div>
        </section>

        {/* Content */}
        <section className="public-section">
          <div className="max-w-4xl mx-auto space-y-12">

            {/* Acceptance */}
            <div id="acceptance" className="public-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">1. Acceptance of Terms</h2>
              </div>
              <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                <p>
                  By accessing or using Freely, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, you may not use our services.
                </p>
                <p>
                  These terms apply to all users of the platform, including browsers, clients, freelancers, and administrators.
                </p>
              </div>
            </div>

            {/* User Accounts */}
            <div id="accounts" className="public-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">2. User Accounts</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">2.1 Account Creation</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>You must be at least 18 years old to create an account</li>
                    <li>You must provide accurate and complete information</li>
                    <li>You are responsible for maintaining account security</li>
                    <li>One person or entity may maintain only one account</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">2.2 Account Responsibilities</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Keep your password confidential</li>
                    <li>Notify us immediately of any unauthorized access</li>
                    <li>You are responsible for all activities under your account</li>
                    <li>Do not share or transfer your account to others</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Platform Services */}
            <div id="services" className="public-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">3. Platform Services</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">3.1 For Clients</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Post projects with clear requirements and budgets</li>
                    <li>Review freelancer proposals and portfolios</li>
                    <li>Communicate and collaborate with hired freelancers</li>
                    <li>Review and approve completed work</li>
                    <li>Provide honest feedback and ratings</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">3.2 For Freelancers</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Create a professional profile showcasing skills and experience</li>
                    <li>Submit proposals for relevant projects</li>
                    <li>Deliver high-quality work on time</li>
                    <li>Communicate professionally with clients</li>
                    <li>Maintain a high completion rate and positive reviews</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">3.3 Platform Availability</h3>
                  <p>
                    We strive to maintain 99.9% uptime but do not guarantee uninterrupted access. We may modify, suspend, or discontinue services at any time without liability.
                  </p>
                </div>
              </div>
            </div>

            {/* Payments and Fees */}
            <div id="payments" className="public-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">4. Payments and Fees</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">4.1 Platform Fees</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Freely charges a 15% commission on all transactions</li>
                    <li>Subscription fees apply to Premium and Enterprise plans</li>
                    <li>All fees are subject to change with 30 days notice</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">4.2 Payment Processing</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Payments are processed securely through our payment partners</li>
                    <li>Clients must fund projects before work begins</li>
                    <li>Funds are held in escrow until work is approved</li>
                    <li>Freelancers receive payment within 2-5 business days after approval</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">4.3 Refunds and Disputes</h3>
                  <p>
                    Refunds are handled on a case-by-case basis. Both parties must attempt to resolve disputes amicably. If resolution fails, our dispute mediation team will intervene.
                  </p>
                </div>
              </div>
            </div>

            {/* User Conduct */}
            <div id="conduct" className="public-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">5. Prohibited Conduct</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>Users must not:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Post false, misleading, or fraudulent information</li>
                  <li>Violate intellectual property rights</li>
                  <li>Harass, threaten, or abuse other users</li>
                  <li>Attempt to circumvent platform fees</li>
                  <li>Use automated systems to access the platform</li>
                  <li>Post spam, malware, or malicious content</li>
                  <li>Engage in illegal activities</li>
                  <li>Impersonate others or create fake accounts</li>
                  <li>Share login credentials with others</li>
                  <li>Scrape or collect user data without permission</li>
                </ul>
              </div>
            </div>

            {/* Intellectual Property */}
            <div className="public-card">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Intellectual Property</h2>
              <div className="space-y-3 text-gray-700">
                <p>
                  <strong>6.1 Platform Content:</strong> All content on Freely (logos, designs, text, code) is owned by us and protected by intellectual property laws.
                </p>
                <p>
                  <strong>6.2 User Content:</strong> You retain ownership of content you post. By posting, you grant us a license to use, display, and distribute your content on the platform.
                </p>
                <p>
                  <strong>6.3 Work Product:</strong> Ownership of work created by freelancers is transferred to clients upon full payment, unless otherwise agreed in writing.
                </p>
              </div>
            </div>

            {/* Termination */}
            <div id="termination" className="public-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Ban className="w-5 h-5 text-gray-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">7. Account Termination</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>
                  <strong>7.1 By You:</strong> You may close your account at any time through account settings. Pending transactions must be completed before closure.
                </p>
                <p>
                  <strong>7.2 By Us:</strong> We reserve the right to suspend or terminate accounts that violate these terms, engage in fraudulent activity, or harm the platform community.
                </p>
                <p>
                  <strong>7.3 Effect of Termination:</strong> Upon termination, you lose access to your account and all associated data. Outstanding payments will be processed according to our refund policy.
                </p>
              </div>
            </div>

            {/* Additional Terms */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Disclaimers and Limitations</h2>
                <div className="text-gray-700 space-y-2">
                  <p>
                    THE PLATFORM IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. WE DO NOT GUARANTEE THE QUALITY OF WORK, CONDUCT OF USERS, OR SUCCESSFUL PROJECT COMPLETION.
                  </p>
                  <p>
                    WE ARE NOT LIABLE FOR INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES ARISING FROM PLATFORM USE. OUR TOTAL LIABILITY IS LIMITED TO THE FEES YOU PAID IN THE PAST 12 MONTHS.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Indemnification</h2>
                <p className="text-gray-700">
                  You agree to indemnify and hold Freely harmless from any claims, damages, or expenses arising from your use of the platform, violation of these terms, or infringement of third-party rights.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Governing Law</h2>
                <p className="text-gray-700">
                  These terms are governed by the laws of Algeria. Any disputes will be resolved in the courts of Algiers, Algeria.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Changes to Terms</h2>
                <p className="text-gray-700">
                  We may update these terms at any time. We will notify you of significant changes via email or platform notification. Continued use after changes constitutes acceptance.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Contact Information</h2>
                <div className="bg-gray-50 rounded-lg p-4 space-y-1 text-gray-700">
                  <p><strong>Email:</strong> legal@Freely.com</p>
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



