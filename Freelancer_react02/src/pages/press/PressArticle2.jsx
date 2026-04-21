import { Calendar, User, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../../styles/about.css';
import '../../styles/home.css';
import '../../styles/press.css';
import HomeFooter from '../../components/HomeFooter';

export default function PressArticle2() {
  return (
    <div className="about-page">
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

      <section className="about-hero">
        <div className="container">
          <Link to="/press" className="back-link">
            <ArrowLeft className="back-icon" /> Back to Press
          </Link>
          
          <div className="article-header">
            <div className="article-meta">
              <span className="article-date">
                <Calendar size={18} /> February 15, 2026
              </span>
              <span className="article-author">
                <User size={18} /> Freely Communications Team
              </span>
            </div>
            <h1>New Premium Subscription Plans Launched</h1>
            <p className="hero-description">
              Enhanced features for power users and enterprises
            </p>
          </div>

          <div className="article-image">
            <img src="/images/v3.png" alt="Premium Subscription Plans" />
          </div>
          
          <div className="mission-content article-content">
            <p className="article-lead">
              ALGIERS, ALGERIA – February 15, 2026 – Freely today unveiled its new Premium Subscription Plans, designed to empower freelancers and businesses with advanced tools, enhanced visibility, and priority support. The new tiered subscription model offers flexible options for users at every stage of their freelancing journey.
            </p>

            <h2>Three Tiers to Meet Every Need</h2>
            <p>
              The new subscription structure includes three distinct tiers, each offering progressively more powerful features:
            </p>

            <h3>📋 Basic Plan (Free)</h3>
            <ul className="benefits-list">
              <li>Access to all core platform features</li>
              <li>Basic profile and portfolio</li>
              <li>Standard search visibility</li>
              <li>Commission-based pricing on completed projects</li>
              <li>Community forum access</li>
            </ul>

            <h3>⭐ Professional Plan (DZD 1,000/month)</h3>
            <ul className="benefits-list">
              <li>Enhanced profile with badges and certifications</li>
              <li>Priority in search results and recommendations</li>
              <li>Reduced platform commission (15% vs 20%)</li>
              <li>Advanced analytics and insights dashboard</li>
              <li>Direct messaging with clients</li>
              <li>Unlimited project proposals</li>
              <li>Email support with 24-hour response time</li>
              <li>Verified profile badge</li>
            </ul>

            <h3>🚀 Enterprise Plan (DZD 5,000/month)</h3>
            <ul className="benefits-list">
              <li>Dedicated account manager</li>
              <li>Custom branding and white-label options</li>
              <li>API access for integration</li>
              <li>Team collaboration tools</li>
              <li>Bulk hiring and project management</li>
              <li>Priority 24/7 support with 2-hour response time</li>
              <li>Advanced security features and compliance tools</li>
              <li>Custom contract templates</li>
              <li>Quarterly business reviews</li>
              <li>Featured positioning in search results</li>
            </ul>

            <h2>Why Premium Matters</h2>
            <p>
              "We've listened to our community and identified the features that truly make a difference in their success," said Sarah Benali, Head of Operations at Freely. "Our premium plans are designed not just to add features, but to multiply opportunities and accelerate growth."
            </p>

            <h2>Key Benefits for Freelancers</h2>
            <p>
              Premium subscribers gain significant advantages in the competitive freelance marketplace:
            </p>
            <ul className="benefits-list">
              <li><strong>3x More Visibility:</strong> Premium profiles appear higher in search results</li>
              <li><strong>50% Faster Response Time:</strong> Priority support ensures quick resolution of issues</li>
              <li><strong>Lower Fees:</strong> Reduced commission means more earnings per project</li>
              <li><strong>Professional Credibility:</strong> Verified badges increase client trust</li>
              <li><strong>Data-Driven Decisions:</strong> Advanced analytics help optimize profile and proposals</li>
            </ul>

            <h2>Enterprise Solutions</h2>
            <p>
              The Enterprise plan is specifically designed for businesses that need to scale their operations quickly and efficiently. Features include:
            </p>
            <ul className="benefits-list">
              <li><strong>Dedicated Support:</strong> Personal account manager to assist with strategy and operations</li>
              <li><strong>Team Management:</strong> Coordinate multiple projects and team members from one dashboard</li>
              <li><strong>API Integration:</strong> Connect Freely with existing business tools and workflows</li>
              <li><strong>Custom Solutions:</strong> Tailored features to meet specific business requirements</li>
              <li><strong>Compliance Tools:</strong> Built-in features for regulatory compliance and reporting</li>
            </ul>

            <h2>Pricing and Availability</h2>
            <p>
              The new subscription plans are available immediately to all users. Current users can upgrade at any time, with pro-rated billing for the first month. Annual subscriptions are available with a 20% discount.
            </p>
            <p>
              "We've priced these plans to be accessible while delivering exceptional value," noted Yacine Khelifi, Head of Product. "Whether you're a solo freelancer or a growing enterprise, there's a plan that fits your needs and budget."
            </p>

            <h2>Special Launch Promotion</h2>
            <p>
              To celebrate the launch, Freely is offering:
            </p>
            <ul className="benefits-list">
              <li><strong>First Month Free:</strong> New Professional plan subscribers get their first month at no cost</li>
              <li><strong>50% Off for Early Adopters:</strong> Enterprise plan subscribers who sign up in February receive 50% off for three months</li>
              <li><strong>Upgrade Credits:</strong> Existing users receive DZD 500 credit toward their first premium subscription</li>
            </ul>

            <h2>Success Stories</h2>
            <p>
              Early beta testers of the premium features have reported remarkable results:
            </p>
            <ul className="benefits-list">
              <li>"My project inquiries increased by 250% within the first week of upgrading to Professional." - <em>Fatima K., Graphic Designer</em></li>
              <li>"The Enterprise plan transformed how we manage our remote team. Worth every dinar." - <em>Tech Solutions Inc.</em></li>
              <li>"The analytics dashboard helped me optimize my profile and increase my rates by 40%." - <em>Ahmed M., Web Developer</em></li>
            </ul>

            <h2>Future Enhancements</h2>
            <p>
              This is just the beginning of Freely's premium offering. Upcoming features in development include:
            </p>
            <ul className="benefits-list">
              <li>AI-powered proposal writing assistance</li>
              <li>Advanced skill assessment and certification program</li>
              <li>Collaborative workspace for teams</li>
              <li>Automated invoice and tax management</li>
              <li>Integration with major payment gateways</li>
            </ul>

            <p className="mission-tagline">
              "Premium subscriptions represent our commitment to continuously improving the freelance experience," concluded Amina Bouzid, CEO. "We're investing heavily in tools and features that will help our community succeed and thrive in the evolving world of work."
            </p>

            <h2>About Freely</h2>
            <p>
              Freely is a next-generation freelance marketplace designed to connect talented professionals with businesses seeking high-quality digital services. Founded in 2020 and headquartered in Algiers, Algeria, Freely operates globally with a mission to democratize access to opportunities and transform how work gets done in the digital age.
            </p>

            <div className="article-cta">
              <p><strong>For media inquiries or to learn more about premium plans:</strong></p>
              <p>Email: <a href="mailto:press@freely.com">press@freely.com</a></p>
              <p>Visit: <a href="/subscription">www.freely.com/subscription</a></p>
            </div>
          </div>
        </div>
      </section>

      <HomeFooter />
</div>
  );
}

