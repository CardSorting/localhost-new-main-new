import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Landmark, ArrowRight } from 'lucide-react';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const location = useLocation();
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Our Process', path: '/services' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const menuVariants = {
    closed: {
      opacity: 0,
      x: '100%',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.1,
        staggerDirection: -1
      }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, x: 20 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <nav 
      className={`navbar ${scrolled ? 'scrolled' : ''} ${isOpen ? 'menu-active' : ''}`}
      onMouseLeave={() => setHoveredLink(null)}
    >
      {/* Scroll Progress Bar */}
      <motion.div className="scroll-progress" style={{ scaleX }} />

      <div className="nav-container">
        {/* Left: Logo */}
        <div className="nav-section-left">
          <Link to="/" className="nav-logo group">
            <motion.div 
              className="nav-logo-icon"
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Landmark className="text-white w-6 h-6" />
            </motion.div>
            <span className="nav-logo-text">
              SITE<span className="logo-accent group-hover:shimmer">BROKER</span>
            </span>
          </Link>
        </div>

        {/* Center/Right: Desktop Menu */}
        <div className="nav-section-right">
          <div className="desktop-menu">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`nav-link-wrapper ${location.pathname === link.path ? 'active' : ''}`}
                onMouseEnter={() => setHoveredLink(link.name)}
              >
                <span className="nav-link-text">{link.name}</span>
                
                {location.pathname === link.path && (
                  <motion.div 
                    layoutId="nav-indicator"
                    className="nav-indicator-active"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                {hoveredLink === link.name && location.pathname !== link.path && (
                  <motion.div 
                    layoutId="nav-hover"
                    className="nav-indicator-hover"
                    transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
                  />
                )}
              </Link>
            ))}
          </div>

          <button 
            className="mobile-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            <span className="mobile-toggle-label">{isOpen ? 'CLOSE' : 'MENU'}</span>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Fullscreen */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mobile-backdrop"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="mobile-drawer-premium"
            >
              <div className="flex flex-col h-full justify-center gap-8 py-20">
                {navLinks.map((link) => (
                  <motion.div key={link.name} variants={itemVariants}>
                    <Link 
                      to={link.path} 
                      className={`mobile-nav-link-premium ${location.pathname === link.path ? 'active' : ''}`}
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="link-number">0{navLinks.indexOf(link) + 1}</span>
                      {link.name}
                      <ArrowRight size={24} className="mobile-link-arrow" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};