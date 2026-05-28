import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Search, Filter } from 'lucide-react';

const Products = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', "Men's Wear", "Women's Wear", 'Kids Wear', 'Innerwear', 'Infant Wear'];

  const products = [
    { id: 1, title: "Premium Men's Tee", category: "Men's Wear", img: "/product/1.jpg", desc: "100% Organic Cotton" },
    { id: 2, title: "Women's Casual Knit", category: "Women's Wear", img: "/product/2.jpg", desc: "Breathable & Stylish" },
    { id: 3, title: "Kids Playwear Set", category: "Kids Wear", img: "/product/3.jpg", desc: "Durable & Colorful" },
    { id: 4, title: "Soft Infant Onesie", category: "Infant Wear", img: "/product/4.jpg", desc: "Ultra-soft Bamboo Fiber" },
    { id: 5, title: "Men's Polo Shirt", category: "Men's Wear", img: "/product/5.jpg", desc: "Classic Fit Pique" },
    { id: 6, title: "Women's Active Leggings", category: "Women's Wear", img: "/product/6.jpg", desc: "High-performance Knit" },
    { id: 7, title: "Premium Innerwear", category: "Innerwear", img: "/product/inner.jpg", desc: "Seamless Comfort" },
    { id: 8, title: "Kids Winter Hoodie", category: "Kids Wear", img: "/product/8.jpg", desc: "Warm & Cozy Fleece" },
  ];

  const filteredProducts = filter === 'All' ? products : products.filter(p => p.category === filter);

  return (
    <div className="products-page">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden bg-[#0d1b2a] pt-[70px]">
        <img
          src="/images/hero/products_hero.png"
          alt="Products Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="relative z-10 text-center px-6" data-aos="fade-up">
          <h1 className="text-white text-5xl md:text-8xl font-black mb-6 tracking-tighter">
            Our <span className="text-accent-orange">Collection</span>
          </h1>
          <p className="text-gray-300 text-xl max-w-[800px] mx-auto font-light leading-relaxed">
            From everyday essentials to premium fashion, explored through the lens of technical excellence.
          </p>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-20 bg-[#0d1b2a]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-8 py-3 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300 border ${filter === cat ? 'bg-accent-orange border-accent-orange text-white shadow-lg' : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-12 text-white text-sm focus:outline-none focus:border-accent-orange transition-all"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative h-[450px] rounded-[32px] overflow-hidden bg-[#152238] border border-white/5"
                >
                  <img src={product.img} alt={product.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a] via-transparent to-transparent opacity-80" />

                  <div className="absolute inset-x-0 bottom-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-accent-orange font-bold uppercase tracking-widest text-[10px] mb-2 block">{product.category}</span>
                    <h3 className="text-white text-xl font-bold mb-2">{product.title}</h3>
                    <p className="text-gray-400 text-xs mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">{product.desc}</p>
                    <button className="w-12 h-12 rounded-full bg-accent-orange text-white flex items-center justify-center transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 shadow-xl">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Custom Manufacturing CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-[#0d1b2a] text-4xl md:text-6xl font-black mb-8">Need <span className="text-accent-orange">Custom Manufacturing?</span></h2>
          <p className="text-gray-500 text-xl max-w-[700px] mx-auto mb-12 font-light">
            We specialize in large-scale OEM/ODM production. Let our design studio bring your brand's vision to life with world-class quality.
          </p>
          <button className="bg-accent-orange text-white px-12 py-5 rounded-full font-bold uppercase tracking-wider hover:bg-[#0d1b2a] transition-all shadow-xl">
            Request a Consultation
          </button>
        </div>
      </section>
    </div>
  );
};

export default Products;
