import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { categoryArticlePath } from "../utils/categoryArticlePath";
import "../styles/home.css";
import video from "../assets/video1.mp4";
import freelancerImage from "../assets/freelancer.jpg";
import aiImage from "../assets/ai.png";

function Home() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(0);

  const popularCategories = [
    {
      title: "Video Editing",
      description:
        "Create polished video content for products, ads, reels, and YouTube channels with professional post-production quality.",
      image: "/images/v5.png",
    },
    {
      title: "Graphic Design",
      description:
        "Get modern brand assets, social media visuals, and marketing designs crafted by experienced freelance designers.",
      image: "/images/v1.jpg",
    },
    {
      title: "Photography",
      description:
        "Find experts for retouching, product imagery, event edits, and visual storytelling for your brand presence.",
      image: "/images/v4.png",
    },
    {
      title: "Web Development",
      description:
        "Build high-performance websites and web apps with scalable architecture, clean UI, and production-ready code.",
      image: "/images/v3.png",
    },
    {
      title: "Marketing",
      description:
        "Launch campaigns with specialists in content strategy, paid acquisition, and performance analytics.",
      image: "/images/marketing.png",
    },
    {
      title: "Mobile Development",
      description:
        "Ship iOS and Android apps with freelance engineers skilled in native and cross-platform development.",
      image: "/images/v3.png",
    },
  ];

  const goToNextCategory = () => {
    setActiveCategory((prev) => (prev + 1) % popularCategories.length);
  };

  const goToPreviousCategory = () => {
    setActiveCategory((prev) => (prev - 1 + popularCategories.length) % popularCategories.length);
  };

  useEffect(() => {
    const autoPlayInterval = setInterval(() => {
      setActiveCategory((prev) => (prev + 1) % popularCategories.length);
    }, 5000);

    if (window.lucide?.createIcons) {
      window.lucide.createIcons();
    }

    return () => {
      clearInterval(autoPlayInterval);
    };
  }, [popularCategories.length]);

  const goToRole = () => {
    navigate("/choose-role");
  };

  const goToLoginAsFreelancer = () => {
    navigate("/login?role=freelancer");
  };

  const goToLoginAsClient = () => {
    navigate("/login?role=client");
  };

  return (
    <div className="home">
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

              <button onClick={goToRole} className="join_btn">
                Get Started
                <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm4.28 10.28a.75.75 0 000-1.06l-3-3a.75.75 0 10-1.06 1.06l1.72 1.72H8.25a.75.75 0 000 1.5h5.69l-1.72 1.72a.75.75 0 101.06 1.06l3-3z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="corp">
        <video src={video} autoPlay muted loop></video>
      </div>

      <section className="home-ai-showcase" aria-label="AI assistant feature">
        <div className="home-ai-shell">
          <div className="home-ai-sticker" aria-hidden="true">
            <img src={aiImage} alt="" className="home-ai-robot-img" />
          </div>

          <div className="home-ai-copy">
            <span className="home-ai-kicker">New Intelligent Feature</span>
            <h2 className="home-ai-title">Meet Freely AI Assistant</h2>
            <p className="home-ai-lead">
              A built-in assistant that helps freelancers win better projects and helps clients hire faster with clearer project planning.
            </p>

            <div className="home-ai-capabilities">
              <article className="home-ai-capability-card">
                <h3>For Freelancers</h3>
                <ul>
                  <li>Suggests projects based on profile and skills</li>
                  <li>Helps write stronger proposals quickly</li>
                  <li>Improves profile descriptions and pricing decisions</li>
                </ul>
              </article>

              <article className="home-ai-capability-card">
                <h3>User Guidance</h3>
                <ul>
                  <li>Generates clear project briefs with structure</li>
                  <li>Suggests practical budget ranges</li>
                  <li>Guides hiring decisions and skill requirements</li>
                </ul>
              </article>
            </div>

            <button onClick={goToRole} className="home-ai-cta">
              Try AI Assistant
            </button>
          </div>

          <div className="home-ai-panel" role="presentation">
            <div className="home-ai-panel-head">
              <span className="home-ai-badge">Floating Chat Assistant</span>
             
            </div>

            <div className="home-ai-chat-preview">
              <div className="home-ai-msg ai">How can I help you today?</div>
              <div className="home-ai-msg user">Suggest budget for a SaaS dashboard build.</div>
              <div className="home-ai-msg ai">Recommended range: 200,000 to 500,000 DZD depending on scope, timeline, and integrations.</div>
            </div>

            <div className="home-ai-partners">
              <span>Supports OpenAI</span>
              <span>Supports Azure OpenAI</span>
              <span>Supports OpenRouter</span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-feature home-feature-freelancer">
        <div className="home-feature-copy">
          <span className="home-feature-kicker">For Freelancers</span>
          <h2 className="home-feature-title">
            Find better projects and build a stronger freelance presence.
          </h2>
          <p className="home-feature-lead">
            Freely gives independent professionals a cleaner way to present skills, discover real opportunities, and collaborate with serious clients.
          </p>
          <div className="home-feature-points">
            <span>Professional profile presentation</span>
            <span>Relevant project discovery</span>
            <span>Direct client communication</span>
          </div>
          <p className="home-feature-body">
            Whether you work in design, development, video editing, or content creation, the platform helps you showcase your value, highlight your work, and turn expertise into consistent opportunities.
          </p>
          <button onClick={goToLoginAsFreelancer} className="feature-btn-primary">
            Publish your work
          </button>
        </div>
        <div className="home-feature-visual">
          <img src="/images/1.png" alt="Freelancer workspace" />
        </div>
      </section>

      <section className="home-feature home-feature-client home-feature-reverse">
        <div className="home-feature-copy">
          <span className="home-feature-kicker">For Clients</span>
          <h2 className="home-feature-title">
            Hire trusted freelance talent with more clarity and less friction.
          </h2>
          <p className="home-feature-lead">
            Post your needs, review qualified profiles, compare offers, and move projects forward with a more organized freelance workflow.
          </p>
          <div className="home-feature-points">
            <span>Verified specialist profiles</span>
            <span>Transparent communication flow</span>
            <span>Secure project collaboration</span>
          </div>
          <p className="home-feature-body">
            From first contact to project delivery, Freely helps you hire the right person faster, keep expectations aligned, and deliver work with more confidence.
          </p>

          <button onClick={goToLoginAsClient} className="feature-btn-primary">
            Hire a freelancer
          </button>
        </div>

        <div className="home-feature-visual">
          <img src={freelancerImage} alt="Client hiring a freelancer" />
        </div>
      </section>

      <section className="categories-header" aria-label="Popular categories introduction">
        <span className="categories-kicker">Marketplace Highlights</span>
        <h2 id="titre" className="categories-title">Popular Categories</h2>
        <p className="categories-subtitle">
          Discover in-demand services trusted by clients and delivered by top freelance professionals.
        </p>
      </section>

      <div className="modern-slider">
        <div
          className="modern-slider-main"
          style={{ backgroundImage: `url(${popularCategories[activeCategory].image})` }}
        >
          <div className="modern-slider-overlay">
            <span className="modern-slider-badge">Trending Category</span>
            <h3>{popularCategories[activeCategory].title}</h3>
            <p>{popularCategories[activeCategory].description}</p>
            <button
              onClick={() =>
                navigate(categoryArticlePath(popularCategories[activeCategory].title), {
                  state: { category: popularCategories[activeCategory] },
                })
              }
            >
              Explore Category
            </button>
          </div>

          <div className="modern-slider-controls">
            <button className="modern-prev" onClick={goToPreviousCategory} aria-label="Previous category">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button className="modern-next" onClick={goToNextCategory} aria-label="Next category">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="modern-slider-thumbnails">
          {popularCategories.map((category, index) => (
            <button
              key={category.title}
              className={`modern-thumb ${index === activeCategory ? "active" : ""}`}
              onClick={() => setActiveCategory(index)}
            >
              <img src={category.image} alt={category.title} />
              <span>{category.title}</span>
            </button>
          ))}
        </div>
      </div>

      <section className="why-us-section" aria-label="Why choose us">
        <div className="why-us-shell">
          <div className="why-us-header">
            <span className="why-us-kicker">Our Strengths</span>
            <h2 className="why-us-title">Why Choose Freely?</h2>
            <p className="why-us-subtitle">
              Everything you need to hire smarter, work better, and grow faster — built for the Algerian freelance market.
            </p>
          </div>

          <div className="why-us-grid">
            <div className="why-us-card">
              <div className="why-us-icon why-us-icon--green">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h3>Secure Payments</h3>
              <p>Funds are held safely until work is approved. No risk for client or freelancer — every transaction is protected end-to-end.</p>
              <span className="why-us-tag">Escrow System</span>
            </div>

            <div className="why-us-card">
              <div className="why-us-icon why-us-icon--amber">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <h3>Fast Hiring</h3>
              <p>Post a project, receive qualified proposals, and get started in record time. Reduce back-and-forth with structured offers.</p>
              <span className="why-us-tag">Streamlined Workflow</span>
            </div>

            <div className="why-us-card">
              <div className="why-us-icon why-us-icon--blue">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <h3>Global Talent</h3>
              <p>Access a diverse pool of vetted professionals across design, development, marketing, and more — working across borders.</p>
              <span className="why-us-tag">Worldwide Network</span>
            </div>

            <div className="why-us-card">
              <div className="why-us-icon why-us-icon--purple">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                  <line x1="12" y1="12" x2="12" y2="16" />
                  <line x1="10" y1="14" x2="14" y2="14" />
                </svg>
              </div>
              <h3>Professional Freelancers</h3>
              <p>Work with specialists who have real skills, complete profiles, and a track record of successful deliveries on the platform.</p>
              <span className="why-us-tag">Verified Profiles</span>
            </div>

            <div className="why-us-card">
              <div className="why-us-icon why-us-icon--red">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <h3>24/7 Support</h3>
              <p>Our team is available around the clock to assist with disputes, technical issues, and account questions — always here when you need us.</p>
              <span className="why-us-tag">Always Available</span>
            </div>

            <div className="why-us-card why-us-card--accent">
              <p className="why-us-accent-lead">Join thousands of freelancers and clients building better work relationships on Freely.</p>
              <button onClick={goToRole} className="why-us-cta">
                Get Started Now
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
              <div className="why-us-accent-stats">
                <div><strong>1,200+</strong><span>Active Freelancers</span></div>
                <div><strong>4,800+</strong><span>Projects Delivered</span></div>
                <div><strong>98%</strong><span>Client Satisfaction</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pricing-section" aria-label="Subscription plans">
        <div className="pricing-shell">
          <div className="pricing-copy">
            <span className="pricing-kicker">Simple Pricing</span>
            <h2 className="pricing-heading">One Professional Plan. Everything You Need.</h2>
            <p className="pricing-lead">
              Access projects, secure payments, stronger visibility, and the core tools needed to work with confidence on the platform.
            </p>

            <div className="pricing-highlights">
              <div className="pricing-highlight">
                <strong>Unlimited access</strong>
                <span>Apply to opportunities and manage your work without usage limits.</span>
              </div>
              <div className="pricing-highlight">
                <strong>Trusted payments</strong>
                <span>Work with transparent transactions and safer client collaboration.</span>
              </div>
              <div className="pricing-highlight">
                <strong>Better visibility</strong>
                <span>Improve discoverability and present your profile professionally.</span>
              </div>
            </div>
          </div>

          <div className="pricing-card pricing-card-featured">
            <div className="pricing-card-topline">
              <span className="pricing-pill">Most Popular</span>
              <span className="pricing-billing">Monthly Plan</span>
            </div>

            <div className="pricing-amount-row">
              <span className="pricing-currency">DZ</span>
              <span className="pricing-amount">1000</span>
              <span className="pricing-period">/month</span>
            </div>

            <p className="pricing-description">
              Designed for freelancers and clients who want a clean, reliable, and professional workspace.
            </p>

            <ul className="pricing-features-list">
              <li>Unlimited projects and applications</li>
              <li>Secure payment workflow</li>
              <li>Profile visibility boost</li>
              <li>Standard support included</li>
            </ul>

            <button className="pricing-cta" onClick={() => navigate('/login')}>
              Get Started Now
            </button>

            <p className="pricing-note">No hidden fees. Cancel anytime.</p>
          </div>
        </div>
      </section>


      <section className="payment-preview-section" aria-label="Payment card preview">
        <div className="payment-preview-shell">
          <div className="payment-preview-copy">
            <span className="payment-preview-kicker">Payment Experience</span>
            <h2 className="payment-preview-title">A Safer, More Professional Way to Pay</h2>
            <p className="payment-preview-text">
              Our upcoming payment experience is designed to make transactions feel smoother, safer, and more reliable for both freelancers and clients.
            </p>

            <div className="payment-preview-grid">
              <div className="payment-preview-item">
                <strong>Secure & encrypted</strong>
                <span>Transactions are protected with a safer workflow and clearer payment visibility.</span>
              </div>
              <div className="payment-preview-item">
                <strong>Algerian cards supported</strong>
                <span>Built with local payment expectations in mind, including Golden Card support.</span>
              </div>
              <div className="payment-preview-item">
                <strong>Money protection</strong>
                <span>Better trust between clients and freelancers through more transparent payment handling.</span>
              </div>
              <div className="payment-preview-item">
                <strong>Fast processing</strong>
                <span>Reduce friction and complete transactions with a faster professional experience.</span>
              </div>
            </div>
          </div>

          <div className="payment-preview-card">
            <div className="payment-preview-badge">Coming Soon</div>
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front"></div>
                <div className="flip-card-back">
                  <div className="strip"></div>
                  <div className="mstrip"></div>
                  <div className="sstrip"></div>
                </div>
              </div>
            </div>
            <p className="payment-preview-note">
              A modern payment layer is in development to bring more confidence and clarity to every project transaction.
            </p>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="cta-container">
          <div className="cta-content">
            <div className="cta-badge">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 2l1.5 3L14 6.5l-3.5 1L9 11l-1.5-3-3.5-1L7.5 5z" />
              </svg>
              <span>Trusted by freelancers and clients across Algeria</span>
            </div>

            <h2 className="cta-title">Ready to launch your next project?</h2>

            <p className="cta-text">
              Choose your path in seconds: hire verified talent for your business,
              or build your freelance career with a stronger professional presence.
            </p>

            <div className="cta-buttons">
              <button onClick={() => navigate("/login?role=client")} className="btn btn-secondary">
                Hire Freelancers
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  height="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              <button onClick={() => navigate("/login?role=freelancer")} className="btn btn-outline">
                Start Freelancing
              </button>
            </div>

            <div className="cta-trust-points">
              <span>Secure collaboration</span>
              <span>Clear communication</span>
              <span>Reliable delivery workflow</span>
            </div>

            <p className="cta-note">
              1,000 DZD/month. No hidden fees. Cancel anytime.
            </p>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">How It Works</span>
            <h2>How It Works</h2>
            <p>
              Getting started is easy. Follow these simple steps to find talent or
              get hired.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step">
              <span className="connector"></span>
              <div className="icon-wrapper blue">
                <i data-lucide="user-plus"></i>
                <span className="step-number">01</span>
              </div>
              <h3>Create Your Account</h3>
              <p>
                Sign up and create your profile in minutes. Tell us about
                your skills or project needs, then choose the plan that works for you.
              </p>
            </div>

            <div className="step">
              <span className="connector"></span>
              <div className="icon-wrapper purple">
                <i data-lucide="search"></i>
                <span className="step-number">02</span>
              </div>
              <h3>Find the Perfect Match</h3>
              <p>
                Browse thousands of talented freelancers or post your job and let
                them come to you.
              </p>
            </div>

            <div className="step">
              <span className="connector"></span>
              <div className="icon-wrapper pink">
                <i data-lucide="message-circle"></i>
                <span className="step-number">03</span>
              </div>
              <h3>Collaborate Seamlessly</h3>
              <p>
                Communicate directly, share files, and track progress all in one
                place.
              </p>
            </div>

            <div className="step">
              <div className="icon-wrapper green">
                <i data-lucide="check-circle"></i>
                <span className="step-number">04</span>
              </div>
              <h3>Get Work Done</h3>
              <p>
                Pay securely when you&apos;re satisfied. Your funds are protected until
                the work is complete.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <div className="home-footer-shell">
          <div className="home-footer-brand">
            <img
              src="/images/freely-removebg-preview (1) (1).png"
              className="home-footer-logo"
              alt="Freely"
            />
            <p>
              Freely is an Algerian freelance platform connecting skilled professionals
              with clients who need high-quality digital services. We focus on trusted
              collaboration, transparent workflows, and professional project delivery.
            </p>
            <div className="home-footer-socials">
              <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook" /></a>
              <a href="#" aria-label="X"><i className="fa-brands fa-x-twitter" /></a>
              <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
              <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin" /></a>
            </div>
          </div>

          <div className="home-footer-links">
            <h3>Company</h3>
            <a href="/about">About Us</a>
            <a href="/careers">Careers</a>
            <a href="/press">Press</a>
            <a href="/contact">Contact</a>
          </div>

          <div className="home-footer-links">
            <h3>Resources</h3>
            <a href="/help">Help and Support</a>
            <a href="/faq">FAQ</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Use</a>
          </div>

          <div className="home-footer-newsletter">
            <h3>Stay Updated</h3>
            <p>Get product updates, feature releases, and platform news.</p>
            <form onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" required />
              <button type="submit">Subscribe</button>
            </form>
            <div className="home-footer-contact">
              <span>Oran, Algeria</span>
              <a href="mailto:email@example.com">email@example.com</a>
              <span>+213 123 456 789</span>
            </div>
          </div>
        </div>

        <div className="home-footer-bottom">
          <p>Freely © 2026 - All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;