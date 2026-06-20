import React, { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio';

function TypingText({ text, delay = 0 }) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 45);
    return () => clearInterval(interval);
  }, [started, text]);

  return <span>{displayed}<span style={{ animation: 'blink 1s step-end infinite', opacity: displayed.length < text.length ? 1 : 0 }}>_</span></span>;
}

export default function Hero() {
  return (
    <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 64, paddingBottom: '4rem' }}>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
      <div className="container">

        {/* Terminal prompt line */}
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', marginBottom: '1.5rem', animation: 'fadeUp 0.6s ease forwards' }}>
          <span style={{ color: 'var(--accent-teal)' }}>➜</span>
          <span style={{ color: 'var(--accent-blue)', marginLeft: 8 }}>~</span>
          <span style={{ marginLeft: 8 }}>whoami</span>
        </div>

        {/* Name */}
        <h1 style={{
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          fontWeight: 700,
          lineHeight: 1.1,
          marginBottom: '1rem',
          animation: 'fadeUp 0.6s ease 0.1s both',
        }}>
          <TypingText text={profile.name} delay={200} />
        </h1>

        {/* Title */}
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
          color: 'var(--accent-teal)', marginBottom: '1.5rem',
          animation: 'fadeUp 0.6s ease 0.2s both',
        }}>
          <span style={{ color: 'var(--text-muted)' }}>// </span>{profile.title}
        </div>

        {/* Tagline */}
        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.15rem)', color: 'var(--text-secondary)',
          maxWidth: 540, marginBottom: '2rem',
          animation: 'fadeUp 0.6s ease 0.3s both',
        }}>
          {profile.tagline}
        </p>

        {/* Location */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)',
          marginBottom: '2.5rem', animation: 'fadeUp 0.6s ease 0.35s both',
        }}>
          <MapPin size={13} />
          {profile.location}
        </div>

        {/* CTA buttons */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', animation: 'fadeUp 0.6s ease 0.4s both' }}>
          <a href="#projects" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '10px 24px', borderRadius: 'var(--radius-sm)',
            background: 'var(--accent-teal)', color: '#0a0c10',
            fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600,
            textDecoration: 'none', transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            view projects
          </a>
          <a href={`mailto:${profile.email}`} style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '10px 24px', borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-accent)', color: 'var(--text-primary)',
            fontFamily: 'var(--font-mono)', fontSize: 13,
            textDecoration: 'none', transition: 'border-color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent-teal)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-accent)'}
          >
            get in touch
          </a>
        </div>

        {/* Social icons */}
        <div style={{ display: 'flex', gap: '1.25rem', marginTop: '2.5rem', animation: 'fadeUp 0.6s ease 0.5s both' }}>
          {[
            { href: profile.github, icon: <Github size={18} />, label: 'GitHub' },
            { href: profile.linkedin, icon: <Linkedin size={18} />, label: 'LinkedIn' },
            { href: `mailto:${profile.email}`, icon: <Mail size={18} />, label: 'Email' },
          ].map(({ href, icon, label }) => (
            <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-teal)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
