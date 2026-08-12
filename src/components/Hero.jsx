import React, { useEffect, useRef, useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);

  useEffect(() => {
    const animateCount = (setter, target, duration) => {
      let start = 0;
      const step = target / (duration / 16);
      const timer = setInterval(() => {
        start += step;
        if (start >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.floor(start));
        }
      }, 16);
      return timer;
    };

    const t1 = animateCount(setCount1, 50, 2000);
    const t2 = animateCount(setCount2, 100, 2000);
    const t3 = animateCount(setCount3, 5, 2000);

    return () => { clearInterval(t1); clearInterval(t2); clearInterval(t3); };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const floatingTechs = [
    { label: 'Laravel', icon: '🛡️', delay: '0s', x: '8%', y: '20%' },
    { label: 'React', icon: '⚛️', delay: '1s', x: '88%', y: '15%' },
    { label: 'Flutter', icon: '📱', delay: '2s', x: '5%', y: '65%' },
    { label: 'AWS', icon: '☁️', delay: '0.5s', x: '85%', y: '60%' },
    { label: 'WordPress', icon: '🌐', delay: '1.5s', x: '50%', y: '8%' },
    { label: 'DevOps', icon: '🔧', delay: '2.5s', x: '78%', y: '85%' },
  ];

  return (
    <section className="hero" id="home">
      {/* Background elements */}
      <div className="hero-bg">
        <div className="hero-orb orb1"></div>
        <div className="hero-orb orb2"></div>
        <div className="hero-orb orb3"></div>
        <div className="hero-grid"></div>
      </div>

      {/* Floating tech badges */}
      {floatingTechs.map((tech, i) => (
        <div
          key={i}
          className="floating-badge"
          style={{ left: tech.x, top: tech.y, animationDelay: tech.delay }}
        >
          <span>{tech.icon}</span>
          <span>{tech.label}</span>
        </div>
      ))}

      <div className="container hero-container">
        {/* Left Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            <span>Full-Service IT Solutions Company</span>
          </div>

          <h1 className="hero-title">
            We Build<br />
            <span className="hero-gradient">Digital Solutions</span><br />
            That <span className="hero-highlight">Scale</span>
          </h1>

          <p className="hero-desc">
            DSA Soft Tech Solutions delivers world-class web development, mobile apps,
            cloud infrastructure, and creative design — empowering businesses to thrive
            in the digital era.
          </p>

          <div className="hero-actions">
            <button className="btn-primary hero-btn" onClick={() => scrollTo('services')}>
              <span>Explore Services</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
            <button className="btn-outline hero-btn" onClick={() => scrollTo('contact')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span>Talk to Us</span>
            </button>
          </div>

          {/* Stats */}
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">{count1}+</span>
              <span className="stat-label">Projects Done</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-num">{count2}%</span>
              <span className="stat-label">Client Satisfaction</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-num">{count3}★</span>
              <span className="stat-label">Team Members</span>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="hero-visual">
          <div className="hero-card-main glass-card">
            <div className="hc-header">
              <div className="hc-dot red"></div>
              <div className="hc-dot yellow"></div>
              <div className="hc-dot green"></div>
              <span className="hc-title">DSA Solutions</span>
            </div>
            <div className="hc-body">
              <div className="code-line">
                <span className="code-keyword">const</span>
                <span className="code-var"> company</span>
                <span className="code-op"> = </span>
                <span className="code-str">"DSA Soft Tech"</span>
              </div>
              <div className="code-line indent">
                <span className="code-keyword">services</span>
                <span className="code-op">: [</span>
              </div>
              {['Laravel', 'WordPress', 'React', 'Flutter', 'AWS'].map((s, i) => (
                <div className="code-line indent2" key={i}>
                  <span className="code-str">"{s}"</span>
                  {i < 4 && <span className="code-op">,</span>}
                </div>
              ))}
              <div className="code-line indent"><span className="code-op">]</span></div>
              <div className="code-line mt">
                <span className="code-keyword">team</span>
                <span className="code-op">: </span>
                <span className="code-num">5</span>
                <span className="code-op"> experts</span>
              </div>
            </div>
            <div className="hc-status">
              <div className="status-pulse"></div>
              <span>Available for Projects</span>
            </div>
          </div>

          <div className="hero-card-mini glass-card mini1">
            <div className="mini-icon">🚀</div>
            <div className="mini-text">
              <strong>Fast Delivery</strong>
              <span>On-time, every time</span>
            </div>
          </div>

          <div className="hero-card-mini glass-card mini2">
            <div className="mini-icon">🏆</div>
            <div className="mini-text">
              <strong>Top Quality</strong>
              <span>Industry standards</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator" onClick={() => scrollTo('services')}>
        <div className="scroll-mouse">
          <div className="scroll-dot"></div>
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
};

export default Hero;
