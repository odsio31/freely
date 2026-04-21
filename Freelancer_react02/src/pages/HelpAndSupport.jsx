import { useState } from 'react';
import { Search, Book, MessageCircle, Mail, Phone, HelpCircle, Video, FileText, Users, CreditCard, Settings, Shield, Briefcase, ArrowLeft, ChevronRight } from 'lucide-react';
import '../styles/home.css';
import '../styles/help.css';
import HomeFooter from '../components/HomeFooter';

const helpCategories = [
  {
    id: 'getting-started',
    icon: Users,
    title: 'Getting Started',
    description: 'Learn the basics of using Freely',
    articles: 12,
    color: 'bg-blue-500',
  },
  {
    id: 'projects-work',
    icon: Briefcase,
    title: 'Projects & Work',
    description: 'How to post, find, and manage projects',
    articles: 18,
    color: 'bg-purple-500',
  },
  {
    id: 'payments-billing',
    icon: CreditCard,
    title: 'Payments & Billing',
    description: 'Payment methods, fees, and withdrawals',
    articles: 15,
    color: 'bg-green-500',
  },
  {
    id: 'account-settings',
    icon: Settings,
    title: 'Account Settings',
    description: 'Manage your profile and preferences',
    articles: 10,
    color: 'bg-orange-500',
  },
  {
    id: 'safety-security',
    icon: Shield,
    title: 'Safety & Security',
    description: 'Protect your account and data',
    articles: 8,
    color: 'bg-red-500',
  },
  {
    id: 'policies-guidelines',
    icon: FileText,
    title: 'Policies & Guidelines',
    description: 'Terms, privacy, and community rules',
    articles: 6,
    color: 'bg-indigo-500',
  },
];

const articlesData = {
  'getting-started': [
    { title: 'How to create your first account', content: 'Sign up with your email, verify your account, and complete your profile with relevant information about your skills and experience.' },
    { title: 'Setting up your profile', content: 'Add a professional photo, write a compelling bio, list your skills, and upload portfolio samples to attract clients.' },
    { title: 'Understanding the dashboard', content: 'Navigate through your personalized dashboard to manage projects, messages, payments, and account settings all in one place.' },
    { title: 'Finding your first project', content: 'Use the search and filter options to discover projects that match your skills and interests. Save favorites and submit strong proposals.' },
    { title: 'Creating a winning proposal', content: 'Write personalized proposals that address client needs, showcase your expertise, and explain your approach to the project.' },
    { title: 'Building your portfolio', content: 'Upload your best work samples, add detailed descriptions, and organize projects by category to impress potential clients.' },
    { title: 'Verifying your account', content: 'Complete identity verification to build trust with clients and unlock premium features like higher project limits.' },
    { title: 'Setting your rates', content: 'Research market rates for your skills, consider your experience level, and set competitive pricing that reflects your value.' },
    { title: 'Getting your first review', content: 'Deliver excellent work, communicate professionally, meet deadlines, and request feedback to build your reputation.' },
    { title: 'Understanding freelancer levels', content: 'Progress through Rising Talent, Top Rated, and Expert levels by maintaining quality work and positive client relationships.' },
    { title: 'Mobile app overview', content: 'Download our mobile app to manage projects on the go, respond to messages quickly, and never miss an opportunity.' },
    { title: 'Success stories and tips', content: 'Learn from successful freelancers who share their strategies, experiences, and advice for building a thriving freelance career.' },
  ],
  'projects-work': [
    { title: 'How to post a project as a client', content: 'Create a detailed project description, set your budget and timeline, add required skills, and publish to receive proposals from qualified freelancers.' },
    { title: 'Searching for freelancers', content: 'Use advanced filters to find freelancers by skills, ratings, location, and hourly rate. Review portfolios and past work before hiring.' },
    { title: 'Understanding project types', content: 'Choose between fixed-price projects for defined deliverables or hourly projects for ongoing work with flexible scopes.' },
    { title: 'Managing ongoing projects', content: 'Track progress with milestones, communicate through built-in messaging, share files securely, and approve work as it\'s completed.' },
    { title: 'Setting milestones', content: 'Break large projects into smaller milestones with specific deliverables and payments to manage progress and reduce risk.' },
    { title: 'Using the contract system', content: 'Create clear contracts that outline scope, deadlines, payment terms, and revision policies to protect both parties.' },
    { title: 'Time tracking for hourly projects', content: 'Use our time tracking tools to log hours worked, add work descriptions, and provide transparency to clients.' },
    { title: 'Submitting work deliverables', content: 'Upload completed work, add descriptions, request feedback, and revise based on client input before final approval.' },
    { title: 'Requesting revisions', content: 'Communicate clearly about what needs to change, provide specific examples, and work collaboratively to achieve desired results.' },
    { title: 'Completing a project', content: 'Ensure all deliverables are submitted, payment is processed, and both parties leave reviews to maintain platform quality.' },
    { title: 'Handling project disputes', content: 'If disagreements arise, use our mediation service where support staff review evidence and help reach fair resolutions.' },
    { title: 'Project templates and tools', content: 'Access templates for common project types, use project management tools, and integrate with external platforms for efficiency.' },
    { title: 'Communication best practices', content: 'Respond promptly, be professional, set clear expectations, document important decisions, and maintain regular updates.' },
    { title: 'Managing multiple projects', content: 'Prioritize tasks, use calendar tools, set realistic deadlines, communicate availability, and maintain quality across all work.' },
    { title: 'Building long-term relationships', content: 'Deliver consistently excellent work, exceed expectations, communicate proactively, and negotiate ongoing contracts with top clients.' },
    { title: 'Project cancellation policies', content: 'Understand when and how projects can be cancelled, what happens to payments, and how to protect your reputation.' },
    { title: 'Using project analytics', content: 'Review project metrics, track your success rate, analyze earnings trends, and identify areas for improvement.' },
    { title: 'Collaborative team projects', content: 'Work with multiple freelancers on large projects, coordinate tasks, share resources, and deliver complex solutions together.' },
  ],
  'payments-billing': [
    { title: 'How payments work', content: 'Clients fund projects with escrow protection. Once work is approved, funds are released to your account and available for withdrawal.' },
    { title: 'Understanding platform fees', content: 'Freely charges a 15% service fee on earnings. Premium members receive reduced fees and additional financial benefits.' },
    { title: 'Withdrawal methods', content: 'Transfer funds to your bank account, PayPal, or local payment providers. Processing times vary by method from 1-5 business days.' },
    { title: 'Setting up payment methods', content: 'Add and verify your preferred payment methods in account settings. Ensure information is accurate to avoid withdrawal delays.' },
    { title: 'Payment protection with escrow', content: 'Client funds are held securely until work is approved, protecting both freelancers and clients from payment issues.' },
    { title: 'Managing invoices', content: 'Generate professional invoices automatically, track payment history, download statements for tax purposes, and export financial reports.' },
    { title: 'Understanding hourly vs fixed payments', content: 'Hourly projects pay based on tracked time, while fixed-price projects pay upon milestone completion or final delivery.' },
    { title: 'Currency and conversion', content: 'Work with clients globally and receive payments in your local currency. Platform handles conversion at competitive rates.' },
    { title: 'Tax information and reporting', content: 'Download annual earning reports, understand tax obligations, and access resources for freelance tax filing in your country.' },
    { title: 'Dealing with payment disputes', content: 'If payment issues arise, open a support ticket with documentation. Our team investigates and resolves disputes fairly.' },
    { title: 'Setting up automatic withdrawals', content: 'Schedule regular automatic transfers to your bank account on weekly or monthly basis for consistent cash flow.' },
    { title: 'Payment security measures', content: 'Our platform uses bank-level encryption, secure payment processing, fraud detection, and compliance with international standards.' },
    { title: 'Bonus and incentive programs', content: 'Earn bonuses for achieving milestones, referring users, maintaining high ratings, and participating in platform initiatives.' },
    { title: 'Subscription plans and benefits', content: 'Compare free and premium plans, understand membership costs, and evaluate which features provide the best value for you.' },
    { title: 'Refund policies', content: 'Learn about refund eligibility, the dispute resolution process, partial refunds, and how decisions are made fairly.' },
  ],
  'account-settings': [
    { title: 'Updating profile information', content: 'Keep your profile current by regularly updating your bio, skills, portfolio, availability, and contact preferences.' },
    { title: 'Privacy settings', content: 'Control who sees your profile, manage visibility of earnings, hide specific projects, and customize public information.' },
    { title: 'Notification preferences', content: 'Customize email, SMS, and push notifications for messages, project updates, payment alerts, and marketing communications.' },
    { title: 'Changing your password', content: 'Update your password regularly for security. Use strong passwords with letters, numbers, and special characters.' },
    { title: 'Two-factor authentication', content: 'Enable 2FA for extra security using SMS codes, authenticator apps, or backup codes to protect your account.' },
    { title: 'Managing connected accounts', content: 'Link social media profiles, integrate with portfolio sites, connect calendar apps, and sync with project management tools.' },
    { title: 'Email and communication settings', content: 'Set your preferred contact email, manage forwarding rules, and control message filters to stay organized.' },
    { title: 'Deactivating your account', content: 'Temporarily pause your account, export your data, understand reactivation process, or permanently delete if needed.' },
    { title: 'Availability calendar', content: 'Set your working hours, mark vacation time, show busy periods, and let clients know when you\'re available for new projects.' },
    { title: 'Language and region settings', content: 'Choose your preferred language, set timezone, select currency display, and customize regional preferences.' },
  ],
  'safety-security': [
    { title: 'Recognizing scams', content: 'Identify red flags like requests for off-platform payment, suspicious links, too-good-to-be-true offers, and pressure tactics.' },
    { title: 'Protecting personal information', content: 'Never share sensitive data like passwords, bank details, or ID documents outside secure platform channels.' },
    { title: 'Reporting suspicious activity', content: 'Use the report button to flag suspicious users, scam attempts, inappropriate behavior, or policy violations immediately.' },
    { title: 'Secure communication practices', content: 'Keep all communication on platform, verify user identities, be cautious with external links, and document important conversations.' },
    { title: 'Account recovery', content: 'Set up recovery email and phone, know how to regain access if locked out, and contact support for hacking concerns.' },
    { title: 'Data privacy and GDPR', content: 'Understand how we protect your data, your rights under privacy laws, and how to request data access or deletion.' },
    { title: 'Safe payment practices', content: 'Only use platform payment systems, avoid wire transfers or gift cards, verify payment confirmations, and report payment scams.' },
    { title: 'Intellectual property protection', content: 'Protect your work with contracts, watermark samples, understand usage rights, and know how to report copyright violations.' },
  ],
  'policies-guidelines': [
    { title: 'Terms of Service', content: 'Read and understand the platform terms, user rights and responsibilities, prohibited activities, and consequences of violations.' },
    { title: 'Privacy Policy', content: 'Learn how we collect, use, and protect your personal information, third-party sharing policies, and your privacy rights.' },
    { title: 'Community Guidelines', content: 'Maintain professional conduct, respect others, avoid discrimination, communicate appropriately, and contribute positively.' },
    { title: 'Dispute resolution process', content: 'Understand mediation procedures, evidence requirements, appeal options, and how platform staff makes fair decisions.' },
    { title: 'Content and copyright policies', content: 'Respect intellectual property, only upload original work, cite sources appropriately, and respond to takedown requests.' },
    { title: 'Account suspension and bans', content: 'Know which violations lead to warnings, temporary suspensions, or permanent bans, and how to appeal decisions.' },
  ],
};

export default function HelpAndSupport() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
    setSelectedArticle(null);
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSelectedArticle(null);
  };

  const handleBackToArticles = () => {
    setSelectedArticle(null);
  };

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
  };

  // Get current category data
  const currentCategory = selectedCategory 
    ? helpCategories.find(cat => cat.id === selectedCategory)
    : null;

  // Get articles for current category
  const currentArticles = selectedCategory ? articlesData[selectedCategory] || [] : [];

  return (
    <div className="help-page public-page">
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
      <div className="container public-main" style={{height: 'auto'}}>
        {/* Hero Section */}
        <section className="public-hero">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {selectedArticle ? selectedArticle.title : selectedCategory ? currentCategory?.title : 'Help & Support'}
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              {selectedArticle ? 'Detailed guide and information' : selectedCategory ? currentCategory?.description : 'Find answers and get support for using Freely'}
            </p>
            
            {/* Back Button */}
            {(selectedCategory || selectedArticle) && (
              <button 
                onClick={selectedArticle ? handleBackToArticles : handleBackToCategories}
                className="public-btn public-btn-secondary"
              >
                <ArrowLeft className="w-5 h-5" />
                {selectedArticle ? 'Back to Articles' : 'Back to Categories'}
              </button>
            )}
          </div>
        </section>

        {/* Conditional Content Based on View */}
        {!selectedCategory && !selectedArticle && (
          <>
            {/* Help Categories */}
            <section className="public-section">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {helpCategories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <div 
                      key={category.id} 
                      onClick={() => handleCategoryClick(category.id)}
                      className="group public-card hover:shadow-2xl transition-all duration-300 p-8 cursor-pointer hover:scale-105"
                      style={{}}
                    >
                      <div className={`${category.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.title}</h3>
                      <p className="text-gray-600 mb-4">{category.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-600 font-medium text-sm">{category.articles} articles</span>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Contact Support Section */}
            <section className="public-section">
              <div className="max-w-4xl mx-auto px-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Contact Our Support Team</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Mail className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Email</h3>
                    <p className="text-gray-600">support@Freely.com</p>
                    <p className="text-sm text-gray-500 mt-2">Response time: 24 hours</p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Phone className="w-8 h-8 text-purple-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Phone</h3>
                    <p className="text-gray-600">+213 23 45 67 89</p>
                    <p className="text-sm text-gray-500 mt-2">Monday - Friday, 9AM - 6PM</p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <MessageCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Live Chat</h3>
                    <p className="text-gray-600">Chat with us in real-time</p>
                    <p className="text-sm text-gray-500 mt-2">Available 24/7</p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* Articles List View */}
        {selectedCategory && !selectedArticle && (
          <section className="public-section">
            <div className="max-w-4xl mx-auto">
              <div className="grid gap-4">
                {currentArticles.map((article, index) => (
                  <div 
                    key={index}
                    onClick={() => handleArticleClick(article)}
                    className="group public-card p-6 cursor-pointer transition-all duration-300 hover:shadow-xl"
                    style={{}}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className={`${currentCategory?.color} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <Book className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                            {article.title}
                          </h3>
                          <p className="text-gray-600 text-sm line-clamp-2">{article.content}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0 ml-4" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Article Detail View */}
        {selectedArticle && (
          <section className="public-section">
            <div className="max-w-4xl mx-auto">
              <div 
                className="public-card p-10"
                style={{}}
              >
                <div className="flex items-start gap-4 mb-8">
                  <div className={`${currentCategory?.color} w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Book className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-2">{currentCategory?.title}</div>
                    <h2 className="text-3xl font-bold text-gray-900">{selectedArticle.title}</h2>
                  </div>
                </div>
                
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {selectedArticle.content}
                  </p>
                </div>

                <div className="mt-10 pt-8 border-t border-gray-200">
                  <p className="text-gray-600 text-sm">
                    Was this article helpful? <a href="/contact" className="text-blue-600 hover:underline">Contact support</a> if you need more assistance.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>


      <HomeFooter />
</div>
  );
}



