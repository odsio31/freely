import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, MapPin, Star, DollarSign, MessageSquare, Mail, Phone, Calendar, Briefcase, Sparkles, Building2, Image as ImageIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { appendRatingMessage, getFreelancerReviews, hydrateFreelancersWithMetrics, submitFreelancerRating, subscribeToFreelancerMetrics } from '../services/freelancerRatingService';
import '../styles/tailwind.css';

// Mock data - in real app, this would come from an API or passed state
const mockFreelancers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    title: 'Full Stack Developer',
    location: 'New York, NY',
    rating: 4.9,
    reviews: 127,
    hourlyRate: 85,
    avatar: 'https://images.unsplash.com/photo-1627634770818-eee600e6c92e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wZXIlMjB3b3JraW5nJTIwbGFwdG9wfGVufDF8fHx8MTc3MTY2ODc5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['React', 'Node.js', 'TypeScript', 'MongoDB'],
    bio: 'Experienced full-stack developer with 8+ years building scalable web applications. Passionate about creating clean, efficient code and delivering exceptional user experiences. I specialize in modern JavaScript frameworks and have a proven track record of completing projects on time and exceeding client expectations.',
    availability: 'Available',
    experienceLevel: 'Expert',
    yearsOfExperience: 8,
    email: 'sarah.johnson@example.com',
    phone: '+1 (555) 123-4567',
    completedProjects: 156,
    portfolio: [
      {
        id: 1,
        title: 'E-commerce Platform Redesign',
        description: 'Complete redesign and development of a modern e-commerce platform with payment integration, inventory management, and admin dashboard.',
        category: 'Web Development',
        client: 'TechStore Inc.',
        completionDate: '2026-02-01',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1694599048261-a1de00f0117e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc3MTY1OTI0OXww&ixlib=rb-4.1.0&q=80&w=1080',
            caption: 'Homepage design',
          },
          {
            url: 'https://images.unsplash.com/photo-1583932692875-a42450d50acf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBwb3J0Zm9saW8lMjBwcm9qZWN0fGVufDF8fHx8MTc3MTc0MjM1NXww&ixlib=rb-4.1.0&q=80&w=1080',
            caption: 'Product page',
          },
        ],
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      },
      {
        id: 2,
        title: 'Mobile Fitness App',
        description: 'iOS and Android fitness tracking application with workout plans, nutrition tracking, and social features.',
        category: 'App Development',
        client: 'FitLife Co.',
        completionDate: '2026-01-15',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzcxNzIzNDg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
            caption: 'App interface',
          },
        ],
        technologies: ['React Native', 'Firebase', 'Redux'],
      },
      {
        id: 3,
        title: 'Corporate Website Development',
        description: 'Professional website for a consulting firm with CMS integration and responsive design.',
        category: 'Web Development',
        client: 'Business Solutions Ltd.',
        completionDate: '2025-12-10',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWduJTIwbW9kZXJufGVufDF8fHx8MTc3MTY1OTI0OXww&ixlib=rb-4.1.0&q=80&w=1080',
            caption: 'Homepage',
          },
        ],
        technologies: ['Vue.js', 'PHP', 'MySQL'],
      },
    ],
  },
  {
    id: 2,
    name: 'Michael Chen',
    title: 'UI/UX Designer',
    location: 'San Francisco, CA',
    rating: 5.0,
    reviews: 94,
    hourlyRate: 75,
    avatar: 'https://images.unsplash.com/photo-1727847455678-2c54916d01a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduZXIlMjBjcmVhdGl2ZSUyMHdvcmt8ZW58MXx8fHwxNzcxNjY4Nzk3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping'],
    bio: 'Creative designer specializing in user-centered design and modern interfaces. I focus on creating intuitive and beautiful digital experiences.',
    availability: 'Available',
    experienceLevel: 'Expert',
    yearsOfExperience: 6,
    email: 'michael.chen@example.com',
    phone: '+1 (555) 234-5678',
    completedProjects: 89,
    portfolio: [
      {
        id: 1,
        title: 'Brand Identity Design',
        description: 'Complete brand identity including logo, color palette, and brand guidelines.',
        category: 'Graphic Design',
        client: 'StartUp Inc.',
        completionDate: '2026-01-20',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1640975972263-1f73398e943b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZGluZyUyMGxvZ28lMjBkZXNpZ258ZW58MXx8fHwxNzcxNjg4NzA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
            caption: 'Logo design',
          },
        ],
        technologies: ['Figma', 'Adobe Illustrator'],
      },
    ],
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    title: 'Digital Marketing Specialist',
    location: 'Austin, TX',
    rating: 4.8,
    reviews: 156,
    hourlyRate: 65,
    avatar: 'https://images.unsplash.com/photo-1763950744346-02c46b1570b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXRpbmclMjBwcm9mZXNzaW9uYWwlMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzcxNjY4Nzk3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['SEO', 'Content Marketing', 'Social Media', 'Analytics'],
    bio: 'Results-driven marketer helping businesses grow their online presence.',
    availability: 'Busy',
    experienceLevel: 'Intermediate',
    yearsOfExperience: 5,
    email: 'emily.rodriguez@example.com',
    phone: '+1 (555) 345-6789',
    completedProjects: 72,
    portfolio: [
      {
        id: 1,
        title: 'Lead Generation Campaign',
        description: 'Designed and managed a cross-channel campaign to improve qualified leads and conversion rate for a local business.',
        category: 'Digital Marketing',
        client: 'GrowthLab Agency',
        completionDate: '2026-01-08',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
            caption: 'Campaign analytics dashboard',
          },
          {
            url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
            caption: 'Content strategy board',
          },
        ],
        technologies: ['SEO', 'Analytics', 'Content Marketing'],
      },
    ],
  },
  {
    id: 4,
    name: 'David Kim',
    title: 'Content Writer',
    location: 'Seattle, WA',
    rating: 4.7,
    reviews: 203,
    hourlyRate: 50,
    avatar: 'https://images.unsplash.com/photo-1605978539462-6d2a9623af19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW50JTIwd3JpdGVyJTIwdHlwaW5nfGVufDF8fHx8MTc3MTY2ODc5N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Blog Writing', 'Copywriting', 'Technical Writing', 'SEO'],
    bio: 'Professional writer crafting engaging content for web, blogs, and marketing.',
    availability: 'Available',
    experienceLevel: 'Intermediate',
    yearsOfExperience: 4,
    email: 'david.kim@example.com',
    phone: '+1 (555) 456-7890',
    completedProjects: 215,
    portfolio: [
      {
        id: 1,
        title: 'Technical Documentation Rewrite',
        description: 'Reworked product documentation and onboarding guides to improve clarity and reduce support ticket volume.',
        category: 'Technical Writing',
        client: 'CloudStack Pro',
        completionDate: '2025-11-22',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
            caption: 'Documentation workflow',
          },
          {
            url: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
            caption: 'Published documentation layout',
          },
        ],
        technologies: ['Technical Writing', 'SEO', 'Copywriting'],
      },
    ],
  },
  {
    id: 5,
    name: 'Alex Thompson',
    title: 'Video Editor',
    location: 'Los Angeles, CA',
    rating: 4.9,
    reviews: 88,
    hourlyRate: 70,
    avatar: 'https://images.unsplash.com/photo-1597011984834-d65455a90361?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRvciUyMHdvcmtpbmd8ZW58MXx8fHwxNzcxNjY4Nzk4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    skills: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Motion Graphics'],
    bio: 'Creative video editor specializing in promotional and commercial content.',
    availability: 'Available',
    experienceLevel: 'Expert',
    yearsOfExperience: 7,
    email: 'alex.thompson@example.com',
    phone: '+1 (555) 567-8901',
    completedProjects: 134,
    portfolio: [
      {
        id: 1,
        title: 'Product Launch Promo Video',
        description: 'Edited launch video assets with motion graphics and social variants for product announcement week.',
        category: 'Video Editing',
        client: 'Visionary Tech',
        completionDate: '2026-02-04',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
            caption: 'Editing timeline and effects',
          },
          {
            url: 'https://images.unsplash.com/photo-1574717024453-3540598d86d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
            caption: 'Storyboard and final cuts',
          },
        ],
        technologies: ['Premiere Pro', 'After Effects', 'Motion Graphics'],
      },
    ],
  },
];

export default function FreelancerPublicProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedRating, setSelectedRating] = useState(0);
  const [ratingNote, setRatingNote] = useState('');
  const [ratingStatus, setRatingStatus] = useState('');
  const [portfolioViewer, setPortfolioViewer] = useState(null);
  const [reviewEntries, setReviewEntries] = useState([]);
  const portfolioSectionRef = useRef(null);
  const [freelancersWithRatings, setFreelancersWithRatings] = useState(() =>
    hydrateFreelancersWithMetrics(mockFreelancers)
  );
  const userType = localStorage.getItem('userType') || 'client';
  const isClientMode = userType === 'client';

  useEffect(() => {
    const refresh = () => {
      setFreelancersWithRatings(hydrateFreelancersWithMetrics(mockFreelancers));
      setReviewEntries(getFreelancerReviews(id));
    };

    const unsubscribe = subscribeToFreelancerMetrics(refresh);
    refresh();
    return unsubscribe;
  }, []);

  useEffect(() => {
    setReviewEntries(getFreelancerReviews(id));
  }, [id]);

  useEffect(() => {
    if (location.state?.scrollTo !== 'portfolio') {
      return;
    }

    // Wait one frame so the section is mounted before smooth scrolling.
    requestAnimationFrame(() => {
      portfolioSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [location.state, id]);
  
  // Find the freelancer by ID
  const freelancer = freelancersWithRatings.find(f => f.id === parseInt(id));

  const isValidProfileImage = (value) => {
    if (!value || typeof value !== 'string') {
      return false;
    }
    const normalized = value.trim().toLowerCase();
    return (
      normalized.startsWith('http://') ||
      normalized.startsWith('https://') ||
      normalized.startsWith('/') ||
      normalized.startsWith('data:image/')
    );
  };

  const profileAvatar = isValidProfileImage(freelancer?.avatar)
    ? freelancer.avatar
    : '/images/v3.png';

  const realReviewCount = reviewEntries.length;
  const realAverageRating = realReviewCount
    ? (
        reviewEntries.reduce((sum, entry) => sum + Number(entry.rating || 0), 0) /
        realReviewCount
      ).toFixed(1)
    : '0.0';

  if (!freelancer) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Freelancer Not Found</h1>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const formatCompletionDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value;
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleMessage = () => {
    navigate('/dashboard-client', {
      state: {
        openMessaging: true,
        freelancerName: freelancer.name,
        freelancerAvatar: profileAvatar,
        freelancerAvatarPhoto: profileAvatar,
      },
    });
  };

  const handleSubmitRating = () => {
    if (!isClientMode) {
      return;
    }

    if (!selectedRating) {
      setRatingStatus('Please select a rating before submitting.');
      return;
    }

    const currentUserName =
      (() => {
        try {
          return JSON.parse(localStorage.getItem('userProfile') || '{}')?.name || 'Client';
        } catch {
          return 'Client';
        }
      })();

    const saved = submitFreelancerRating(freelancer.id, selectedRating, {
      note: ratingNote,
      author: currentUserName,
      projectTitle: 'Freelancer profile',
    });
    if (!saved) {
      setRatingStatus('Could not save rating. Please try again.');
      return;
    }

    appendRatingMessage({
      freelancer,
      rating: selectedRating,
      note: ratingNote,
    });

    setFreelancersWithRatings(hydrateFreelancersWithMetrics(mockFreelancers));
    setReviewEntries(getFreelancerReviews(freelancer.id));
    setRatingNote('');
    setSelectedRating(0);
    setRatingStatus('Rating submitted and sent in messages.');
  };

  const openPortfolioViewer = (project, startIndex = 0) => {
    if (!project?.images?.length) {
      return;
    }

    setPortfolioViewer({
      projectTitle: project.title,
      images: project.images,
      imageIndex: Math.max(0, Math.min(startIndex, project.images.length - 1)),
    });
  };

  const closePortfolioViewer = () => setPortfolioViewer(null);

  const showPreviousImage = () => {
    setPortfolioViewer((current) => {
      if (!current || current.images.length <= 1) {
        return current;
      }

      const previousIndex =
        (current.imageIndex - 1 + current.images.length) % current.images.length;
      return { ...current, imageIndex: previousIndex };
    });
  };

  const showNextImage = () => {
    setPortfolioViewer((current) => {
      if (!current || current.images.length <= 1) {
        return current;
      }

      const nextIndex = (current.imageIndex + 1) % current.images.length;
      return { ...current, imageIndex: nextIndex };
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-cyan-50/35 to-slate-100">
      {/* Header */}
      <header className="bg-white/90 border-b border-slate-200 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Search
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Section */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_20px_44px_-32px_rgba(15,23,42,0.6)] p-8 mb-6">
          <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-cyan-700 font-semibold bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200 mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            Freelancer Profile
          </p>
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Avatar and Basic Info */}
            <div className="flex-shrink-0 self-center lg:self-start">
              <ImageWithFallback
                src={profileAvatar}
                alt={freelancer.name}
                className="w-36 h-36 sm:w-44 sm:h-44 lg:w-52 lg:h-52 rounded-2xl object-cover border border-slate-200 shadow-md"
              />
            </div>

            {/* Detailed Info */}
            <div className="flex-1">
              <div className="mb-4">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">{freelancer.name}</h1>
                <p className="text-xl text-slate-600 mb-3">{freelancer.title}</p>
                
                <div className="flex flex-wrap gap-2.5 text-sm text-slate-700 mb-4">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200">
                    <MapPin className="w-4 h-4" />
                    {freelancer.location}
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="font-medium text-slate-900">{realAverageRating}</span>
                    <span className="text-slate-500">({realReviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200">
                    <DollarSign className="w-4 h-4" />
                    <span className="font-medium">{freelancer.hourlyRate} DZD/hr</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200">
                    <Briefcase className="w-4 h-4" />
                    <span>{freelancer.completedProjects} projects completed</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200">
                    <Calendar className="w-4 h-4" />
                    <span>{freelancer.yearsOfExperience} years experience</span>
                  </div>
                </div>

                <div className="mb-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border ${
                      freelancer.availability === 'Available'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : freelancer.availability === 'Busy'
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-red-50 text-red-700 border-red-200'
                    }`}
                  >
                    {freelancer.availability}
                  </span>
                  <span className="ml-3 px-3 py-1 bg-cyan-50 text-cyan-700 border border-cyan-200 rounded-full text-sm font-semibold">
                    {freelancer.experienceLevel}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-6">
                {/* About */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/65 p-4">
                  <h2 className="text-lg font-semibold text-slate-900 mb-2">About</h2>
                  <p className="text-slate-700 leading-relaxed">{freelancer.bio}</p>
                </div>

                {/* Skills */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/65 p-4">
                  <h2 className="text-lg font-semibold text-slate-900 mb-3">Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {freelancer.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 bg-cyan-50 text-cyan-700 rounded-lg text-sm font-medium border border-cyan-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50/65 p-4">
                <h2 className="text-lg font-semibold text-slate-900 mb-3">Contact Information</h2>
                <div className="space-y-2 text-slate-700">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>{freelancer.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>{freelancer.phone}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleMessage}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-700 to-emerald-600 text-white rounded-xl hover:opacity-95 transition-all shadow-[0_14px_28px_-18px_rgba(8,145,178,0.75)]"
                >
                  <MessageSquare className="w-5 h-5" />
                  Send Message
                </button>
              </div>

              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/65 p-4">
                <h2 className="text-lg font-semibold text-slate-900 mb-2">Ratings & Reviews</h2>
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="font-semibold text-slate-900">{realAverageRating}</span>
                    <span>average rating</span>
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-slate-200">
                    {realReviewCount} total reviews
                  </span>
                </div>

                {reviewEntries.length > 0 ? (
                  <div className="space-y-3 mb-4">
                    {reviewEntries.slice(0, 3).map((review) => (
                      <article key={review.id} className="rounded-lg border border-slate-200 bg-white p-3">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <p className="text-sm font-semibold text-slate-900">{review.author}</p>
                          <div className="inline-flex items-center gap-1 text-amber-500">
                            <Star className="w-4 h-4 fill-current" />
                            <span className="text-sm font-semibold">{review.rating}</span>
                          </div>
                        </div>
                        <p className="text-xs text-slate-500 mb-1">{new Date(review.createdAt).toLocaleDateString('en-US')}</p>
                        {review.note ? (
                          <p className="text-sm text-slate-700">{review.note}</p>
                        ) : (
                          <p className="text-sm text-slate-500 italic">No written feedback provided.</p>
                        )}
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500 mb-4">No written reviews yet. Be the first to rate this freelancer.</p>
                )}

                {isClientMode ? (
                  <>
                    <p className="text-sm text-slate-600 mb-3">
                      Your rating updates this freelancer profile and sends a note in messages.
                    </p>

                    <div className="flex items-center gap-2 mb-3">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setSelectedRating(value)}
                          className="transition-transform hover:scale-110"
                          aria-label={`Rate ${value} stars`}
                        >
                          <Star
                            className={`w-6 h-6 ${selectedRating >= value ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`}
                          />
                        </button>
                      ))}
                      {selectedRating > 0 && (
                        <span className="text-sm font-medium text-slate-700 ml-1">{selectedRating}/5</span>
                      )}
                    </div>

                    <textarea
                      value={ratingNote}
                      onChange={(e) => setRatingNote(e.target.value)}
                      rows={3}
                      placeholder="Optional feedback to include in messages"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none"
                    />

                    <div className="mt-3 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleSubmitRating}
                        className="px-5 py-2 bg-cyan-700 text-white rounded-lg hover:bg-cyan-800 transition-colors"
                      >
                        Submit Rating
                      </button>
                      {ratingStatus && <p className="text-sm text-slate-600">{ratingStatus}</p>}
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-slate-500">Log in as a client to submit a new rating.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Portfolio Section */}
        <div ref={portfolioSectionRef} className="bg-white rounded-2xl border border-slate-200 shadow-[0_20px_44px_-32px_rgba(15,23,42,0.6)] p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Portfolio</h2>
          
          {freelancer.portfolio && freelancer.portfolio.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {freelancer.portfolio.map((project) => (
                <article key={project.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-22px_rgba(14,116,144,0.6)]">
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={project.images[0].url}
                      alt={project.title}
                      onClick={() => openPortfolioViewer(project, 0)}
                      watermark
                      className="w-full h-full object-cover cursor-zoom-in"
                    />
                    <div className="absolute left-3 bottom-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/55 text-white backdrop-blur-sm">
                        <ImageIcon className="w-3.5 h-3.5" />
                        {project.images.length} assets
                      </span>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-slate-900 text-sm">
                        {project.title}
                      </h3>
                      <span className="px-2.5 py-1 bg-cyan-100 text-cyan-700 rounded text-xs font-semibold border border-cyan-200 flex-shrink-0 ml-2">
                        {project.category}
                      </span>
                    </div>

                    <p className="text-slate-600 text-sm mb-3 line-clamp-2">{project.description}</p>

                    {/* Technologies */}
                    {project.technologies && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-200">
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5" />
                        {project.client}
                      </span>
                      <span>{formatCompletionDate(project.completionDate)}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openPortfolioViewer(project, 0)}
                      className="mt-3 text-xs text-cyan-700 hover:text-cyan-800 hover:underline"
                    >
                      Explore images
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500">
              <Briefcase className="w-16 h-16 mx-auto mb-4 text-slate-300" />
              <p>No portfolio projects available yet.</p>
            </div>
          )}
        </div>
      </div>

      {portfolioViewer && (
        <div className="fixed inset-0 z-50 bg-black/80 p-4 sm:p-6">
          <div className="h-full max-w-6xl mx-auto flex flex-col">
            <div className="flex items-center justify-between text-white mb-4">
              <div>
                <h3 className="text-lg font-semibold">{portfolioViewer.projectTitle}</h3>
                <p className="text-sm text-white/80">
                  Image {portfolioViewer.imageIndex + 1} of {portfolioViewer.images.length}
                </p>
              </div>
              <button
                type="button"
                onClick={closePortfolioViewer}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                aria-label="Close viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 rounded-xl overflow-hidden bg-black/40 border border-white/20">
              <ImageWithFallback
                src={portfolioViewer.images[portfolioViewer.imageIndex].url}
                alt={
                  portfolioViewer.images[portfolioViewer.imageIndex].caption ||
                  portfolioViewer.projectTitle
                }
                watermark
                className="w-full h-full object-contain"
              />

              {portfolioViewer.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPreviousImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/45 text-white hover:bg-black/60 transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/45 text-white hover:bg-black/60 transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {portfolioViewer.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                {portfolioViewer.images.map((image, index) => (
                  <button
                    key={`${image.url}-${index}`}
                    type="button"
                    onClick={() =>
                      setPortfolioViewer((current) =>
                        current ? { ...current, imageIndex: index } : current
                      )
                    }
                    className={`overflow-hidden rounded-lg border-2 transition-colors ${
                      portfolioViewer.imageIndex === index
                        ? 'border-cyan-400'
                        : 'border-transparent hover:border-white/50'
                    }`}
                  >
                    <ImageWithFallback
                      src={image.url}
                      alt={image.caption || `${portfolioViewer.projectTitle} ${index + 1}`}
                      watermark
                      className="w-full h-14 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
