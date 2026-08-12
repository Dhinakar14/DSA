import React, { useRef, useState, useEffect } from 'react';
import './Technologies.css';

const techCategories = [
  {
    name: 'Frontend',
    color: '#61DAFB',
    techs: [
      { name: 'React.js', icon: '⚛️', level: 95 },
      { name: 'Next.js', icon: '▲', level: 88 },
      { name: 'HTML5/CSS3', icon: '🎨', level: 98 },
      { name: 'JavaScript', icon: '🟡', level: 95 },
    ],
  },
  {
    name: 'Backend',
    color: '#FF6B6B',
    techs: [
      { name: 'Laravel', icon: '🛡️', level: 98 },
      { name: 'PHP', icon: '🐘', level: 96 },
      { name: 'Node.js', icon: '💚', level: 82 },
      { name: 'MySQL', icon: '🗄️', level: 90 },
    ],
  },
  {
    name: 'CMS',
    color: '#6C63FF',
    techs: [
      { name: 'WordPress', icon: '🌐', level: 97 },
      { name: 'WooCommerce', icon: '🛒', level: 92 },
      { name: 'WordPress VIP', icon: '⚡', level: 85 },
      { name: 'Elementor', icon: '🔧', level: 90 },
    ],
  },
  {
    name: 'Mobile',
    color: '#00FF94',
    techs: [
      { name: 'Flutter', icon: '📱', level: 90 },
      { name: 'Android', icon: '🤖', level: 95 },
      { name: 'iOS', icon: '🍎', level: 85 },
      { name: 'Dart', icon: '🎯', level: 88 },
    ],
  },
  {
    name: 'Cloud & DevOps',
    color: '#FF9F43',
    techs: [
      { name: 'AWS', icon: '☁️', level: 88 },
      { name: 'GCP', icon: '🌥️', level: 82 },
      { name: 'Docker', icon: '🐋', level: 85 },
      { name: 'CI/CD', icon: '🔄', level: 80 },
    ],
  },
  {
    name: 'Design',
    color: '#F953C6',
    techs: [
      { name: 'Figma', icon: '🎭', level: 92 },
      { name: 'Graphic Design', icon: '🖌️', level: 88 },
      { name: 'UI/UX', icon: '✨', level: 90 },
      { name: 'Branding', icon: '💎', level: 85 },
    ],
  },
];

const Technologies = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const activeCategory = techCategories[active];

  return (
    <section className="section tech-section" id="technologies" ref={ref}>
      <div className="container">
        <div className={`tech-head ${visible ? 'visible' : ''}`}>
          <div className="section-tag">💻 Technologies</div>
          <h2 className="section-title">
            Powered by the <span>Best Tech Stack</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            We master the full spectrum of modern technologies to build solutions that are fast, 
            scalable, and future-proof.
          </p>
        </div>

        <div className={`tech-tabs ${visible ? 'visible' : ''}`}>
          {techCategories.map((cat, i) => (
            <button
              key={i}
              className={`tech-tab ${active === i ? 'active' : ''}`}
              onClick={() => setActive(i)}
              style={{ '--tab-color': cat.color }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className={`tech-panel ${visible ? 'visible' : ''}`} key={active}>
          <div className="tech-panel-header">
            <h3 style={{ color: activeCategory.color }}>{activeCategory.name}</h3>
            <span className="tech-count">{activeCategory.techs.length} Technologies</span>
          </div>
          <div className="tech-grid">
            {activeCategory.techs.map((tech, i) => (
              <div key={i} className="tech-item glass-card" style={{ '--delay': `${i * 0.1}s` }}>
                <div className="tech-icon">{tech.icon}</div>
                <div className="tech-info">
                  <span className="tech-name">{tech.name}</span>
                  <div className="tech-bar-wrap">
                    <div className="tech-bar">
                      <div
                        className="tech-bar-fill"
                        style={{
                          '--fill': `${tech.level}%`,
                          '--bar-color': activeCategory.color
                        }}
                      ></div>
                    </div>
                    <span className="tech-level">{tech.level}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technologies;
