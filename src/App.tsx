/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, FormEvent } from 'react';
import { 
  Anchor, 
  Menu, 
  X, 
  Calendar, 
  Plus, 
  CheckCircle2, 
  Users, 
  ShieldCheck, 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle,
  Stethoscope,
  Sparkles,
  Smile,
  Baby,
  Activity,
  ChevronRight,
  Star,
  Clock,
  Facebook,
  Instagram,
  Twitter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  {
    icon: <Stethoscope className="w-7 h-7" />,
    title: "General Dentistry",
    description: "Routine check-ups, professional cleanings, fillings, and comprehensive oral health assessments for patients of all ages.",
    price: "From ₹500"
  },
  {
    icon: <Sparkles className="w-7 h-7" />,
    title: "Cosmetic Dentistry",
    description: "Teeth whitening, veneers, bonding, and smile makeovers to give you the confident, radiant smile you deserve.",
    price: "From ₹2,000"
  },
  {
    icon: <Anchor className="w-7 h-7" />,
    title: "Dental Implants",
    description: "Permanent, natural-looking tooth replacements using titanium implants — the gold standard for missing teeth.",
    price: "From ₹15,000"
  },
  {
    icon: <Activity className="w-7 h-7" />,
    title: "Orthodontics",
    description: "Traditional braces and clear aligners (Invisalign) to straighten teeth and correct bite issues at any age.",
    price: "From ₹25,000"
  },
  {
    icon: <Smile className="w-7 h-7" />,
    title: "Root Canal Therapy",
    description: "Pain-free root canal treatments using rotary endodontics to save infected or damaged teeth effectively.",
    price: "From ₹3,500"
  },
  {
    icon: <Baby className="w-7 h-7" />,
    title: "Paediatric Dentistry",
    description: "Child-friendly dental care including sealants, fluoride treatments, and gentle extractions in a fun, safe environment.",
    price: "From ₹300"
  }
];

const TEAM = [
  {
    name: "Dr. Priya Sharma",
    role: "Chief Dentist & Implantologist",
    exp: "MDS, AIIMS Delhi · 18 years exp.",
    avatar: "🦷"
  },
  {
    name: "Dr. Rajesh Bora",
    role: "Orthodontist",
    exp: "MDS Orthodontics · 12 years exp.",
    avatar: "😁"
  },
  {
    name: "Dr. Ananya Das",
    role: "Cosmetic Dental Surgeon",
    exp: "BDS, Smile Design Specialist · 9 years",
    avatar: "✨"
  },
  {
    name: "Dr. Mehul Gogoi",
    role: "Paediatric Dentist",
    exp: "MDS Pedodontics · 7 years exp.",
    avatar: "🧒"
  }
];

const TESTIMONIALS = [
  {
    text: "I was terrified of dentists until I visited Anchor Dental. Dr. Priya made me feel completely at ease. The implant procedure was painless and the results are incredible!",
    author: "Meena Kalita",
    avatar: "👩",
    rating: 5
  },
  {
    text: "My son's first dental visit was a delight — Dr. Mehul is amazing with kids. My boy actually looks forward to his check-ups now. Highly recommend the paediatric team.",
    author: "Ranjit Baruah",
    avatar: "👨",
    rating: 5
  },
  {
    text: "The online booking was so smooth. I got braces fitted within a week of my enquiry. Staff are welcoming and the clinic is spotlessly clean. Nothing to complain about!",
    author: "Pooja Nath",
    avatar: "👩‍🦱",
    rating: 5
  }
];

const FAQS = [
  {
    q: "How do I book an appointment?",
    a: "You can book an appointment online using the form on this page, call us at +91 361 XXX XXXX, or send a message on WhatsApp. We confirm all bookings within 30 minutes during clinic hours."
  },
  {
    q: "Do you accept insurance?",
    a: "Yes, we accept all major health insurance plans including Star Health, HDFC Ergo, Niva Bupa, and government schemes. Our billing team will assist you with claim documentation."
  },
  {
    q: "Is root canal treatment painful?",
    a: "Modern root canal therapy performed by our specialists is virtually painless. We use advanced anaesthesia and rotary instruments that make the procedure comfortable and efficient, typically completed in one or two visits."
  },
  {
    q: "What age should children start dental visits?",
    a: "Children should have their first dental visit by age 1 or within 6 months of the first tooth appearing. Early visits help detect issues early and build a positive relationship with dental care."
  }
];

const HOURS = [
  { day: "Monday", time: "8:00 AM – 8:00 PM" },
  { day: "Tuesday", time: "8:00 AM – 8:00 PM" },
  { day: "Wednesday", time: "8:00 AM – 8:00 PM" },
  { day: "Thursday", time: "8:00 AM – 8:00 PM" },
  { day: "Friday", time: "8:00 AM – 8:00 PM" },
  { day: "Saturday", time: "9:00 AM – 6:00 PM" },
  { day: "Sunday", time: "Closed" }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBooking = (e: FormEvent) => {
    e.preventDefault();
    setBookingStatus('loading');
    setTimeout(() => {
      setBookingStatus('success');
      setTimeout(() => setBookingStatus('idle'), 5000);
    }, 1500);
  };

  const currentDay = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());

  return (
    <div className="min-h-screen font-sans selection:bg-teal selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12 py-4 flex items-center justify-between ${isScrolled ? 'bg-cream/95 backdrop-blur-md shadow-lg border-b border-gold/20' : 'bg-transparent'}`}>
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-11 h-11 bg-navy rounded-xl flex items-center justify-center transition-transform group-hover:scale-110">
            <Anchor className="text-teal w-6 h-6" />
          </div>
          <div className="font-playfair text-xl text-navy leading-none">
            Anchor Dental
            <span className="block text-[0.7rem] font-sans tracking-[2px] uppercase text-teal font-semibold mt-1">Clinic</span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {['Services', 'Team', 'Appointments', 'Reviews', 'FAQ'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-navy/70 hover:text-teal transition-colors">
              {item}
            </a>
          ))}
          <a href="#appointment" className="bg-navy text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-teal transition-all hover:-translate-y-0.5 shadow-md">
            Book Now
          </a>
        </div>

        <button className="md:hidden text-navy" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-cream pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              {['Services', 'Team', 'Appointments', 'Reviews', 'FAQ'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-xl font-semibold text-navy"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a 
                href="#appointment" 
                className="bg-navy text-white py-4 rounded-full text-lg font-bold"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen bg-navy flex items-center overflow-hidden pt-20">
        <div className="absolute top-[-80px] right-[-100px] w-[700px] h-[700px] bg-radial-gradient from-teal/25 to-transparent rounded-full pointer-events-none" />
        <div className="absolute bottom-[-120px] left-[-120px] w-[500px] h-[500px] bg-radial-gradient from-gold/10 to-transparent rounded-full pointer-events-none" />
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[length:30px_30px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-teal/15 border border-teal/30 text-teal-light px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6">
              ⚓ Trusted Since 2010
            </div>
            <h1 className="font-playfair text-5xl md:text-7xl text-white font-black leading-[1.15] mb-6">
              Your <span className="italic text-gold">Smile</span>, Anchored in Expert Care
            </h1>
            <p className="text-white/65 text-lg leading-relaxed max-w-lg mb-10">
              Comprehensive dental care for the whole family — from routine check-ups to advanced cosmetic treatments, delivered with warmth and precision.
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <a href="#appointment" className="bg-teal hover:bg-teal-light text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all hover:-translate-y-1 shadow-xl shadow-teal/20">
                <Calendar className="w-5 h-5" />
                Book Appointment
              </a>
              <a href="#services" className="border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all">
                <Plus className="w-5 h-5" />
                Our Services
              </a>
            </div>
            <div className="flex gap-8 md:gap-12">
              <div>
                <div className="font-playfair text-3xl text-gold font-bold">15+</div>
                <div className="text-xs text-white/50 uppercase tracking-wider mt-1">Years Experience</div>
              </div>
              <div>
                <div className="font-playfair text-3xl text-gold font-bold">8,000+</div>
                <div className="text-xs text-white/50 uppercase tracking-wider mt-1">Happy Patients</div>
              </div>
              <div>
                <div className="font-playfair text-3xl text-gold font-bold">4.9★</div>
                <div className="text-xs text-white/50 uppercase tracking-wider mt-1">Average Rating</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal to-gold" />
              <h3 className="text-white font-playfair text-2xl mb-8">Why Choose Anchor Dental?</h3>
              <div className="space-y-6">
                {[
                  { icon: <CheckCircle2 />, title: "Modern Equipment", sub: "State-of-the-art digital X-rays & laser dentistry" },
                  { icon: <Users />, title: "Expert Team", sub: "Board-certified specialists across all dental fields" },
                  { icon: <Calendar />, title: "Flexible Hours", sub: "Mon–Sat, 8 AM to 8 PM — early & late slots available" },
                  { icon: <ShieldCheck />, title: "Safe & Hygienic", sub: "ISO-certified sterilization & infection control" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-teal/15 flex items-center justify-center text-teal shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">{item.title}</div>
                      <div className="text-white/45 text-xs mt-1">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-warm-white px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <div className="inline-block bg-teal/10 text-teal px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
              What We Offer
            </div>
            <h2 className="font-playfair text-4xl md:text-5xl text-navy font-black leading-tight">
              Comprehensive <span className="italic text-teal">Dental</span> Services
            </h2>
            <p className="text-navy/60 mt-4 max-w-xl leading-relaxed">
              From preventive care to complex restorations, we provide a full spectrum of dental treatments under one roof.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -8 }}
                className="bg-white p-8 rounded-2xl border border-navy/5 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
              >
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-teal to-teal-light scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <div className="w-14 h-14 bg-teal/10 rounded-2xl flex items-center justify-center text-teal mb-6">
                  {service.icon}
                </div>
                <h3 className="font-playfair text-xl text-navy font-bold mb-3">{service.title}</h3>
                <p className="text-navy/60 text-sm leading-relaxed mb-6">{service.description}</p>
                <div className="inline-block bg-teal/5 text-teal text-xs font-bold px-3 py-1 rounded-full">
                  {service.price}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section id="appointment" className="py-24 bg-cream px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="inline-block bg-teal/10 text-teal px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
              Book a Visit
            </div>
            <h2 className="font-playfair text-4xl md:text-5xl text-navy font-black leading-tight mb-6">
              Schedule Your <span className="italic text-teal">Appointment</span>
            </h2>
            <p className="text-navy/60 mb-12 leading-relaxed">
              Quick, easy, and confirmed instantly. Choose your preferred date, time, and treatment — we'll take care of the rest.
            </p>

            <div className="space-y-6">
              {[
                { icon: <Phone />, title: "Instant Confirmation", sub: "Receive SMS and email confirmation within minutes of booking your appointment." },
                { icon: <MessageCircle />, title: "Reminder Notifications", sub: "We send a reminder 24 hours before your appointment so you never miss a visit." },
                { icon: <Sparkles />, title: "Free First Consultation", sub: "New patients enjoy a complimentary consultation and X-ray on their first visit." },
                { icon: <ShieldCheck />, title: "Insurance Accepted", sub: "We work with all major health insurance providers for cashless claim processing." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-5 bg-white rounded-2xl border border-navy/5 shadow-sm">
                  <div className="w-11 h-11 bg-teal/10 rounded-xl flex items-center justify-center text-teal shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-navy font-bold text-sm">{item.title}</h4>
                    <p className="text-navy/50 text-xs mt-1 leading-relaxed">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
            <div className="absolute top-[-60px] right-[-60px] w-48 h-48 bg-teal/20 rounded-full blur-3xl pointer-events-none" />
            <h3 className="text-white font-playfair text-2xl mb-8">📅 Book Your Appointment</h3>
            
            <form onSubmit={handleBooking} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-white/60 text-xs font-bold uppercase tracking-wider">First Name</label>
                  <input required type="text" placeholder="John" className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal focus:bg-teal/10 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-white/60 text-xs font-bold uppercase tracking-wider">Last Name</label>
                  <input required type="text" placeholder="Doe" className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal focus:bg-teal/10 transition-all" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-white/60 text-xs font-bold uppercase tracking-wider">Phone Number</label>
                  <input required type="tel" placeholder="+91 98765 43210" className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal focus:bg-teal/10 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-white/60 text-xs font-bold uppercase tracking-wider">Email Address</label>
                  <input required type="email" placeholder="john@example.com" className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal focus:bg-teal/10 transition-all" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-white/60 text-xs font-bold uppercase tracking-wider">Preferred Date</label>
                  <input required type="date" min={new Date().toISOString().split('T')[0]} className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal focus:bg-teal/10 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-white/60 text-xs font-bold uppercase tracking-wider">Preferred Time</label>
                  <select required className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal focus:bg-teal/10 transition-all appearance-none">
                    <option className="bg-navy">Select time</option>
                    {["08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"].map(t => (
                      <option key={t} className="bg-navy" value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-white/60 text-xs font-bold uppercase tracking-wider">Service Required</label>
                <select required className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal focus:bg-teal/10 transition-all appearance-none">
                  <option className="bg-navy">Select a service</option>
                  <option className="bg-navy">General Check-up & Cleaning</option>
                  <option className="bg-navy">Cosmetic Dentistry / Whitening</option>
                  <option className="bg-navy">Dental Implants</option>
                  <option className="bg-navy">Orthodontics / Braces</option>
                  <option className="bg-navy">Root Canal Treatment</option>
                  <option className="bg-navy">Paediatric Dentistry</option>
                  <option className="bg-navy">Emergency Dental Care</option>
                </select>
              </div>

              <button 
                disabled={bookingStatus !== 'idle'}
                className="w-full bg-teal hover:bg-teal-light text-white py-4 rounded-full font-bold transition-all hover:-translate-y-1 shadow-xl shadow-teal/20 flex items-center justify-center gap-2"
              >
                {bookingStatus === 'loading' ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : bookingStatus === 'success' ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Confirmed!
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Confirm Appointment
                  </>
                )}
              </button>

              {bookingStatus === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-teal/20 border border-teal/30 text-teal-light p-4 rounded-2xl text-center text-sm font-medium"
                >
                  🎉 Appointment booked! We'll send a confirmation to your phone and email shortly.
                </motion.div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 bg-warm-white px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <div className="inline-block bg-teal/10 text-teal px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
              Meet the Experts
            </div>
            <h2 className="font-playfair text-4xl md:text-5xl text-navy font-black leading-tight">
              Our <span className="italic text-teal">Dedicated</span> Dental Team
            </h2>
            <p className="text-navy/60 mt-4 max-w-xl leading-relaxed">
              Skilled, compassionate professionals committed to your comfort and oral health at every visit.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl overflow-hidden border border-navy/5 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="h-48 bg-gradient-to-br from-navy to-navy-mid flex items-center justify-center text-8xl relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[length:20px_20px]" />
                  {member.avatar}
                  <div className="absolute bottom-[-20px] left-0 right-0 h-10 bg-white rounded-[50%_50%_0_0]" />
                </div>
                <div className="p-6">
                  <h4 className="font-playfair text-lg text-navy font-bold mb-1">{member.name}</h4>
                  <div className="text-teal text-xs font-bold tracking-wider uppercase">{member.role}</div>
                  <div className="text-navy/40 text-xs mt-4">{member.exp}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-24 bg-cream px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <div className="inline-block bg-teal/10 text-teal px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
              Patient Stories
            </div>
            <h2 className="font-playfair text-4xl md:text-5xl text-navy font-black leading-tight">
              What Our <span className="italic text-teal">Patients</span> Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testi, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -4 }}
                className="bg-white p-8 rounded-2xl border border-navy/5 shadow-sm hover:shadow-xl transition-all relative"
              >
                <div className="text-6xl text-teal opacity-20 font-serif leading-none mb-2">"</div>
                <p className="text-navy/70 text-sm leading-relaxed italic mb-8">{testi.text}</p>
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 bg-navy rounded-full flex items-center justify-center text-xl shrink-0">
                    {testi.avatar}
                  </div>
                  <div>
                    <div className="text-navy font-bold text-sm">{testi.author}</div>
                    <div className="flex text-gold text-[10px] mt-1">
                      {[...Array(testi.rating)].map((_, i) => <Star key={i} fill="currentColor" className="w-3 h-3" />)}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-warm-white px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <div className="inline-block bg-teal/10 text-teal px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
              Common Questions
            </div>
            <h2 className="font-playfair text-4xl md:text-5xl text-navy font-black leading-tight mb-12">
              Frequently Asked <span className="italic text-teal">Questions</span>
            </h2>
            
            <div className="space-y-4">
              {FAQS.map((faq, i) => (
                <div key={i} className="border-b border-navy/10 pb-4">
                  <button 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex justify-between items-center text-left py-4 group"
                  >
                    <span className="font-bold text-navy group-hover:text-teal transition-colors">{faq.q}</span>
                    <Plus className={`w-5 h-5 text-teal transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="text-navy/60 text-sm leading-relaxed pb-4">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy rounded-3xl p-10 text-white flex flex-col justify-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-[-60px] right-[-60px] w-56 h-56 bg-teal/20 rounded-full blur-3xl pointer-events-none" />
            <h3 className="font-playfair text-2xl mb-4">Still have questions?</h3>
            <p className="text-white/60 text-sm leading-relaxed mb-10">Our patient care team is happy to help you find the information you need and guide you through your dental journey.</p>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-teal/15 flex items-center justify-center text-teal">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-white/80 font-medium">+91 361 XXX XXXX</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-teal/15 flex items-center justify-center text-teal">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-white/80 font-medium">hello@anchordental.in</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-teal/15 flex items-center justify-center text-teal">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-white/80 font-medium">GS Road, Guwahati, Assam – 781005</span>
              </div>
            </div>
            <a href="#appointment" className="bg-teal hover:bg-teal-light text-white py-4 rounded-full font-bold text-center transition-all hover:-translate-y-1 shadow-xl shadow-teal/20">
              Book Now
            </a>
          </div>
        </div>
      </section>

      {/* Hours Section */}
      <section id="hours" className="py-24 bg-navy px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block bg-teal/20 text-teal-light px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
              Opening Hours
            </div>
            <h2 className="font-playfair text-4xl md:text-5xl text-white font-black leading-tight mb-6">
              We're Here <span className="italic text-gold">When You Need Us</span>
            </h2>
            <p className="text-white/50 leading-relaxed max-w-md">
              Extended hours for your convenience. Emergency slots available daily.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {HOURS.map((h, i) => (
              <div 
                key={i} 
                className={`flex justify-between items-center p-5 rounded-2xl border transition-all ${h.day === currentDay ? 'bg-teal/15 border-teal shadow-lg shadow-teal/10' : 'bg-white/5 border-white/10'}`}
              >
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${h.day === currentDay ? 'text-teal-light' : 'text-white/70'}`}>
                    {h.day}
                  </span>
                  {h.day === currentDay && <span className="bg-teal text-white text-[10px] px-2 py-0.5 rounded-full font-bold">Today</span>}
                </div>
                <span className={`text-sm font-bold ${h.time === 'Closed' ? 'text-white/30 font-normal' : 'text-white'}`}>
                  {h.time}
                </span>
              </div>
            ))}
            <div className="flex justify-between items-center p-5 rounded-2xl border border-gold/40 bg-gold/10">
              <span className="text-sm font-medium text-gold">Public Holidays</span>
              <span className="text-sm font-bold text-gold">Emergency Only</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a1628] pt-20 pb-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <a href="#" className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-navy rounded-xl flex items-center justify-center border border-white/10">
                  <Anchor className="text-teal w-5 h-5" />
                </div>
                <div className="font-playfair text-lg text-white leading-none">
                  Anchor Dental
                  <span className="block text-[0.6rem] font-sans tracking-[2px] uppercase text-teal font-semibold mt-1">Clinic</span>
                </div>
              </a>
              <p className="text-white/45 text-sm leading-relaxed max-w-xs">
                Providing compassionate, world-class dental care to families in Guwahati since 2010. Your smile is our anchor.
              </p>
              <div className="flex gap-3 mt-8">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-teal hover:text-white transition-all">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h5 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Services</h5>
              <ul className="space-y-4">
                {['General Dentistry', 'Cosmetic Dentistry', 'Dental Implants', 'Orthodontics', 'Root Canal', 'Paediatric Dentistry'].map(item => (
                  <li key={item}><a href="#services" className="text-white/45 text-sm hover:text-teal transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Quick Links</h5>
              <ul className="space-y-4">
                {['Home', 'Our Team', 'Book Appointment', 'Patient Reviews', 'FAQ', 'Clinic Hours'].map(item => (
                  <li key={item}><a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-white/45 text-sm hover:text-teal transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Contact Us</h5>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-white/45 text-sm">
                  <Phone className="w-4 h-4 text-teal" />
                  +91 361 XXX XXXX
                </li>
                <li className="flex items-center gap-3 text-white/45 text-sm">
                  <Mail className="w-4 h-4 text-teal" />
                  hello@anchordental.in
                </li>
                <li className="flex items-center gap-3 text-white/45 text-sm">
                  <MapPin className="w-4 h-4 text-teal" />
                  GS Road, Guwahati
                </li>
                <li className="flex items-center gap-3 text-gold text-sm font-bold">
                  <Clock className="w-4 h-4" />
                  Emergency: 24/7
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/30 text-xs text-center">© 2025 Anchor Dental Clinic. All rights reserved.</p>
            <div className="flex gap-6 text-white/30 text-xs">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 hover:scale-110 transition-transform"
      >
        <MessageCircle className="text-white w-8 h-8 fill-white" />
      </a>
    </div>
  );
}
