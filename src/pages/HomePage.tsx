import React from 'react';
import { 
  motion, useInView, useMotionValue, 
  useTransform, animate, AnimatePresence 
} from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, ShieldCheck, Zap, BarChart3, 
  Smartphone, Layout, Lock, Sparkles,
  TrendingUp, Globe, Clock, CheckCircle2,
  Undo2, HelpCircle, ChevronRight, Star,
  Plus, Minus
} from 'lucide-react';
import { useSEO } from '../utils/seo';
import './HomePage.css';

const AnimatedCounter: React.FC<{ 
  value: number; 
  duration?: number; 
  delay?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}> = ({ value, duration = 2, delay = 0, suffix = '', prefix = '', decimals = 0 }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    return prefix + latest.toFixed(decimals) + suffix;
  });

  React.useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        animate(count, value, { duration: duration, ease: "easeOut" });
      }, delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [isInView, value, duration, delay, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const TechnicalAudit: React.FC<{ type: string }> = ({ type }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 10 }}
      className="tech-audit-box"
    >
      {type === 'speed' && (
        <div className="speed-meter-container">
          <svg viewBox="0 0 100 100" className="speed-svg">
            <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
            <motion.circle 
              cx="50" cy="50" r="40" fill="none" stroke="var(--color-primary-500)" strokeWidth="6"
              strokeDasharray="251.2"
              initial={{ strokeDashoffset: 251.2 }}
              animate={{ strokeDashoffset: 2.512 }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
            />
          </svg>
          <div className="speed-val-group">
            <div className="speed-val">99</div>
            <div className="speed-label">Performance</div>
          </div>
        </div>
      )}
      {type === 'security' && (
        <div className="security-status-box">
          <div className="security-radar">
            <motion.div 
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }} 
              transition={{ duration: 2, repeat: Infinity }}
              className="radar-pulse" 
            />
            <ShieldCheck className="w-10 h-10 text-emerald-500 relative z-10" />
          </div>
          <div className="security-details">
            <div className="sec-item"><span>SSL Encryption</span><CheckCircle2 className="w-4 h-4 text-emerald-500" /></div>
            <div className="sec-item"><span>WAF Protection</span><CheckCircle2 className="w-4 h-4 text-emerald-500" /></div>
            <div className="sec-item"><span>PCI Compliance</span><CheckCircle2 className="w-4 h-4 text-emerald-500" /></div>
          </div>
        </div>
      )}
      {type === 'seo' && (
        <div className="seo-preview-box">
          <div className="seo-header">Search Visibility</div>
          <div className="seo-bars">
            {[85, 92, 98].map((w, i) => (
              <div key={i} className="seo-bar-row">
                <div className="seo-bar-bg">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${w}%` }}
                    transition={{ duration: 1, delay: i * 0.2 }}
                    className="seo-bar-fill"
                  />
                </div>
                <span className="text-[10px] text-slate-500">{w}%</span>
              </div>
            ))}
          </div>
          <div className="text-[10px] font-mono text-emerald-500 mt-2">Core Web Vitals: PASS</div>
        </div>
      )}
    </motion.div>
  );
};

const GrowthDelta: React.FC<{ value: string; label: string }> = ({ value, label }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    className="growth-delta-v4"
  >
    <div className="delta-glow" />
    <div className="delta-val">{value}</div>
    <div className="delta-label">{label}</div>
  </motion.div>
);

const InfraArchitecture: React.FC<{ type: string }> = ({ type }) => {
  return (
    <div className="infra-arch-v4">
      <svg viewBox="0 0 400 200" className="arch-svg-v4">
        {/* Connection Lines with Pulsing Atoms */}
        <motion.path 
          d="M 50 100 L 150 100 M 250 100 L 350 100" 
          stroke="rgba(16, 185, 129, 0.2)" 
          strokeWidth="2" 
          fill="none" 
        />
        <motion.circle r="3" fill="var(--color-primary-500)">
          <animateMotion 
            path="M 50 100 L 150 100" 
            dur="2s" 
            repeatCount="indefinite" 
          />
        </motion.circle>
        
        {/* Nodes */}
        <rect x="150" y="70" width="100" height="60" rx="8" fill="rgba(16, 185, 129, 0.1)" stroke="var(--color-primary-500)" strokeWidth="1" />
        <text x="200" y="105" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
          {type === 'nexus' ? 'EDGE CLUSTER' : type === 'urban' ? 'GLOBAL CDN' : 'ENCRYPTED PIPE'}
        </text>
        
        {/* Floating Icons (Simplified) */}
        <Globe className="w-4 h-4 text-emerald-500" x="20" y="90" />
        <Zap className="w-4 h-4 text-emerald-500" x="360" y="90" />
      </svg>
    </div>
  );
};

const GlobalEdgeStatus: React.FC = () => {
  const [latencies, setLatencies] = React.useState({ nyc: 12, ldn: 18, tyo: 45 });
  
  React.useEffect(() => {
    const interval = setInterval(() => {
      setLatencies({
        nyc: 10 + Math.random() * 5,
        ldn: 15 + Math.random() * 8,
        tyo: 40 + Math.random() * 15
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="edge-status-v4">
      <div className="status-header-v4">
        <Globe className="w-4 h-4 text-emerald-500" />
        <span>Global Edge Network Status</span>
      </div>
      <div className="status-grid-v4">
        {[
          { city: "New York", code: "NYC-01", lat: latencies.nyc },
          { city: "London", code: "LDN-04", lat: latencies.ldn },
          { city: "Tokyo", code: "TYO-02", lat: latencies.tyo }
        ].map((node, i) => (
          <div key={i} className="node-v4">
            <div className="node-info-v4">
              <span className="node-city-v4">{node.city}</span>
              <span className="node-code-v4">{node.code}</span>
            </div>
            <div className="node-lat-v4">
              <div className="lat-bar-v4" style={{ width: `${node.lat}%` }} />
              <span>{node.lat.toFixed(1)}ms</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const SecurityRadar: React.FC = () => {
  const [angle, setAngle] = React.useState(0);
  
  React.useEffect(() => {
    const interval = setInterval(() => {
      setAngle(prev => (prev + 2) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="security-radar-v3">
      <svg viewBox="0 0 200 200" className="radar-svg">
        <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" />
        <circle cx="100" cy="100" r="50" fill="none" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" />
        <line x1="100" y1="20" x2="100" y2="180" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" />
        <line x1="20" y1="100" x2="180" y2="100" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" />
        <motion.path 
          d="M 100 100 L 100 20 A 80 80 0 0 1 180 100 Z"
          fill="url(#radarGradient)"
          style={{ rotate: angle, originX: '100px', originY: '100px' }}
        />
        <defs>
          <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-primary-500)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--color-primary-500)" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="radar-status-v3">
        <div className="status-dot-v3 pulse" />
        <span>Live Threat Scan: <strong>Active</strong></span>
      </div>
    </div>
  );
};

const InfrastructureLog: React.FC = () => {
  const [logs, setLogs] = React.useState<string[]>([
    "Initializing Edge Partitioning...",
    "Global CDN Propagation: OK",
    "WAF Shield established on Node-04",
    "DDoS Guard v4 synchronized"
  ]);

  React.useEffect(() => {
    const events = [
      "Cache hit at Tokyo Edge (8.2ms)",
      "SSL Renewal verified via Let's Encrypt",
      "Automatic code-split optimization complete",
      "Hydration error prevention guard: PASS",
      "Database query optimized at Region US-East",
      "Zero-downtime deployment pool updated"
    ];
    const interval = setInterval(() => {
      setLogs(prev => [events[Math.floor(Math.random() * events.length)], ...prev.slice(0, 4)]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="infra-log-box">
      <div className="log-header">System Event Traffic</div>
      <div className="log-entries">
        {logs.map((log, i) => (
          <motion.div 
            key={log + i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="log-entry"
          >
            <span className="log-timestamp">{new Date().toLocaleTimeString([], { hour12: false })}</span>
            <span className="log-text">{log}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const LighthouseMetric: React.FC<{ label: string; value: number }> = ({ label, value }) => (
  <div className="lighthouse-metric">
    <div className="metric-circle-bg">
      <svg viewBox="0 0 36 36" className="metric-svg">
        <path className="metric-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
        <motion.path 
          className="metric-fill"
          initial={{ strokeDasharray: "0, 100" }}
          whileInView={{ strokeDasharray: `${value}, 100` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
      </svg>
      <div className="metric-value">{value}</div>
    </div>
    <div className="metric-label">{label}</div>
  </div>
);

const TestimonialCard: React.FC<{ 
  name: string; 
  role: string; 
  company: string;
  content: string;
  rating: number;
  index: number;
  highlight?: boolean;
}> = ({ name, role, company, content, rating, index, highlight }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`testimonial-card-v4 ${highlight ? 'highlight-card-v4' : ''}`}
    >
      <div className="flex justify-between items-start mb-6">
        <div className="testimonial-stars-v4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-3 h-3 ${i < rating ? 'fill-emerald-500 text-emerald-500' : 'text-slate-600'}`} />
          ))}
        </div>
        {highlight && <div className="verified-badge-v4"><CheckCircle2 className="w-3 h-3" /> Verified Growth Proof</div>}
      </div>
      <p className="testimonial-content-v4">"{content}"</p>
      <div className="testimonial-footer-v4">
        <div className="author-avatar-v4" />
        <div className="author-info-v4">
          <div className="author-name-v4">{name}</div>
          <div className="author-meta-v4">{role} <span className="text-emerald-500">@ {company}</span></div>
        </div>
      </div>
    </motion.div>
  );
};

const FAQItem: React.FC<{ 
  question: string; 
  answer: string; 
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ question, answer, index, isOpen, onToggle }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`faq-accordion-item ${isOpen ? 'active' : ''}`}
    >
      <button 
        onClick={onToggle}
        className="faq-question-btn"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          {index >= 4 && <Sparkles className="w-4 h-4 text-emerald-500" />}
          <span className="faq-question-text">{question}</span>
        </div>
        <div className={`faq-icon-wrapper ${isOpen ? 'rotate' : ''}`}>
          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="faq-answer-wrapper"
          >
            <div className="faq-answer-content">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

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

  const [activeFaq, setActiveFaq] = React.useState(0);

  const testimonials = [
    {
      name: "Marcus Thorne",
      role: "Founder",
      company: "Urban Eats",
      content: "After the SiteBroker remodel, our conversion rate jumped by 150%. The speed improvement alone paid for the service in two weeks.",
      rating: 5,
      highlight: true
    },
    {
      name: "Julia Vance",
      role: "Head of Marketing",
      company: "SolarStream",
      content: "The proactive maintenance is a game-changer. We haven't had a single second of downtime since we switched. Truly elite support.",
      rating: 5
    },
    {
      name: "David Park",
      role: "CTO",
      company: "CoreLabs",
      content: "Clean code, modern stack, and bulletproof security. SiteBroker is the standard for professional website infrastructure.",
      rating: 5,
      highlight: true
    },
    {
      name: "Elena Rossi",
      role: "CEO",
      company: "Veloce Fashion",
      content: "Our mobile bounce rate dropped from 70% to 12% in just one month. The transformation was absolutely seamless.",
      rating: 5
    },
    {
      name: "Kevin Wu",
      role: "Director of Product",
      company: "HealthPulse",
      content: "Security was our #1 concern. SiteBroker provided enterprise-grade protection that passed our rigorous audit easily.",
      rating: 5,
      highlight: true
    },
    {
      name: "Sarah Jenkins",
      role: "Founder",
      company: "EcoTrend",
      content: "The best investment we've made this year. High performance, zero stress, and a team that genuinely cares about our growth.",
      rating: 5
    }
  ];

  const caseStudies = [
    {
      id: 'nexus',
      title: "Nexus Logistics",
      subtitle: "Global Infrastructure Remodel",
      desc: "Nexus was losing 40% of their mobile traffic due to 5s+ load times. We rebuilt their entire frontend, optimizing every asset for critical-path delivery and edge-caching.",
      metrics: [99, 100, 98, 100],
      strategy: ["Edge Node Partitioning", "Critical CSS Inline", "Global CDN Sync"],
      results: { leads: 300, bounce: 80, speed: 0.8 },
      before: 5.2,
      author: "Sarah Chen",
      authorRole: "CTO, Nexus Logistics",
      testimonial: "The transformation was night and day. SiteBroker didn't just rebuild our site; they rebuilt our digital sales funnel."
    },
    {
      id: 'urban',
      title: "Urban Eats",
      subtitle: "E-Commerce Success Story",
      desc: "A local favorite needed a national-scale platform. We implemented high-performance edge-caching and global delivery, reducing latencies to near zero.",
      metrics: [98, 97, 100, 99],
      strategy: ["Stale-While-Revalidate", "Asset Compression", "Prefetch Routing"],
      results: { leads: 220, bounce: 65, speed: 0.9 },
      before: 4.5,
      author: "Marcus Thorne",
      authorRole: "Founder, Urban Eats",
      testimonial: "We finally have a website that feels as premium as our food. The growth has been nothing short of explosive."
    },
    {
      id: 'solar',
      title: "SolarStream",
      subtitle: "Enterprise Security Audit",
      desc: "SolarStream required HIPAA-compliant architecture. We built a custom encrypted pipeline with zero-trust protocols and a sub-second UI.",
      metrics: [99, 100, 100, 98],
      strategy: ["Zero-Trust Security", "Encrypted Data Flow", "PII-Safe Logging"],
      results: { leads: 180, bounce: 75, speed: 0.7 },
      before: 3.8,
      author: "Julia Vance",
      authorRole: "Marketing Director, SolarStream",
      testimonial: "Elite service. Elite results. They handled every security concern with precision while keeping the site blazing fast."
    }
  ];

  const [activeCase, setActiveCase] = React.useState(0);

  const faqs = [
    {
      q: "What's included in a professional remodel?",
      a: "We overhaul your entire UI/UX, optimize for mobile-first experiences, and rebuild your core site using high-performance frameworks like React and Vite for maximum speed.",
      type: "speed"
    },
    {
      q: "How does the $299 one-time payment work?",
      a: "The $299 covers your complete professional remodel and 1st year of enterprise hosting. After year one, hosting and security maintenance is optional at a standard rate.",
      type: "security"
    },
    {
      q: "How long does the remodeling process take?",
      a: "Typical transformations are completed in 2 to 4 weeks depending on the complexity of your current infrastructure.",
      type: "speed"
    },
    {
      q: "Will my site be down during the remodel?",
      a: "Zero downtime. We build your new site in a staging environment and only flip the switch once everything is perfect and approved by you.",
      type: "security"
    },
    {
      q: "How do you guarantee 100% Speed Scores?",
      a: "By leveraging React optimization, edge-caching at every node, and eliminating third-party bloat. We optimize every image and script for critical-path delivery.",
      type: "speed"
    },
    {
      q: "Is the site optimized for SEO out of the box?",
      a: "Yes. Every remodel includes semantic HTML5, schema markup, and advanced meta-optimization to ensure search engines crawl and index your content accurately.",
      type: "seo"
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
              A Website That Actually <br />
              <span className="text-gradient-emerald">Grows Your Business.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="hero-desc"
            >
              We transform outdated websites into high-performance assets. 
              Get a complete professional remodel and elite 24/7 maintenance 
              for one simple, predictable yearly fee.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="hero-actions"
            >
              <Link to="/contact" className="btn-hero btn-hero-primary">
                Get My Free Website Audit <ArrowRight />
              </Link>
              <Link to="/services" className="btn-hero btn-hero-secondary">
                See What We Build
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="hero-trust-bar"
            >
              <span className="trust-text">Trusted by growing teams at</span>
              <div className="trust-logos">
                <div className="trust-logo-item">
                  <Globe className="w-5 h-5 text-emerald-500/50" />
                  <span>FORBES</span>
                </div>
                <div className="trust-logo-item">
                  <Zap className="w-5 h-5 text-emerald-500/50" />
                  <span>TECHCRUNCH</span>
                </div>
                <div className="trust-logo-item">
                  <ShieldCheck className="w-5 h-5 text-emerald-500/50" />
                  <span>WIRED</span>
                </div>
                <div className="trust-logo-item">
                  <TrendingUp className="w-5 h-5 text-emerald-500/50" />
                  <span>FASTCOMPANY</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── Proof Cohesion Container (Iteration 3) ─────────────────── */}
      <div className="proof-cohesive-wrapper">
        <div className="mesh-bg-v4" />
        
        {/* ── Case Studies Section (Double Down 2.0) ─────────────────── */}
        <section className="section-home relative overflow-hidden">
          <div className="container">
            <div className="text-center mb-16">
              <div className="section-label mx-auto">Infrastructure Analysis</div>
              <h2 className="section-title">Case Study Deep Dives.</h2>
            </div>

            <div className="case-study-switcher-v3 mb-16">
              {caseStudies.map((study, idx) => (
                <button 
                  key={study.id}
                  onClick={() => setActiveCase(idx)}
                  className={`case-tab-btn-v3 ${activeCase === idx ? 'active' : ''}`}
                >
                  <div className="tab-progress-v3" />
                  <span className="relative z-10">{study.title}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div 
                key={activeCase}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="case-study-layout-v3"
              >
                <div className="case-study-visual-side">
                  <div className="vignette-box-v3">
                    <InfraArchitecture type={caseStudies[activeCase].id} />
                    <div className="lighthouse-grid-v3 mt-12">
                      <LighthouseMetric label="Performance" value={caseStudies[activeCase].metrics[0]} />
                      <LighthouseMetric label="Accessibility" value={caseStudies[activeCase].metrics[1]} />
                      <LighthouseMetric label="Best Practices" value={caseStudies[activeCase].metrics[2]} />
                      <LighthouseMetric label="SEO" value={caseStudies[activeCase].metrics[3]} />
                    </div>
                    
                    <div className="metric-bars-v3 mt-12">
                      <div className="flex justify-between items-end mb-6">
                        <div className="vignette-label">Speed Transformation</div>
                        <GrowthDelta value={`-${((caseStudies[activeCase].before - caseStudies[activeCase].results.speed) / caseStudies[activeCase].before * 100).toFixed(0)}%`} label="Load Time Reduction" />
                      </div>
                      <div className="bar-compare">
                        <div className="bar-row">
                          <span>Before</span>
                          <div className="bar-bg"><motion.div initial={{width: 0}} animate={{width: '90%'}} className="bar-fill red" /></div>
                          <span className="bar-val">{caseStudies[activeCase].before}s</span>
                        </div>
                        <div className="bar-row">
                          <span>After</span>
                          <div className="bar-bg"><motion.div initial={{width: 0}} animate={{width: '20%'}} className="bar-fill green" /></div>
                          <span className="bar-val font-bold text-emerald-400">{caseStudies[activeCase].results.speed}s</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="case-study-info-side">
                  <div className="case-strategy-v3">
                    <h4 className="strategy-title-v3">Architecture Strategy</h4>
                    <div className="strategy-tags-v3">
                      {caseStudies[activeCase].strategy.map((tag, i) => (
                        <span key={i} className="strategy-tag-v3">
                          <CheckCircle2 className="w-3 h-3" /> {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h2 className="text-4xl font-black text-white mb-6 leading-tight">
                    {caseStudies[activeCase].subtitle}
                  </h2>
                  <p className="text-slate-400 mb-8 leading-relaxed text-lg">
                    {caseStudies[activeCase].desc}
                  </p>
                  
                  <div className="testimonial-box-v3">
                    <div className="stars mb-4 flex gap-1">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-emerald-500 text-emerald-500" />)}
                    </div>
                    <p className="testimonial-quote-v3">"{caseStudies[activeCase].testimonial}"</p>
                    <div className="author-card-v3">
                      <div className="author-img-v3" />
                      <div>
                        <div className="font-bold text-white">{caseStudies[activeCase].author}</div>
                        <div className="text-xs text-slate-500 uppercase tracking-wider">{caseStudies[activeCase].authorRole}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ── Trust & Safety Section (Double Down 2.0) ────────────────── */}
        <section className="section-home relative overflow-hidden">
          <div className="container relative z-10">
            <div className="text-center mb-16">
              <div className="section-label mx-auto">Global Protection Protocol</div>
              <h2 className="section-title">Enterprise Infrastructure. <br />Level 4 Security.</h2>
            </div>

            <div className="infra-grid-v3">
              <div className="infra-side-v3">
                <GlobalEdgeStatus />
                <div className="compliance-grid-v3 mt-8 mb-8">
                  {[
                    { icon: <ShieldCheck />, label: "GDPR Compliant" },
                    { icon: <Lock />, label: "SOC2 Type II" },
                    { icon: <ShieldCheck />, label: "PCI Level 1" },
                    { icon: <Lock />, label: "HIPAA Ready" }
                  ].map((item, i) => (
                    <div key={i} className="compliance-pill-v3">
                      <div className="pill-icon">{item.icon}</div>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
                <InfrastructureLog />
              </div>

              <div className="infra-main-v3">
                <div className="security-card-v3">
                  <SecurityRadar />
                  <div className="security-stats-v3">
                    <h3 className="text-2xl font-bold text-white mb-4">SiteBroker Guard Network</h3>
                    <p className="text-slate-400 mb-8">
                      We operate a private edge network with built-in zero-day protection. 
                      Every asset is scrutinized, optimized, and served from the point nearest to your user.
                    </p>
                    <div className="sla-table-v3">
                      <div className="sla-row header">
                        <span>Metric</span>
                        <span>Industry</span>
                        <span>SiteBroker</span>
                      </div>
                      {[
                        { label: "Uptime", avg: "99.5%", sb: "99.99% SLA" },
                        { label: "TTFB", avg: "250ms", sb: "< 20ms Edge" },
                        { label: "Security", avg: "Passive", sb: "Active AI" }
                      ].map((row, i) => (
                        <div key={i} className="sla-row">
                          <span>{row.label}</span>
                          <span>{row.avg}</span>
                          <span className="text-emerald-400 font-bold">{row.sb}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Wall of Love Section (Double Down 2.0) ──────────────────── */}
        <section className="section-home relative overflow-hidden">
          <div className="container relative z-10">
            <div className="text-center mb-24">
              <div className="section-label mx-auto">The Proof Layer</div>
              <h2 className="section-title">Verified Transformations.</h2>
            </div>

            <div className="masonry-grid-v4">
              {/* Specialized "Social Feed" Style Grid */}
              <div className="masonry-col-v4">
                <TestimonialCard {...testimonials[0]} index={0} />
                <TestimonialCard {...testimonials[3]} index={1} />
              </div>
              <div className="masonry-col-v4 mt-12">
                <TestimonialCard {...testimonials[1]} index={2} highlight />
                <div className="social-feed-cta-v4">
                  <div className="cta-icon-v4"><Sparkles className="w-10 h-10 text-emerald-400" /></div>
                  <h3>Your transformation starts here.</h3>
                  <p>Join 250+ businesses that scaled their technical infrastructure with SiteBroker.</p>
                  <Link to="/contact" className="btn-cta-v4">Request Audit <ArrowRight className="w-4 h-4" /></Link>
                </div>
                <TestimonialCard {...testimonials[4]} index={3} />
              </div>
              <div className="masonry-col-v4">
                <TestimonialCard {...testimonials[2]} index={4} />
                <TestimonialCard {...testimonials[5]} index={5} highlight />
              </div>
            </div>
          </div>
        </section>
      </div>


      <div className="section-divider" />

      {/* ── Service Pillars Section ─────────────────────────────── */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ 
          type: "spring",
          stiffness: 100,
          damping: 20,
          duration: 0.8
        }}
        className="section-home bg-glass-slate"
      >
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
      </motion.section>

      {/* ── Maintenance Model Section ────────────────────────────────── */}
      <section className="maintenance-section">
        <div className="container">
          <div className="maintenance-grid">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="maintenance-content"
            >
              <div className="section-label">One-Time Remodel Package</div>
              <h2 className="maintenance-title">Why $299 One-Time?</h2>
              <p className="maintenance-lead">
                Modern web technical stress shouldn't be your problem. We've 
                simplified the entire transformation into a single, high-value investment.
              </p>
              
              <ul className="maintenance-list">
                {[
                  { icon: <TrendingUp />, text: 'Weekly performance audits and optimizations' },
                  { icon: <Globe />, text: 'Enterprise-grade hosting and CDN included' },
                  { icon: <Clock />, text: 'Unlimited priority technical support' },
                ].map((item, idx) => (
                  <motion.li 
                    key={idx} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + (idx * 0.1) }}
                    className="maintenance-list-item"
                  >
                    <div className="item-icon-wrapper">
                      {item.icon}
                    </div>
                    <span className="item-text">{item.text}</span>
                  </motion.li>
                ))}
              </ul>
              
              <Link to="/contact" className="maintenance-cta group">
                Request Your Audit <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              className="pricing-card-wrapper"
            >
              <div className="pricing-card-premium">
                <div className="pricing-card-header">
                  <div className="package-badge">Premium Remodel</div>
                  <div className="price-tag">
                    <span className="currency">$</span>
                    <span className="amount"><AnimatedCounter value={299} duration={1.5} /></span>
                    <span className="period">/ One-Time</span>
                  </div>
                </div>
                
                <div className="pricing-card-body">
                  <div className="proactive-guard">
                    <ShieldCheck className="guard-icon" />
                    <div className="guard-content">
                      <div className="guard-title">Launch Guard Included</div>
                      <div className="guard-desc">
                        1 year of enterprise hosting and security monitoring included at no extra cost.
                      </div>
                    </div>
                  </div>
                  
                  <div className="card-skeleton">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="skeleton-line" />
                    ))}
                    <div className="skeleton-line-accent" />
                  </div>
                </div>

                <div className="card-footer-glow" />
              </div>
              
              {/* Decorative blobs */}
              <div className="pricing-blob-1" />
              <div className="pricing-blob-2" />
            </motion.div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── FAQ Section ────────────────────────────────────────── */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="section-home bg-slate-dark"
      >
        <div className="container">
          <div className="faq-split-grid">
            <div className="faq-header-column">
              <div className="section-label">Technical Deep Dive</div>
              <h2 className="section-title">Common Questions</h2>
              <p className="text-slate-400 max-w-sm mb-8">
                Transparent answers to clarify our process, pricing, and 
                commitment to your business growth.
              </p>

              {/* Dynamic Visualization Area */}
              <div className="faq-visual-preview">
                <AnimatePresence mode="wait">
                  <TechnicalAudit key={activeFaq} type={faqs[activeFaq].type} />
                </AnimatePresence>
              </div>
            </div>

            <div className="faq-accordion-column">
              {faqs.map((faq, idx) => (
                <FAQItem 
                  key={idx} 
                  question={faq.q} 
                  answer={faq.a} 
                  index={idx} 
                  isOpen={activeFaq === idx}
                  onToggle={() => setActiveFaq(idx)}
                />
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-slate-500 text-sm">
              * One-time payment covers initial remodel. Hosting and maintenance for year 2+ is optional.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* ── Strategy & Final CTA Section ────────────────────────── */}
      <section className="strategy-section">
        <div className="container">
          <div className="strategy-grid">
            {/* Primary Strategy Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="strategy-card primary-card"
            >
              <div className="card-glow" />
              <div className="relative z-10">
                <div className="section-label mb-8">Performance Strategy</div>
                <h2 className="strategy-title">
                  Trading Technical Stress for <br />
                  <span className="text-gradient-emerald">Infinite Growth.</span>
                </h2>
                <p className="strategy-desc">
                  Your business deserves a website that works as hard as you do. 
                  Let's build your new high-performance home on the web today.
                </p>
                
                <div className="strategy-actions">
                  <Link to="/contact" className="btn-premium btn-emerald group">
                    Start Free Audit Now 
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                <div className="strategy-social-proof">
                  <div className="proof-avatars">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="avatar-placeholder" />
                    ))}
                  </div>
                  <span>Join <AnimatedCounter value={50} suffix="+" /> businesses growing with SiteBroker</span>
                </div>
              </div>
            </motion.div>

            {/* Secondary Transformation Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="strategy-card secondary-card"
            >
              <div className="relative z-10">
                <div className="card-icon-box">
                  <TrendingUp className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="secondary-card-title">Ready to transform your website?</h3>
                <p className="secondary-card-desc">
                  Join dozens of businesses who have traded technical stress for 
                  high-performance growth. Get your free audit in 24 hours.
                </p>
                <Link to="/contact" className="btn-premium btn-outline-white w-full">
                  Request Free Audit
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};