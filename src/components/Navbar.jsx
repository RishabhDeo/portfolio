import React, { useState, useEffect } from 'react';
import { profile } from '../data/portfolio';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = ['about', 'skills', 'projects', 'experience'];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(10,12,16,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid #2a2f3a' : '1px solid transparent',
      transition: 'all 0.3s ease',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <a href="#hero" style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--accent-teal)', textDecoration: 'none', fontWeight: 600 }}>
          <span style={{ color: 'var(--text-muted)' }}>~/</span>{profile.name.split(' ')[0].toLowerCase()}
        </a>
        <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
          {navLinks.map(link => (
            <li key={link}>
              <a href={`#${link}`} style={{
                fontFamily: 'var(--font-mono)', fontSize: 13,
                color: 'var(--text-secondary)', textDecoration: 'none',
              }}
                onMouseEnter={e => e.target.style.color = 'var(--accent-teal)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
