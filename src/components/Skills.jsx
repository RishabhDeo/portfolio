import React from 'react';
import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-label">02 // skills</div>
        <h2 className="section-title">Tech stack</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          {skills.map((group) => (
            <div key={group.category} style={{
              background: 'var(--bg-surface)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)', padding: '1.5rem',
              transition: 'border-color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-accent)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1rem' }}>
                <span style={{
                  fontSize: 18, width: 36, height: 36, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', background: 'rgba(0,212,170,0.08)',
                  borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-mono)',
                }}>
                  {group.icon}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
                  {group.category}
                </span>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {group.items.map(item => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--accent-teal)', fontSize: 10 }}>▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
