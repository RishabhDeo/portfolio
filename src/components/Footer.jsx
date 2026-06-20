import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)', padding: '3rem 0',
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
          <span style={{ color: 'var(--accent-teal)' }}>$</span> built with React ·{' '}
          <span style={{ color: 'var(--text-muted)' }}>{new Date().getFullYear()}</span>
        </div>
        <div style={{ display: 'flex', gap: '1.25rem' }}>
          {[
            { href: profile.github, icon: <Github size={16} />, label: 'GitHub' },
            { href: profile.linkedin, icon: <Linkedin size={16} />, label: 'LinkedIn' },
            { href: `mailto:${profile.email}`, icon: <Mail size={16} />, label: 'Email' },
          ].map(({ href, icon, label }) => (
            <a key={label} href={href} aria-label={label}
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-teal)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
