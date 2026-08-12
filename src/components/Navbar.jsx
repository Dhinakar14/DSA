'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '/',             label: 'Home' },
  { href: '/services',     label: 'Services' },
  { href: '/about',        label: 'About' },
  { href: '/technologies', label: 'Technologies' },
  { href: '/team',         label: 'Team' },
  { href: '/contact',      label: 'Contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        padding: scrolled ? '12px 0' : '20px 0',
        transition: 'all 0.4s ease',
        background: scrolled ? 'rgba(5,7,20,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(108,99,255,0.15)' : 'none',
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.4)' : 'none',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
          <motion.div
            whileHover={{ scale: 1.08, rotate: -3 }}
            transition={{ type: 'spring', stiffness: 400 }}
            style={{
              width: 42, height: 42, borderRadius: 12,
              background: 'linear-gradient(135deg, #6C63FF, #00D4FF)',
              boxShadow: '0 4px 20px rgba(108,99,255,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.62rem', fontWeight: 900, color: 'white',
              fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '0.5px',
              flexShrink: 0,
            }}
          >
            DSA
          </motion.div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ fontFamily: 'Space Grotesk,sans-serif', fontWeight: 700, fontSize: '0.95rem', color: 'white' }}>DSA Soft Tech</span>
            <span style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#8B84FF' }}>Solutions</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 'auto' }} className="desktop-nav">
          {navLinks.map(link => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  position: 'relative',
                  padding: '8px 14px',
                  borderRadius: 9999,
                  fontSize: '0.88rem',
                  fontWeight: active ? 700 : 500,
                  color: active ? '#00D4FF' : '#9CA3AF',
                  background: active ? 'rgba(108,99,255,0.12)' : 'transparent',
                  border: active ? '1px solid rgba(0,212,255,0.25)' : '1px solid transparent',
                  textDecoration: 'none',
                  transition: 'all 0.3s',
                  whiteSpace: 'nowrap',
                  display: 'block',
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA Button */}
        <Link
          href="/contact"
          className="btn-primary"
          style={{ fontSize: '0.82rem', padding: '10px 20px', flexShrink: 0, marginLeft: 12 }}
        >
          <span>Get Quote</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
          </svg>
        </Link>

        {/* Hamburger — mobile only */}
        <button
          onClick={() => setMobileOpen(v => !v)}
          aria-label="Toggle menu"
          style={{
            display: 'none',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 5,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 8,
            marginLeft: 8,
            flexShrink: 0,
          }}
          className="hamburger-btn"
        >
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              animate={
                mobileOpen
                  ? i === 0 ? { rotate: 45, y: 7 }
                  : i === 1 ? { opacity: 0 }
                  : { rotate: -45, y: -7 }
                  : { rotate: 0, y: 0 }
              }
              style={{
                width: 22, height: 2, borderRadius: 1,
                background: 'white', display: 'block',
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'rgba(5,7,20,0.98)',
              borderBottom: '1px solid rgba(108,99,255,0.2)',
              backdropFilter: 'blur(20px)',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {navLinks.map(link => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    style={{
                      padding: '12px 16px',
                      borderRadius: 10,
                      fontSize: '0.98rem',
                      fontWeight: active ? 700 : 500,
                      color: active ? '#00D4FF' : '#9CA3AF',
                      background: active ? 'rgba(108,99,255,0.15)' : 'transparent',
                      textDecoration: 'none',
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <Link
                href="/contact"
                className="btn-primary"
                style={{ textAlign: 'center', marginTop: 8, justifyContent: 'center' }}
              >
                <span>Get Quote</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
