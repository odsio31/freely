import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import '../styles/home.css';
import '../styles/faq.css';
import HomeFooter from '../components/HomeFooter';

const faqs = [
  {
    question: 'What is Freely?',
    answer: 'Freely is a professional freelance marketplace that connects businesses with talented freelancers worldwide. We provide a secure platform for posting projects, finding talent, and managing work collaboratively.',
    category: 'general',
  },
  {
    question: 'How do I get started as a client?',
    answer: 'Getting started is easy! Sign up for a free account, complete your profile, post a project with your requirements and budget, and start receiving proposals from qualified freelancers. You can review portfolios, ratings, and choose the best fit for your project.',
    category: 'client',
  },
  {
    question: 'How do I become a freelancer on Freely?',
    answer: 'Create a freelancer account, build your profile with your skills and experience, upload portfolio samples, set your hourly rate, and start browsing available projects. You can submit proposals to projects that match your expertise.',
    category: 'freelancer',
  },
  {
    question: 'What fees does Freely charge?',
    answer: 'Freely charges a 15% commission on each completed transaction. This fee covers payment processing, platform maintenance, customer support, and dispute resolution services. Premium subscription plans are available with reduced fees and additional features.',
    category: 'payment',
  },
  {
    question: 'How does payment work?',
    answer: 'Payments are processed securely through our platform. Clients fund projects upfront, and payments are held in escrow until work is completed and approved. Freelancers can withdraw their earnings to their bank account or preferred payment method.',
    category: 'payment',
  },
  {
    question: 'How long does it take to receive payments?',
    answer: 'Once a client approves your work, funds are released to your Freely account immediately. Withdrawal requests are typically processed within 2-5 business days, depending on your payment method and location.',
    category: 'payment',
  },
  {
    question: 'Can I hire multiple freelancers for one project?',
    answer: 'Yes! You can hire multiple freelancers for different aspects of your project or create team-based projects. This is ideal for larger projects that require diverse skill sets.',
    category: 'client',
  },
  {
    question: 'What if I\'m not satisfied with the work?',
    answer: 'We have a dispute resolution process to protect both clients and freelancers. If you\'re not satisfied, you can request revisions, open a dispute, or request mediation from our support team. Funds held in escrow will only be released when both parties agree.',
    category: 'general',
  },
  {
    question: 'How do I build a strong freelancer profile?',
    answer: 'Complete all profile sections, showcase your best work in your portfolio, get verified badges, collect client reviews, highlight your skills and certifications, and maintain a high completion rate. A professional profile photo and compelling bio also help.',
    category: 'freelancer',
  },
  {
    question: 'Can I change my account type from client to freelancer?',
    answer: 'Yes! You can switch between client and freelancer modes at any time. Some users maintain both roles simultaneously - hiring freelancers for some projects while offering their own services for others.',
    category: 'account',
  },
  {
    question: 'What payment methods are accepted?',
    answer: 'We accept credit/debit cards (Visa, Mastercard), bank transfers, and various local payment methods depending on your region. All transactions are encrypted and PCI-compliant for your security.',
    category: 'payment',
  },
  {
    question: 'How do I report inappropriate behavior?',
    answer: 'Use the "Report" button on any user profile or project page. Our team reviews all reports within 24 hours and takes appropriate action, which may include warnings, account suspension, or permanent bans for serious violations.',
    category: 'general',
  },
  {
    question: 'Can I work with international clients/freelancers?',
    answer: 'Absolutely! Freely operates in over 120 countries. You can work with anyone worldwide. We support multiple currencies and languages to make international collaboration seamless.',
    category: 'general',
  },
  {
    question: 'What are the subscription plans?',
    answer: 'We offer Basic (Free), Premium (49,900 DZD/month), and Enterprise (149,900 DZD/month) plans. Premium includes unlimited projects, advanced search, priority support, and analytics. Enterprise adds dedicated support, API access, and team features.',
    category: 'account',
  },
  {
    question: 'How is my data protected?',
    answer: 'We use industry-standard encryption, secure servers, and comply with international data protection regulations. Your personal information is never sold to third parties. Read our Privacy Policy for complete details.',
    category: 'account',
  },
];

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState(null);

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'general', label: 'General' },
    { id: 'client', label: 'For Clients' },
    { id: 'freelancer', label: 'For Freelancers' },
    { id: 'payment', label: 'Payment & Billing' },
    { id: 'account', label: 'Account Settings' },
  ];

  const filteredFAQs = faqs.filter((faq) => {
    const matchesSearch =
      searchQuery === '' ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setOpenIndex(null);
  };

  return (
    <div className="faq-page public-page">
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Find answers to common questions about using Freely
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setSearchQuery('');
                  }
                }}
                className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Category Filters */}
        <section className="public-section">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </section>

        {/* FAQ List */}
        <section className="public-section">
          <div className="max-w-4xl mx-auto space-y-4">
            {filteredFAQs.map((faq, index) => (
              <div key={index} className="public-card overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-4 text-gray-700 leading-relaxed border-t">
                    <p className="pt-4">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}

            {filteredFAQs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No questions found matching your search.</p>
                <p className="text-gray-500 mt-2">Try different keywords or browse all categories.</p>
              </div>
            )}
          </div>
        </section>

        {/* Still Have Questions */}
        <section className="public-section">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Still Have Questions?</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Can't find what you're looking for? Our support team is here to help you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="public-btn public-btn-primary"
              >
                Contact Support
              </a>
              <a
                href="/help"
                className="public-btn public-btn-secondary"
              >
                Visit Help Center
              </a>
            </div>
          </div>
        </section>
      </div>


      <HomeFooter />
</div>
  );
}



