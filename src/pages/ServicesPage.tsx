import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Search, Code, Zap, ShieldCheck, 
  ArrowRight, Check, Sparkles,
  BarChart, Globe, Cpu
} from 'lucide-react';
import { useSEO } from '../utils/seo';
import './ServicesPage.css';

export const ServicesPage: React.FC = () => {
  useSEO({
    title: 'Our Process | How We Remodel & Maintain Your Site',
    description: 'Learn about our 4-step process for transforming your business website into a high-performance growth engine.',
  });

  const steps = [
    {
      number: '01',
      icon: <Search />,
      title: 'Deep Audit & Analysis',
      desc: 'We start by deep-diving into your current site. We analyze performance, SEO, mobile responsiveness, and conversion bottlenecks to create a data-driven remodel plan.',
      tags: ['Performance Profile', 'SEO Audit', 'UX Review', 'Security Scan']
    },
    {
      number: '02',
      icon: <Code />,
      title: 'Premium Remodeling',
      desc: 'Our experts refactor your code and redesign your UI from scratch. We focus on lightweight, modern architectures that load instantly and look stunning on every device.',
      tags: ['Custom Components', 'Speed Optimization', 'Mobile-First Design', 'Accessibility']
    },
    {
      number: '03',
      icon: <Zap />,
      title: 'Elite Deployment',
      desc: 'We move your site to our enterprise-grade edge hosting network. This ensures global speed, 99.9% uptime, and bulletproof reliability for your business.',
      tags: ['Global CDN', 'SSL Security', 'Database Migration', 'Zero-Downtime Launch']
    },
    {
      number: '04',
      icon: <ShieldCheck />,
      title: 'Proactive Maintenance',
      desc: 'The remodel is just the beginning. Our $990/year plan includes continuous updates, security patches, and weekly performance tuning to keep you ahead of the competition.',
      tags: ['Unlimited Support', 'Daily Backups', 'Security Guard', 'Growth Reports']
    }
  ];

  return (
    <div className="services-container">
      {/* ── Hero Section ────────────────────────────────────────── */}
      <section className="services-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mx-auto">
              <Sparkles className="w-4 h-4 mr-2" />
              The SiteBroker Journey
            </div>
            <h1 className="hero-title text-white">From Technical Stress to <br /><span className="text-gradient-emerald">High-Performance Growth</span></h1>
            <p className="hero-desc mx-auto">
              We've refined our process over hundreds of projects. Here's how we 
              transform your website into your most powerful business asset.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Process Steps Section ──────────────────────────────── */}
      <section className="section-home pb-0" style={{ backgroundColor: 'var(--color-slate-950)' }}>
        <div className="container">
          <div className="process-grid">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.8 }}
                className="process-card"
              >
                <div className="process-number">{step.number}</div>
                <div className="process-icon-box">
                  {React.cloneElement(step.icon as React.ReactElement, { size: 24 })}
                </div>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-desc">{step.desc}</p>
                <div className="process-tags">
                  {step.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="process-tag">{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Feature Highlights Section ─────────────────────────── */}
      <section className="section-home" style={{ backgroundColor: 'var(--color-slate-950)' }}>
        <div className="container">
          <div className="feature-highlight">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-16" style={{ display: 'grid' }}>
              <div>
                <div className="section-label">Technical Excellence</div>
                <h2 className="section-title text-white">Built on a Foundation of <br />Elite Performance.</h2>
                <p className="text-slate-400 leading-relaxed">
                  Every remodeled site is built using industry-leading technologies 
                  and follows strict performance and security protocols.
                </p>
              </div>
              <div className="flex flex-wrap gap-4" style={{ display: 'flex' }}>
                <Link to="/contact" className="btn-hero btn-hero-primary">
                  Get Your Free Audit <ArrowRight />
                </Link>
              </div>
            </div>

            <div className="feature-grid">
              {[
                { icon: <BarChart />, title: 'Real-Time Analytics', desc: 'Track every visitor interaction and conversion event in real-time.' },
                { icon: <Globe />, title: 'Edge Network', desc: 'Your site is served from 200+ locations globally for instant loading.' },
                { icon: <Cpu />, title: 'Next-Gen Backend', desc: 'Server-side rendering and static generating for ultimate SEO power.' }
              ].map((feature, idx) => (
                <div key={idx} className="feature-item">
                  <div className="feature-icon-sm">
                    {React.cloneElement(feature.icon as React.ReactElement, { size: 24 })}
                  </div>
                  <div className="feature-text-group">
                    <h4 className="text-white font-bold">{feature.title}</h4>
                    <p className="text-slate-400">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Ready to Start Section ──────────────────────────────── */}
      <section className="section-home text-center" style={{ backgroundColor: 'var(--color-slate-950)' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-16 max-w-4xl mx-auto border-emerald-500/10"
          >
            <h2 className="section-title text-white">Ready to Begin Your Remodel?</h2>
            <p className="hero-desc mx-auto mb-10">
              Join the growing list of businesses who have traded technical debt 
              for high-performance growth. We're ready when you are.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6" style={{ display: 'flex' }}>
              <Link to="/contact" className="btn-hero btn-hero-primary">
                Request Free Audit <ArrowRight />
              </Link>
              <Link to="/" className="btn-hero btn-hero-secondary">
                Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};