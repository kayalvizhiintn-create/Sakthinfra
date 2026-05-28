import React, { useState } from 'react';
import { MapPin, Phone, Mail, ArrowRight, Check, AlertTriangle, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    message: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e, field) => {
    setFormData({
      ...formData,
      [field]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const organization = formData.organization.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const message = formData.message.trim();

    if (!name || !organization || !email || !phone || !message) {
      setSubmitStatus('error');
      setErrorMessage('Please fill out all mandatory fields.');
      return;
    }

    if (!email.includes('@')) {
      setSubmitStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        organization: '',
        email: '',
        phone: '',
        message: '',
      });

      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }, 1500);
  };

  const contactMethods = [
    { 
      icon: <MapPin size={24} className="text-slate-600" />, 
      title: "Location", 
      desc: "360/27, PSG Mill Premises, Covai Main Road, Perundurai – 638 052" 
    },
    { 
      icon: <Phone size={24} className="text-slate-600" />, 
      title: "Direct Line", 
      desc: "+91 4294 225374 \n+91 4294 225377" 
    },
    { 
      icon: <Mail size={24} className="text-slate-600" />, 
      title: "Email Services", 
      desc: "info@sakthiinfra.com" 
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-32 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="text-slate-500 font-bold tracking-[3px] uppercase text-xs mb-4 block">Get in Touch</span>
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-slate-900 tracking-tighter">Corporate <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-400 via-slate-600 to-slate-400">Connection</span>
          </h1>
          <p className="text-xl text-slate-500 font-light leading-relaxed">
            Have a question or looking to partner with us? Our team is ready to provide you with the answers and support you need.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Contact Info */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="text-3xl font-black mb-10 text-slate-900">Contact Details</h2>
              <div className="space-y-10">
                {contactMethods.map((method, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-200 to-slate-100 border border-slate-200 flex items-center justify-center shrink-0 shadow-inner">
                      {method.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{method.title}</h3>
                      <p className="text-slate-500 font-light leading-relaxed whitespace-pre-line">{method.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-slate-200 to-slate-100 p-10 rounded-[32px] border border-slate-300 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10 text-slate-700">
                <MessageSquare size={120} />
              </div>
              <h3 className="text-2xl font-black mb-3 relative z-10 text-slate-900">Connect With Us</h3>
              <p className="text-slate-700 relative z-10 font-light mb-6">Follow our journey and stay updated with our latest innovations.</p>
              
              <div className="flex gap-4 relative z-10">
                <a href="#" className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-slate-600 hover:text-slate-900 hover:shadow-md transition-all border border-slate-200" aria-label="LinkedIn">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-slate-600 hover:text-slate-900 hover:shadow-md transition-all border border-slate-200" aria-label="Instagram">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-slate-600 hover:text-slate-900 hover:shadow-md transition-all border border-slate-200" aria-label="Facebook">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Application Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[40px] border border-slate-200 shadow-2xl shadow-slate-300/40 p-8 md:p-14 relative overflow-hidden">
              
              {/* Subtle metallic reflection */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-slate-100 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div>

              <h2 className="text-3xl font-black mb-2 text-slate-900 relative z-10">Send Enquiry</h2>
              <p className="text-slate-500 font-light mb-10 relative z-10">Tell us about your requirements, and our specialists will get back to you within 24 hours.</p>
              
              {submitStatus === 'success' && (
                <div className="mb-8 p-5 bg-green-50 border border-green-200 rounded-2xl flex items-start gap-4 text-green-800 relative z-10">
                  <Check size={24} className="mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-bold text-lg">Inquiry Sent Successfully!</h4>
                    <p className="text-sm mt-1">Thank you for your interest. Our Corporate team will reach out to you within 24 hours.</p>
                  </div>
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="mb-8 p-5 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-4 text-red-800 relative z-10">
                  <AlertTriangle size={24} className="mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-bold text-lg">Submission Failed</h4>
                    <p className="text-sm mt-1">{errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label htmlFor="name" className="block text-sm font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      placeholder="Jane Doe"
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-slate-400 focus:border-slate-400 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900 placeholder:font-light"
                      value={formData.name}
                      onChange={(e) => handleInputChange(e, 'name')}
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <label htmlFor="organization" className="block text-sm font-bold text-slate-700 uppercase tracking-wider">Organization</label>
                    <input
                      type="text"
                      id="organization"
                      placeholder="Company Name"
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-slate-400 focus:border-slate-400 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900 placeholder:font-light"
                      value={formData.organization}
                      onChange={(e) => handleInputChange(e, 'organization')}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label htmlFor="email" className="block text-sm font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      placeholder="jane@example.com"
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-slate-400 focus:border-slate-400 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900 placeholder:font-light"
                      value={formData.email}
                      onChange={(e) => handleInputChange(e, 'email')}
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <label htmlFor="phone" className="block text-sm font-bold text-slate-700 uppercase tracking-wider">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-slate-400 focus:border-slate-400 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900 placeholder:font-light"
                      value={formData.phone}
                      onChange={(e) => handleInputChange(e, 'phone')}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label htmlFor="message" className="block text-sm font-bold text-slate-700 uppercase tracking-wider">Your Message / Requirements</label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-slate-400 focus:border-slate-400 outline-none transition-all bg-slate-50 focus:bg-white text-slate-900 placeholder:font-light resize-none"
                    value={formData.message}
                    onChange={(e) => handleInputChange(e, 'message')}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-slate-700 to-slate-900 hover:from-slate-800 hover:to-black text-white font-bold py-5 px-6 rounded-2xl transition-all shadow-xl shadow-slate-900/20 flex items-center justify-center gap-3 group text-lg mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Processing...' : 'Transmit Inquiry'}
                  {!isSubmitting && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
                </button>
              </form>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Contact;
