import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Globe, Link as LinkIcon, Tags, RefreshCw, Users, Handshake, Truck, ArrowRight, ArrowLeft, Zap, Cpu, Waves, Star, Scissors, Box, Droplets, Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const certsTop = [
  { src: '/cert/social.png', alt: 'Social' },
  { src: '/cert/bci.png', alt: 'BCI' },
  { src: '/cert/bsci.png', alt: 'BSCI' },
  { src: '/cert/disney.png', alt: 'Disney' },
  { src: '/cert/gots.png', alt: 'GOTS' },
  { src: '/cert/higg.png', alt: 'Higg' },
  { src: '/cert1/amfori.png', alt: 'Amfori', style: { width: '55%' } },
  { src: '/cert1/bleand.png', alt: 'Bleand', style: { width: '55%' } },
  { src: '/cert1/cotton-aus.png', alt: 'Cotton Aus', style: { width: '55%' } },
  { src: '/cert1/cotton.png', alt: 'Cotton', style: { width: '55%' } },
];

const certsBottom = [
  { src: '/cert/ics.png', alt: 'ICS' },
  { src: '/cert/member.png', alt: 'Member' },
  { src: '/cert/okeon.jpg', alt: 'Okeon' },
  { src: '/cert/sedex.png', alt: 'Sedex' },
  { src: '/cert/sgs.png', alt: 'SGS' },
  { src: '/cert/wrap.png', alt: 'Wrap' },
  { src: '/cert1/ec.png', alt: 'EC', style: { width: '55%' } },
  { src: '/cert1/fda.png', alt: 'FDA', style: { width: '55%' } },
  { src: '/cert1/grs.png', alt: 'GRS', style: { width: '55%' } },
  { src: '/cert1/organic.png', alt: 'Organic', style: { width: '55%' } },
  { src: '/cert1/recycle-bleand.png', alt: 'Recycle Bleand', style: { width: '55%' } },
  { src: '/cert1/recycle.png', alt: 'Recycle', style: { width: '55%' } },
  { src: '/cert1/sa.png', alt: 'SA', style: { width: '55%' } },
];

const Home = () => {
  const [activeTab, setActiveTab] = useState('sustain');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const lookbookRef = useRef(null);
  const videoRef = useRef(null);
  const progressRef = useRef(null);

  // Auto-switch sustainability tabs
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev === 'sustain' ? 'csr' : 'sustain'));
    }, 5000);
    AOS.refresh();
    return () => clearInterval(interval);
  }, []);

  // Initialize AOS
  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  // Hero Video & Fiber Canvas Logic
  useEffect(() => {
    const video = videoRef.current;
    const progress = progressRef.current;
    if (!video || !progress) return;

    // Fiber Canvas
    const canvas = document.getElementById('fiberCanvas');
    const ctx = canvas?.getContext('2d');
    let fibers = [];
    let animationFrameId;

    if (canvas && ctx) {
      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      window.addEventListener('resize', resize);
      resize();

      class Fiber {
        constructor() { this.reset(); }
        reset() {
          this.x = Math.random() * canvas.width;
          this.y = Math.random() * canvas.height;
          this.length = Math.random() * 80 + 20;
          this.speed = Math.random() * 0.5 + 0.1;
          this.opacity = Math.random() * 0.3 + 0.1;
          this.angle = Math.random() * Math.PI * 2;
          this.spin = Math.random() * 0.01 - 0.005;
        }
        update() {
          this.y -= this.speed;
          this.angle += this.spin;
          if (this.y < -this.length) this.reset();
        }
        draw() {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(165, 180, 252, ${this.opacity})`;
          ctx.lineWidth = 0.5;
          const x2 = this.x + Math.cos(this.angle) * this.length;
          const y2 = this.y + Math.sin(this.angle) * this.length;
          ctx.moveTo(this.x, this.y);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }

      for (let i = 0; i < 40; i++) fibers.push(new Fiber());

      const animateFibers = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        fibers.forEach(f => { f.update(); f.draw(); });
        animationFrameId = requestAnimationFrame(animateFibers);
      };
      animateFibers();
    }

    const updateProgress = () => {
      if (video.duration) {
        const pct = (video.currentTime / video.duration) * 100;
        progress.style.width = `${pct}%`;
      }
    };

    video.addEventListener('timeupdate', updateProgress);

    // Delay video play slightly to prevent freezing on mount
    setTimeout(() => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Auto-play prevented or delayed:", error);
        });
      }
    }, 100);

    return () => {
      video.removeEventListener('timeupdate', updateProgress);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const [isScrubbing, setIsScrubbing] = useState(false);

  const handleTimelineUpdate = (e) => {
    if (videoRef.current) {
      const timeline = document.getElementById('videoTimeline');
      if (!timeline) return;
      const rect = timeline.getBoundingClientRect();
      const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      videoRef.current.currentTime = pos * videoRef.current.duration;
    }
  };

  const handleTimelineMouseDown = (e) => {
    setIsScrubbing(true);
    handleTimelineUpdate(e);
  };

  useEffect(() => {
    if (isScrubbing) {
      const handleMouseMove = (e) => handleTimelineUpdate(e);
      const handleMouseUp = () => setIsScrubbing(false);

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isScrubbing]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const skip = (amount) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, Math.min(videoRef.current.duration, videoRef.current.currentTime + amount));
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  // Magnetic and Reveal Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.15 }
    );

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    // Capabilities Workflow Animation Logic
    const wfSection = document.getElementById('capabilities');
    const flowPath = wfSection?.querySelector('.glowing-flow');
    if (flowPath) {
      const length = flowPath.getTotalLength();
      flowPath.style.strokeDasharray = length;
      flowPath.style.strokeDashoffset = length;

      const wfObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            flowPath.style.transition = 'stroke-dashoffset 3s ease-in-out';
            flowPath.style.strokeDashoffset = '0';
          }
        });
      }, { threshold: 0.5 });

      wfObserver.observe(wfSection);
    }

    // Magnetic Buttons
    const handleMagnetic = (e) => {
      const btn = e.currentTarget;
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    };

    const resetMagnetic = (e) => {
      e.currentTarget.style.transform = 'translate(0, 0)';
    };

    const magneticBtns = document.querySelectorAll('.btn-primary, .btn-secondary, .magnetic-btn');
    magneticBtns.forEach(btn => {
      btn.addEventListener('mousemove', handleMagnetic);
      btn.addEventListener('mouseleave', resetMagnetic);
    });

    // Parallax Scroll Effect for Artifact Cards
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const cards = document.querySelectorAll('.artifact-card');
      cards.forEach((card, index) => {
        const speed = 0.05 + (index * 0.02);
        const yPos = -(scrolled * speed);
        card.style.transform = `translateY(${yPos}px) rotate(var(--rot, 0deg))`;
      });
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
      window.removeEventListener('scroll', handleScroll);
      magneticBtns.forEach(btn => {
        btn.removeEventListener('mousemove', handleMagnetic);
        btn.removeEventListener('mouseleave', resetMagnetic);
      });
    };
  }, []);

  const scrollLookbook = (direction) => {
    if (lookbookRef.current) {
      const scrollAmount = lookbookRef.current.offsetWidth * 0.5;
      lookbookRef.current.scrollBy({
        left: direction === 'next' ? scrollAmount : -scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="home-page overflow-x-hidden">
      {/* Hero Section */}
      <section className="hero relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0d1b2a] pt-[70px]">
        <canvas id="fiberCanvas" className="absolute inset-0 z-0 pointer-events-none opacity-40"></canvas>

        <video
          ref={videoRef}
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover opacity-60 z-0"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src="/Video/Sakthi Infratex Group.mp4" type="video/mp4" />
        </video>

        {/* Video Timeline */}
        <div className="video-timeline" id="videoTimeline" onMouseDown={handleTimelineMouseDown}>
          <div className="timeline-progress" ref={progressRef}></div>
        </div>

        {/* Video Controls */}
        <div className="video-controls">
          <button className="magnetic-btn" onClick={() => skip(-10)}> <RotateCcw size={20} /> </button>
          <button className="magnetic-btn" onClick={togglePlay}>
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button className="magnetic-btn" onClick={() => skip(10)}> <RotateCw size={20} /> </button>
          <button className="magnetic-btn" onClick={toggleMute}>
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>
      </section>

      {/* ABOUT SECTION: THE ARTISAN ATELIER */}
      <section className="about reveal" id="about">
        {/* Floating Artifact Stream */}
        <div className="artifact-stream">
          <div className="artifact-card art-1" style={{ '--rot': '-5deg' }}>
            <img src="/images/knit.jpg" alt="Fabric" />
            <span className="artifact-label">Premium Knit</span>
          </div>
          <div className="artifact-card art-2" style={{ '--rot': '7deg' }}>
            <img src="/images/spinn1.jpg" alt="Spinning" />
            <span className="artifact-label">Precision Spinning</span>
          </div>
          <div className="artifact-card art-3" style={{ '--rot': '-3deg' }}>
            <img src="/images/fabric1.jpg" alt="Texture" />
            <span className="artifact-label">Texture Audit</span>
          </div>
          <div className="artifact-card art-4" style={{ '--rot': '5deg' }}>
            <img src="/images/Processing.jpg" alt="Processing" />
            <span className="artifact-label">Final Treatment</span>
          </div>
        </div>

        <div className="about-container">
          <div className="atelier-monolith">
            <span className="monolith-label">Heritage & Innovation</span>
            <h2 className="text-white text-4xl md:text-6xl lg:text-8xl font-extrabold mb-8 leading-tight">
              The Fabric of <br />Excellence
            </h2>

            <div className="wipe-narrative">
              <p>Since 1998, Sakthi Infra Tex has been at the forefront of the textile industry, combining traditional craftsmanship with cutting-edge technology to deliver lifestyle apparel that exceeds global standards.</p>
              <p>Based in the heart of Tamil Nadu's industrial hub, we empower global fashion brands through our state-of-the-art facilities and a dedicated workforce of thousands, ensuring every garment meets rigorous quality benchmarks.</p>
            </div>

            {/* Pinned Technical Notes */}
            <div className="pinned-grid">
              <div className="pinned-note">
                <h4>Scale</h4>
                <h3>500,000+</h3>
                <p>Square feet of modern manufacturing infrastructure.</p>
              </div>
              <div className="pinned-note">
                <h4>Precision</h4>
                <h3>Zero-Defect</h3>
                <p>Multi-stage quality control matching retail benchmarks.</p>
              </div>
              <div className="pinned-note">
                <h4>Ethics</h4>
                <h3>Sustainable</h3>
                <p>Eco-friendly processes and ethical labor practices.</p>
              </div>
              <div className="pinned-note">
                <h4>Network</h4>
                <h3>Global</h3>
                <p>Trusted partner for premium brands across 5 continents.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES SECTION: CONNECTED WORKFLOW (SAAS) */}
      <section className="saas-workflow-section reveal" id="capabilities">
        <div className="saas-ambient-glow" style={{ top: '-10%', left: '-10%' }}></div>
        <div className="saas-ambient-glow" style={{ bottom: '-10%', right: '-10%' }}></div>

        <div className="workflow-container">
          <div className="workflow-header" data-aos="fade-up">
            <span className="text-accent-orange font-bold uppercase tracking-widest text-xs mb-4 block">Advanced Infrastructure</span>
            <h2 className="text-white text-4xl md:text-6xl font-extrabold mb-4 uppercase">Capabilities</h2>
            <p className="text-gray-400 text-lg max-w-[600px] mx-auto">Integrate. Automate. Scale manufacturing flawlessly from fiber to finished fashion.</p>
          </div>

          <div className="workflow-grid-wrapper">
            <svg className="workflow-path-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--accent-orange)" />
                  <stop offset="100%" stopColor="#4895ef" />
                </linearGradient>
              </defs>
              <path d="M 12.5,0 L 87.5,0 Q 98,0 98,50 Q 98,100 87.5,100 L 12.5,100" className="static-pipeline" vectorEffect="non-scaling-stroke" />
              <path d="M 12.5,0 L 87.5,0 Q 98,0 98,50 Q 98,100 87.5,100 L 12.5,100" className="glowing-flow" vectorEffect="non-scaling-stroke" />
            </svg>

            {/* ROW 1 (L to R) */}
            <div className="workflow-node node-1" data-aos="fade-up" data-aos-delay="50">
              <div className="node-image-wrapper">
                <div className="pulse-ring"></div>
                <img src="/images/spinn1.jpg" alt="Spinning" loading="lazy" />
              </div>
              <h4>SPINNING</h4>
              <p>Automated precision producing high-tenacity yarns defining global fashion.</p>
              <div className="tech-pill"> <Zap size={12} /> 10M YARNS/DAY</div>
            </div>

            <div className="workflow-node node-2" data-aos="fade-up" data-aos-delay="100">
              <div className="node-image-wrapper">
                <div className="pulse-ring"></div>
                <img src="/images/Knitting.jpg" alt="Knitting" loading="lazy" />
              </div>
              <h4>CIRCULAR KNITTING</h4>
              <p>Advanced rhythmic engineering creating fabrics with luxury hand-feel.</p>
              <div className="tech-pill"> <Cpu size={12} /> 32G HIGH GAUGE</div>
            </div>

            <div className="workflow-node node-3" data-aos="fade-up" data-aos-delay="150">
              <div className="node-image-wrapper">
                <div className="pulse-ring"></div>
                <img src="/images/fab1.jpg" alt="Fabric" loading="lazy" />
              </div>
              <h4>PROCESSING</h4>
              <p>Innovative finishing ensuring brilliance and unmatched durability metrics.</p>
              <div className="tech-pill"> <Waves size={12} /> ZERO DISCHARGE</div>
            </div>

            <div className="workflow-node node-4" data-aos="fade-up" data-aos-delay="200">
              <div className="node-image-wrapper">
                <div className="pulse-ring"></div>
                <img src="/images/preemp.jpg" alt="Embroidery" loading="lazy" />
              </div>
              <h4>EMBROIDERY</h4>
              <p>Handling complex multi-thread designs with absolute algorithmic accuracy.</p>
              <div className="tech-pill"> <Star size={12} /> 2K STITCH/MIN</div>
            </div>

            {/* ROW 2 (R to L via Grid CSS) */}
            <div className="workflow-node node-8" data-aos="fade-up" data-aos-delay="400">
              <div className="node-image-wrapper">
                <div className="pulse-ring"></div>
                <img src="/images/Design-Studio.jpg" alt="Design" loading="lazy" />
              </div>
              <h4>FUTURE STUDIO</h4>
              <p>Collaborative conceptualization for next-generation trend forecasting.</p>
              <div className="tech-pill"> <Box size={12} /> 3D RENDERING</div>
            </div>

            <div className="workflow-node node-7" data-aos="fade-up" data-aos-delay="350">
              <div className="node-image-wrapper">
                <div className="pulse-ring"></div>
                <img src="/images/Testing.jpg" alt="Testing" loading="lazy" />
              </div>
              <h4>TESTING</h4>
              <p>Rigorous protocols ensuring 100% compliance with international safety.</p>
              <div className="tech-pill"> <Shield size={12} /> 6-STAGE AUDIT</div>
            </div>

            <div className="workflow-node node-6" data-aos="fade-up" data-aos-delay="300">
              <div className="node-image-wrapper">
                <div className="pulse-ring"></div>
                <img src="/images/Garmenting.jpg" alt="Garmenting" loading="lazy" />
              </div>
              <h4>GARMENTING</h4>
              <p>Final assembly masterclass combining craftsmanship with lean engineering.</p>
              <div className="tech-pill"> <Scissors size={12} /> ISO 9001:2015</div>
            </div>

            <div className="workflow-node node-5" data-aos="fade-up" data-aos-delay="250">
              <div className="node-image-wrapper">
                <div className="pulse-ring"></div>
                <img src="/images/printing.jpg" alt="Printing" loading="lazy" />
              </div>
              <h4>ADVANCED PRINTING</h4>
              <p>Vibrant eco-certified technology bringing designs to life with sharp detail.</p>
              <div className="tech-pill"> <Droplets size={12} /> 12-COLOR TECH</div>
            </div>
          </div>
        </div>
      </section>

      {/* ADVANTAGES SECTION: PREMIUM BENTO GRID */}
      <section className="advantages-bento reveal" id="advantages">
        <div className="container">
          <div className="header" data-aos="fade-up">
            <h2 className="text-[#0d1b2a] text-4xl md:text-5xl font-extrabold mb-4">Strategic <span className="text-accent-orange">Advantages</span></h2>
            <p className="text-gray-600 text-lg">Architected for global scale and manufacturing precision.</p>
          </div>

          <div className="bento-grid">
            <div className="bento-card card-core" data-aos="fade-up">
              <div className="top-icon"> <Shield size={24} /> </div>
              <h3 className="text-[#0d1b2a]">Core Strength</h3>
              <p className="text-gray-600">Upholding global standards of technical excellence and manufacturing precision across our entire supply chain.</p>
              <div className="bg-icon"> <Shield /> </div>
            </div>

            <div className="bento-card card-op" data-aos="fade-up" data-aos-delay="100">
              <div className="top-icon"> <Globe size={24} /> </div>
              <h3 className="text-[#0d1b2a]">Scale</h3>
              <p className="text-gray-600">Infrastructure built to handle massive global demand effortlessly.</p>
              <div className="bg-icon"> <Globe /> </div>
            </div>

            <div className="bento-card card-vi" data-aos="fade-up" data-aos-delay="200">
              <div className="top-icon"> <LinkIcon size={24} /> </div>
              <h3 className="text-[#0d1b2a]">Control</h3>
              <p className="text-gray-600">Vertical integration for yarn-to-garment oversight.</p>
              <div className="bg-icon"> <LinkIcon /> </div>
            </div>

            <div className="bento-card card-price" data-aos="zoom-in">
              <div className="text-center">
                <div className="top-icon mx-auto" style={{ background: '#e67e22', color: '#fff' }}> <Tags size={32} /> </div>
                <h3 className="text-[#0d1b2a]">Strategic Pricing</h3>
                <p className="text-gray-600">Cost-effective manufacturing delivering massive scale without compromising on material quality.</p>
              </div>
              <div className="bg-icon"> <Tags /> </div>
            </div>

            <div className="bento-card card-flex" data-aos="fade-up" data-aos-delay="100">
              <div className="top-icon"> <RefreshCw size={24} /> </div>
              <h3 className="text-[#0d1b2a]">Flexible Production</h3>
              <p className="text-gray-600">Agile production lines tailored to meet the fluctuating needs of top fashion brands globally.</p>
              <div className="bg-icon"> <RefreshCw /> </div>
            </div>

            <div className="bento-card card-team" data-aos="fade-up" data-aos-delay="200">
              <div className="top-icon"> <Users size={24} /> </div>
              <h3 className="text-[#0d1b2a]">Team</h3>
              <p className="text-gray-600">Workforce dedicated to precision in every stitch.</p>
              <div className="bg-icon"> <Users /> </div>
            </div>

            <div className="bento-card card-collab" data-aos="fade-up" data-aos-delay="300">
              <div className="top-icon"> <Handshake size={24} /> </div>
              <h3 className="text-[#0d1b2a]">Partners</h3>
              <p className="text-gray-600">Woven partnerships with industry leaders.</p>
              <div className="bg-icon"> <Handshake /> </div>
            </div>

            <div className="bento-card card-rapid" data-aos="fade-up">
              <div className="top-icon"> <Truck size={32} /> </div>
              <div className="content">
                <h3 className="text-[#0d1b2a]">Seamless Logistics</h3>
                <p className="text-gray-600">Fast-tracked logistical system ensuring your products reach the market on time, integrated directly with shipping lines.</p>
              </div>
              <div className="bg-icon"> <Truck /> </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Tabs */}
      <section className="py-24 bg-[#0d1b2a] reveal">
        <div className="max-w-[1300px] mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-white text-4xl md:text-5xl font-extrabold mb-4">Sustainability & <span className="text-accent-orange">CSR</span></h2>
            <p className="text-gray-400 text-lg">A mark of our commitment to the future.</p>
          </div>

          <div className="bg-[#152238] rounded-[40px] overflow-hidden border border-white/10 shadow-2xl grid grid-cols-1 lg:grid-cols-2 min-h-[600px]" data-aos="fade-up" data-aos-delay="200">
            {/* Image Side */}
            <div className="relative overflow-hidden h-[300px] lg:h-auto">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeTab}
                  src={activeTab === 'sustain'
                    ? "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200"
                    : "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200"}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Content Side */}
            <div className="p-10 md:p-16 flex flex-col">
              <div className="flex border-b border-white/10 mb-10">
                <button
                  onClick={() => setActiveTab('sustain')}
                  className={`flex-1 py-4 text-sm font-bold uppercase tracking-[3px] transition-all relative ${activeTab === 'sustain' ? 'text-accent-orange' : 'text-gray-500'}`}
                >
                  Sustainability
                  {activeTab === 'sustain' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-accent-orange" />}
                </button>
                <button
                  onClick={() => setActiveTab('csr')}
                  className={`flex-1 py-4 text-sm font-bold uppercase tracking-[3px] transition-all relative ${activeTab === 'csr' ? 'text-accent-orange' : 'text-gray-500'}`}
                >
                  Community CSR
                  {activeTab === 'csr' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-accent-orange" />}
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="flex-grow"
                >
                  {activeTab === 'sustain' ? (
                    <>
                      <h3 className="text-white text-3xl font-extrabold mb-6">Environmental Commitment</h3>
                      <p className="text-gray-400 text-lg font-medium leading-relaxed mb-10">
                        Sustainability encapsulates our entire work ethos; it dictates all business decisions from investment into new machinery, to adopting zero-waste work methods. All this is an effort to deliver sustainably produced products and reduce our carbon footprint.
                      </p>
                      <div className="grid grid-cols-2 gap-10 pt-10 border-t border-white/10">
                        <div>
                          <h4 className="text-accent-orange text-4xl font-black mb-2">100K+</h4>
                          <span className="text-white text-xs font-bold uppercase tracking-widest">Trees Planted</span>
                        </div>
                        <div>
                          <h4 className="text-accent-orange text-4xl font-black mb-2">25+</h4>
                          <span className="text-white text-xs font-bold uppercase tracking-widest">Global Projects</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <h3 className="text-white text-3xl font-extrabold mb-6">Community Impact</h3>
                      <p className="text-gray-400 text-lg font-medium leading-relaxed mb-10">
                        Our CSR programs actively give back to our employees and surrounding communities — providing access to healthcare, education, and empowering the next generation of textile artisans across the region.
                      </p>
                      <div className="grid grid-cols-2 gap-10 pt-10 border-t border-white/10">
                        <div>
                          <h4 className="text-accent-orange text-4xl font-black mb-2">50+</h4>
                          <span className="text-white text-xs font-bold uppercase tracking-widest">CSR Programs</span>
                        </div>
                        <div>
                          <h4 className="text-accent-orange text-4xl font-black mb-2">12K+</h4>
                          <span className="text-white text-xs font-bold uppercase tracking-widest">Lives Touched</span>
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="py-24 bg-[#f8f8ff] overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8" data-aos="fade-up">
            <div className="max-w-[600px]">
              <span className="text-accent-orange font-bold uppercase tracking-widest text-xs mb-4 block">Our Collection</span>
              <h2 className="text-[#0d1b2a] text-4xl md:text-5xl font-extrabold mb-6">Knitted Wear <span className="text-accent-orange">Reimagined</span></h2>
              <p className="text-gray-600 text-lg">Modern knitted collections for infants, kids, men and women — crafted with precision and comfort.</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => scrollLookbook('prev')} className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center text-[#0d1b2a] hover:bg-accent-orange hover:border-accent-orange transition-all duration-300">
                <ArrowLeft size={24} />
              </button>
              <button onClick={() => scrollLookbook('next')} className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center text-[#0d1b2a] hover:bg-accent-orange hover:border-accent-orange transition-all duration-300">
                <ArrowRight size={24} />
              </button>
            </div>
          </div>

          <div
            ref={lookbookRef}
            className="flex gap-8 overflow-x-auto pb-10 scrollbar-hide snap-x snap-mandatory"
          >
            {[
              { id: 1, title: "Men's Wear", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800", desc: "Premium casual and formal knitted collections" },
              { id: 2, title: "Women's Wear", img: "/images/9.jpg", desc: "Stylish, comfortable and timeless collections" },
              { id: 3, title: "Kids Wear", img: "/images/1.jpg", desc: "Comfortable, vibrant and playful designs" },
              { id: 4, title: "Innerwear", img: "/images/3.jpg", desc: "Premium comfort wear crafted to last" },
            ].map((item) => (
              <div key={item.id} className="min-w-[300px] md:min-w-[400px] h-[550px] relative rounded-[32px] overflow-hidden group snap-start" data-aos="fade-up" data-aos-delay={item.id * 100}>
                <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a] via-transparent to-transparent opacity-80" />
                <div className="absolute inset-x-0 bottom-0 p-10 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-accent-orange font-bold uppercase tracking-widest text-xs mb-2 block">{item.title}</span>
                  <h3 className="text-white text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">{item.desc}</p>
                  <button className="text-white text-sm font-bold flex items-center gap-2 group/btn">
                    Explore Collection <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* READY TO PARTNER SECTION */}
      <section className="certification-section reveal" id="contact">
        <div className="cert-partner-inner">
          {/* Left: Headline + CTA */}
          <div className="cert-partner-content" data-aos="fade-right">
            <span className="cert-partner-eyebrow">Start a Conversation</span>
            <h2 className="text-white">Ready to Partner <span>With Us?</span></h2>
            <p className="text-gray-300">
              Join hundreds of global brands that trust Sakthi Infra Tex for premium textile manufacturing solutions. Let's
              create something exceptional — on time, on quality, at scale.
            </p>
            <div className="cert-partner-btns">
              <button className="partner-btn-primary magnetic-btn">
                Get in Touch <ArrowRight size={18} />
              </button>
              <button className="partner-btn-secondary magnetic-btn">
                Download Brochure
              </button>
            </div>
          </div>

          {/* Right: Trust Stats */}
          <div className="cert-partner-stats" data-aos="fade-left">
            <div className="cert-stat-block">
              <h3>500+</h3>
              <span>Global Brand Partners</span>
            </div>
            <div className="cert-stat-block">
              <h3>25+</h3>
              <span>Years of Excellence</span>
            </div>
            <div className="cert-stat-block">
              <h3>99%</h3>
              <span>On-Time Delivery Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS SHOWCASE */}
      <section className="certifications-showcase">
        <div className="cert-title">
          <h2 className="reveal-text">Global <span className="highlight">Certifications</span></h2>
          <p className="reveal-text text-gray-500">Adhering to the highest international standards of quality and sustainability.</p>
        </div>

        <div className="cert-carousel-container">
          {/* Top Row: Scrolls Left */}
          <div className="cert-row top">
            {[...certsTop, ...certsTop].map((cert, index) => (
              <div key={`top-${index}`} className="cert-card-new">
                <div className="cert-logo-box">
                  <img src={cert.src} alt={cert.alt} style={cert.style} />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Row: Scrolls Right */}
          <div className="cert-row bottom">
            {[...certsBottom, ...certsBottom].map((cert, index) => (
              <div key={`bottom-${index}`} className="cert-card-new">
                <div className="cert-logo-box">
                  <img src={cert.src} alt={cert.alt} style={cert.style} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
