import {
  Briefcase,
  Heart,
  DollarSign,
  Users,
  Award,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import '../styles/about.css';
import '../styles/home.css';
import '../styles/careers.css';
import HomeFooter from '../components/HomeFooter';

const jobs = [
  {
    title: 'Senior Full-Stack Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    salary: 'DZD 250,000 - 350,000',
  },
  {
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Algiers',
    type: 'Full-time',
    salary: 'DZD 150,000 - 200,000',
  },
  {
    title: 'Product Manager',
    department: 'Product',
    location: 'Remote',
    type: 'Full-time',
    salary: 'DZD 200,000 - 280,000',
  },
  {
    title: 'Marketing Manager',
    department: 'Marketing',
    location: 'Algiers',
    type: 'Full-time',
    salary: 'DZD 130,000 - 180,000',
  },
  {
    title: 'Customer Support Specialist',
    department: 'Support',
    location: 'Algiers',
    type: 'Part-time',
    salary: 'DZD 80,000 - 120,000',
  },
  {
    title: 'Data Analyst',
    department: 'Operations',
    location: 'Remote',
    type: 'Full-time',
    salary: 'DZD 170,000 - 230,000',
  },
];

const benefits = [
  {
    icon: Heart,
    title: 'Health Benefits',
    description: 'Comprehensive health and wellness coverage for you and your family',
  },
  {
    icon: DollarSign,
    title: 'Competitive Salary',
    description: 'Industry-leading compensation packages',
  },
  {
    icon: Users,
    title: 'Team Culture',
    description: 'Work with talented professionals in a collaborative environment',
  },
  {
    icon: TrendingUp,
    title: 'Growth Opportunities',
    description: 'Professional development and career advancement paths',
  },
];

const highlights = [
  { icon: Briefcase, label: 'Open Roles', value: '6 Active' },
  { icon: Award, label: 'Employee Growth', value: 'Quarterly Reviews' },
  { icon: Users, label: 'Work Model', value: 'Remote-First' },
];

const hiringSteps = [
  'Application Review within 5 working days',
  'Role-focused interview with the hiring team',
  'Practical assessment aligned to your position',
  'Final discussion and offer decision',
];

export default function Careers() {
  return (
    <div className="about-page public-page careers-page-modern">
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
          <span className="careers-kicker">Careers at Freely</span>
          <h1>Join Our Team</h1>
          <p className="hero-description">
            Help us build the future of freelance work. We're looking for talented individuals to join our growing team.
          </p>

          <div className="careers-highlight-grid">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <article className="careers-highlight-card" key={item.label}>
                  <Icon className="highlight-icon" />
                  <div>
                    <p className="highlight-value">{item.value}</p>
                    <p className="highlight-label">{item.label}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mission-content careers-mission-card">
            <h2>Why Join Freely?</h2>
            <p>
              At Freely, we believe in creating an inclusive, collaborative, and innovative workplace where talented individuals can thrive. We value diversity, creativity, and a passion for building products that make a difference.
            </p>
            <p>
              Whether you're remote or in our Algiers office, you'll be part of a team that's reshaping the future of work. Join us and help create opportunities for millions of freelancers and businesses worldwide.
            </p>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="additional-content public-section">
            <h2>Why Professionals Choose Freely</h2>
            <div className="careers-benefits-grid">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <article key={benefit.title} className="careers-benefit-card">
                    <div className="benefit-icon-wrap">
                      <Icon className="icon" />
                    </div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </article>
                );
              })}
            </div>

            <h2>Open Positions</h2>
            <div className="project-content careers-intro-text">
              <p>
                We're always looking for talented individuals to join our team. Browse our current openings below and find your next career opportunity at Freely.
              </p>
            </div>
            <div className="jobs-list">
              {jobs.map((job, index) => (
                <article key={index} className="job-item">
                  <div className="job-header">
                    <div>
                      <h3>{job.title}</h3>
                      <p className="job-department">{job.department}</p>
                    </div>
                    <span className="job-type">{job.type}</span>
                  </div>
                  <div className="job-details">
                    <div className="job-detail job-chip">
                      <strong>Location</strong>
                      <span>{job.location}</span>
                    </div>
                    <div className="job-detail job-chip">
                      <strong>Salary</strong>
                      <span>{job.salary}</span>
                    </div>
                    <div className="job-apply">
                      <a href="#apply" className="apply-btn">
                        Apply Now <ArrowRight size={16} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="careers-culture-grid">
              <div className="careers-culture-card">
                <h2>Our Culture</h2>
                <p>
                  At Freely, we build teams around trust, ownership, and clarity. You will collaborate with product, design, and engineering in a fast-moving environment where ideas are welcomed and execution matters.
                </p>
                <ul className="benefits-list careers-culture-list">
                  <li>Inclusive and diverse team environment</li>
                  <li>Remote-first culture with flexible schedules</li>
                  <li>Continuous learning and professional growth</li>
                  <li>Competitive compensation and benefits</li>
                  <li>Modern tools and cutting-edge technology</li>
                </ul>
              </div>

              <div className="careers-culture-card">
                <h2>Hiring Process</h2>
                <ol className="careers-steps">
                  {hiringSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p className="careers-cta-note">
                  Join us and be part of something bigger. Together, we are building better opportunities for freelancers and businesses worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      <HomeFooter />
</div>
  );
}


