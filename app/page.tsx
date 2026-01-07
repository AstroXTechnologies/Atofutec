'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import { Menu, X, ArrowRight, Play, Globe, ShoppingBag, Scissors } from 'lucide-react';

// --- DATA & CONTENT ---
const BRAND = {
  whatsapp: "https://wa.me/2348083221194",
  logo: "/images/atofutec8.jpeg",
  
  about: {
    img: "/images/atofutec.jpeg",
    name: "Uti Michael Omatsone",
    title: "Founder & Creative Director",
    bio: [
      "Uti Michael Omatsone was born in Lagos. He is from the rich oil producing state of Delta and hails from the Itsekiri tribe. He was privileged enough to travel the world with his father who was a diplomat. Because of the countries he traveled to, he was able to learn different cultures and it helped him grow a vivid imagination. He has been writing for a while since his early days and got involved in various writing competitions from a very early stage.",
      "He is currently a public servant working with the Nigeria Export Promotion Council, a government parastatal that promotes Non-oil export, but his inquisitive mind and passion for writing remains. His first book, 'These Are The Days', a collection of poems, was featured in Vanguard, a prominent Nigerian newspaper, in 2003. Uti Michael Omatsone writes science fiction, historical fiction, poetry, and horror.",
      "He is based in Lagos, Nigeria. He loves reading, swimming, interacting with people to get a feel of what's going on to feed his inquisitive mind, and also delights in watching the news for current affairs, documentaries, and fascinating movies."
    ]
  },

  books: [
    { 
      id: 1, 
      title: "Captain Africa Chronicles Pt. 1", 
      cat: "Graphic Novel", 
      link: "https://www.amazon.com/gp/aw/d/B0BJ58Q19H/ref=tmm_pap_swatch_0?ie=UTF8&qid=1665940408&sr=8-4&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAb21jcAPB1mFleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAacpFqnDC7vqhe3_RXYh2olj-5Mj6WThgr3WZfTP5u7GjfGy1URSjNRNqF5uYQ_aem_KPzpwp9W7Hqou5BJPcVy2g",
      desc: "Come with me and let me tell you a story reveling the dark secrets of old. It's about a mighty power that caused the combustion of the entire universe. A sphere made up of consuming evil, terrifying monsters and fallen angels. A story of redemption and brave heroes willing to risk it all to save humanity. Humphrey - Captain Africa.",
      img: "/images/atofutec5.jpeg" 
    },
    { 
      id: 2, 
      title: "The 1492 Itsekiri Odyssey", 
      cat: "Historical Novel", 
      link: "https://www.amazon.com/1492-ITSEKIRI-ODYSSEY-Michael-Omatsone-ebook/dp/B0FJT5H177/ref=tmm_kin_swatch_0",
      desc: "This is the cover of my novel the 1492 Itsekiri Odyssey. A Captain Africa ancestral Saga is coming out in August.",
      img: "/images/atofutec6.jpeg" 
    }
  ],

  fashion: [
    { 
      id: 1, 
      name: "Vintage Leather Edit", 
      cat: "Home of the Wild", 
      desc: "Dressed by ATOFUTEC Apparels. Vintage Top and leather jacket, 'Home of the wild' Season available.",
      img: "/images/atofutec1.jpeg" 
    },
    { 
      id: 2, 
      name: "Captain Africa Merch", 
      cat: "Graphic Collection", 
      desc: "Introducing ATOFUTEC fashion inspired by Humphrey Captain Africa (Merchandise).",
      img: "/images/atofutec2.jpeg" 
    },
    { 
      id: 3, 
      name: "Urban Street Wear", 
      cat: "Bespoke Tailoring", 
      desc: "ATOFUTEC apparels. We make African inspired Polo's, urban street wear and ready to wear apparels. We also do tailor fitted apparels.",
      img: "/images/atofutec3.jpeg" 
    },
    { 
      id: 4, 
      name: "Ready-to-Wear", 
      cat: "Bespoke Series", 
      desc: "Top Available.. Dressed by ATOFUTEC Apparels.. Bespoke and ready to wear apparels available.",
      img: "/images/atofutec4.jpeg" 
    }
  ],

  game: {
    link: "https://play.google.com/store/apps/details?id=com.UTIATOFUTEC.CAPTAINAFRICA&pcampaignid=web_share",
    img: "/images/atofutec7.jpeg",
    desc: "This is the link to my mobile video game 🎮 app Captain Africa on Google Play on all Android phones ☝🏾"
  }
};

// --- HELPER: Create WhatsApp Link ---
const getWhatsAppLink = (text: string) => {
  return `https://wa.me/2348083221194?text=${encodeURIComponent(text)}`;
};

// --- MAIN PAGE ---
export default function Home() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const yHero = useTransform(scrollYProgress, [0, 0.5], [0, 150]);

  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.5, smoothWheel: true }}>
      <main ref={containerRef} className="relative w-full text-[#151515]">
        
        {/* --- NAVIGATION --- */}
        <nav className="fixed top-0 left-0 w-full z-40 px-6 md:px-12 py-4 flex justify-between items-center mix-blend-difference text-white">
          <a href="#" className="relative w-16 h-16 md:w-20 md:h-20 z-50 rounded-full overflow-hidden border-2 border-white/20 hover:border-gold transition-colors">
            <Image 
              src={BRAND.logo} 
              alt="ATOFUTEC Logo" 
              fill 
              className="object-cover"
            />
          </a>

          <div className="hidden md:flex gap-10 text-xs font-bold uppercase tracking-[0.2em] items-center">
            {['About', 'Books', 'Fashion', 'Technology'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-gold transition-colors relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          <button onClick={() => setMenuOpen(!isMenuOpen)} className="md:hidden z-50 text-white">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-0 z-30 bg-[#151515] text-white flex flex-col justify-center items-center gap-8 md:hidden"
            >
              {['About', 'Books', 'Fashion', 'Technology'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setMenuOpen(false)}
                  className="font-heading text-5xl font-bold hover:text-gold transition-colors"
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- HERO SECTION (UPDATED: Dark, Busy, Premium) --- */}
        <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden min-h-[600px] bg-[#050505] text-white">
          
          {/* Layer 1: Subtle Grid Background */}
          <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
          
          {/* Layer 2: Radial Gradient for Depth */}
          <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,rgba(0,0,0,0)_70%)]" />

          {/* Layer 3: Scrolling Marquee Text (Adds the "Busy" feel) */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full opacity-[0.03] select-none pointer-events-none z-0">
             <motion.div 
                animate={{ x: ["0%", "-50%"] }} 
                transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                className="flex whitespace-nowrap"
             >
                <span className="text-[30vw] font-heading font-bold leading-none">
                   CULTURE INNOVATION STORY LIFESTYLE CULTURE INNOVATION STORY LIFESTYLE
                </span>
             </motion.div>
          </div>

          {/* Layer 4: Main Content (Centered) */}
          <motion.div style={{ y: yHero }} className="relative z-10 flex flex-col items-center text-center w-full px-6 pointer-events-none">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <span className="block text-gold font-bold tracking-[0.5em] text-[10px] md:text-xs uppercase mb-6 animate-pulse">
                EST. 2025 • LAGOS
              </span>
              
              <h1 className="font-heading text-[16vw] md:text-[14vw] leading-[0.8] font-bold tracking-tighter text-white mix-blend-overlay">
                ATOFUTEC
              </h1>
              
              <div className="flex items-center gap-6 mt-12 border-t border-white/10 pt-6">
                 <span className="h-px w-8 bg-gold/50 hidden md:block" />
                 <p className="font-body text-xs md:text-sm tracking-[0.3em] uppercase text-gray-400">
                   Lifestyle & Intellectual Property
                 </p>
                 <span className="h-px w-8 bg-gold/50 hidden md:block" />
              </div>
            </motion.div>
          </motion.div>

          {/* Layer 5: Scroll Indicator */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20"
          >
            <span className="text-[9px] uppercase tracking-[0.2em] text-gray-500">Discover</span>
            <div className="h-16 w-px bg-white/10 overflow-hidden relative">
              <motion.div 
                animate={{ y: ["-100%", "100%"] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                className="absolute top-0 left-0 w-full h-1/2 bg-gold" 
              />
            </div>
          </motion.div>
        </section>

        {/* --- ABOUT SECTION --- */}
        <section id="about" className="py-24 px-6 md:px-20 max-w-8xl mx-auto">
          <div className="border-t border-black/10 pt-16 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
            
            {/* Image Column */}
            <div className="relative w-full aspect-[4/5] bg-[#EFEFEF] rounded-sm overflow-hidden shadow-xl order-1 md:order-1">
               <Image 
                 src={BRAND.about.img} 
                 alt={BRAND.about.name} 
                 fill 
                 className="object-cover hover:scale-105 transition-transform duration-1000"
               />
               <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                  <h3 className="font-heading text-2xl font-bold">{BRAND.about.name}</h3>
                  <p className="text-xs uppercase tracking-widest text-gold">{BRAND.about.title}</p>
               </div>
            </div>

            {/* Text Column */}
            <div className="order-2 md:order-2 flex flex-col gap-6">
               <div className="mb-4">
                 <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#151515] mb-2">The Visionary</h2>
                 <div className="w-16 h-1 bg-gold"></div>
               </div>
               
               {BRAND.about.bio.map((paragraph, index) => (
                 <p key={index} className="text-gray-600 text-lg leading-relaxed font-body font-light text-justify">
                   {paragraph}
                 </p>
               ))}

               <div className="mt-8 flex gap-4">
                  {[
                    { label: "Location", val: "Lagos, Nigeria" },
                    { label: "Focus", val: "Sci-Fi / Horror / History" },
                  ].map((stat) => (
                    <div key={stat.label} className="border-l-2 border-gold pl-4">
                      <span className="block font-heading text-lg font-bold text-[#151515]">{stat.val}</span>
                      <span className="text-xs text-gray-400 uppercase tracking-widest">{stat.label}</span>
                    </div>
                  ))}
               </div>
            </div>

          </div>
        </section>

        {/* --- BOOKS SECTION --- */}
        <section id="books" className="py-32 bg-[#F2F0E9]">
          <div className="px-6 md:px-20 mb-16 flex items-end justify-between">
            <div>
               <span className="text-gold text-xs font-bold uppercase tracking-widest mb-3 block">The Library</span>
               <h2 className="font-heading text-5xl md:text-7xl font-bold text-[#151515]">Publications</h2>
            </div>
          </div>

          <div className="px-6 md:px-20 max-w-8xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
              {BRAND.books.map((book, i) => (
                <motion.div 
                  key={book.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col group"
                >
                  <div className="relative aspect-3/4 bg-white shadow-xl overflow-hidden mb-6 w-full md:w-4/5">
                    <Image src={book.img} alt={book.title} fill className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"/>
                  </div>
                  
                  {/* BUTTON UNDER IMAGE */}
                  <a 
                    href={book.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-block border border-[#151515] text-[#151515] px-6 py-3 mb-6 w-max rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#151515] hover:text-white transition-colors"
                  >
                    View on Amazon
                  </a>

                  <span className="text-[10px] font-bold text-gold uppercase tracking-widest mb-2">{book.cat}</span>
                  <h3 className="font-heading text-3xl font-bold leading-tight mb-3 text-[#151515]">{book.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-xl">{book.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- FASHION SECTION --- */}
        <section id="fashion" className="py-40 px-6 md:px-20 bg-transparent">
          <div className="text-center max-w-3xl mx-auto mb-24">
             <span className="text-gold text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-4">
                 <ShoppingBag size={14}/> Atelier
             </span>
             <h2 className="font-heading text-5xl md:text-7xl font-bold mb-6 text-[#151515]">The Collection</h2>
             <p className="text-gray-500 font-body">Bespoke and Ready-to-Wear Apparel</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 max-w-8xl mx-auto">
             {BRAND.fashion.map((item, i) => (
               <motion.div 
                 key={item.id}
                 initial={{ opacity: 0, y: 40 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.15 }}
                 className={`group relative flex flex-col ${i % 2 !== 0 ? 'md:mt-24' : ''}`}
               >
                 <div className="aspect-4/5 bg-[#EFEFEF] relative overflow-hidden mb-6 shadow-sm">
                    <Image 
                        src={item.img} 
                        alt={item.name} 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                 </div>
                 
                 <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-bold text-gold uppercase tracking-widest">{item.cat}</span>
                    <h3 className="font-heading font-bold text-2xl text-[#151515]">{item.name}</h3>
                    <p className="text-sm text-gray-500 font-body leading-relaxed max-w-md">{item.desc}</p>
                    
                    {/* BUTTON UNDER IMAGE */}
                    <a 
                      href={getWhatsAppLink(`Hello, I am interested in ordering the ${item.name}`)}
                      target="_blank"
                      className="mt-4 inline-flex items-center gap-2 border border-[#151515] text-[#151515] px-6 py-3 w-max rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#151515] hover:text-white transition-colors"
                    >
                      Order via WhatsApp <ArrowRight size={14}/>
                    </a>
                 </div>
               </motion.div>
             ))}
          </div>

          <div className="mt-32 border-t border-black/10 pt-16 flex flex-col items-center justify-center text-center">
             <div className="bg-gold/10 p-4 rounded-full mb-6">
                <Scissors size={24} className="text-gold" />
             </div>
             <h3 className="font-heading text-3xl font-bold mb-4">Looking for something unique?</h3>
             <p className="text-gray-500 max-w-lg mb-8">
               We create tailored, bespoke outfits designed specifically for you. 
               Reach out to us directly for measurements and custom designs.
             </p>
             <a 
               href={getWhatsAppLink("Hello, I would like to order a Custom/Bespoke outfit from ATOFUTEC.")}
               target="_blank"
               className="border border-[#151515] text-[#151515] px-10 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-[#151515] hover:text-white transition-colors flex items-center gap-3"
             >
               Order Custom Wears <ArrowRight size={16}/>
             </a>
          </div>
        </section>

        {/* --- TECHNOLOGY SECTION --- */}
        <section id="technology" className="relative bg-[#0F0F0F] text-white py-32 md:rounded-t-[3rem] -mt-10 z-20 overflow-hidden">
           <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

           <div className="px-6 md:px-20 max-w-8xl mx-auto flex flex-col lg:flex-row items-center gap-20 relative z-10">
              <div className="w-full lg:w-1/2">
                <span className="text-[#E63946] font-bold tracking-[0.2em] uppercase text-xs mb-6 flex items-center gap-2">
                   <Globe size={16} /> Interactive Experience
                </span>
                <h2 className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] mb-8">
                  CAPTAIN <br/> AFRICA
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed mb-12 max-w-lg font-body font-light">
                  {BRAND.game.desc}
                </p>
                <div className="flex flex-col sm:flex-row gap-5">
                  <a href={BRAND.game.link} target="_blank" className="bg-white text-black px-8 py-4 rounded-sm font-bold hover:bg-[#E63946] hover:text-white transition-colors text-center flex items-center justify-center gap-2">
                    <Play size={16} fill="currentColor"/> Get on Google Play
                  </a>
                  <a href={BRAND.whatsapp} className="border border-white/20 text-white px-8 py-4 rounded-sm font-bold hover:bg-white/10 transition-colors text-center">
                    Report Bugs
                  </a>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                 <motion.div 
                   initial={{ scale: 0.95, opacity: 0 }}
                   whileInView={{ scale: 1, opacity: 1 }}
                   transition={{ duration: 0.8 }}
                   className="relative aspect-video bg-[#1a1a1a] border border-white/10 shadow-2xl shadow-black/50 overflow-hidden group"
                 >
                    {/* VIDEO PLAYER LOGIC */}
                    {isVideoPlaying ? (
                        <video 
                            src="/images/atofutec9.mp4" 
                            className="w-full h-full object-cover transform-gpu"
                            controls 
                            autoPlay 
                            playsInline 
                            preload="metadata" 
                            muted
                        >
                            Your browser does not support the video tag.
                        </video>
                    ) : (
                        <>
                            <Image src={BRAND.game.img} alt="Captain Africa Game" fill className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"/>
                            {/* CLICK HANDLER FOR VIDEO */}
                            <div 
                                className="absolute inset-0 flex items-center justify-center cursor-pointer"
                                onClick={() => setIsVideoPlaying(true)}
                            >
                                <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 hover:scale-110 transition-transform">
                                    <Play size={24} fill="white" className="ml-1"/>
                                </div>
                            </div>
                        </>
                    )}
                 </motion.div>
              </div>
           </div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="bg-[#050505] text-white pt-24 pb-12 px-6">
          <div className="max-w-8xl mx-auto border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-end">
            <h2 className="font-heading text-[16vw] md:text-[12vw] leading-none text-[#222] select-none hover:text-[#333] transition-colors duration-500">
               ATOFUTEC
            </h2>
            <div className="text-right mt-16 md:mt-0 font-body w-full md:w-auto">
              <div className="flex flex-col md:flex-row gap-8 justify-end text-xs font-bold uppercase tracking-widest mb-8">
                <a href={BRAND.whatsapp} className="hover:text-gold transition-colors">WhatsApp</a>
                <a href="https://www.instagram.com/utithegreat?igsh=NWo0bGkxbW11bW5u" target="_blank" className="hover:text-gold transition-colors">Instagram</a>
                <a href="https://m.facebook.com/uti.omatsone/" target="_blank" className="hover:text-gold transition-colors">Facebook</a>
                <a href="#" className="hover:text-gold transition-colors">Email</a>
              </div>
              <p className="text-gray-600 text-[10px] uppercase tracking-widest">
                © {new Date().getFullYear()} ATOFUTEC. All Rights Reserved.
              </p>
            </div>
          </div>
        </footer>

      </main>
    </ReactLenis>
  );
}