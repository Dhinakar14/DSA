import React, { useRef, useState, useEffect } from 'react';
import './WhyChooseUs.css';

const reasons = [
  {
    icon: '🏆',
    title: 'Proven Expertise',
    desc: 'Our senior team has 10+ years of combined experience delivering complex enterprise solutions across industries.',
    color: '#FFD700',
  },
  {
    icon: '⚡',
    title: 'Agile & Fast Delivery',
    desc: 'We follow agile methodologies to ship faster without compromising on quality — keeping you in the loop always.',
    color: '#00D4FF',
  },
  {
    icon: '🔒',
    title: 'Secure & Scalable',
    desc: 'Security-first development with best practices, OWASP standards, and scalable architecture from day one.',
    color: '#00FF94',
  },
  {
    icon: '💬',
    title: 'Transparent Communication',
    desc: 'Daily updates, weekly reports, and real-time project dashboards — you always know what\'s happening.',
    color: '#6C63FF',
  },
  {
    icon: '🌐',
    title: 'End-to-End Solutions',
    desc: 'From ideation to deployment and maintenance — we handle the entire product lifecycle under one roof.',
    color: '#FF6B6B',
  },
  {
    icon: '📞',
    title: '24/7 Support',
    desc: 'Post-launch support, maintenance, and bug fixes. We\'re always there when you need us — guaranteed.',
    color: '#F953C6',
  },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section why-section" id="why-us" ref={ref}>
      <div className="why-bg-orb"></div>
      <div className="container">
        <div className={`why-head ${visible ? 'visible' : ''}`}>
          <div className="section-tag">🌟 Why Choose Us</div>
          <h2 className="section-title">
            Why Clients Trust<br /><span>DSA Soft Tech</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            We don't just build software — we build long-term partnerships with our clients, 
            delivering value at every stage of the journey.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((r, i) => (
            <div
              key={i}
              className={`why-card glass-card ${visible ? 'visible' : ''}`}
              style={{ '--delay': `${i * 0.1}s`, '--card-col': r.color }}
            >
              <div className="why-icon-wrap" style={{ background: `${r.color}18`, border: `1px solid ${r.color}30` }}>
                <span>{r.icon}</span>
              </div>
              <h3 className="why-title">{r.title}</h3>
              <p className="why-desc">{r.desc}</p>
              <div className="why-accent" style={{ background: `linear-gradient(90deg, ${r.color}, transparent)` }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
