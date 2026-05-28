import React, { useState, useRef } from 'react';
import { Rocket, Upload, ArrowRight, Check, AlertTriangle, Users, Heart, Zap, Shield } from 'lucide-react';

const Careers = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'General Application'
  });
  const [file, setFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null
  const [errorMessage, setErrorMessage] = useState('');

  const fileInputRef = useRef(null);

  const handleInputChange = (e, field) => {
    setFormData({
      ...formData,
      [field]: e.target.value,
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();

    if (!name || !email || !phone) {
      setSubmitStatus('error');
      setErrorMessage('Please fill out all mandatory fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setSubmitStatus('error');
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    if (!file) {
      setSubmitStatus('error');
      setErrorMessage('Please upload your CV before submitting.');
      return;
    }

    const validExtensions = ['pdf', 'doc', 'docx'];
    const ext = file.name.split('.').pop().toLowerCase();

    if (!validExtensions.includes(ext)) {
      setSubmitStatus('error');
      setErrorMessage('Only PDF, DOC, and DOCX formats are allowed.');
      return;
    }

    setSubmitStatus('success');
    setFormData({ name: '', email: '', phone: '', role: 'General Application' });
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    
    setTimeout(() => {
      setSubmitStatus(null);
    }, 5000);
  };

  const benefits = [
    { icon: <Users size={24} className="text-slate-600" />, title: "Collaborative Team", desc: "Work with industry experts in a supportive environment." },
    { icon: <Heart size={24} className="text-slate-600" />, title: "Health & Wellness", desc: "Comprehensive health coverage and wellness programs." },
    { icon: <Zap size={24} className="text-slate-600" />, title: "Innovation First", desc: "Access to cutting-edge manufacturing technologies." },
    { icon: <Shield size={24} className="text-slate-600" />, title: "Job Security", desc: "Stable career growth in a globally recognized company." },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-32 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="text-slate-500 font-bold tracking-[3px] uppercase text-xs mb-4 block">Careers at Sakthi Infra Tex</span>
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-slate-900 tracking-tighter">Shape the Future of <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-400 via-slate-600 to-slate-400">Premium Textiles</span>
          </h1>
          <p className="text-xl text-slate-500 font-light leading-relaxed">
            We're always looking for driven, innovative individuals to join our team. If you're passionate about quality and sustainability, we want to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Benefits & Info */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="text-3xl font-black mb-10 text-slate-900">Why Join Us?</h2>
              <div className="space-y-10">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-200 to-slate-100 border border-slate-200 flex items-center justify-center shrink-0 shadow-inner">
                      {benefit.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{benefit.title}</h3>
                      <p className="text-slate-500 font-light leading-relaxed">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-slate-200 to-slate-100 p-10 rounded-[32px] border border-slate-300 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10 text-slate-700">
                <Rocket size={120} />
              </div>
              <h3 className="text-2xl font-black mb-3 relative z-10 text-slate-900">Ready to accelerate your career?</h3>
              <p className="text-slate-700 relative z-10 font-light">Join a culture that values excellence, integrity, and continuous growth.</p>
            </div>
          </div>

          {/* Right Column: Application Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[40px] border border-slate-200 shadow-2xl shadow-slate-300/40 p-8 md:p-14 relative overflow-hidden">
              
              {/* Subtle metallic reflection in the corner of the form */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-slate-100 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div>

              <h2 className="text-3xl font-black mb-10 text-slate-900 relative z-10">Submit Your Application</h2>
              
              {submitStatus === 'success' && (
                <div className="mb-8 p-5 bg-green-50 border border-green-200 rounded-2xl flex items-start gap-4 text-green-800 relative z-10">
                  <Check size={24} className="mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-bold text-lg">Application Submitted Successfully!</h4>
                    <p className="text-sm mt-1">Our HR team will review your CV and get back to you shortly.</p>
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
                  <label htmlFor="role" className="block text-sm font-bold text-slate-700 uppercase tracking-wider">Position of Interest</label>
                  <select
                    id="role"
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-slate-400 focus:border-slate-400 outline-none transition-all bg-slate-50 focus:bg-white appearance-none text-slate-900 font-light"
                    value={formData.role}
                    onChange={(e) => handleInputChange(e, 'role')}
                  >
                    <option value="General Application">General Application</option>
                    <option value="Manufacturing">Manufacturing & Operations</option>
                    <option value="Design">Design & Product Development</option>
                    <option value="Quality">Quality Assurance</option>
                    <option value="Management">Management & Administration</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider">Upload CV / Resume</label>
                  <div
                    className={`border-2 border-dashed rounded-[32px] p-10 text-center cursor-pointer transition-all ${
                      isDragOver ? 'border-slate-500 bg-slate-200' : 
                      file ? 'border-slate-500 bg-slate-100' : 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-slate-400'
                    }`}
                    onClick={triggerFileInput}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    <input
                      type="file"
                      id="careerCV"
                      accept=".pdf,.doc,.docx"
                      hidden
                      ref={fileInputRef}
                      onChange={handleFileChange}
                    />
                    <Upload size={36} className={`mx-auto mb-5 ${file ? 'text-slate-700' : 'text-slate-400'}`} />
                    <p className="text-slate-900 font-bold mb-2 text-lg">
                      {file ? file.name : 'Click to upload or drag and drop'}
                    </p>
                    <p className="text-slate-500 font-light">
                      {file ? 'Click to change file' : 'PDF, DOC, or DOCX (Max 5MB)'}
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-slate-700 to-slate-900 hover:from-slate-800 hover:to-black text-white font-bold py-5 px-6 rounded-2xl transition-all shadow-xl shadow-slate-900/20 flex items-center justify-center gap-3 group text-lg mt-4"
                >
                  Submit Application
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Careers;
