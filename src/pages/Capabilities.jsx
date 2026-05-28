import React, { useEffect } from 'react';
import { Wind, Droplets, Leaf, Sun, Sprout, ArrowRight, Zap, Cpu, Waves, Star, Scissors } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Capabilities = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true
    });
  }, []);

  const pipeline = [
    {
      id: "01",
      title: "Spinning",
      desc: "Precision engineering meets traditional craft. Our automated spinning facilities produce high-tenacity yarns.",
      icon: <Zap size={32} className="text-[#0d1b2a]" />,
      img: "/images/spinn1.jpg"
    },
    {
      id: "02",
      title: "Knitting",
      desc: "Advanced rhythmic engineering creates fabrics with a luxury hand-feel using high-gauge machinery.",
      icon: <Cpu size={32} className="text-[#0d1b2a]" />,
      img: "/images/Knitting.jpg"
    },
    {
      id: "03",
      title: "Processing",
      desc: "Innovation in finishing. Eco-friendly units ensure color brilliance while adhering to zero-discharge metrics.",
      icon: <Waves size={32} className="text-[#0d1b2a]" />,
      img: "/images/Processing.jpg"
    },
    {
      id: "04",
      title: "Printing",
      desc: "From vibrant eco-certified prints to complex multi-thread designs with absolute algorithmic accuracy.",
      icon: <Star size={32} className="text-[#0d1b2a]" />,
      img: "/images/printing.jpg"
    },
    {
      id: "05",
      title: "Garmenting",
      desc: "Combining lean engineering with expert craftsmanship to assemble garments for global retail excellence.",
      icon: <Scissors size={32} className="text-[#0d1b2a]" />,
      img: "/images/Garmenting.jpg"
    }
  ];

  return (
    <div className="bg-white text-slate-800 min-h-screen font-sans selection:bg-[#4895ef] selection:text-white overflow-hidden pb-20">
      
      {/* 1. HERO - Full width background image like capabilits.html */}
      <section 
        className="relative h-[720px] w-full bg-cover bg-center bg-no-repeat flex items-end pb-[80px] pt-[100px]"
        style={{ backgroundImage: "url('/dna/dna.jpg')" }}
      >
        {/* Gradient Overlay */}
        <div 
          className="absolute inset-0 z-0" 
          style={{ background: "linear-gradient(180deg, rgba(15, 30, 61, 0.35) 0%, rgba(22, 43, 80, 0.7) 100%)" }}
        ></div>
        
        <h1 className="relative z-10 text-white text-[30px] md:text-[50px] font-semibold uppercase tracking-[1.5px] ml-6 md:ml-[100px] leading-[1.2] drop-shadow-2xl text-left" data-aos="fade-up">
          Our Capabilities.<br />
          From Yarn to Garments.
        </h1>
      </section>

      {/* 2. THE PIPELINE (Clean Alternating Rows) */}
      <section className="py-24 px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-24" data-aos="fade-up">
          <h2 className="text-4xl md:text-6xl font-black text-[#0d1b2a] mb-6 tracking-tight">The Vertical Pipeline</h2>
          <p className="text-slate-500 text-xl max-w-2xl mx-auto">A seamless journey optimizing resources, energy, and quality at every micro-stage of production.</p>
        </div>

        <div className="flex flex-col gap-24">
          {pipeline.map((step, index) => (
            <div 
              key={step.id} 
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 lg:gap-20`}
            >
              {/* Image Side */}
              <div className="w-full md:w-1/2" data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}>
                <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-slate-100">
                  <img src={step.img} alt={step.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full md:w-1/2 flex flex-col justify-center" data-aos="fade-up">
                <div className="flex items-center gap-6 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center shadow-sm border border-slate-100">
                    {step.icon}
                  </div>
                  <span className="text-6xl font-black text-black">{step.id}</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-[#0d1b2a] mb-6">{step.title}</h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-8 max-w-lg">
                  {step.desc}
                </p>
                <div className="w-12 h-1 bg-[#4895ef] rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. INFRASTRUCTURE & ETHOS (Minimal Cards) */}
      <section className="py-24 px-6 lg:px-16 max-w-7xl mx-auto border-t border-slate-100">
        <div className="text-center mb-20" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-black text-[#0d1b2a] mb-4 tracking-tight">Foundational Ethos</h2>
          <p className="text-slate-500 text-lg">The systems powering our manufacturing ecosystem.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-50 rounded-3xl p-10 border border-slate-100 hover:shadow-xl transition-all duration-300" data-aos="fade-up" data-aos-delay="0">
            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-[#4895ef] mb-6 shadow-sm">
              <Droplets size={28} />
            </div>
            <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">Zero Discharge</h3>
            <p className="text-slate-600 leading-relaxed">
              Our advanced effluent treatment plants recycle 100% of water used in processing, ensuring zero liquid discharge into the environment.
            </p>
          </div>

          <div className="bg-slate-50 rounded-3xl p-10 border border-slate-100 hover:shadow-xl transition-all duration-300" data-aos="fade-up" data-aos-delay="100">
            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-[#4895ef] mb-6 shadow-sm">
              <Sun size={28} />
            </div>
            <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">Clean Energy</h3>
            <p className="text-slate-600 leading-relaxed">
              Powered largely by captive wind mills and solar grids, significantly reducing our carbon footprint across all manufacturing stages.
            </p>
          </div>

          <div className="bg-slate-50 rounded-3xl p-10 border border-slate-100 hover:shadow-xl transition-all duration-300" data-aos="fade-up" data-aos-delay="200">
            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-[#4895ef] mb-6 shadow-sm">
              <Sprout size={28} />
            </div>
            <h3 className="text-2xl font-bold text-[#0d1b2a] mb-4">Eco-Fibers</h3>
            <p className="text-slate-600 leading-relaxed">
              Pioneering the use of organic cotton, recycled polyester, and biodegradable fibers without compromising on luxury or durability.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Capabilities;
