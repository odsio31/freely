import { FileText, Share2, Download, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/about.css';
import '../styles/home.css';
import '../styles/press.css';
import HomeFooter from '../components/HomeFooter';

/** Maps release ids to real routes (`/press/article-1` … `article-3`). */
const PRESS_RELEASE_ARTICLE_PATH = {
  'milestone-50k-users': '/press/article-1',
  'premium-subscription-launch': '/press/article-2',
  'startup-award-2026': '/press/article-3',
};

const pressReleases = [
  {
    id: 'milestone-50k-users',
    date: 'March 1, 2026',
    title: 'Freely Reaches 50,000 Active Users Milestone',
    description: 'Platform celebrates rapid growth with expansion into 120 countries',
    image: '📰',
    imageUrl: '/images/v1.jpg',
  },
  {
    id: 'premium-subscription-launch',
    date: 'February 15, 2026',
    title: 'New Premium Subscription Plans Launched',
    description: 'Enhanced features for power users and enterprises',
    image: '🚀',
    imageUrl: '/images/v3.png',
  },
  {
    id: 'startup-award-2026',
    date: 'January 30, 2026',
    title: 'Freely Wins Best Emerging Startup Award',
    description: 'Recognized for innovation in freelance marketplace technology',
    image: '🏆',
    imageUrl: '/images/v4.png',
  },
];

const mediaKit = [
  {
    title: 'Brand Guidelines',
    description: 'Download our complete brand guidelines including logos and usage rules',
    icon: FileText,
  },
  {
    title: 'Press Kit',
    description: 'All media assets, press releases, and company information',
    icon: Download,
  },
  {
    title: 'Social Media',
    description: 'Follow us on all major social media platforms',
    icon: Share2,
  },
  {
    title: 'Awards & Recognition',
    description: 'View our awards and industry recognition',
    icon: Award,
  },
];

export default function Press() {
  return (
    <div className="about-page public-page">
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

      <section className="about-hero public-hero">
        <div className="container">
          <h1>Press & Media</h1>
          <p className="hero-description">
            Latest news, press releases, and media resources about Freely.
          </p>
          
          <div className="mission-content">
            <h2>Stay Updated</h2>
            <p>
              Welcome to the Freely press room. Here you'll find the latest company news, press releases, media assets, and resources for journalists and content creators.
            </p>
            <p>
              We're transforming how freelancers and businesses connect, collaborate, and grow. Discover our journey, milestones, and impact on the future of work.
            </p>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="additional-content public-section">
            <h2>Latest Press Releases</h2>
            <div className="project-content">
              <p>
                Stay informed about Freely's latest developments, partnerships, and achievements. Browse our recent press releases below.
              </p>
            </div>
            <div className="press-releases-list">
              {pressReleases.map((release, index) => (
                <div key={index} className="press-item">
                  <div className="press-icon">{release.image}</div>
                  <div className="press-content">
                    <p className="press-date">{release.date}</p>
                    <h3>{release.title}</h3>
                    <p className="press-description">{release.description}</p>
                    <Link to={PRESS_RELEASE_ARTICLE_PATH[release.id] || '/press'} className="press-link">Read more →</Link>
                  </div>
                </div>
              ))}
            </div>

            <h2>Media & Resources</h2>
            <div className="advantages-grid">
              {mediaKit.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="advantage-item">
                    <div className="advantage-icon">
                      <Icon className="icon" />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                );
              })}
            </div>

            <h2>Media Inquiries</h2>
            <div className="clients-content">
              <p>
                For press inquiries, interviews, or media requests, our communications team is here to help. We're available to provide information, arrange interviews, and share additional resources.
              </p>
              <ul className="benefits-list">
                <li>Press release distribution and announcements</li>
                <li>Interview requests with company executives</li>
                <li>Access to high-resolution media assets</li>
                <li>Background information and company data</li>
                <li>Partnership and collaboration opportunities</li>
              </ul>
              <p>
                Contact us at <a href="mailto:press@freely.com" style={{color: '#2a7b9b', fontWeight: '600'}}>press@freely.com</a> for all media-related inquiries. We typically respond within 24-48 hours.
              </p>
            </div>
          </div>
        </div>
      </section>


      <HomeFooter />
</div>
  );
}


