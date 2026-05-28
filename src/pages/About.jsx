import React, { useEffect, useState } from 'react';
import { 
  Shield, Globe, Users, Award, Target, Zap, 
  RefreshCw, FlaskConical, Printer, Scissors, 
  CheckCircle, PenTool, Layout, Box, 
  ArrowRight, Heart, BarChart3
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const About = () => {
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  const timelineNodes = [
    { icon: <RefreshCw />, label: 'Spinning', phase: 'Phase 01' },
    { icon: <Layout />, label: 'Knitting', phase: 'Phase 02' },
    { icon: <FlaskConical />, label: 'Processing', phase: 'Phase 03' },
    { icon: <Printer />, label: 'Printing', phase: 'Phase 04' },
    { icon: <Award />, label: 'Embroidery', phase: 'Phase 05' },
    { icon: <Scissors />, label: 'Garmenting', phase: 'Phase 06' },
    { icon: <CheckCircle />, label: 'Testing', phase: 'Phase 07' },
    { icon: <PenTool />, label: 'Designing', phase: 'Phase 08' },
  ];

  const dashCards = [
    { 
      id: 1, 
      title: 'Integration', 
      subtitle: 'Fibre to Finish', 
      desc: 'A vertically integrated pipeline covering spinning, knitting, processing, printing, and garmenting under one roof.' 
    },
    { 
      id: 2, 
      title: 'Scale', 
      subtitle: '7M Garments / Month', 
      desc: 'State-of-the-art infrastructure enabling us to efficiently produce and deliver on a massive global scale.' 
    },
    { 
      id: 3, 
      title: 'Global', 
      subtitle: 'Worldwide Export', 
      desc: "Partnering with the world's top retail and designer brands to deliver premium quality products globally." 
    },
    { 
      id: 4, 
      title: 'Ethics', 
      subtitle: 'Socially Responsible', 
      desc: 'Operating with the highest ethical standards, ensuring sustainability and social welfare in everything we do.' 
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-[#0d1b2a]">
        <img 
          src="/images/hero/about_hero.png" 
          alt="About Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="relative z-10 text-center px-6" data-aos="fade-up">
          <h1 className="text-white text-5xl md:text-8xl font-black mb-6 tracking-tighter">
            Our <span className="text-accent-orange">Story</span>
          </h1>
        </div>
      </section>

      {/* Kinetic Fiber Story (Light Section) */}
      <section className="kinetic-story-light">
        <div className="kinetic-ghost">INTEGRATED</div>
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="kinetic-panel" data-aos="fade-right">
              <span className="text-accent-orange font-bold uppercase tracking-[4px] text-xs mb-4 block">A Market Leader</span>
              <h2 className="text-[#0d1b2a] text-5xl md:text-7xl font-black mb-8 leading-tight">Sakthi Infra Tex</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-10 font-medium">
                One of India’s largest apparel manufacturers and exporters. We are a vertically integrated company with
                a large-scale state-of-the-art operation based in and around Tirupur. From fibre to
                the finished garment, we offer a premier one-stop solution.
              </p>

              <div className="kinetic-capacity flex items-center gap-10">
                <div className="val">7M</div>
                <div className="text">
                  <h3 className="text-[#0d1b2a] text-xl font-bold uppercase tracking-widest mb-2">Monthly Capacity</h3>
                  <p className="text-gray-500 font-medium">Sustainably producing 7 million garments with state-of-the-art infrastructure.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-aos="fade-left">
              {timelineNodes.map((node, i) => (
                <div key={i} className="flex items-center gap-5 group hover:translate-x-4 transition-transform duration-500">
                  <div className="w-16 h-16 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-accent-orange group-hover:bg-accent-orange group-hover:text-white transition-all duration-300 shadow-lg">
                    {React.cloneElement(node.icon, { size: 28 })}
                  </div>
                  <div>
                    <span className="text-[10px] text-accent-orange font-black uppercase tracking-[3px]">{node.phase}</span>
                    <h4 className="text-[#0d1b2a] text-xl font-bold m-0">{node.label}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values / Quantum Dashboard (Sphere Center - Dark) */}
      <section className="quantum-dashboard-image">
        <div className="max-w-[1400px] mx-auto px-6 w-full">
          <div className="relative">
            {/* Absolute Overlay for Perfect Centering */}
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
              <div className="quantum-hub-center" data-aos="zoom-in">
                <div className="hub-core-image pointer-events-auto">
                  <img src="/logo/logo.png" alt="Logo" className="h-14 w-auto object-contain brightness-0 invert mb-3" />
                </div>
              </div>
            </div>

            <div className="dashboard-grid-container relative z-10">
              {dashCards.map((card) => (
                <div 
                  key={card.id} 
                  className="dash-card-image"
                  data-aos="fade-up"
                  data-aos-delay={card.id * 100}
                >
                  <div className="card-bracket bracket-tl"></div>
                  <div className="card-bracket bracket-tr"></div>
                  <div className="card-bracket bracket-bl"></div>
                  <div className="card-bracket bracket-br"></div>
                  
                  <div className="flex flex-col h-full">
                    <h3 className="text-white text-5xl font-black mb-2 uppercase tracking-tight">{card.title}</h3>
                    <span className="text-accent-orange font-bold uppercase tracking-[4px] text-xs mb-8">{card.subtitle}</span>
                    <p className="text-gray-400 text-lg font-medium leading-relaxed max-w-[400px]">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Journey Section (Light Section) */}
      <section className="journey-legacy-light">
        <div className="j-bg-text-about">LEGACY</div>
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8">
              <div className="j-glass-card" data-aos="fade-right">
                <h2 className="text-accent-orange text-6xl md:text-8xl font-black mb-12">Our Journey</h2>
                <div className="space-y-12">
                  <div className="relative pl-8">
                    <div className="j-timeline-point"></div>
                    <p className="text-[#0d1b2a] text-xl leading-relaxed font-bold">
                      Mr. G. Sakthivel, our founder and group chairman, established Sakthi Infra Tex nearly more than 30 years ago in Perundurai — a small village situated in the South Indian state of Tamil Nadu.
                    </p>
                  </div>
                  <div className="relative pl-8">
                    <div className="j-timeline-point"></div>
                    <p className="text-gray-600 text-lg leading-relaxed font-medium">
                      Driven by a commitment to quality and excellence, the company has achieved remarkable growth under his
                      dynamic and visionary leadership. What began with humble beginnings has now transformed into a global
                      enterprise, with an impressive expansion across multiple state-of-the-art facilities. The group's
                      consistent focus on innovation and customer satisfaction has enabled it to stay ahead of the curve,
                      continuously adapting to the changing needs of customers and ensuring long-term success.
                    </p>
                  </div>
                  <div className="relative pl-8">
                    <div className="j-timeline-point"></div>
                    <p className="text-[#0d1b2a] text-xl font-black">
                      His vision and enterprise have transformed the company into one of the largest apparel manufacturers in India.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-6" data-aos="fade-left">
              <div className="j-stat-card">
                <span className="j-number">30+</span>
                <span className="j-label">Years of Excellence</span>
              </div>
              <div className="j-stat-card">
                <span className="j-number text-[#0d1b2a] flex items-center gap-3">
                  <Globe className="text-accent-orange" /> Global
                </span>
                <span className="j-label">Enterprise Footprint</span>
              </div>
              <div className="j-stat-card">
                <span className="j-number text-[#0d1b2a] flex items-center gap-3">
                  <Target className="text-accent-orange" /> Top-Tier
                </span>
                <span className="j-label">Manufacturer in India</span>
              </div>
              <div className="mt-8">
                <button className="w-full py-6 bg-accent-orange text-white font-black uppercase tracking-widest rounded-3xl hover:bg-[#0d1b2a] transition-all duration-500 shadow-2xl flex items-center justify-center gap-4 group">
                  Contact Our Team <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
