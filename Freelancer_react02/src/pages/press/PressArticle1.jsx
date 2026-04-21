import { Calendar, User, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../../styles/about.css';
import '../../styles/home.css';
import '../../styles/press.css';
import HomeFooter from '../../components/HomeFooter';

export default function PressArticle1() {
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
                <Calendar size={18} /> March 1, 2026
              </span>
              <span className="article-author">
                <User size={18} /> Freely Communications Team
              </span>
            </div>
            <h1>FreelanceHub Reaches 50,000 Active Users Milestone</h1>
            <p className="hero-description">
              Platform celebrates rapid growth with expansion into 120 countries
            </p>
          </div>

          <div className="article-image">
            <img src="/images/v1.jpg" alt="FreelanceHub Milestone" />
          </div>
          
          <div className="mission-content article-content">
            <p className="article-lead">
              ALGIERS, ALGERIA – March 1, 2026 – Freely, the innovative freelance marketplace connecting talented professionals with businesses worldwide, today announced it has surpassed 50,000 active users on its platform, marking a significant milestone in the company's rapid growth trajectory.
            </p>

            <h2>Remarkable Growth in Record Time</h2>
            <p>
              Since its launch in early 2020, Freely has experienced exponential growth, becoming one of the fastest-growing freelance platforms in the MENA region and beyond. The platform now operates in 120 countries across six continents, facilitating thousands of successful projects daily.
            </p>
            <p>
              "Reaching 50,000 active users is more than just a number – it represents 50,000 stories of freelancers finding meaningful work and businesses discovering exceptional talent," said Amina Bouzid, CEO and Founder of Freely. "This milestone validates our vision of creating a borderless marketplace where opportunity knows no boundaries."
            </p>

            <h2>Platform Statistics</h2>
            <p>
              The platform's growth has been driven by several key factors:
            </p>
            <ul className="benefits-list">
              <li><strong>125,000+ projects completed</strong> with a 98% client satisfaction rate</li>
              <li><strong>12M+ DZD in total earnings</strong> distributed to freelancers</li>
              <li><strong>120 countries</strong> represented, with operations spanning North America, Europe, Asia, Africa, and Latin America</li>
              <li><strong>50+ skill categories</strong> ranging from software development to creative design</li>
              <li><strong>Average project completion time</strong> reduced by 30% through platform optimizations</li>
            </ul>

            <h2>Global Expansion and Local Impact</h2>
            <p>
              While headquartered in Algeria, Freely has made significant inroads into international markets. The platform has become particularly popular among:
            </p>
            <ul className="benefits-list">
              <li><strong>Tech Startups:</strong> Looking for cost-effective, high-quality development talent</li>
              <li><strong>Marketing Agencies:</strong> Seeking specialized creative professionals</li>
              <li><strong>SMEs:</strong> Requiring flexible, project-based expertise</li>
              <li><strong>Enterprise Clients:</strong> Building distributed teams for innovation projects</li>
            </ul>

            <h2>Innovation and Technology</h2>
            <p>
              Freely's success can be attributed to its commitment to innovation and user experience. Recent platform enhancements include:
            </p>
            <ul className="benefits-list">
              <li>AI-powered talent matching algorithm</li>
              <li>Integrated project management tools</li>
              <li>Secure escrow payment system with multiple currency support</li>
              <li>Real-time communication and collaboration features</li>
              <li>Comprehensive skill verification and rating system</li>
            </ul>

            <h2>Community and Impact</h2>
            <p>
              Beyond the numbers, Freely has built a thriving community of professionals who support and inspire each other. The platform has enabled:
            </p>
            <ul className="benefits-list">
              <li>Over 5,000 freelancers to transition to full-time independent careers</li>
              <li>1,200+ businesses to scale operations without geographical constraints</li>
              <li>200+ enterprise partnerships with Fortune 500 companies</li>
              <li>Hundreds of success stories of life-changing opportunities</li>
            </ul>

            <h2>Looking Ahead</h2>
            <p>
              With this milestone achievement, Freely is positioning itself for even more ambitious growth. The company has announced plans to:
            </p>
            <ul className="benefits-list">
              <li>Launch advanced AI-driven project recommendations</li>
              <li>Expand into new markets across Southeast Asia and Latin America</li>
              <li>Introduce enterprise-grade collaboration tools</li>
              <li>Develop a comprehensive freelancer education and certification program</li>
              <li>Establish strategic partnerships with leading tech companies</li>
            </ul>

            <p className="mission-tagline">
              "This is just the beginning," added Karim Mansouri, CTO of Freely. "We're committed to building the future of work – one where talent, not geography, defines opportunity. Our goal is to reach 500,000 users by 2027 while maintaining the quality and trust that our community expects."
            </p>

            <h2>About Freely</h2>
            <p>
              Freely is a next-generation freelance marketplace designed to connect talented professionals with businesses seeking high-quality digital services. Founded in 2020 and headquartered in Algiers, Algeria, Freely operates globally with a mission to democratize access to opportunities and transform how work gets done in the digital age.
            </p>

            <div className="article-cta">
              <p><strong>For media inquiries, please contact:</strong></p>
              <p>Email: <a href="mailto:press@freely.com">press@freely.com</a></p>
              <p>Phone: +213 123 456 789</p>
            </div>
          </div>
        </div>
      </section>


      <HomeFooter />
</div>
  );
}

