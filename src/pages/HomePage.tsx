import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, ShieldCheck, Zap, BarChart3, 
  Smartphone, Layout, Lock, Sparkles,
  TrendingUp, Globe, Clock
} from 'lucide-react';
import { useSEO } from '../utils/seo';
import './HomePage.css';

export const HomePage: React.FC = () => {
  useSEO({
    title: 'Expert Website Remodeling & Maintenance for Businesses',
    description: 'We transform outdated websites into high-performance sales machines. Proactive maintenance and hosting for one simple yearly fee.',
  });

  const servicePillars = [
    {
      icon: <Layout className="w-8 h-8" />,
      title: 'Complete Remodeling',
      desc: 'We overhaul your entire UI/UX to modern standards, ensuring your brand looks premium and converts better.'
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: 'Proactive Maintenance',
      desc: 'Never worry about updates or security again. We handle everything behind the scenes, 24/7.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Performance Boost',
      desc: 'We optimize every byte of your code. Faster load times mean higher rankings and happier customers.'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Growth Strategy',
      desc: 'Weekly analytics reporting and conversion optimization to ensure your site is a growth engine.'
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'Mobile Perfection',
      desc: 'Stunning experiences across all devices. We build for the mobile-first world of today.'
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: 'Enterprise Security',
      desc: 'Bulletproof hosting and security protocols to keep your business data safe and secure.'
    }
  ];

  return (
    <div className="home-container">
      {/* ── Hero Section ────────────────────────────────────────── */}
      <section className="home-hero">
        <div className="home-hero-bg">
          <div className="hero-glow" />
          <div className="hero-glow-2" />
        </div>
        
        <div className="container relative z-10">
          <div className="home-hero-content">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="section-label mx-auto"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Website Remodeling Specialist
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="hero-title"
            >
              Your Website, <br />
              <span className="text-gradient-emerald">Remodeled & Maintained</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="hero-desc"
            >
              We transform outdated business websites into high-performance assets. 
              Get an expert remodel and elite maintenance for one simple, low yearly fee.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="hero-actions"
            >
              <Link to="/contact" className="btn-hero btn-hero-primary">
                Get Free Audit <ArrowRight />
              </Link>
              <Link to="/services" className="btn-hero btn-hero-secondary">
                View Our Process
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats Section ────────────────────────────────────────── */}
      <section className="container">
        <div className="stats-bar">
          <div className="stat-item">
            <div className="stat-value">99<span className="text-emerald-500">%</span></div>
            <div className="stat-label">Performance Score</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">24<span className="text-emerald-500">h</span></div>
            <div className="stat-label">Audit Turnaround</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">250<span className="text-emerald-500">+</span></div>
            <div className="stat-label">Sites Maintained</div>
          </div>
        </div>
      </section>

      {/* ── Service Pillars Section ─────────────────────────────── */}
      <section className="section-home">
        <div className="container">
          <div className="section-title-group">
            <div className="section-label">Our Expertise</div>
            <h2 className="section-title">Built for Performance. <br />Maintained for Growth.</h2>
            <p className="text-slate-400">
              We don't just build websites; we build business engines. Every SiteBroker 
              remodel is engineered for speed, security, and maximum conversion.
            </p>
          </div>

          <div className="pillars-grid">
            {servicePillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="pillar-card"
              >
                <div className="pillar-icon-box">
                  {pillar.icon}
                </div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Section ────────────────────────────────────── */}
      <section className="section-home bg-slate-900/50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="section-label">The Maintenance Model</div>
              <h2 className="section-title">Why $990 Per Year?</h2>
              <p className="hero-desc" style={{ textAlign: 'left', marginLeft: 0 }}>
                Modern websites shouldn't be a puzzle. We've simplified the entire 
                lifecycle into a single, predictable yearly investment.
              </p>
              
              <ul className="space-y-6 mt-8">
                {[
                  { icon: <TrendingUp className="text-emerald-500" />, text: 'Weekly performance audits and optimizations' },
                  { icon: <Globe className="text-emerald-500" />, text: 'Enterprise-grade hosting and CDN included' },
                  { icon: <Clock className="text-emerald-500" />, text: 'Unlimited priority technical support' },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-slate-300 font-medium">
                    <div className="w-10 h-10 bg-emerald-500/10 rounded-full flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    {item.text}
                  </li>
                ))}
              </ul>
              
              <Link to="/contact" className="btn-hero btn-hero-primary mt-12 w-fit">
                Request Your Audit <ArrowRight />
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass-panel p-12 relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-emerald-600 rounded-full" />
                  <div>
                    <div className="text-white font-bold">Standard Remodel Package</div>
                    <div className="text-emerald-400 text-sm font-bold uppercase tracking-widest">$990 / Annually</div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-4 bg-slate-800 rounded-full w-full opacity-50" />
                  ))}
                  <div className="h-4 bg-emerald-500/20 rounded-full w-2/3" />
                </div>
                
                <div className="mt-12 p-6 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                   <div className="text-emerald-400 font-bold mb-2">Proactive Guard Included</div>
                   <div className="text-slate-400 text-sm leading-relaxed">
                     Your site will be monitored 24/7 for security threats and performance drops.
                   </div>
                </div>
              </div>
              
              {/* Background decorative elements */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary-600/10 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Ready to Start Section ──────────────────────────────── */}
      <section className="section-home text-center">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="hero-title" style={{ fontSize: '3.5rem' }}>
              Trading Technical Stress for <span className="text-gradient-emerald">Infinite Growth</span>.
            </h2>
            <p className="hero-desc">
              Your business deserves a website that works as hard as you do. 
              Let's build your new high-performance home on the web.
            </p>
            <Link 
              to="/contact" 
              className="btn-hero btn-hero-primary mx-auto w-fit"
              style={{ fontSize: '1.25rem', padding: '1.5rem 3.5rem' }}
            >
              Start Free Audit Now <ArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};