import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Sparkles, Mail, User, Building, MessageSquare } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Name Validation
    if (!formData.name.trim()) {
      newErrors.name = 'Full Name is required';
    }

    // Email Validation (Strict Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Message Validation (Min Length)
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate fast network response
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', company: '', message: '' });
        setErrors({});
      }, 600);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-900/60 relative overflow-hidden border-t border-purple-900/20">
      
      {/* Background Accent Shapes */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-96 bg-purple-950/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Information */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/40 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-4">
              <span className="text-purple-400 font-bold">&gt;</span> Let's Connect
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Start Your Digital <br />
              <span className="text-gradient">Transformation Today</span>
            </h2>

            <p className="text-slate-300 text-base leading-relaxed mb-8">
              Have a project in mind? Looking to redesign your web application or optimize Shopify conversion rates? Fill out the form and our senior technical lead will get back to you within 24 hours.
            </p>

            {/* Quick Contact Cards */}
            <div className="space-y-4 mb-8">
              <div className="p-4 rounded-2xl bg-slate-950 border border-purple-900/40 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-950 border border-purple-800/40 flex items-center justify-center text-purple-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-purple-300 font-medium">Direct Email</div>
                  <div className="text-sm font-bold text-white">hello@northpeakdigital.com</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-purple-900/40 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-950 border border-purple-800/40 flex items-center justify-center text-purple-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-purple-300 font-medium">Fast Turnaround</div>
                  <div className="text-sm font-bold text-white">Free Consultation &amp; Audit Included</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl p-6 sm:p-10 bg-slate-950 border border-purple-900/40 shadow-2xl">
              
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-purple-950 border-2 border-purple-500 text-purple-400 flex items-center justify-center mx-auto shadow-lg shadow-purple-600/30">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-extrabold text-white">Thank You!</h3>
                      <p className="text-base text-purple-200 font-medium">
                        We'll contact you shortly.
                      </p>
                      <p className="text-xs text-slate-400 max-w-sm mx-auto">
                        Your inquiry has been logged. Our team is reviewing your details and will send a calendar link for your free consultation.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      type="button"
                      className="px-6 py-2.5 rounded-full text-xs font-bold text-purple-300 bg-purple-950 border border-purple-800/50 hover:bg-purple-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="border-b border-purple-950 pb-4 mb-2">
                      <h3 className="text-xl font-bold text-white">Get Free Consultation</h3>
                      <p className="text-xs text-slate-400">Fill out your details to get started.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Name Field */}
                      <div>
                        <label htmlFor="name" className="block text-xs font-semibold text-slate-300 mb-2">
                          Full Name <span className="text-rose-400">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            aria-required="true"
                            aria-invalid={errors.name ? 'true' : 'false'}
                            aria-describedby={errors.name ? 'name-error' : undefined}
                            placeholder="John Doe"
                            className={`w-full px-4 py-3.5 pl-11 rounded-xl bg-slate-900 border text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                              errors.name ? 'border-rose-500/80 bg-rose-950/20' : 'border-purple-900/40 focus:border-purple-500'
                            }`}
                          />
                          <User className="w-5 h-5 text-slate-500 absolute left-3.5 top-4 pointer-events-none" />
                        </div>
                        {errors.name && (
                          <p id="name-error" className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      {/* Email Field */}
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-slate-300 mb-2">
                          Email Address <span className="text-rose-400">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            aria-required="true"
                            aria-invalid={errors.email ? 'true' : 'false'}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            placeholder="john@company.com"
                            className={`w-full px-4 py-3.5 pl-11 rounded-xl bg-slate-900 border text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                              errors.email ? 'border-rose-500/80 bg-rose-950/20' : 'border-purple-900/40 focus:border-purple-500'
                            }`}
                          />
                          <Mail className="w-5 h-5 text-slate-500 absolute left-3.5 top-4 pointer-events-none" />
                        </div>
                        {errors.email && (
                          <p id="email-error" className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                    </div>

                    {/* Company Field */}
                    <div>
                      <label htmlFor="company" className="block text-xs font-semibold text-slate-300 mb-2">
                        Company Name <span className="text-slate-500">(Optional)</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Acme Inc."
                          className="w-full px-4 py-3.5 pl-11 rounded-xl bg-slate-900 border border-purple-900/40 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
                        />
                        <Building className="w-5 h-5 text-slate-500 absolute left-3.5 top-4 pointer-events-none" />
                      </div>
                    </div>

                    {/* Message Field */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold text-slate-300 mb-2">
                        Message <span className="text-rose-400">*</span>
                      </label>
                      <div className="relative">
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          required
                          aria-required="true"
                          aria-invalid={errors.message ? 'true' : 'false'}
                          aria-describedby={errors.message ? 'message-error' : undefined}
                          placeholder="Tell us about your project requirements..."
                          className={`w-full px-4 py-3.5 pl-11 rounded-xl bg-slate-900 border text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                            errors.message ? 'border-rose-500/80 bg-rose-950/20' : 'border-purple-900/40 focus:border-purple-500'
                          }`}
                        />
                        <MessageSquare className="w-5 h-5 text-slate-500 absolute left-3.5 top-4 pointer-events-none" />
                      </div>
                      {errors.message && (
                        <p id="message-error" className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full font-bold text-base text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-500 hover:from-purple-500 hover:to-indigo-500 shadow-xl shadow-purple-600/35 hover:shadow-purple-600/50 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Validating &amp; Sending...</span>
                      ) : (
                        <>
                          <span>Submit Consultation Request</span>
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </button>

                  </form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
