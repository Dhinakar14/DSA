import React, { useState, useRef, useEffect } from 'react';
import './Services.css';

const servicesData = [
  {
    icon: '🛡️',
    title: 'Laravel Development',
    desc: 'Robust, scalable web applications built with Laravel — the PHP framework for artisans. APIs, admin panels, e-commerce, and more.',
    tags: ['PHP', 'REST API', 'MySQL', 'MVC'],
    color: '#FF6B6B',
  },
  {
    icon: '🌐',
    title: 'WordPress Development',
    desc: 'Custom WordPress themes, plugins, and full website development. WooCommerce, membership sites, and business portals.',
    tags: ['WooCommerce', 'ACF', 'Custom Themes', 'Plugins'],
    color: '#6C63FF',
  },
  {
    icon: '⚡',
    title: 'WordPress VIP',
    desc: 'Enterprise-grade WordPress VIP solutions for high-traffic media companies and global brands requiring the highest reliability.',
    tags: ['Enterprise', 'CDN', 'High Traffic', 'VIP'],
    color: '#00D4FF',
  },
  {
    icon: '☁️',
    title: 'Cloud & DevOps',
    desc: 'Full cloud infrastructure setup and management on AWS & GCP. CI/CD pipelines, containerization, Kubernetes, and automation.',
    tags: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'CI/CD'],
    color: '#FF9F43',
  },
  {
    icon: '📱',
    title: 'Mobile App Development',
    desc: 'Native Android & iOS apps and cross-platform Flutter solutions. From UI/UX design to app store deployment.',
    tags: ['Android', 'iOS', 'Flutter', 'React Native'],
    color: '#00FF94',
  },
  {
    icon: '⚛️',
    title: 'React.js Development',
    desc: 'Dynamic, high-performance web applications with React.js. SPAs, dashboards, real-time apps, and complex UI systems.',
    tags: ['React', 'Next.js', 'TypeScript', 'Redux'],
    color: '#61DAFB',
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    desc: 'User-centered design that converts. Wireframing, prototyping, design systems, and pixel-perfect interfaces.',
    tags: ['Figma', 'Prototyping', 'Design System', 'User Research'],
    color: '#F953C6',
  },
  {
    icon: '🖌️',
    title: 'Graphic Design',
    desc: 'Brand identity, logos, marketing materials, social media graphics, and print designs that make your brand stand out.',
    tags: ['Branding', 'Logo', 'Print', 'Social Media'],
    color: '#FFEAA7',
  },
  {
    icon: '🔧',
    title: 'Site Maintenance & Support',
    desc: 'Yearly maintenance packages with 24/7 monitoring, security updates, performance optimization, and priority support.',
    tags: ['24/7 Support', 'Security', 'Updates', 'Performance'],
    color: '#A29BFE',
  },
];

const ServiceCard = ({ service, index }) => {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`service-card glass-card ${visible ? 'visible' : ''}`}
      style={{ '--card-color': service.color, '--delay': `${index * 0.08}s` }}
    >
      <div className="sc-icon-wrap" style={{ background: `${service.color}18` }}>
        <span className="sc-icon">{service.icon}</span>
      </div>
      <h3 className="sc-title">{service.title}</h3>
      <p className="sc-desc">{service.desc}</p>
      <div className="sc-tags">
        {service.tags.map((tag, i) => (
          <span key={i} className="sc-tag">{tag}</span>
        ))}
      </div>
      <div className="sc-arrow">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="5" y1="12" x2="19" y2="12"/>
          <polyline points="12 5 19 12 12 19"/>
        </svg>
      </div>
      <div className="sc-glow" style={{ background: `radial-gradient(circle at center, ${service.color}20, transparent 70%)` }}></div>
    </div>
  );
};

const Services = () => {
  const headRef = useRef(null);
  const [headVisible, setHeadVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setHeadVisible(true); },
      { threshold: 0.2 }
    );
    if (headRef.current) observer.observe(headRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div ref={headRef} className={`services-head ${headVisible ? 'visible' : ''}`}>
          <div className="section-tag">⚡ Our Services</div>
          <h2 className="section-title">
            Everything Your Business<br />
            <span>Needs to Succeed Online</span>
          </h2>
          <p className="section-subtitle">
            From cutting-edge web development to mobile apps and cloud infrastructure —
            we deliver end-to-end digital solutions tailored to your goals.
          </p>
        </div>

        <div className="services-grid">
          {servicesData.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
