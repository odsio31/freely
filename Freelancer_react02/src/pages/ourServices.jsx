import { Code, Palette, Video, Smartphone, PenTool, Megaphone, Database, Camera, FileText, ShoppingCart, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { categoryArticlePath } from '../utils/categoryArticlePath';
import '../styles/home.css';
import '../styles/services.css';
import ph1Image from '../assets/ph1.jpg';
import HomeFooter from '../components/HomeFooter';

const services = [
  {
    icon: Code,
    title: 'Web Development',
    description: 'Full-stack development, e-commerce platforms, CMS integration, and responsive websites.',
    color: 'bg-blue-500',
    image: '/images/v3.png',
  },
  {
    icon: Smartphone,
    title: 'App Development',
    description: 'iOS and Android native apps, cross-platform solutions, and progressive web apps.',
    color: 'bg-purple-500',
    image: '/images/v2.png',
  },
  {
    icon: Palette,
    title: 'Graphic Design',
    description: 'Brand identity, marketing materials, social media graphics, and print design.',
    color: 'bg-pink-500',
    image: '/images/v1.jpg',
  },
  {
    icon: Video,
    title: 'Video Editing',
    description: 'Professional video editing, motion graphics, color grading, and visual effects.',
    color: 'bg-red-500',
    image: '/images/v5.png',
  },
  {
    icon: PenTool,
    title: 'UI/UX Design',
    description: 'User interface design, user experience research, wireframing, and prototyping.',
    color: 'bg-green-500',
    image: '/images/1.png',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    description: 'SEO, social media marketing, content marketing, and paid advertising campaigns.',
    color: 'bg-orange-500',
    image: '/images/marketing.png',
  },
  {
    icon: Database,
    title: 'Database Design',
    description: 'Database architecture, optimization, and management systems.',
    color: 'bg-indigo-500',
    image: '/images/work.png',
  },
  {
    icon: Camera,
    title: 'Photography',
    description: 'Professional photography for events, products, and commercial use.',
    color: 'bg-teal-500',
    image: '/images/v4.png',
  },
  {
    icon: FileText,
    title: 'Content Writing',
    description: 'Blog posts, articles, copywriting, and technical documentation.',
    color: 'bg-cyan-500',
    image: '/images/images (4).jpg',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Solutions',
    description: 'Store setup, product catalog management, and payment integration.',
    color: 'bg-yellow-500',
    image: '/images/carte.jpg',
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile apps with clean architecture, performance optimization, and store-ready releases.',
    color: 'bg-fuchsia-500',
    image: '/images/balazs-ketyi-9VzoRKfBsMM-unsplash.jpg',
  },
  {
    icon: Globe,
    title: 'Translation',
    description: 'Professional translation services for documents, websites, and content.',
    color: 'bg-lime-500',
    image: '/images/Opening1.png',
  },
];

export default function OurServices() {
  const navigate = useNavigate();

  const openServiceArticle = (service) => {
    navigate(categoryArticlePath(service.title), {
      state: {
        category: {
          title: service.title,
          description: service.description,
          image: service.image,
        },
      },
    });
  };

  return (
    <div className="services-page">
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
      
      <section className="services-hero">
        <div className="container services-hero-content">
          <h1 className="services-hero-title">Our Services</h1>
          <img src={ph1Image} alt="Our Services" className="services-hero-image" />
          <p className="services-hero-subtitle">
            Explore the wide range of professional services available on FreelanceHub. Whether you're looking to hire or offer your expertise, we have something for everyone.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="container">
          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="service-card">
                  <div className={`${service.color} service-icon`}>
                    <Icon className="service-icon-svg" />
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <button
                    type="button"
                    className="service-article-btn"
                    onClick={() => openServiceArticle(service)}
                  >
                    Read article
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      <HomeFooter />
</div>
  );
}

