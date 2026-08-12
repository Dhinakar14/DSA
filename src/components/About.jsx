import React, { useRef, useState, useEffect } from 'react';
import './About.css';

const About = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const highlights = [
    { icon: '🎯', label: 'Mission', value: 'Build scalable, high-quality digital products that drive real business growth' },
    { icon: '👁️', label: 'Vision', value: 'To be the most trusted tech partner for businesses across India and globally' },
    { icon: '💡', label: 'Approach', value: 'Client-first mindset with agile delivery, transparent communication, and excellence' },
  ];

  const pillars = [
    { num: '10+', label: 'Years Combined Experience' },
    { num: '50+', label: 'Projects Delivered' },
    { num: '100%', label: 'Client Satisfaction' },
    { num: '24/7', label: 'Support Available' },
  ];

  return (
    <section className="section about-section" id="about" ref={ref}>
      <div className="about-bg-shape"></div>
      <div className="container about-container">
        {/* Left */}
        <div className={`about-left ${visible ? 'visible' : ''}`}>
          <div className="section-tag">🏢 About Us</div>
          <h2 className="section-title">
            Passionate About<br /><span>Digital Innovation</span>
          </h2>
          <p className="about-desc">
            DSA Soft Tech Solutions is a full-service software development company founded by 
            passionate technologists. We specialize in delivering custom web applications, 
            mobile apps, cloud infrastructure, and creative design solutions.
          </p>
          <p className="about-desc">
            Our lean team of 5 expert developers and designers brings together decades of 
            combined experience across Laravel, WordPress, Flutter, React.js, AWS, and more — 
            delivering enterprise-grade quality with startup-level agility.
          </p>

          <div className="about-highlights">
            {highlights.map((h, i) => (
              <div key={i} className="about-highlight" style={{ '--d': `${i * 0.1}s` }}>
                <div className="highlight-icon">{h.icon}</div>
                <div>
                  <strong>{h.label}</strong>
                  <p>{h.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className={`about-right ${visible ? 'visible' : ''}`}>
          <div className="about-pillars">
            {pillars.map((p, i) => (
              <div key={i} className="pillar-card glass-card" style={{ '--d': `${i * 0.1}s` }}>
                <span className="pillar-num">{p.num}</span>
                <span className="pillar-label">{p.label}</span>
              </div>
            ))}
          </div>

          <div className="about-location glass-card">
            <div className="loc-icon">📍</div>
            <div className="loc-text">
              <strong>Based in India</strong>
              <span>Serving clients worldwide — from startups to enterprises</span>
            </div>
          </div>

          <div className="about-tech-strip">
            {['Laravel', 'WordPress', 'React', 'Flutter', 'AWS', 'GCP', 'Android', 'iOS'].map((t, i) => (
              <span key={i} className="tech-chip">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
