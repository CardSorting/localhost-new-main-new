import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Phone, MapPin, Send, 
  CheckCircle2, AlertCircle, Sparkles,
  ArrowRight, ShieldCheck, Globe
} from 'lucide-react';
import { useSEO } from '../utils/seo';
import { useForm, validateEmail, required } from '../utils/form';
import './ContactPage.css';

export const ContactPage: React.FC = () => {
  useSEO({
    title: 'Contact Us | Request Your Free Website Remodel Audit',
    description: 'Ready to transform your business website? Reach out for a free performance audit or learn more about our yearly maintenance program.',
  });

  const {
    values,
    errors,
    isSubmitting,
    isSuccess,
    handleChange,
    handleSubmit,
    setIsSuccess
  } = useForm({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      subject: 'Request a Remodel Audit',
      message: '',
    },
    validate: (v) => {
      const errs: any = {};
      if (required(v.firstName)) errs.firstName = 'First name is required';
      if (required(v.lastName)) errs.lastName = 'Last name is required';
      if (!validateEmail(v.email)) errs.email = 'Please enter a valid email address';
      if (v.message.length < 10) errs.message = 'Message must be at least 10 characters';
      return errs;
    },
    onSubmit: async (v) => {
      // Robust simulated API call
      console.log('Submitting form data:', v);
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  });

  return (
    <div className="contact-container">
      {/* ── Hero Section ────────────────────────────────────────── */}
      <section className="contact-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mx-auto">
              <Sparkles className="w-4 h-4 mr-2" />
              Get In Touch
            </div>
            <h1 className="hero-title">Start Your <br /><span className="text-gradient-emerald">Remodel Journey</span></h1>
            <p className="hero-desc mx-auto">
              Ready to trade technical stress for high-performance growth? 
              Reach out for a free audit or ask us anything.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Contact Grid Section ──────────────────────────────── */}
      <section className="section-home pb-32">
        <div className="container">
          <div className="contact-grid">
            
            {/* Contact Info & Trust Signals */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="contact-info-card">
                <h2 className="section-title" style={{ fontSize: '2.25rem' }}>Request your free <br /><span className="text-emerald-400">performance audit</span></h2>
                <p className="text-slate-400 mb-12 leading-relaxed">
                  Fill out the form and our team will analyze your current site. 
                  We identify the biggest opportunities for growth.
                </p>

                <div className="space-y-6">
                  {[
                    { icon: <Mail />, label: 'Email Us', value: 'hello@sitebroker.com' },
                    { icon: <Phone />, label: 'Call Us', value: '(555) 123-4567' },
                    { icon: <MapPin />, label: 'Visit Us', value: '123 Performance Way, Tech City' }
                  ].map((item, idx) => (
                    <div key={idx} className="contact-method-item">
                      <div className="contact-icon-box">{item.icon}</div>
                      <div>
                        <div className="contact-label">{item.label}</div>
                        <div className="contact-value">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-panel p-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
                <ShieldCheck className="text-emerald-500 w-10 h-10 mb-6" />
                <h3 className="text-xl font-bold mb-4 text-white">Maintenance Guarantee</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  For $990/year, we handle everything. Security, performance, updates, 
                  and hosting. No hidden fees, no technical stress.
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="contact-form-card"
            >
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="success-state"
                  >
                    <div className="success-icon-box">
                      <CheckCircle2 size={48} />
                    </div>
                    <h3 className="text-3xl font-black text-white mb-4">Inquiry Received!</h3>
                    <p className="text-slate-400 mb-10 leading-relaxed">
                      Thank you for reaching out. Our team will review your request 
                      and get back to you within 24 hours.
                    </p>
                    <button 
                      onClick={() => setIsSuccess(false)}
                      className="btn-hero btn-hero-secondary mx-auto"
                    >
                      Send Another Message <ArrowRight className="ml-2" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div className="form-group">
                        <label className="form-label">First Name</label>
                        <input
                          name="firstName"
                          value={values.firstName}
                          onChange={handleChange}
                          placeholder="John"
                          className="form-input"
                        />
                        {errors.firstName && <div className="form-error-msg">{errors.firstName}</div>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">Last Name</label>
                        <input
                          name="lastName"
                          value={values.lastName}
                          onChange={handleChange}
                          placeholder="Doe"
                          className="form-input"
                        />
                        {errors.lastName && <div className="form-error-msg">{errors.lastName}</div>}
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Email Address</label>
                      <input
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="form-input"
                      />
                      {errors.email && <div className="form-error-msg">{errors.email}</div>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Subject</label>
                      <select 
                        name="subject"
                        value={values.subject}
                        onChange={handleChange}
                        className="form-select"
                      >
                        <option>Request a Remodel Audit</option>
                        <option>Support Inquiry</option>
                        <option>General Question</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Message</label>
                      <textarea
                        name="message"
                        value={values.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="How can we help you grow?"
                        className="form-textarea"
                        style={{ resize: 'none' }}
                      />
                      {errors.message && <div className="form-error-msg">{errors.message}</div>}
                    </div>

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-submit"
                    >
                      {isSubmitting ? (
                        <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          Send Message <ArrowRight className="ml-2" />
                        </>
                      )}
                    </button>
                    
                    {errors.form && (
                      <div className="flex items-center text-red-400 text-sm font-bold mt-4">
                        <AlertCircle size={18} className="mr-2" />
                        {errors.form}
                      </div>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Infrastructure Trust Section ────────────────────────── */}
      <section className="section-home bg-slate-900/30">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Globe />, title: 'Global Edge', desc: 'Enterprise-grade hosting included in all plans.' },
              { icon: <ShieldCheck />, title: 'Proactive Guard', desc: '24/7 monitoring and security patches.' },
              { icon: <Sparkles />, title: 'Weekly Updates', desc: 'Continuous performance tuning and reporting.' }
            ].map((feature, idx) => (
              <div key={idx} className="flex gap-4">
                 <div className="text-emerald-500 shrink-0">{React.cloneElement(feature.icon as React.ReactElement, { size: 32 })}</div>
                 <div>
                    <h4 className="text-white font-bold mb-2">{feature.title}</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
