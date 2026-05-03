import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu as MenuIcon, 
  X, 
  Star, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Instagram, 
  Twitter, 
  Facebook,
  Search,
  ArrowRight,
  Utensils,
  Zap,
  Users
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  emoji: string;
}

interface Location {
  id: string;
  address: string;
  hours: string;
  city: string;
  state: string;
}

// --- Data ---
const MENU_ITEMS: MenuItem[] = [
  {
    id: 'dd',
    name: 'Double-Double®',
    description: 'Two beef patties, two slices of American cheese',
    price: '$5.45',
    emoji: '🍔',
  },
  {
    id: 'asf',
    name: 'Animal Style Fries',
    description: 'Crispy fries, spread, grilled onions, melted cheese',
    price: '$3.25',
    emoji: '🍟',
  },
  {
    id: 'cs',
    name: 'Chocolate Shake',
    description: 'Hand-spun, real ice cream',
    price: '$2.95',
    emoji: '🥤',
  },
  {
    id: 'cb',
    name: 'Cheeseburger',
    description: 'Classic single with all the fixings',
    price: '$4.00',
    emoji: '🧀',
  },
];

const LOCATIONS: Location[] = [
  { id: '1', city: 'Los Angeles', state: 'CA', address: '9149 S. Sepulveda Blvd', hours: 'Open until 1:30 AM' },
  { id: '2', city: 'Las Vegas', state: 'NV', address: '4888 Dean Martin Dr', hours: 'Open until 1:30 AM' },
  { id: '3', city: 'Dallas', state: 'TX', address: '7940 N. Central Expway', hours: 'Open until 1:30 AM' },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Mike T.',
    location: 'Los Angeles',
    quote: "Best burger I've ever had. I drive 45 minutes just for a Double-Double.",
    stars: 5,
  },
  {
    id: 2,
    name: 'Sarah J.',
    location: 'Austin',
    quote: "The secret menu is life-changing. Animal style everything, please!",
    stars: 5,
  },
  {
    id: 3,
    name: 'David R.',
    location: 'Phoenix',
    quote: "You simply cannot beat the fresh quality. It's legendary for a reason.",
    stars: 5,
  },
];

const STATES = ['CA', 'NV', 'AZ', 'UT', 'TX', 'CO', 'OR'];

const MARQUEE_ITEMS = [
  '⭐ 4.8/5 Average Rating',
  '📍 400+ Locations',
  '🍔 Since 1948',
  '🥇 #1 Fast Food in America',
  '🤝 Family Owned',
  '🌿 Fresh, Never Frozen'
];

// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.21, 0.45, 0.32, 0.9] } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

// --- Components ---

const ScrollReveal = ({ children, className }: { children: React.ReactNode; className?: string; key?: React.Key }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={fadeInUp}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchState, setSearchState] = useState('');
  const [foundLocations, setFoundLocations] = useState<Location[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setTimeout(() => {
      setFoundLocations(LOCATIONS.filter(l => !searchState || l.state === searchState));
      setIsSearching(false);
    }, 600);
  };

  return (
    <div className="flex flex-col min-h-screen selection:bg-brand-red selection:text-white">
      {/* 1. STICKY NAVIGATION BAR */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'bg-white shadow-xl py-3 border-b-2 border-brand-red' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className={`text-2xl md:text-3xl font-display font-black transition-colors duration-300 ${isScrolled ? 'text-brand-red' : 'text-white'}`}>
            IN-N-OUT BURGER
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-10">
            {['Menu', 'Locations', 'Story', 'Careers'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className={`text-[13px] font-bold uppercase tracking-[0.2em] transition-colors ${isScrolled ? 'text-brand-charcoal hover:text-brand-red' : 'text-white/90 hover:text-white'}`}
              >
                {item}
              </a>
            ))}
            <a 
              href="#" 
              className="bg-brand-red text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 hover:brightness-110 transition-all duration-300 shadow-lg shadow-brand-red/20"
            >
              Order Now
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className={`md:hidden ${isScrolled ? 'text-brand-charcoal' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <MenuIcon size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="text-brand-red font-display text-2xl font-black">IN-N-OUT</span>
              <button 
                className="text-brand-charcoal hover:rotate-90 transition-transform duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col space-y-8 text-4xl font-display font-black text-brand-charcoal text-center">
              {['Menu', 'Locations', 'Story', 'Careers'].map((item, i) => (
                <motion.a 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * (i + 1) }}
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </motion.a>
              ))}
            </div>
            <div className="mt-auto">
              <a 
                href="#" 
                className="block w-full bg-brand-red text-white py-5 rounded-2xl text-center font-bold text-xl shadow-2xl"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Order Online
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* 2. HERO SECTION */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden hero-gradient">
          <div className="absolute inset-0 diagonal-texture opacity-30"></div>
          
          <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="max-w-5xl"
            >
              <h1 className="text-white text-5xl md:text-8xl mb-6 font-display font-black">
                Fresh. Never Frozen. <br className="hidden md:block" /> Always Legendary.
              </h1>
              <p className="text-white/80 text-lg md:text-2xl mb-12 font-medium tracking-wide">
                Made to order. Every single time.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#menu" 
                  className="bg-white text-brand-red px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm shadow-2xl"
                >
                  View Our Menu
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#locations" 
                  className="border-2 border-white text-white px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-colors"
                >
                  Find a Location
                </motion.a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 1.2 }}
              className="mt-16 text-9xl select-none pointer-events-none filter drop-shadow-2xl"
            >
              🍔
            </motion.div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-brand-cream" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0, 0 100%)' }}></div>
        </section>

        {/* 3. SOCIAL PROOF STRIP (Marquee) */}
        <div className="bg-brand-gold py-6 border-y-2 border-brand-charcoal overflow-hidden">
          <div className="marquee">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex shrink-0 items-center gap-16 px-8">
                {MARQUEE_ITEMS.map((text, j) => (
                  <span key={j} className="text-brand-charcoal font-black text-sm md:text-base uppercase tracking-widest flex items-center">
                    {text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 4. FEATURED MENU SECTION */}
        <section id="menu" className="py-24 md:py-32 bg-brand-cream">
          <div className="container mx-auto px-6">
            <ScrollReveal className="text-center mb-16 md:mb-24">
              <h2 className="text-4xl md:text-6xl text-brand-charcoal mb-4">The Menu. Simple. Perfect.</h2>
              <div className="w-24 h-1 bg-brand-red mx-auto"></div>
            </ScrollReveal>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {MENU_ITEMS.map((item) => (
                <motion.div 
                  key={item.id}
                  variants={fadeInUp}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-3xl p-8 border border-brand-charcoal/5 shadow-warm hover:shadow-hover transition-all duration-300 group"
                >
                  <div className="text-7xl mb-8 transform group-hover:scale-110 transition-transform duration-500 inline-block font-display">
                    {item.emoji}
                  </div>
                  <h3 className="text-2xl mb-2 text-brand-charcoal font-display font-black">{item.name}</h3>
                  <p className="text-brand-charcoal/60 mb-6 text-sm leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-2xl font-black text-brand-red">{item.price}</span>
                    <button className="bg-brand-red text-white p-3 rounded-full hover:scale-110 transition-transform">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <ScrollReveal className="mt-16 text-center">
              <a href="#" className="inline-flex items-center gap-2 text-brand-red font-black uppercase tracking-widest text-sm hover:gap-4 transition-all">
                See Full Menu <ArrowRight size={18} />
              </a>
            </ScrollReveal>
          </div>
        </section>

        {/* 5. "WHY IN-N-OUT" VALUE PROPOSITION */}
        <section className="py-24 bg-white border-y border-brand-charcoal/5">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              {[
                {
                  icon: <Utensils className="text-brand-red mx-auto" size={48} />,
                  title: 'Fresh, Never Frozen',
                  desc: 'Beef delivered fresh daily. Whole potatoes peeled and diced in our kitchen.'
                },
                {
                  icon: <Zap className="text-brand-red mx-auto" size={48} />,
                  title: 'Made to Order',
                  desc: 'Every burger is cooked fresh the second you order it. Customization is our middle name.'
                },
                {
                  icon: <Users className="text-brand-red mx-auto" size={48} />,
                  title: 'Family Owned Since 1948',
                  desc: 'We are not a corporation. We are a family company serving yours for over 75 years.'
                }
              ].map((item, i) => (
                <ScrollReveal key={i} className="group p-10 rounded-3xl hover:bg-brand-cream border-t-4 border-transparent hover:border-brand-red transition-all duration-500">
                  <div className="mb-6">{item.icon}</div>
                  <h3 className="text-2xl mb-4 font-display font-black">{item.title}</h3>
                  <p className="text-brand-charcoal/60 leading-relaxed font-body">{item.desc}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. THE SECRET MENU TEASER */}
        <section className="py-32 bg-brand-charcoal relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 diagonal-texture"></div>
          <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="max-w-4xl mx-auto border-2 border-brand-gold/30 p-12 md:p-24 rounded-[4rem] secret-glow relative">
              <ScrollReveal>
                <h2 className="text-brand-cream text-4xl md:text-7xl mb-8 font-display font-black">Psst... There's a Secret Menu.</h2>
                <p className="text-brand-gold/90 text-xl md:text-3xl mb-12 font-medium tracking-wide">
                  Animal Style. Protein Style. Flying Dutchman. <br /> Ask and you shall receive.
                </p>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-12 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-brand-red hover:border-brand-red transition-all duration-300"
                >
                  Discover the Secrets
                </motion.button>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* 7. LOCATION FINDER */}
        <section id="locations" className="py-24 md:py-32 bg-brand-cream">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto">
              <ScrollReveal className="text-center mb-16 px-4">
                <h2 className="text-4xl md:text-6xl text-brand-charcoal mb-6 font-display font-black">Find Your Nearest In-N-Out</h2>
                <p className="text-brand-charcoal/60">Quality you can taste since 1948.</p>
              </ScrollReveal>

              <ScrollReveal className="bg-white p-4 rounded-full shadow-2xl flex items-center mb-16 border-2 border-brand-charcoal/5">
                <div className="pl-6 text-brand-charcoal/30 sm:block hidden">
                  <MapPin size={24} />
                </div>
                <select 
                  className="bg-transparent border-none focus:ring-0 text-brand-charcoal font-black text-sm px-4 cursor-pointer outline-none uppercase tracking-widest"
                  value={searchState}
                  onChange={(e) => setSearchState(e.target.value)}
                >
                  <option value="">Select State</option>
                  {STATES.map(state => <option key={state} value={state}>{state}</option>)}
                </select>
                <div className="flex-1 px-4 text-brand-charcoal font-bold text-sm hidden sm:block">Find locations in {searchState || '...'}</div>
                <button 
                  onClick={handleSearch}
                  className="bg-brand-red text-white h-14 px-10 rounded-full font-black uppercase tracking-widest text-xs hover:scale-105 active:scale-95 transition-all shadow-lg"
                >
                  {isSearching ? 'Finding...' : 'Find Locations'}
                </button>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {foundLocations.length > 0 ? (
                    foundLocations.map((loc, i) => (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ delay: i * 0.1 }}
                        key={loc.id}
                        className="bg-white p-8 rounded-3xl border border-brand-charcoal/10 shadow-lg relative group overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 bg-brand-red text-white p-3 rounded-bl-3xl">
                          <MapPin size={18} />
                        </div>
                        <h4 className="text-xl mb-4 text-brand-charcoal font-display font-black">{loc.city}, {loc.state}</h4>
                        <p className="text-brand-charcoal/60 text-sm mb-6 leading-relaxed bg-brand-cream/30 p-4 rounded-xl">{loc.address}</p>
                        <div className="flex items-center gap-2 text-xs font-black text-brand-red mb-8 uppercase tracking-widest">
                          <Clock size={14} /> Open until 1:30 AM
                        </div>
                        <a href="#" className="block text-center bg-brand-charcoal text-white py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-brand-red transition-all">
                          Get Directions
                        </a>
                      </motion.div>
                    ))
                  ) : null}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* 8. TESTIMONIALS / REVIEWS */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl text-brand-charcoal mb-4 font-display font-black">Don't Take Our Word For It</h2>
              <div className="w-24 h-1 bg-brand-gold mx-auto"></div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, i) => (
                <ScrollReveal key={t.id} className="bg-brand-cream/50 p-12 rounded-[2.5rem] border-l-8 border-brand-red group hover:bg-brand-cream transition-all duration-500">
                  <div className="flex gap-1 mb-8">
                    {[...Array(t.stars)].map((_, i) => <Star key={i} size={20} className="fill-brand-gold text-brand-gold" />)}
                  </div>
                  <p className="text-brand-charcoal text-xl mb-10 font-display italic font-medium leading-relaxed">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-brand-red flex items-center justify-center text-white font-black text-xl shadow-lg font-display">
                      {t.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-charcoal font-display text-lg">{t.name}</h4>
                      <p className="text-brand-charcoal/40 font-bold uppercase text-[10px] tracking-widest">{t.location}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 9. CAREERS / JOIN THE TEAM BANNER */}
        <section id="careers" className="py-12 md:py-24">
          <div className="container mx-auto px-6">
            <ScrollReveal className="bg-brand-red rounded-[3rem] p-12 md:p-32 text-center text-white relative overflow-hidden group">
              <div className="absolute inset-0 diagonal-texture opacity-20"></div>
              <div className="relative z-10 max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-8xl mb-8 leading-none font-display font-black">Love burgers? <br /> Let's make 'em.</h2>
                <p className="text-white/80 text-xl md:text-3xl mb-12 max-w-2xl mx-auto font-medium">
                  Great pay, flexible hours, and free meals. <br /> What more do you need?
                </p>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-brand-red px-14 py-6 rounded-full font-black uppercase tracking-[0.2em] text-sm shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:brightness-110 transition-all"
                >
                  View Open Positions
                </motion.button>
              </div>
              
              <div className="absolute -left-12 -bottom-12 text-[12rem] opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-1000">🍟</div>
              <div className="absolute -right-12 -top-12 text-[12rem] opacity-10 -rotate-12 group-hover:rotate-0 transition-transform duration-1000">🥤</div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* 10. FOOTER */}
      <footer className="bg-brand-charcoal text-brand-cream pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
            <div className="col-span-1 md:col-span-1">
              <h2 className="text-3xl md:text-4xl mb-6 text-brand-red font-display font-black uppercase">IN-N-OUT</h2>
              <p className="text-brand-cream/40 text-sm leading-loose font-medium">
                Quality you can taste. Since 1948, we've been serving the freshest burgers in the West. Fresh. Never frozen.
              </p>
            </div>
            
            <div>
              <h4 className="font-black uppercase tracking-[0.3em] text-[10px] mb-10 text-brand-gold">Menu & More</h4>
              <ul className="space-y-6 font-bold uppercase text-[11px] tracking-widest">
                {['The Menu', 'Our Locations', 'Our Story', 'Careers'].map(link => (
                  <li key={link}><a href="#" className="hover:text-brand-red transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-black uppercase tracking-[0.3em] text-[10px] mb-10 text-brand-gold">Find Us</h4>
              <ul className="space-y-6 font-bold text-[11px] tracking-widest uppercase">
                <li className="flex items-center gap-4 text-brand-cream/60"><MapPin size={18} className="text-brand-red" /> 7 Western States</li>
                <li className="flex items-center gap-4 text-brand-cream/60"><Clock size={18} className="text-brand-red" /> Open until 1:30 AM</li>
                <li className="flex items-center gap-4 hover:text-white transition-colors cursor-pointer"><ArrowRight size={18} className="text-brand-red" /> Contact Us</li>
              </ul>
            </div>

            <div>
              <h4 className="font-black uppercase tracking-[0.3em] text-[10px] mb-10 text-brand-gold">Social</h4>
              <div className="flex gap-4">
                {[Instagram, Twitter, Facebook].map((Icon, i) => (
                  <a key={i} href="#" className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-red hover:border-brand-red group transition-all duration-500">
                    <Icon size={20} className="group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-brand-cream/10 text-[10px] font-black uppercase tracking-widest">
              © {new Date().getFullYear()} In-N-Out Burger. All rights reserved. Licensed product.
            </p>
            <div className="flex gap-10 text-[9px] font-black uppercase tracking-[0.2em] text-brand-cream/10 group-hover:text-white">
              <a href="#" className="hover:text-brand-cream transition-colors">Privacy</a>
              <a href="#" className="hover:text-brand-cream transition-colors">Terms</a>
              <a href="#" className="hover:text-brand-cream transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
