import React, { useRef, useState, useEffect } from 'react';
import './Team.css';

const teamMembers = [
  {
    name: 'Sivaram',
    role: 'Co-Founder & Lead Developer',
    bio: 'Full-stack wizard with deep expertise in web architecture. Drives technical strategy and leads the core development team.',
    skills: ['React', 'Laravel', 'Node.js', 'MySQL'],
    emoji: '👨‍💻',
    gradient: 'linear-gradient(135deg, #6C63FF, #00D4FF)',
    initials: 'SI',
    social: { github: '#', linkedin: '#' },
  },
  {
    name: 'Dhinakar',
    role: 'Co-Founder & Full Stack Developer',
    bio: 'Passionate full-stack developer with expertise in crafting scalable web apps and pixel-perfect UIs that users love.',
    skills: ['React', 'Laravel', 'WordPress', 'UI/UX'],
    emoji: '🚀',
    gradient: 'linear-gradient(135deg, #00D4FF, #00FF94)',
    initials: 'DH',
    social: { github: '#', linkedin: '#' },
  },
  {
    name: 'Ashwin',
    role: 'Frontend Developer & UI Designer',
    bio: 'Creative technologist who bridges design and development. Specializes in stunning interfaces and smooth user experiences.',
    skills: ['React', 'Figma', 'CSS', 'Animation'],
    emoji: '🎨',
    gradient: 'linear-gradient(135deg, #F953C6, #6C63FF)',
    initials: 'AS',
    social: { github: '#', linkedin: '#' },
  },
  {
    name: 'Android & Full Stack Expert',
    role: 'Senior Developer · 7 Years Experience',
    bio: 'Senior Android and full-stack developer with 7 years of industry expertise. Delivers native Android apps and robust backend systems.',
    skills: ['Android', 'Java', 'Kotlin', 'Node.js', 'APIs'],
    emoji: '📱',
    gradient: 'linear-gradient(135deg, #00FF94, #FFD700)',
    initials: 'AE',
    social: { github: '#', linkedin: '#' },
  },
  {
    name: 'Laravel Senior Expert',
    role: 'Senior Laravel Developer · 10+ Years',
    bio: 'Our most experienced backend engineer with 10+ years of PHP & Laravel mastery. Architected dozens of complex enterprise applications.',
    skills: ['Laravel', 'PHP', 'MySQL', 'API', 'AWS'],
    emoji: '🛡️',
    gradient: 'linear-gradient(135deg, #FF6B6B, #FF9F43)',
    initials: 'LS',
    social: { github: '#', linkedin: '#' },
  },
];

const TeamCard = ({ member, index, visible }) => {
  return (
    <div
      className={`team-card glass-card ${visible ? 'visible' : ''}`}
      style={{ '--delay': `${index * 0.1}s` }}
    >
      <div className="tc-avatar" style={{ background: member.gradient }}>
        <span className="tc-initials">{member.initials}</span>
        <span className="tc-emoji">{member.emoji}</span>
      </div>

      <div className="tc-body">
        <h3 className="tc-name">{member.name}</h3>
        <p className="tc-role">{member.role}</p>
        <p className="tc-bio">{member.bio}</p>

        <div className="tc-skills">
          {member.skills.map((s, i) => (
            <span key={i} className="tc-skill">{s}</span>
          ))}
        </div>

        <div className="tc-social">
          <a href={member.social.github} className="social-btn" aria-label="GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
          <a href={member.social.linkedin} className="social-btn" aria-label="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </div>
      </div>

      <div className="tc-glow" style={{ background: member.gradient, opacity: 0.05 }}></div>
    </div>
  );
};

const Team = () => {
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
    <section className="section team-section" id="team" ref={ref}>
      <div className="container">
        <div className={`team-head ${visible ? 'visible' : ''}`}>
          <div className="section-tag">👥 Our Team</div>
          <h2 className="section-title">
            Meet the <span>Experts Behind</span><br />DSA Soft Tech
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A dedicated team of 5 passionate professionals with decades of combined experience,
            committed to delivering exceptional results for every client.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member, i) => (
            <TeamCard key={i} member={member} index={i} visible={visible} />
          ))}
        </div>

        <div className={`team-cta ${visible ? 'visible' : ''}`}>
          <div className="team-cta-content glass-card">
            <div className="team-cta-text">
              <h3>Want to work with our team?</h3>
              <p>We're always open to exciting new projects and collaborations.</p>
            </div>
            <button
              className="btn-primary"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span>Start a Project</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
