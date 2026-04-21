import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import '../styles/home.css';
import '../styles/contact.css';
import ph2Image from '../assets/ph2.jpg';
import HomeFooter from '../components/HomeFooter';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState({ type: 'idle', message: '' });

  const validateForm = (data) => {
    const nextErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!data.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!data.email.trim()) nextErrors.email = 'Please enter your email address.';
    else if (!emailRegex.test(data.email)) nextErrors.email = 'Please enter a valid email address.';
    if (!data.subject.trim()) nextErrors.subject = 'Please add a subject.';
    else if (data.subject.trim().length < 4) nextErrors.subject = 'Subject should be at least 4 characters.';
    if (!data.message.trim()) nextErrors.message = 'Please write your message.';
    else if (data.message.trim().length < 20) nextErrors.message = 'Message should be at least 20 characters.';

    return nextErrors;
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
    if (submitState.type !== 'idle') {
      setSubmitState({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState({ type: 'error', message: 'Please fix the highlighted fields and try again.' });
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1100));

      const payload = {
        ...formData,
        submittedAt: new Date().toISOString(),
      };

      const previous = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      localStorage.setItem('contactMessages', JSON.stringify([payload, ...previous].slice(0, 20)));

      setSubmitState({
        type: 'success',
        message: `Message sent successfully. We'll contact you at ${formData.email} within 24 hours.`,
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      setSubmitState({
        type: 'error',
        message: 'We could not send your message right now. Please try again in a moment.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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

      <div className="container public-main" style={{ height: 'auto' }}>
        {/* Hero Section */}
        <section className="about-hero public-hero">
          <div className="container contact-hero-content">
            <span className="contact-hero-kicker">Get In Touch</span>
            <h1 className="contact-hero-title">Contact Us</h1>
            <img src={ph2Image} alt="Contact Us" className="about-hero-image" />
            <p className="hero-description">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
            <div className="contact-hero-actions">
              <a className="contact-hero-action" href="mailto:support@freely.com">
                <Mail className="w-4 h-4" />
                support@freely.com
              </a>
              <a className="contact-hero-action" href="tel:+213555123456">
                <Phone className="w-4 h-4" />
                +213 555 123 456
              </a>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="public-section">
          <div className="max-w-4xl mx-auto">
            {/* Contact Form */}
            <div className="public-card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              {submitState.type !== 'idle' && (
                <div className={`contact-form-status ${submitState.type === 'success' ? 'is-success' : 'is-error'}`} role="status" aria-live="polite">
                  {submitState.message}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.name ? 'contact-input-invalid' : ''}`}
                      placeholder="John Doe"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && <p id="name-error" className="contact-field-error">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.email ? 'contact-input-invalid' : ''}`}
                      placeholder="john@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && <p id="email-error" className="contact-field-error">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.subject ? 'contact-input-invalid' : ''}`}
                    placeholder="How can we help you?"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                  />
                  {errors.subject && <p id="subject-error" className="contact-field-error">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${errors.message ? 'contact-input-invalid' : ''}`}
                    placeholder="Tell us more about your inquiry..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && <p id="message-error" className="contact-field-error">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`public-btn public-btn-primary w-full md:w-auto contact-submit-btn ${isSubmitting ? 'is-loading' : ''}`}
                >
                  <Send className="w-5 h-5" />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="public-section">
          <div className="max-w-6xl mx-auto">
            <div className="public-card contact-map-shell">
              <div className="contact-map-embed">
                <iframe
                  title="Freely office location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=3.005%2C36.72%2C3.09%2C36.79&layer=mapnik&marker=36.7538%2C3.0588"
                />
              </div>

              <div className="contact-map-info">
                <div className="contact-map-badge">Office Location</div>
                <h3>Freely Collaboration Hub</h3>
                <p>Find us in the center of Algiers. Our team is available for partnership and support meetings during business hours.</p>

                <div className="contact-map-meta">
                  <div>
                    <MapPin className="w-4 h-4" />
                    <span>123 Innovation Street, Algiers, Algeria</span>
                  </div>
                  <div>
                    <Clock className="w-4 h-4" />
                    <span>Mon - Fri, 09:00 - 18:00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>


      <HomeFooter />
</div>
  );
}


