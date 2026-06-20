import React from 'react';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <div className="section-label">04 // experience</div>
        <h2 className="section-title">Where I've worked</h2>

        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: 0, top: 8, bottom: 8,
            width: 1, background: 'var(--border)',
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {experience.map((job, idx) => (
              <div key={idx} style={{ position: 'relative' }}>
                {/* Timeline dot */}
                <div style={{
                  position: 'absolute', left: -32, top: 6,
                  width: 9, height: 9, borderRadius: '50%',
                  background: idx === 0 ? 'var(--accent-teal)' : 'var(--border-accent)',
                  border: `2px solid ${idx === 0 ? 'var(--accent-teal)' : 'var(--border-accent)'}`,
                  boxShadow: idx === 0 ? '0 0 8px rgba(0,212,170,0.4)' : 'none',
                }} />

                <div style={{ marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{job.role}</h3>
                    <span style={{ color: 'var(--accent-teal)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                      @ {job.company}
                    </span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                    {job.period}
                  </div>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, marginTop: '1rem' }}>
                  {job.bullets.map((bullet, i) => (
                    <li key={i} style={{ display: 'flex', gap: 10, fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <span style={{ color: 'var(--accent-teal)', marginTop: 2, flexShrink: 0, fontSize: 10 }}>▸</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
