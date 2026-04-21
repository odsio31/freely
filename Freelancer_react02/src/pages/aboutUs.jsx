import { Link } from 'react-router-dom';
import { Target, Users, Award, TrendingUp, Linkedin, Twitter } from 'lucide-react';
import '../styles/about.css';
import '../styles/home.css';
import ph3Image from '../assets/ph3.jpg';
import HomeFooter from '../components/HomeFooter';

const stats = [
  { label: 'Active Users', value: '50,000+' },
  { label: 'Projects Completed', value: '125,000+' },
  { label: 'Countries Served', value: '120+' },
  { label: 'Client Satisfaction', value: '98%' },
];

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'Create reliable opportunities for skilled professionals and help businesses move faster with trusted talent.',
  },
  {
    icon: Users,
    title: 'Our Vision',
    description: 'Become the most trusted freelance ecosystem for long-term collaboration, growth, and impact.',
  },
  {
    icon: Award,
    title: 'Our Values',
    description: 'We prioritize transparency, quality standards, accountability, and respectful partnerships.',
  },
  {
    icon: TrendingUp,
    title: 'Our Growth',
    description: 'We continuously improve our platform with practical tools that support measurable business results.',
  },
];

const focusPoints = ['Trusted Talent Network', 'Secure Collaboration', 'Business-Ready Workflow'];

const advantages = [
  {
    title: 'Smart Talent Matching',
    description: 'Structured discovery and recommendation tools help clients connect with the right specialists quickly.',
  },
  {
    title: 'Secure Transactions',
    description: 'Protected payment flows and milestone-based delivery provide confidence for both clients and freelancers.',
  },
  {
    title: 'Clear Project Execution',
    description: 'Milestone tracking, direct communication, and organized deliverables keep every project aligned.',
  },
  {
    title: 'Scalable Global Access',
    description: 'Freely supports remote collaboration across industries, time zones, and project scopes.',
  },
  {
    title: 'Long-Term Professional Growth',
    description: 'Businesses scale with dependable talent while freelancers build strong, sustainable careers.',
  },
];

const leadership = [
  {
    name: 'Amina Bouzid',
    role: 'CEO & Founder',
    image: 'AB',
    bio: '15+ years in tech industry, former VP at leading tech companies.',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Karim Mansouri',
    role: 'CTO',
    image: 'KM',
    bio: 'Tech visionary with expertise in scalable platforms and AI integration.',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Sarah Benali',
    role: 'Head of Operations',
    image: 'SB',
    bio: 'Operations expert ensuring seamless platform performance worldwide.',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Yacine Khelifi',
    role: 'Head of Product',
    image: 'YK',
    bio: 'Product strategist focused on user experience and innovation.',
    linkedin: '#',
    twitter: '#',
  },
];

export default function AboutUs() {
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
          <p className="section-label">About Freely</p>
          <h1>A Modern Platform Built for Professional Collaboration</h1>
          <img src={ph3Image} alt="About Freely" className="about-hero-image" />
          <p className="hero-description">
            Freely connects ambitious businesses with verified freelance talent through a platform designed for quality, speed, and trust.
          </p>
          <div className="hero-highlights">
            {focusPoints.map((item) => (
              <span key={item} className="highlight-pill">{item}</span>
            ))}
          </div>
          
          <div className="mission-content">
            <p>
              Freely was created with a clear purpose: make professional freelancing more reliable for everyone involved. We combine intelligent talent discovery, transparent communication, and secure payments in one streamlined experience.
            </p>
            <p>
              In a global digital economy, opportunity should not be limited by geography. Freely helps companies hire with confidence and gives independent professionals the tools to build long-term reputations and consistent growth.
            </p>
            <p>
              More than a marketplace, Freely is an ecosystem where startups, agencies, and professionals collaborate to deliver meaningful outcomes with measurable value.
            </p>
            <p className="mission-tagline">
              At Freely, we help people and businesses do great work together.
            </p>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="additional-content">
            <h2>What We Build</h2>
            <div className="project-content">
              <p>
                Freely is a modern freelance marketplace focused on execution quality. Our platform is engineered to match the right expertise to the right project with minimal friction.
              </p>
              <p>
                From project posting and talent evaluation to milestone delivery and payment protection, every feature is built around trust, efficiency, and business outcomes.
              </p>
              <p>
                We keep improving the experience so teams can launch faster and professionals can deliver at their highest level.
              </p>
            </div>

            <h2>Who We Serve</h2>
            <div className="clients-content">
              <p>
                Our clients include startups, entrepreneurs, and growing companies that need dependable digital expertise. They choose Freely for:
              </p>
              <ul className="benefits-list">
                <li>Access to specialized professionals across core disciplines</li>
                <li>Structured and transparent collaboration</li>
                <li>Faster turnaround with clear milestones</li>
                <li>Flexible engagement models aligned to business needs</li>
              </ul>
              <p>
                Whether building a product, launching a brand, or scaling operations, companies rely on Freely to deliver with confidence.
              </p>
            </div>

            <h2>For Freelancers</h2>
            <div className="freelancers-content">
              <p>
                Freely supports a diverse network of designers, developers, marketers, writers, and consultants committed to high standards and measurable impact.
              </p>
              <p>We empower freelancers to:</p>
              <ul className="benefits-list">
                <li>Showcase verified skills and project outcomes</li>
                <li>Build long-term professional credibility</li>
                <li>Access consistent opportunities from serious clients</li>
                <li>Grow sustainably with flexible work models</li>
              </ul>
              <p>
                We provide the tools, visibility, and trusted environment required for sustainable independent careers.
              </p>
            </div>

            <h2>Why Teams Choose Freely</h2>
            <div className="advantages-grid">
              {advantages.map((item, index) => (
                <div key={item.title} className="advantage-item">
                  <div className="advantage-icon">0{index + 1}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="story-section">
        <div className="container">
          <div className="story-content">
            <h2>Our Story</h2>
            <div className="story-text">
              <p>
                Freely was founded after one clear observation: talented professionals and ambitious businesses often struggle to find each other efficiently. We set out to build a platform where quality, trust, and delivery standards come first.
              </p>
              <p>
                What started as a focused local initiative has grown into a global community of over 50,000 users. We have supported more than 125,000 successful collaborations across a broad range of digital services.
              </p>
              <p>
                Today, Freely operates across 120+ countries and continues to invest in practical technology, thoughtful product design, and long-term community growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <h2>What Drives Us</h2>
          <div className="values-grid">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="value-item">
                  <div className="value-icon">
                    <Icon className="icon" />
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="leadership-section">
        <div className="container">
          <div className="leadership-header">
            <h2>Meet Our Leadership</h2>
            <p>Our experienced team is dedicated to building the best freelance platform in the world.</p>
          </div>
          <div className="leadership-grid">
            {leadership.map((leader) => (
              <div key={leader.name} className="leader-card">
                <div className="leader-avatar">{leader.image}</div>
                <h3>{leader.name}</h3>
                <p className="leader-role">{leader.role}</p>
                <p className="leader-bio">{leader.bio}</p>
                <div className="leader-social">
                  <a href={leader.linkedin}>
                    <Linkedin className="social-icon" />
                  </a>
                  <a href={leader.twitter}>
                    <Twitter className="social-icon" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="careers-cta">
        <div className="container">
          <h2>Join Our Team</h2>
          <p className="cta-description">
            We are always looking for thoughtful builders, operators, and problem-solvers. Explore open opportunities at Freely.
          </p>
          <Link to="/careers" className="cta-button">View Open Positions</Link>
        </div>
      </section>

      <HomeFooter />
</div>
  );
}

