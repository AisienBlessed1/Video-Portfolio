import React from 'react';
import { motion } from 'motion/react';
import { portfolioData } from './data';
import { VideoCard } from './components/VideoCard';
import { Copy, FileText, Linkedin, Instagram, Play, MessageCircle } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen relative pb-20">
      <div className="grain" />
      
      <main className="max-w-[1440px] mx-auto px-6 pt-12 lg:pt-20 space-y-8">
        
        {/* Main Content Area */}
        <section className="glass-card p-8 md:p-12 relative overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            {/* Top Left: Contact */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full border border-gray-100">
                <span className="text-sm font-medium">{portfolioData.email}</span>
                <button className="p-1 hover:bg-gray-200 rounded transition-colors" title="Copy Email">
                  <Copy size={14} className="text-text-muted" />
                </button>
              </div>
            </div>

            {/* Top Right: Socials */}
            <div className="flex gap-3">
              <a href={portfolioData.socials.linkedin} target="_blank" className="p-3 bg-gray-50 rounded-full border border-gray-100 hover:bg-gray-100 transition-colors">
                <Linkedin size={18} />
              </a>
              <a href={portfolioData.socials.vimeo} target="_blank" className="p-3 bg-gray-50 rounded-full border border-gray-100 hover:bg-gray-100 transition-colors">
                <Play size={18} />
              </a>
              <a href={portfolioData.socials.instagram} target="_blank" className="p-3 bg-gray-50 rounded-full border border-gray-100 hover:bg-gray-100 transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Main Hero Content */}
          <div className="mt-16 flex flex-col items-center text-center">
            <div className="relative mb-8">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <img src={portfolioData.hero.avatar} alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="absolute -right-12 top-1/2 -translate-y-1/2 bg-white px-4 py-2 rounded-full shadow-md border border-gray-100"
              >
                <span className="text-sm font-bold whitespace-nowrap">👋 {portfolioData.name}</span>
              </motion.div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-3xl leading-[1.1]">
              {portfolioData.hero.headline}
            </h1>
            <p className="mt-6 text-lg text-text-muted max-w-xl">
              {portfolioData.hero.subtext}
            </p>
            
            <motion.a 
              href={portfolioData.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-10 px-10 py-5 bg-text-main text-white rounded-full text-lg font-medium shadow-xl shadow-black/10 flex items-center gap-2 cursor-pointer"
            >
              {portfolioData.hero.cta}
            </motion.a>
          </div>
        </section>

        {/* Trust Logos Strip */}
        <section className="glass-card py-8 px-12 flex flex-wrap justify-center md:justify-between items-center gap-8 grayscale opacity-40">
          {portfolioData.trustLogos.map((logo, i) => (
            <img key={i} src={logo.logo} alt={logo.name} className="h-6 w-auto" />
          ))}
        </section>

        {/* Value Statement */}
        <section className="py-20 px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-medium leading-tight max-w-4xl mx-auto">
            {portfolioData.valueStatement}
          </h2>
        </section>

        {/* Video Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.projects.map((project) => (
            <VideoCard
              key={project.id}
              title={project.title}
              subtext={project.subtext}
              vimeoId={project.vimeoId}
            />
          ))}
        </section>

        {/* Services Section */}
        <section className="glass-card p-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {portfolioData.services.map((service, i) => (
              <div key={i} className="space-y-4">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100">
                  <span className="text-xl font-bold">{i + 1}</span>
                </div>
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="glass-card p-12 md:p-20 text-center space-y-10">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            {portfolioData.finalCta.text}
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href={portfolioData.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 bg-text-main text-white rounded-full text-lg font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              {portfolioData.finalCta.primaryBtn}
            </a>
            <a 
              href={portfolioData.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 bg-white border border-gray-200 text-text-main rounded-full text-lg font-medium flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
            >
              <MessageCircle size={20} />
              {portfolioData.finalCta.secondaryBtn}
            </a>
          </div>
        </section>

      </main>
      
      {/* Footer Info */}
      <footer className="max-w-[1440px] mx-auto px-6 mt-20 flex justify-between items-center text-text-muted text-sm">
        <p>© 2026 {portfolioData.name}. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-text-main transition-colors">Privacy</a>
          <a href="#" className="hover:text-text-main transition-colors">Terms</a>
        </div>
      </footer>
    </div>
  );
}
