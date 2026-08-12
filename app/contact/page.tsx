'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '../../src/components/AnimatedSection';
import DotCanvas from '../../src/components/DotCanvas';

const services = [
  'Laravel Development','WordPress Development','WordPress VIP',
  'Cloud / AWS / GCP / DevOps','Android App Development','iOS App Development',
  'Flutter Development','React.js Development','UI/UX Design',
  'Graphic Design','Site Maintenance & Support','Other',
];

const contactInfo = [
  { icon: '📧', label: 'Email Us',       value: 'hello@dsasofttech.com', href: 'mailto:hello@dsasofttech.com' },
  { icon: '📞', label: 'Call Us',        value: '+91 98765 43210',        href: 'tel:+919876543210' },
  { icon: '📍', label: 'Location',       value: 'India · Serving Worldwide', href: null },
  { icon: '⏰', label: 'Working Hours',  value: 'Mon–Sat, 9AM–7PM IST',   href: null },
];

interface FormState { name: string; email: string; phone: string; service: string; message: string; }

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 1600);
  };

  return (
    <div className="page-wrapper">
      {/* Header with DotCanvas */}
      <div className="page-header" style={{ paddingTop: 80, position: 'relative', overflow: 'hidden' }}>
        <DotCanvas />
        <div className="orb" style={{ width: 500, height: 500, top: -200, right: -100, opacity: 0.3, background: 'radial-gradient(circle, rgba(108,99,255,0.4) 0%, transparent 70%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <AnimatedSection>
            <div className="section-tag" style={{ margin: '0 auto 20px' }}>📬 Contact Us</div>
            <h1 className="heading-lg" style={{ marginBottom: 16 }}>Let&apos;s Build Something <span className="gradient-text">Amazing Together</span></h1>
            <p style={{ color: '#A8B2D8', fontSize: '1.05rem', maxWidth: 600, margin: '0 auto', lineHeight: 1.75 }}>
              Have a project in mind? Drop us a message and we&apos;ll get back to you within 24 hours.
            </p>
          </AnimatedSection>
        </div>
      </div>

      <div className="section-body">
        <div className="container">
          <div className="contact-layout">
            {/* Left — Info */}
            <AnimatedSection direction="left">
              <h2 className="heading-md" style={{ marginBottom: 24, fontSize: '1.3rem' }}>Get In Touch</h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
                {contactInfo.map((info, i) => (
                  <motion.div key={i} whileHover={{ x: 4 }} className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px' }}>
                    <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{info.icon}</span>
                    <div>
                      <p style={{ fontSize: '0.65rem', fontWeight: 700, color: '#637197', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 4 }}>{info.label}</p>
                      {info.href ? (
                        <a href={info.href} style={{ fontSize: '0.88rem', color: '#8B84FF', fontWeight: 600, textDecoration: 'none', transition: 'color 0.3s' }}>{info.value}</a>
                      ) : (
                        <p style={{ fontSize: '0.88rem', color: 'white', fontWeight: 600 }}>{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social */}
              <div style={{ marginBottom: 32 }}>
                <p style={{ fontSize: '0.65rem', fontWeight: 700, color: '#637197', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 12 }}>Follow Us</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {['LinkedIn','Twitter','Instagram','GitHub'].map((s, i) => (
                    <motion.a key={i} href="#" whileHover={{ y: -3, scale: 1.05 }} style={{ fontSize: '0.78rem', fontWeight: 600, padding: '6px 16px', borderRadius: 9999, color: '#637197', background: 'rgba(108,99,255,0.08)', border: '1px solid rgba(108,99,255,0.2)', transition: 'color 0.3s', cursor: 'pointer', textDecoration: 'none' }}>{s}</motion.a>
                  ))}
                </div>
              </div>

              {/* Available badge */}
              <motion.div
                animate={{ borderColor: ['rgba(0,255,148,0.15)','rgba(0,255,148,0.55)','rgba(0,255,148,0.15)'] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', borderRadius: 14, background: 'rgba(0,255,148,0.06)', border: '1px solid rgba(0,255,148,0.2)' }}
              >
                <motion.div animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ width: 10, height: 10, borderRadius: '50%', background: '#00FF94', flexShrink: 0, boxShadow: '0 0 8px #00FF94' }} />
                <div>
                  <p style={{ color: '#00FF94', fontSize: '0.82rem', fontWeight: 700, marginBottom: 2 }}>Currently Available</p>
                  <p style={{ color: '#637197', fontSize: '0.72rem' }}>Accepting new projects for 2025</p>
                </div>
              </motion.div>
            </AnimatedSection>

            {/* Right — Form */}
            <AnimatedSection direction="right">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card" style={{ padding: '80px 48px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
                    <motion.div animate={{ rotate: [0,12,-12,0], scale: [1,1.2,1] }} transition={{ duration: 0.5, repeat: 2 }} style={{ fontSize: '4rem' }}>🎉</motion.div>
                    <h3 className="heading-md">Message Sent!</h3>
                    <p style={{ color: '#A8B2D8', fontSize: '0.9rem', maxWidth: 300 }}>Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
                    <motion.button whileHover={{ scale: 1.04 }} onClick={() => { setSubmitted(false); setForm({ name:'',email:'',phone:'',service:'',message:'' }); }} className="btn-outline">Send Another</motion.button>
                  </motion.div>
                ) : (
                  <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleSubmit} className="glass-card" style={{ padding: '40px 36px' }}>
                    <h3 className="heading-md" style={{ marginBottom: 32, fontSize: '1.2rem' }}>Send Us a Message</h3>

                    <div className="grid-2" style={{ marginBottom: 20 }}>
                      {[{ id:'name', label:'Your Name *', type:'text', placeholder:'John Doe' }, { id:'email', label:'Email Address *', type:'email', placeholder:'john@company.com' }].map(f => (
                        <div key={f.id}>
                          <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, color: '#637197', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 8 }}>{f.label}</label>
                          <input type={f.type} name={f.id} value={form[f.id as keyof FormState]} onChange={handleChange} placeholder={f.placeholder} required className="form-input" />
                        </div>
                      ))}
                    </div>

                    <div className="grid-2" style={{ marginBottom: 20 }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, color: '#637197', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 8 }}>Phone Number</label>
                        <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" className="form-input" />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, color: '#637197', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 8 }}>Service Required *</label>
                        <select name="service" value={form.service} onChange={handleChange} required className="form-input" style={{ color: form.service ? 'white' : '#637197' }}>
                          <option value="">Select a service...</option>
                          {services.map((s, i) => <option key={i} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>

                    <div style={{ marginBottom: 28 }}>
                      <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, color: '#637197', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 8 }}>Project Details *</label>
                      <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Tell us about your project — scope, timeline, budget, and specific requirements..." className="form-input" style={{ resize: 'none' }} />
                    </div>

                    <motion.button type="submit" disabled={submitting} whileHover={!submitting ? { scale: 1.02, y: -2 } : {}} whileTap={{ scale: 0.98 }} className="btn-primary" style={{ width: '100%', padding: '16px', fontSize: '1rem' }}>
                      {submitting ? (
                        <>
                          <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} style={{ width: 20, height: 20, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }} />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </div>
  );
}
