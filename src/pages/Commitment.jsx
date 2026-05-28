import React, { useEffect } from 'react';
import './Commitment.css';

const Commitment = () => {
  useEffect(() => {
    const galleryObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('s-active');
          galleryObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.s-reveal').forEach(el => galleryObserver.observe(el));

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.sus-reveal').forEach(el => revealObserver.observe(el));
  }, []);

  return (
    <div className="commitment-page light-theme">
      <section className="hero"
        style={{ backgroundImage: "url('/images/hero/commitment_hero.png')", backgroundPosition: "center", backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundAttachment: "fixed" }}>
        <h1 className="hero-big-text">Sakthi Infra Tex Cares<br/></h1>
      </section>

      {/* SUSTAINABILITY & CSR SECTION */}
      <section className="sustainability-section">
      {/* THE GO GREEN SECTION */}
      <div className="verdant-pulse-wrapper">
        <div className="bio-container">
          <div className="bio-header sus-reveal" style={{ transitionDelay: "0.1s" }}>
            <div className="bio-tag">INTEGRATED IMPACT // V.4.0</div>
            <h2 className="bio-title">Sustainability <span>&amp;</span> CSR</h2>
            <p className="bio-desc">Scaling our industrial legacy with a deep-rooted commitment to environmental equilibrium and community vitalization.</p>
          </div>

          <div className="bio-cell-grid">
            {/* Module 1 */}
            <div className="bio-cell sus-reveal" style={{ transitionDelay: "0.2s" }}>
              <div className="cell-glow"></div>
              <span className="cell-label">SYSTEM_01 // ENERGY</span>
              <div className="cell-icon"><i className="fas fa-plug"></i></div>
              <div className="cell-inner">
                <h3>Renewable Energy Leader</h3>
                <p>Implementing wind turbines and solar parks that generate a surplus of clean energy, offsetting our entire industrial footprint.</p>
              </div>
            </div>

            {/* Module 2 */}
            <div className="bio-cell sus-reveal" style={{ transitionDelay: "0.3s" }}>
              <div className="cell-glow"></div>
              <span className="cell-label">SYSTEM_02 // HEALTH</span>
              <div className="cell-icon"><i className="fas fa-hospital-alt"></i></div>
              <div className="cell-inner">
                <h3>Community Healthcare</h3>
                <p>Managing the region's first MEUD dispensary, providing critical medical services and medicines to our industrial family and locals.</p>
              </div>
            </div>

            {/* Module 3 */}
            <div className="bio-cell sus-reveal" style={{ transitionDelay: "0.4s" }}>
              <div className="cell-glow"></div>
              <span className="cell-label">SYSTEM_03 // WELLNESS</span>
              <div className="cell-icon"><i className="fas fa-hand-holding-heart"></i></div>
              <div className="cell-inner">
                <h3>Regular Health Camps</h3>
                <p>Conducting recurring eye and blood donation camps across our campuses to sustain the physiological well-being of the region.</p>
              </div>
            </div>

            {/* Module 4 */}
            <div className="bio-cell sus-reveal" style={{ transitionDelay: "0.5s" }}>
              <div className="cell-glow"></div>
              <span className="cell-label">SYSTEM_04 // LOGISTICS</span>
              <div className="cell-icon"><i className="fas fa-map-marked-alt"></i></div>
              <div className="cell-inner">
                <h3>Employee Commute</h3>
                <p>Providing a fleet of dedicated transit for safe, consistent connectivity between rural centers and our manufacturing hubs.</p>
              </div>
            </div>

            {/* Module 5 (Wide) */}
            <div className="bio-cell cell-wide sus-reveal" style={{ transitionDelay: "0.6s" }}>
              <div className="cell-glow"></div>
              <span className="cell-label">SYSTEM_05 // ECOLOGY</span>
              <div className="cell-icon"><i className="fas fa-chart-pie"></i></div>
              <div className="cell-inner">
                <h3>Climate Resilience</h3>
                <p>Conducting massive tree plantation initiatives and carbon-reduction audits to engineer a future-proof, climate-resilient manufacturing landscape for India.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </section>

      {/* OPERATIONAL INTEGRITY SECTION (MERGED FROM DNA) */}
      <section className="operational-integrity-section" style={{ padding: "120px 0", background: "#fff" }}>
        <div className="bio-container">
          <div className="bio-header sus-reveal" style={{ transitionDelay: "0.1s" }}>
            <div className="bio-tag">OPERATIONAL EXCELLENCE // V.1.0</div>
            <h2 className="bio-title">Operational <span>Integrity</span></h2>
            <p className="bio-desc">Our commitment extends beyond sustainability to the very pulse of our operations—ensuring 100% reliability through our OTIF (On Time In Full) standard.</p>
          </div>

          <div className="bio-cell-grid">
            {/* OTIF Core */}
            <div className="bio-cell sus-reveal" style={{ transitionDelay: "0.2s" }}>
              <div className="cell-glow"></div>
              <span className="cell-label">SYSTEM_06 // PERFORMANCE</span>
              <div className="cell-icon"><i className="fas fa-tachometer-alt"></i></div>
              <div className="cell-inner">
                <h3>100% OTIF Mandate</h3>
                <p>Absolute reliability from fibre to garment. Even a 0.5% short shipment is considered a performance failure, driving a culture of relentless accountability.</p>
              </div>
            </div>

            {/* ERP Intelligence */}
            <div className="bio-cell sus-reveal" style={{ transitionDelay: "0.3s" }}>
              <div className="cell-glow"></div>
              <span className="cell-label">SYSTEM_07 // VISIBILITY</span>
              <div className="cell-icon"><i className="fas fa-microchip"></i></div>
              <div className="cell-inner">
                <h3>Top-Notch ERP Intelligence</h3>
                <p>Total transparency and meticulous oversight across all operational functions, providing real-time status tracking for every industrial lifecycle.</p>
              </div>
            </div>

            {/* Dynamic TNA */}
            <div className="bio-cell sus-reveal" style={{ transitionDelay: "0.4s" }}>
              <div className="cell-glow"></div>
              <span className="cell-label">SYSTEM_08 // PROACTIVE</span>
              <div className="cell-icon"><i className="fas fa-shield-alt"></i></div>
              <div className="cell-inner">
                <h3>Dynamic TNA Systems</h3>
                <p>Internal tracking systems engineered to identify potential bottlenecks early and resolve issues proactively, ensuring seamless customer delivery.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENTO GALLERY INJECTION */}
      <div id="sakthi-master-gallery">
        <div className="g-container">
          <div className="g-header">
            <span className="g-eyebrow">Visualizing Impact</span>
            <h2 className="g-title">Sustainability &amp; Community</h2>
          </div>

          <div className="g-bento-grid">
            <div className="g-item g-tall s-reveal">
              <img src="/commitment/csr.jpg" alt="Wind Energy" />
            </div>
            <div className="g-item s-reveal" style={{ transitionDelay: "0.1s" }}>
              <img src="/commitment/hospital.png" alt="Healthcare" />
            </div>
            <div className="g-item s-reveal" style={{ transitionDelay: "0.2s" }}>
              <img src="/commitment/blood.png" alt="Environment" />
            </div>
            <div className="g-item g-wide s-reveal" style={{ transitionDelay: "0.3s" }}>
              <img src="/commitment/round.png" alt="Solar Energy" />
            </div>
            <div className="g-item g-tall s-reveal" style={{ transitionDelay: "0.4s", gridRow: "1 / span 2" }}>
              <img src="/commitment/sus.jpg" alt="Transport" />
            </div>
            <div className="g-item g-big s-reveal" style={{ transitionDelay: "0.5s" }}>
              <img src="/commitment/round.png" alt="Forestry" />
            </div>
            <div className="g-item s-reveal" style={{ transitionDelay: "0.6s" }}>
              <img src="/commitment/people.png" alt="Water Management" />
            </div>
            <div className="g-item s-reveal" style={{ transitionDelay: "0.1s" }}>
              <img src="/commitment/people1.png" alt="Medical Camp" />
            </div>
            <div className="g-item s-reveal" style={{ transitionDelay: "0.2s" }}>
              <img src="/commitment/nature.png" alt="CSR" />
            </div>
            <div className="g-item s-reveal" style={{ transitionDelay: "0.3s" }}>
              <img src="/commitment/bus1.png" alt="Technology" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Commitment;
