import './App.css';
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import coldDrink from './assets/coldrink.png';
import logo from './assets/logo.png'


function App() {
  return (
    <div>
      <SnapShotXWebsite />
    </div>
  );
}

export default App;



export const SnapShotXWebsite = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const sectionRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      // Throttle scroll updates using requestAnimationFrame
      requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Batch updates to visible sections
            requestAnimationFrame(() => {
              setVisibleSections(prev => new Set([...prev, entry.target.id]));
            });
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    sectionRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const products = [
    {
      id: 'lemon',
      title: 'LEMON',
      subtitle: 'LEMON ADDS A TANGY AND ZESTY TASTE, MAKING ANY COLD DRINK INSTANTLY REFRESHING.',
      color: 'bg-gradient-to-br from-yellow-400 to-orange-500',
      textColor: 'text-yellow-900',
      image: '🍋',
      fruits: ['🍋', '🍋', '🍋']
    },
    {
      id: 'shilajit',
      title: 'SHILAJIT',
      subtitle: 'SHILAJIT ADDS NATURAL ENERGY AND VITALITY, MAKING ANY COLD DRINK MORE REVITALIZING AND HEALTH-BOOSTING.',
      color: 'bg-gradient-to-br from-orange-400 to-orange-600',
      textColor: 'text-orange-900',
      image: '⚡',
      fruits: ['⚡', '⚡', '⚡', '⚡']
    },
    {
      id: 'tulsi',
      title: 'TULSI',
      subtitle: 'TULSI ADDS A SOOTHING AND AROMATIC TOUCH, MAKING ANY COLD DRINK MORE REFRESHING AND IMMUNITY-BOOSTING.',
      color: 'bg-gradient-to-br from-green-400 to-green-600',
      textColor: 'text-green-900',
      image: '🌿',
      fruits: ['🌿', '🌿', '🌿']
    },
    {
      id: 'carbohydrates',
      title: "CARBOHYDRATES",
      subtitle: 'CARBOHYDRATES PROVIDE INSTANT ENERGY, MAKING ANY COLD DRINK MORE REVITALIZING AND REPLENISHING.',
      color: 'bg-gradient-to-br from-pink-400 to-red-500',
      textColor: 'text-pink-900',
      image: '✨',
      fruits: ['✨', '✨', '✨', '✨']
    },
    {
      id: 'water',
      title: 'WATER',
      subtitle: 'WATER ACTS AS A PURE AND ESSENTIAL BASE, MAKING ANY COLD DRINK HYDRATING, REFRESHING, AND LIFE-GIVING.',
      color: 'bg-gradient-to-br from-purple-500 to-pink-500',
      textColor: 'text-purple-900',
      image: '💧',
      fruits: ['💧', '💧', '💧', '💧']
    }
  ];

  return (
    <div className="w-full overflow-x-hidden bg-black">
      {/* Navigation */}

      <nav className="fixed top-0 w-full z-50 transition-all duration-500"
        style={{
          backgroundColor: scrollY > 100 ? 'rgba(17, 24, 39, 0.95)' : 'transparent',
          backdropFilter: scrollY > 100 ? 'blur(20px)' : 'blur(0px)',
          boxShadow: scrollY > 100 ? '0 10px 40px rgba(0, 0, 0, 0.3)' : 'none',
          transform: scrollY > 100 ? 'translateY(0)' : 'translateY(0)'
        }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 sm:h-24">
            {/* Logo */}
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="relative">
                <div className="relative w-20 h-20 sm:w-28 sm:h-28 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                  <img src={logo} alt="SnapShotX Logo" className="w-full h-full object-contain" />
                </div>
              </div>
              {/* <div className="hidden sm:block">
                <div className="text-yellow-300 text-xs font-medium">
                  Herbal Drink
                </div>
              </div> */}
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
              {[
                // { name: 'Products', icon: '🍹', href: '#products' },
                // { name: 'Flavours', icon: '🍓', href: '#flavours' },
                { name: 'About', icon: '✨', href: '#about' },
              ].map(item => (
                <a key={item.name}
                  href={`#${item.name.toLowerCase()}`}
                  className="group relative px-4 lg:px-6 py-2.5 text-white font-semibold text-sm lg:text-base transition-all duration-300 hover:text-yellow-300">
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="hidden lg:inline text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.icon}
                    </span>
                    {item.name}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full opacity-0 group-hover:opacity-100 transform scale-0 group-hover:scale-100 transition-all duration-300" />
                </a>
              ))}

              {/* CTA Button */}
              <a href="#contact">
                <button className="ml-4 group relative px-6 py-2.5 bg-gradient-to-r from-yellow-400 to-orange-500 text-purple-900 font-bold text-sm lg:text-base rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden">
                  <span className="relative z-10">CONTACT NOW</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden relative w-12 h-12 flex items-center justify-center text-white bg-purple-600 bg-opacity-50 backdrop-blur-lg rounded-full hover:bg-opacity-70 transition-all duration-300">
              <div className="relative w-6 h-6">
                <span className={`absolute left-0 top-1 w-6 h-0.5 bg-white transform transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 top-2.5' : 'rotate-0'
                  }`} />
                <span className={`absolute left-0 top-2.5 w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`} />
                <span className={`absolute left-0 top-4 w-6 h-0.5 bg-white transform transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 top-2.5' : 'rotate-0'
                  }`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ${mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}>
          <div className="bg-gradient-to-b from-purple-900 via-purple-800 to-purple-900 bg-opacity-98 backdrop-blur-2xl border-t border-purple-600/30 shadow-2xl">
            {[
              { name: 'Products', icon: '🍹' },
              { name: 'Flavours', icon: '🍓' },
              { name: 'About', icon: '✨' },
              { name: 'Contact', icon: '💬' }
            ].map((item, index) => (
              <a key={item.name}
                href={`#${item.name.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="group flex items-center px-6 py-4 text-white hover:bg-purple-700 transition-all duration-300 border-b border-purple-600/20"
                style={{
                  transitionDelay: mobileMenuOpen ? `${index * 50}ms` : '0ms'
                }}>
                <span className="text-2xl mr-4 transform group-hover:scale-125 transition-transform duration-300">
                  {item.icon}
                </span>
                <span className="font-semibold text-lg group-hover:text-yellow-300 transition-colors duration-300">
                  {item.name}
                </span>
              </a>
            ))}
            <div className="p-6">
              <button className="w-full py-3.5 bg-gradient-to-r from-yellow-400 to-orange-500 text-purple-900 font-bold text-base rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                ORDER NOW
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Video Background */}
        <div className="absolute inset-0">
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-purple-600/70 to-cyan-500/60 z-10" />

          {/* Animated background elements simulating video effect */}
          <div className="absolute inset-0 overflow-hidden">
            {/* Moving gradient blobs - Optimized */}
            {[...Array(4)].map((_, i) => (
              <div key={i}
                className="absolute rounded-full blur-3xl will-change-transform"
                style={{
                  width: 400 + (i * 100),
                  height: 400 + (i * 100),
                  left: `${20 + (i * 20)}%`,
                  top: `${15 + (i * 25)}%`,
                  background: `radial-gradient(circle, ${['rgba(236, 72, 153, 0.3)', 'rgba(59, 130, 246, 0.3)',
                    'rgba(168, 85, 247, 0.3)', 'rgba(34, 211, 238, 0.3)'][i]
                    } 0%, transparent 70%)`,
                  animation: `videoFloat ${12 + i * 2}s ease-in-out infinite`,
                  animationDelay: `${i * -1.5}s`
                }} />
            ))}

            {/* Particle effect - Optimized */}
            {[...Array(15)].map((_, i) => (
              <div key={`particle-${i}`}
                className="absolute rounded-full bg-white will-change-transform"
                style={{
                  width: 4 + (i % 4),
                  height: 4 + (i % 4),
                  left: `${(i * 7) % 100}%`,
                  top: `${(i * 13) % 100}%`,
                  opacity: 0.3 + (i % 3) * 0.1,
                  animation: `particleFloat ${15 + i * 2}s linear infinite`,
                  animationDelay: `${i * 0.5}s`
                }} />
            ))}

            {/* Liquid wave effect */}
            <svg className="absolute bottom-0 left-0 w-full h-64 opacity-30" style={{ animation: 'wave 8s ease-in-out infinite' }}>
              <defs>
                <linearGradient id="waveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <path
                d="M0,96 C150,120 300,72 450,96 C600,120 750,72 900,96 C1050,120 1200,72 1350,96 C1500,120 1650,72 1800,96 L1800,160 L0,160 Z"
                fill="url(#waveGradient)"
                style={{ animation: 'waveMove 6s ease-in-out infinite' }}
              />
            </svg>
          </div>
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
          style={{
            transform: `translate3d(0, ${Math.min(scrollY * 0.3, 200)}px, 0)`,
            opacity: Math.max(1 - scrollY / 1000, 0),
            willChange: 'transform, opacity'
          }}>

          {/* <div className="mb-8 sm:mb-12 animate-bounce-slow"> */}
          {/* <div className="inline-block w-32 h-32 sm:w-48 sm:h-48 bg-white rounded-full shadow-2xl flex items-center justify-center transform hover:scale-110 transition-transform duration-300">
              <span className="text-purple-800 font-black text-5xl sm:text-7xl">SnapShotX</span>
            </div> */}
          {/* </div> */}

          <h1 className="text-4xl sm:text-6xl lg:text-6xl font-black text-white mb-4 sm:mb-6 leading-tight tracking-tight">
            {/* A MASHUP OF<br /> */}
            <span className="text-yellow-300">Energy</span> That Lasts<br />
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-white mb-8 sm:mb-12 max-w-3xl mx-auto font-light">
            Power Of Nature. Energy For You.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12 sm:mb-16">
            {[
              {
                id:"#lemon",
                name: 'Fresh Lemon',
                icon: '🍋',
                description: 'Natural Citrus Boost',
                gradient: 'from-yellow-400 to-yellow-600'
              },
              {
                id:"#shilajit",
                name: 'Shilajit',
                icon: '⚡',
                description: 'Ancient Energy Source',
                gradient: 'from-amber-700 to-brown-800'
              },
              {
                id:"#tulsi",
                name: 'Tulsi',
                icon: '🌿',
                description: 'Pure Tulsi Extract',
                gradient: 'from-green-400 to-green-600'
              },
              {
                id:"#carbohydrates",
                name: 'Carbohydrates',
                icon: '✨',
                description: 'Sustained Energy',
                gradient: 'from-orange-400 to-red-500'
              },
              {
                id:"#water",
                
                name: 'Pure Water',
                icon: '💧',
                description: 'Crystal Clear Base',
                gradient: 'from-blue-400 to-cyan-500'
              }
            ].map((ingredient, i) => (
              <a href={ingredient.id}>
                <div key={i}
                  className="group w-16 h-32 sm:w-24 sm:h-44 bg-gradient-to-b rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 relative cursor-pointer"
                  style={{
                    animation: `wiggle ${2 + i * 0.2}s ease-in-out infinite`,
                    animationDelay: `${i * 0.1}s`
                  }}>
                  <div className={`w-full h-full bg-gradient-to-b ${ingredient.gradient} rounded-full flex flex-col items-center justify-center p-2 relative`}>
                    <span className="text-2xl sm:text-3xl mb-1">{ingredient.icon}</span>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-full">
                      <div className="bg-white text-purple-900 text-[8px] sm:text-xs font-bold py-1 px-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap">
                        {ingredient.name}
                      </div>
                      <div className="bg-yellow-300 text-purple-900 text-[6px] sm:text-[10px] font-medium py-0.5 px-2 rounded-full shadow-lg mt-1 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-100 whitespace-nowrap">
                        {ingredient.description}
                      </div>
                    </div>
                  </div>
                </div>
              </a>

            ))
            }
          </div>

          <ChevronDown className="mx-auto text-white animate-bounce" size={48} />
        </div>
      </section>



      {/* Product Sections */}
      {products.map((product, index) => (
        <section
          key={product.id}
          id={product.id}
          ref={el => sectionRefs.current[index] = el}
          className={`relative min-h-screen flex items-center ${product.color} overflow-hidden transform-gpu transition-all duration-700 ${visibleSections.has(product.id) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>

          {/* Floating Fruits */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {product.fruits.map((fruit, i) => (
              <div key={i}
                className="absolute text-6xl sm:text-8xl lg:text-9xl opacity-20"
                style={{
                  left: `${15 + i * 20}%`,
                  top: `${20 + (i % 2) * 40}%`,
                  animation: `float ${4 + i}s ease-in-out infinite`,
                  animationDelay: `${i * 0.3}s`,
                  transform: visibleSections.has(product.id)
                    ? 'translate3d(0, 0, 0) rotate(0deg)'
                    : 'translate3d(0, 100px, 0) rotate(45deg)',
                  transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                  willChange: 'transform'
                }}>
                {fruit}
              </div>
            ))}
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className={`grid md:grid-cols-2 gap-8 lg:gap-16 items-center ${index % 2 === 0 ? '' : 'md:grid-flow-dense'
              }`}>

              {/* Text Content */}
              <div className={`${index % 2 === 0 ? '' : 'md:col-start-2'} ${visibleSections.has(product.id)
                ? 'translate-x-0 opacity-100'
                : index % 2 === 0 ? '-translate-x-full opacity-0' : 'translate-x-full opacity-0'
                } transition-all duration-1000 delay-200`}>
                <h2 className={`text-3xl sm:text-5xl lg:text-5xl font-black ${product.textColor} mb-4 sm:mb-6 leading-tight`}>
                  {product.title}
                </h2>
                <p className={`text-lg sm:text-xl lg:text-2xl ${product.textColor} mb-6 sm:mb-8 font-medium`}>
                  {product.subtitle}
                </p>
                {/* <button className="group relative px-8 sm:px-12 py-3 sm:py-4 bg-white text-purple-800 font-bold text-base sm:text-lg rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden">
                  <span className="relative z-10">SHOP</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </button> */}
              </div>

              {/* Product Image */}
              <div className={`${index % 2 === 0 ? '' : 'md:col-start-1 md:row-start-1'} flex justify-center ${visibleSections.has(product.id)
                ? 'translate-y-0 opacity-100'
                : 'translate-y-20 opacity-0'
                } transition-all duration-1000 delay-500`}>
                <div className="relative group">
                  <img src={coldDrink} alt={product.title} className="w-64 sm:w-80 lg:w-96 transform group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Contact Section */}
      <section id="contact" className="relative py-16 sm:py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-black mb-6">GET IN TOUCH</h2>
            <p className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto">
              Got a thirst? Write to become your thirst and mouth's experience for vibrant and unique tastes of SnapShotX.
            </p>
          </div>

          {/* Contact Form */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-xl rounded-3xl p-6 sm:p-10 shadow-2xl">
              <form onSubmit={(e) => {
                e.preventDefault();
                // Handle form submission here
                alert('Thank you for your message! We will get back to you soon.');
              }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  {/* Name Input */}
                  <div className="relative group">
                    <input
                      type="text"
                      required
                      className="w-full bg-white/10 border-2 border-purple-500/30 rounded-xl px-4 py-3 text-white placeholder-purple-300/50 focus:border-purple-500 transition-colors duration-300"
                      placeholder="Your Name"
                    />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>

                  {/* Email Input */}
                  <div className="relative group">
                    <input
                      type="email"
                      required
                      className="w-full bg-white/10 border-2 border-purple-500/30 rounded-xl px-4 py-3 text-white placeholder-purple-300/50 focus:border-purple-500 transition-colors duration-300"
                      placeholder="Your Email"
                    />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>
                </div>

                {/* Message Input */}
                <div className="relative group mb-8">
                  <textarea
                    required
                    rows="4"
                    className="w-full bg-white/10 border-2 border-purple-500/30 rounded-xl px-4 py-3 text-white placeholder-purple-300/50 focus:border-purple-500 transition-colors duration-300"
                    placeholder="Your Message"
                  ></textarea>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>

                {/* Submit Button */}
                <div className="text-center">
                  <button
                    type="submit"
                    className="group relative px-8 sm:px-12 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-base sm:text-lg rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
                  >
                    <span className="relative z-10">SEND MESSAGE</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                  </button>
                </div>
              </form>

              {/* Contact Info */}
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                {[
                  { icon: '📍', title: 'Address', info: '123 Energy Drive, Beverage City' },
                  { icon: '📧', title: 'Email', info: 'contact@snapshotx.com' },
                  { icon: '📱', title: 'Phone', info: '+1 (555) 123-4567' }
                ].map((item, i) => (
                  <div key={i} className="group">
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <div className="text-purple-300 font-semibold mb-1">{item.title}</div>
                    <div className="text-white/80 text-sm group-hover:text-yellow-300 transition-colors duration-300">
                      {item.info}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 sm:py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="relative group">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                  <img src={logo} alt="SnapShotX Logo" className="w-full h-full object-contain" />
                </div>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm">
              <a href="#" className="hover:text-purple-400 transition-colors">Website Policies</a>
              <a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-purple-400 transition-colors">Terms of use</a>
              <a href="#" className="hover:text-purple-400 transition-colors">Return & Refund Policy</a>
            </div>
          </div>
          <div className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-gray-500">
            Copyright © April 18, Societe Des Produits Nestle S.A. "Trade marks are owned by Societe Des Produits Nestle S.A. or used with permission."
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(0, -15px, 0) rotate(3deg); }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -8px, 0); }
        }
        @keyframes videoFloat {
          0%, 100% { 
            transform: translate3d(0, 0, 0) scale(1); 
          }
          25% { 
            transform: translate3d(20px, -30px, 0) scale(1.05); 
          }
          50% { 
            transform: translate3d(-15px, -50px, 0) scale(0.95); 
          }
          75% { 
            transform: translate3d(-25px, -20px, 0) scale(1.02); 
          }
        }
        @keyframes particleFloat {
          0% { 
            transform: translateY(0) translateX(0); 
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% { 
            transform: translateY(-100vh) translateX(50px); 
            opacity: 0;
          }
        }
        @keyframes waveMove {
          0%, 100% { 
            d: path("M0,96 C150,120 300,72 450,96 C600,120 750,72 900,96 C1050,120 1200,72 1350,96 C1500,120 1650,72 1800,96 L1800,160 L0,160 Z");
          }
          50% { 
            d: path("M0,72 C150,96 300,48 450,72 C600,96 750,48 900,72 C1050,96 1200,48 1350,72 C1500,96 1650,48 1800,72 L1800,160 L0,160 Z");
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

