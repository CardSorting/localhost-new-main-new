import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Facebook, Twitter, Instagram, Linkedin, 
  Mail, Phone, MapPin, Landmark, 
  ArrowRight, Sparkles, ShieldCheck
} from 'lucide-react';
import './Footer.css';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = React.useState('');
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <footer className="footer">
      {/* ── Footer CTA Section ─────────────────────────────────── */}
      <div className="footer-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <Sparkles className="text-emerald-400 w-12 h-12 mb-6" />
            <h2 className="footer-cta-title text-white">
              Ready to transform your website?
            </h2>
            <p className="footer-cta-desc">
              Join dozens of businesses who have traded technical stress for high-performance growth. Get your free audit in 24 hours.
            </p>
            <Link to="/contact" className="btn-footer">
              Request Free Audit <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ── Main Footer Sections ────────────────────────────────── */}
      <div className="footer-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="footer-grid">
            
            {/* Branding & Socials */}
            <div className="footer-info">
              <Link to="/" className="footer-logo">
                <div className="footer-logo-icon">
                  <Landmark className="text-white w-6 h-6" />
                </div>
                <span className="footer-logo-text">
                  SITE<span style={{ color: 'var(--color-emerald-400)' }}>BROKER</span>
                </span>
              </Link>
              <p className="footer-desc">
                We remodel and maintain business websites for a simple, low yearly fee. No technical stress, just performance and growth.
              </p>
              <div className="footer-socials">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                  <a key={idx} href="#" className="social-link" aria-label="Social Link">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Platform Links */}
            <div>
              <h4 className="footer-section-title">Platform</h4>
              <ul className="footer-nav">
                <li className="footer-nav-item">
                  <Link to="/" className="footer-link">Home</Link>
                </li>
                <li className="footer-nav-item">
                  <Link to="/services" className="footer-link">Our Process</Link>
                </li>
                <li className="footer-nav-item">
                  <Link to="/contact" className="footer-link">Contact Us</Link>
                </li>
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h4 className="footer-section-title">Support</h4>
              <ul className="footer-nav">
                <li className="footer-nav-item">
                  <Link to="/contact" className="footer-link">Help Center</Link>
                </li>
                <li className="footer-nav-item">
                  <button onClick={() => onOpenLegal('terms')} className="footer-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                    Terms of Use
                  </button>
                </li>
                <li className="footer-nav-item">
                  <button onClick={() => onOpenLegal('privacy')} className="footer-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="footer-section-title">Subscribe</h4>
              <p className="footer-desc" style={{ marginBottom: '1.5rem' }}>
                Join our newsletter to stay updated on web performance trends.
              </p>
              <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
                <div className="newsletter-input-group">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="newsletter-input"
                    required
                  />
                  <button type="submit" disabled={status === 'loading'} className="newsletter-btn">
                    {status === 'loading' ? '...' : status === 'success' ? '✓' : 'Join'}
                  </button>
                </div>
              </form>
              <div className="flex items-center gap-2 mt-6 text-slate-500 text-xs">
                <ShieldCheck size={14} className="text-emerald-600" />
                <span>Enterprise-grade security guaranteed.</span>
              </div>
            </div>

          </div>

          {/* ── Bottom Bar ────────────────────────────────────────── */}
          <div className="footer-bottom">
            <p className="footer-copyright">
              © {currentYear} SiteBroker. All rights reserved. Built for performance.
            </p>
            <div className="footer-legal-links">
              <button onClick={() => onOpenLegal('privacy')} className="legal-link">Privacy</button>
              <button onClick={() => onOpenLegal('terms')} className="legal-link">Terms</button>
              <span className="footer-copyright" style={{ opacity: 0.5 }}>v1.2.0</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

;
