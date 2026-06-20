import React from 'react';
import { profile } from '../data/portfolio';

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="section-label">01 // about</div>
        <h2 className="section-title">Who I am</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              {profile.bio}
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              When I'm not wrangling clusters or writing Terraform, I'm digging into SRE practices, contributing to open source tooling, and writing about cloud architecture.
            </p>
          </div>

          {/* Terminal card */}
          <div style={{
            background: 'var(--bg-surface)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', overflow: 'hidden',
          }}>
            {/* Window bar */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 16px', background: 'var(--bg-raised)',
              borderBottom: '1px solid var(--border)',
            }}>
              {['#ff5f57','#febc2e','#28c840'].map(c => (
                <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />
              ))}
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginLeft: 8 }}>
                bash — profile.sh
              </span>
            </div>
            {/* Content */}
            <div style={{ padding: '1.25rem 1.5rem', fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 2 }}>
              {[
                { key: 'name', value: profile.name },
                { key: 'role', value: profile.title },
                { key: 'location', value: profile.location },
                { key: 'cloud', value: 'Azure (primary)' },
                { key: 'iac', value: 'Terraform + Bicep' },
                { key: 'k8s', value: 'AKS, Helm, ArgoCD' },
                { key: 'cicd', value: 'GitHub Actions, Jenkins' },
              ].map(({ key, value }) => (
                <div key={key} style={{ display: 'flex', gap: 12 }}>
                  <span style={{ color: 'var(--accent-teal)', minWidth: 100 }}>{key}</span>
                  <span style={{ color: 'var(--text-muted)' }}>=</span>
                  <span style={{ color: 'var(--text-primary)' }}>"{value}"</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
