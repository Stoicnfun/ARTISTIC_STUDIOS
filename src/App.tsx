import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  Linkedin, 
  MessageCircle, 
  Home, 
  Briefcase, 
  Layout, 
  Users, 
  Star,
  CheckCircle2,
  ArrowRight,
  Building2,
  Palette,
  Compass,
  Hammer
} from 'lucide-react';
import { cn } from './utils';

const BUSINESS_NAME = "Artistic Design Studio";
const PHONE = "08460528150";
const ADDRESS = "Office No. - 407, 4th Floor, The Stellar Complex, Beside Of New Poona Bakery, Bhumkar Das Gugre Road, Wakad, Pune-411057";
const ESTABLISHED = 2019;

const SERVICES = [
  {
    title: "Residential Interior",
    description: "Bespoke interior solutions for homes, apartments, and bungalows that reflect your personality.",
    icon: Home
  },
  {
    title: "Commercial Design",
    description: "Professional and functional office spaces designed to boost productivity and brand identity.",
    icon: Building2
  },
  {
    title: "3D Visualization",
    description: "Realistic 3D renders that help you visualize your space before the first brick is laid.",
    icon: Layout
  },
  {
    title: "Renovation",
    description: "Complete makeover services to breathe new life into your existing spaces.",
    icon: Hammer
  },
  {
    title: "Architectural Planning",
    description: "Structural design and planning for buildings with a focus on aesthetics and utility.",
    icon: Compass
  },
  {
    title: "Custom Furniture",
    description: "Handcrafted furniture pieces tailored to fit your space and style perfectly.",
    icon: Palette
  }
];

const GALLERY = [
  "https://content.jdmagicbox.com/comp/pune/f5/020pxx20.xx20.230808131845.c5f5/menu/artistic-design-studio-wakad-pune-interior-designers-io9u3ki.jpg",
  "https://content.jdmagicbox.com/comp/pune/f5/020pxx20.xx20.230808131845.c5f5/menu/artistic-design-studio-wakad-pune-interior-designers-m3wcog1.jpg",
  "https://content.jdmagicbox.com/comp/pune/f5/020pxx20.xx20.230808131845.c5f5/menu/artistic-design-studio-wakad-pune-interior-designers-45mntwi.jpg",
  "https://content.jdmagicbox.com/comp/pune/f5/020pxx20.xx20.230808131845.c5f5/menu/artistic-design-studio-wakad-pune-interior-designers-wg1jjyv.jpg",
  "https://content.jdmagicbox.com/comp/pune/f5/020pxx20.xx20.230808131845.c5f5/catalogue/artistic-design-studio-wakad-pune-interior-designers-n7x22s2vhv-250.jpg",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
];

const REVIEWS = [
  {
    name: "Rahul Sharma",
    rating: 5,
    text: "Artistic Design Studio transformed our 3BHK into a dream home. Their attention to detail is unmatched.",
    date: "2 months ago"
  },
  {
    name: "Priya Patel",
    rating: 5,
    text: "Professional team and very creative designs. They managed to finish the project on time and within budget.",
    date: "4 months ago"
  },
  {
    name: "Aniket Deshmukh",
    rating: 4,
    text: "Great experience working with them for our office renovation. Highly recommended for commercial projects.",
    date: "1 month ago"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen selection:bg-brand-olive selection:text-white">
      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-brand-olive rounded-full flex items-center justify-center text-white font-serif text-xl italic group-hover:scale-110 transition-transform">
              A
            </div>
            <span className="font-serif text-xl font-semibold tracking-tight">Artistic Design</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium hover:text-brand-olive transition-colors uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={`tel:${PHONE}`}
              className="bg-brand-olive text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-brand-olive/90 transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              Call Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-serif italic border-b border-gray-100 pb-4"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={`tel:${PHONE}`}
                className="bg-brand-olive text-white py-4 rounded-xl text-center font-medium text-lg"
              >
                Call {PHONE}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1920" 
            alt="Interior Design"
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block mb-4 text-sm font-semibold uppercase tracking-[0.3em] opacity-80">
              Established {ESTABLISHED}
            </span>
            <h1 className="text-6xl md:text-8xl font-serif italic mb-6 leading-tight">
              Crafting Spaces That <br />
              <span className="not-italic font-normal">Tell Your Story</span>
            </h1>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Premium interior design solutions in Wakad, Pune. We blend aesthetics with functionality to create timeless environments.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#contact"
                className="w-full sm:w-auto bg-white text-brand-ink px-10 py-4 rounded-full font-medium hover:bg-brand-cream transition-all flex items-center justify-center gap-2 group"
              >
                Book a Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href={`tel:${PHONE}`}
                className="w-full sm:w-auto border border-white/30 backdrop-blur-sm text-white px-10 py-4 rounded-full font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent mx-auto" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src={GALLERY[0]} 
                alt="Our Work"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-brand-olive text-white p-10 rounded-[2rem] hidden lg:block shadow-xl">
              <div className="text-5xl font-serif italic mb-1">{new Date().getFullYear() - ESTABLISHED}+</div>
              <div className="text-sm uppercase tracking-widest opacity-80">Years of <br />Excellence</div>
            </div>
          </div>
          
          <div>
            <span className="text-brand-olive font-semibold uppercase tracking-widest text-sm mb-4 block">About Us</span>
            <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
              Artistic Vision for <br />
              <span className="italic">Modern Living</span>
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              Artistic Design Studio is a premier interior design firm based in Wakad, Pune. Since our inception in 2019, we have been dedicated to transforming ordinary spaces into extraordinary masterpieces. 
            </p>
            <p className="text-gray-600 mb-10 leading-relaxed">
              Our team of expert designers and architects work closely with clients to understand their vision, lifestyle, and requirements. Whether it's a cozy residence or a sprawling commercial complex, we bring a touch of elegance and innovation to every project.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                "Expert Designers",
                "Timely Delivery",
                "Quality Materials",
                "Budget Friendly"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-olive w-5 h-5" />
                  <span className="font-medium text-gray-800">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-olive font-semibold uppercase tracking-widest text-sm mb-4 block">Our Services</span>
            <h2 className="text-4xl md:text-5xl mb-6 italic">What We Offer</h2>
            <div className="w-24 h-px bg-brand-olive/30 mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={service.title}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
              >
                <div className="w-16 h-16 bg-brand-cream rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-olive group-hover:text-white transition-colors">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <a href="#contact" className="text-brand-olive font-semibold flex items-center gap-2 group/link">
                  Learn More 
                  <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-brand-olive font-semibold uppercase tracking-widest text-sm mb-4 block">Portfolio</span>
              <h2 className="text-4xl md:text-5xl italic">Our Latest Projects</h2>
            </div>
            <p className="text-gray-500 max-w-md">
              Explore our gallery of completed projects, showcasing our versatility across residential and commercial designs.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {GALLERY.map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  "relative overflow-hidden group rounded-2xl md:rounded-[2rem]",
                  idx === 0 ? "col-span-2 row-span-2" : ""
                )}
              >
                <img 
                  src={img} 
                  alt={`Project ${idx + 1}`}
                  className="w-full h-full object-cover aspect-square group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-ink/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white">
                    <Layout className="w-6 h-6" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-brand-olive text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="uppercase tracking-widest text-sm mb-4 block opacity-70">Testimonials</span>
            <h2 className="text-4xl md:text-5xl italic">What Our Clients Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm p-10 rounded-3xl border border-white/10">
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-white text-white" />
                  ))}
                </div>
                <p className="text-lg italic mb-8 opacity-90 leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center font-serif text-xl italic">
                    {review.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold">{review.name}</div>
                    <div className="text-sm opacity-60">{review.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="text-brand-olive font-semibold uppercase tracking-widest text-sm mb-4 block">Contact Us</span>
              <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
                Let's Start Your <br />
                <span className="italic">Design Journey</span>
              </h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Phone className="text-brand-olive w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 uppercase tracking-widest mb-1">Call Us</div>
                    <a href={`tel:${PHONE}`} className="text-xl font-medium hover:text-brand-olive transition-colors">{PHONE}</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <MapPin className="text-brand-olive w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 uppercase tracking-widest mb-1">Visit Us</div>
                    <p className="text-lg leading-relaxed">{ADDRESS}</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Clock className="text-brand-olive w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 uppercase tracking-widest mb-1">Working Hours</div>
                    <p className="text-lg">Mon - Sat: 10:00 AM - 7:00 PM</p>
                    <p className="text-sm text-gray-400">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              {/* Map Embed */}
              <div className="rounded-3xl overflow-hidden h-64 shadow-lg border-4 border-white">
                <iframe 
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-xl">
              <h3 className="text-3xl mb-8">Send a Message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-semibold text-gray-400">Full Name</label>
                    <input type="text" className="w-full bg-brand-cream border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-olive/20 outline-none" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-semibold text-gray-400">Phone Number</label>
                    <input type="tel" className="w-full bg-brand-cream border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-olive/20 outline-none" placeholder="+91 00000 00000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-gray-400">Service Required</label>
                  <select className="w-full bg-brand-cream border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-olive/20 outline-none appearance-none">
                    <option>Residential Interior</option>
                    <option>Commercial Design</option>
                    <option>3D Visualization</option>
                    <option>Renovation</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-gray-400">Your Message</label>
                  <textarea rows={4} className="w-full bg-brand-cream border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-olive/20 outline-none resize-none" placeholder="Tell us about your project..."></textarea>
                </div>
                <button className="w-full bg-brand-olive text-white py-5 rounded-xl font-semibold text-lg hover:bg-brand-olive/90 transition-all shadow-lg active:scale-[0.98]">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-ink text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-12 h-12 bg-brand-olive rounded-full flex items-center justify-center text-white font-serif text-2xl italic">
                  A
                </div>
                <span className="font-serif text-2xl font-semibold tracking-tight">Artistic Design Studio</span>
              </div>
              <p className="text-white/60 max-w-md leading-relaxed mb-8">
                Transforming spaces with artistic vision and professional precision since 2019. We are Pune's leading interior design studio dedicated to creating environments that inspire.
              </p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Linkedin].map((Icon, idx) => (
                  <a key={idx} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xl font-serif mb-8">Quick Links</h4>
              <ul className="space-y-4 text-white/60">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-white transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-serif mb-8">Newsletter</h4>
              <p className="text-white/60 text-sm mb-6">Subscribe to get design tips and project updates.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full outline-none focus:border-brand-olive" />
                <button className="bg-brand-olive p-2 rounded-lg">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 text-sm">
            <p>© {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        <a 
          href={`https://wa.me/${PHONE}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95"
          title="WhatsApp Us"
        >
          <MessageCircle className="w-7 h-7 fill-white" />
        </a>
        
        {/* Mobile Sticky Call Button */}
        <a 
          href={`tel:${PHONE}`}
          className="md:hidden w-14 h-14 bg-brand-olive text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95"
          title="Call Us"
        >
          <Phone className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}
