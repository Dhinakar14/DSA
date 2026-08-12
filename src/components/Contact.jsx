import React, { useRef, useState, useEffect } from 'react';
import './Contact.css';

const Contact = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: '📧',
      label: 'Email Us',
      value: 'hello@dsasofttech.com',
      link: 'mailto:hello@dsasofttech.com',
    },
    {
      icon: '📞',
      label: 'Call Us',
      value: '+91 98765 43210',
      link: 'tel:+919876543210',
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'India · Available Worldwide',
      link: null,
    },
    {
      icon: '⏰',
      label: 'Working Hours',
      value: 'Mon–Sat, 9AM – 7PM IST',
      link: null,
    },
  ];

  const services = [
    'Laravel Development',
    'WordPress Development',
    'WordPress VIP',
    'Cloud / AWS / GCP / DevOps',
    'Android App Development',
    'iOS App Development',
    'Flutter Development',
    'React.js Development',
    'UI/UX Design',
    'Graphic Design',
    'Site Maintenance & Support',
    'Other',
  ];

  return (
    <section className="section contact-section" id="contact" ref={ref}>
      <div className="contact-bg-orb1"></div>
      <div className="contact-bg-orb2"></div>
      <div className="container">
        <div className={`contact-head ${visible ? 'visible' : ''}`}>
          <div className="section-tag">📬 Contact Us</div>
          <h2 className="section-title">
            Let's Build Something<br /><span>Amazing Together</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Have a project in mind? We'd love to hear about it. Drop us a message 
            and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="contact-layout">
          {/* Left info */}
          <div className={`contact-info ${visible ? 'visible' : ''}`}>
            <h3 className="info-title">Get In Touch</h3>
            <div className="contact-cards">
              {contactInfo.map((info, i) => (
                <div key={i} className="contact-card glass-card">
                  <div className="cc-icon">{info.icon}</div>
                  <div className="cc-text">
                    <span className="cc-label">{info.label}</span>
                    {info.link ? (
                      <a href={info.link} className="cc-value link">{info.value}</a>
                    ) : (
                      <span className="cc-value">{info.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-social">
              <p>Follow Us</p>
              <div className="social-links">
                {['LinkedIn', 'Twitter', 'Instagram', 'GitHub'].map((s, i) => (
                  <a key={i} href="#" className="social-pill">{s}</a>
                ))}
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className={`contact-form-wrap ${visible ? 'visible' : ''}`}>
            {submitted ? (
              <div className="success-state glass-card">
                <div className="success-icon">🎉</div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button className="btn-outline" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', service: '', message: '' }); }}>
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact-form glass-card" onSubmit={handleSubmit}>
                <h3 className="form-title">Send Us a Message</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Service Required *</label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a service...</option>
                      {services.map((s, i) => (
                        <option key={i} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Project Details *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project — scope, timeline, budget, and any specific requirements..."
                    rows={5}
                    required
                  />
                </div>

                <button type="submit" className="btn-primary submit-btn" disabled={submitting}>
                  {submitting ? (
                    <>
                      <div className="btn-spinner"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
