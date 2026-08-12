'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const services = [
  'Laravel Development', 'WordPress Development', 'WordPress VIP',
  'Cloud & DevOps', 'Mobile Apps (Flutter/Android/iOS)',
  'React.js Development', 'UI/UX Design', 'Graphic Design', 'Site Maintenance',
];

const navLinks = [
  { href: '/', label: 'Home' }, { href: '/services', label: 'Services' },
  { href: '/about', label: 'About Us' }, { href: '/technologies', label: 'Technologies' },
  { href: '/team', label: 'Our Team' }, { href: '/contact', label: 'Contact' },
];

const Footer = () => {
  return (
    <footer className="border-t" style={{ background: '#0A0E21', borderColor: 'rgba(108,99,255,0.15)' }}>
      {/* Top */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-5 no-underline">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-[0.65rem] font-black text-white font-display tracking-wide flex-shrink-0"
                style={{ background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', boxShadow: '0 4px 20px rgba(108,99,255,0.4)' }}
              >
                DSA
              </div>
              <div>
                <p className="font-display font-bold text-white text-sm leading-tight">DSA Soft Tech</p>
                <p className="text-[0.6rem] font-semibold tracking-widest uppercase text-primary-light">Solutions</p>
              </div>
            </Link>
            <p className="text-gray-500 text-sm leading-loose mb-5">
              A full-service IT company specializing in web development, mobile apps, cloud infrastructure, 
              and creative design. Building digital excellence.
            </p>
            <motion.div
              animate={{ borderColor: ['rgba(0,255,148,0.15)', 'rgba(0,255,148,0.5)', 'rgba(0,255,148,0.15)'] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[#00FF94] text-xs font-semibold"
              style={{ background: 'rgba(0,255,148,0.06)', border: '1px solid rgba(0,255,148,0.2)' }}
            >
              <motion.div
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-[#00FF94]"
                style={{ boxShadow: '0 0 6px #00FF94' }}
              />
              Available for Projects
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-[2px] mb-5 pb-3"
              style={{ borderBottom: '1px solid rgba(108,99,255,0.15)' }}>Quick Links</h4>
            <ul className="space-y-1">
              {navLinks.map((l, i) => (
                <li key={i}>
                  <motion.div whileHover={{ x: 4 }}>
                    <Link href={l.href}
                      className="flex items-center gap-2 text-gray-500 hover:text-primary-light text-sm py-1.5 transition-colors no-underline group">
                      <svg className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
                      {l.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-[2px] mb-5 pb-3"
              style={{ borderBottom: '1px solid rgba(108,99,255,0.15)' }}>Services</h4>
            <ul className="space-y-1">
              {services.map((s, i) => (
                <li key={i}>
                  <motion.div whileHover={{ x: 4 }}>
                    <Link href="/services"
                      className="flex items-center gap-2 text-gray-500 hover:text-primary-light text-sm py-1.5 transition-colors no-underline group">
                      <svg className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
                      {s}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-[2px] mb-5 pb-3"
              style={{ borderBottom: '1px solid rgba(108,99,255,0.15)' }}>Contact</h4>
            <div className="space-y-4 mb-6">
              {[
                { icon: '📧', text: 'hello@dsasofttech.com', href: 'mailto:hello@dsasofttech.com' },
                { icon: '📞', text: '+91 98765 43210', href: 'tel:+919876543210' },
                { icon: '📍', text: 'India · Worldwide', href: null },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-lg flex-shrink-0">{c.icon}</span>
                  {c.href ? (
                    <a href={c.href} className="text-gray-500 hover:text-primary-light text-sm transition-colors no-underline">{c.text}</a>
                  ) : (
                    <span className="text-gray-500 text-sm">{c.text}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-2">
              {['Li', 'Tw', 'In', 'Gh'].map((s, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:text-primary-light text-xs font-bold transition-colors no-underline"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  {s}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t" style={{ borderColor: 'rgba(108,99,255,0.1)' }}>
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 flex-wrap">
          <p className="text-gray-600 text-xs">© {new Date().getFullYear()} DSA Soft Tech Solutions. All rights reserved.</p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((l, i) => (
              <a key={i} href="#" className="text-gray-600 hover:text-primary-light text-xs transition-colors no-underline">{l}</a>
            ))}
          </div>
          <p className="text-gray-600 text-xs">
            Made with{' '}
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
              className="inline-block"
            >❤️</motion.span>
            {' '}by DSA Team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
