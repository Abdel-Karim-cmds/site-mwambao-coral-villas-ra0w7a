import React, { useState } from 'react';
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Utensils,
  Compass,
  Home,
  CheckCircle,
  Star,
  ChevronRight,
  Send
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('villas');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Oceanfront Villas',
    date: '',
    guests: '2',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const servicesData = {
    villas: {
      title: 'Oceanfront Villas',
      subtitle: 'Swahili Coastal Serenity',
      desc: 'Wake up to the pristine white sands of Diani Beach. Our private oceanfront villas blend traditional Swahili architecture with contemporary luxury, featuring private plunge pools, panoramic Indian Ocean views, and bespoke butler service.',
      price: 'From KES 45,000 / night',
      image: '/images/uploaded-1.webp',
      features: ['Private Plunge Pool', 'Direct Beach Access', 'Personal Butler Service', 'Air-conditioned Suites']
    },
    dining: {
      title: 'Swahili Coastal Dining',
      subtitle: 'Private Oceanfront Gastronomy',
      desc: 'Savor the authentic spices of the East African coast. Our master chefs prepare daily catches, Swahili coconut curries, and wood-fired delicacies served under the stars with the sound of the gentle waves.',
      price: 'From KES 6,500 / person',
      image: '/images/uploaded-2.webp',
      features: ['Fresh Indian Ocean Seafood', 'Private Beach Dinners', 'Swahili Spice Masterclasses', 'Selected Wine Pairings']
    },
    safari: {
      title: 'Private Safari Excursions',
      subtitle: 'Bush to Beach Experience',
      desc: 'Combine your coastal retreat with an unforgettable wildlife adventure. Take a private day trip or overnight safari to nearby Shimba Hills National Reserve or Tsavo East, guided by certified experts.',
      price: 'From KES 28,000 / person',
      image: '/images/uploaded-4.webp',
      features: ['Private 4x4 Land Cruiser', 'Experienced Professional Guide', 'Packed Gourmet Picnic', 'Sable Antelope Spotting']
    }
  };

  const galleryImages = [
    {
      src: '/images/uploaded-1.webp',
      title: 'Private Oceanfront Villas'
    },
    {
      src: '/images/uploaded-2.webp',
      title: 'Coastal Dining Experience'
    },
    {
      src: '/images/uploaded-3.webp',
      title: 'Serene Coastal Atmosphere'
    },
    {
      src: '/images/uploaded-4.webp',
      title: 'Bespoke Kenyan Hospitality'
    }
  ];

  const testimonials = [
    {
      quote: 'Mwambao Coral Villas offered us the absolute pinnacle of Diani hospitality. The private dining on the beach under the stars was magical.',
      name: 'Amina & David Kariuki',
      location: 'Nairobi, Kenya'
    },
    {
      quote: 'An immaculate blend of authentic Swahili design and world-class modern comfort. Waking up mere meters from the turquoise ocean is unforgettable.',
      name: 'Dr. James Ochieng',
      location: 'Mombasa, Kenya'
    },
    {
      quote: 'The private safari excursion to Shimba Hills arranged by Mwambao was seamless, followed by the finest seafood dinner in Kwale County.',
      name: 'Sarah & Liam Turner',
      location: 'London, UK'
    }
  ];

  return (
    <div className="bg-[#fbf9f5] text-[#1c1917] antialiased min-h-screen font-sans selection:bg-[#d97706] selection:text-white">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 bg-[#fbf9f5]/90 backdrop-blur-md border-b border-[#e7e5e4]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="Mwambao Coral Villas Logo" className="h-12 w-12 object-cover rounded-full border border-[#d97706]/40" />
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-wide text-[#1c1917]">Mwambao</span>
              <span className="text-xs uppercase tracking-widest text-[#d97706] font-semibold">Coral Villas</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-[#d97706] transition-colors">Home</a>
            <a href="#about" className="hover:text-[#d97706] transition-colors">Our Heritage</a>
            <a href="#services" className="hover:text-[#d97706] transition-colors">Villas & Dining</a>
            <a href="#gallery" className="hover:text-[#d97706] transition-colors">Gallery</a>
            <a href="#contact" className="hover:text-[#d97706] transition-colors">Contact</a>
          </nav>

          {/* Action CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+254722890123"
              className="flex items-center gap-2 text-xs font-semibold text-[#1c1917] bg-[#e7e5e4] px-4 py-2.5 rounded-full hover:bg-[#d97706] hover:text-white transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+254 722 890 123</span>
            </a>
            <a
              href="#contact"
              className="bg-[#1c1917] text-[#fbf9f5] px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-[#d97706] transition-all"
            >
              Book Stay
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#1c1917] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#fbf9f5] border-b border-[#e7e5e4] px-6 py-6 space-y-4 animate-fadeIn">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium hover:text-[#d97706]"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium hover:text-[#d97706]"
            >
              Our Heritage
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium hover:text-[#d97706]"
            >
              Villas & Dining
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium hover:text-[#d97706]"
            >
              Gallery
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium hover:text-[#d97706]"
            >
              Contact
            </a>
            <div className="pt-4 border-t border-[#e7e5e4] flex flex-col gap-3">
              <a
                href="tel:+254722890123"
                className="flex items-center justify-center gap-2 text-sm font-semibold text-[#1c1917] bg-[#e7e5e4] px-4 py-3 rounded-xl"
              >
                <Phone className="w-4 h-4" />
                <span>+254 722 890 123</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center bg-[#1c1917] text-[#fbf9f5] px-4 py-3 rounded-xl text-sm font-semibold hover:bg-[#d97706]"
              >
                Book Stay
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/uploaded-1.webp"
            alt="Diani Beach Oceanfront View"
            className="w-full h-full object-cover object-center filter brightness-[0.8]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1c1917]/90 via-[#1c1917]/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-[#fbf9f5] py-24">
          <div className="inline-flex items-center gap-2 bg-[#d97706]/90 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6">
            <MapPin className="w-3.5 h-3.5" />
            <span>Diani Beach, Kwale County</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Swahili Coastal Serenity
          </h1>
          <p className="text-lg sm:text-xl text-[#e7e5e4] max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Swahili coastal serenity and private oceanfront dining on Diani's white sands.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="w-full sm:w-auto bg-[#d97706] hover:bg-[#b45309] text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <span>Reserve Your Villa</span>
              <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition-all flex items-center justify-center"
            >
              Explore Experiences
            </a>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#1c1917] text-[#fbf9f5] py-12 border-y border-[#292524]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#d97706]">100%</div>
            <div className="text-xs text-[#e7e5e4] uppercase tracking-wider">Oceanfront Views</div>
          </div>
          <div className="space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#d97706]">5 Star</div>
            <div className="text-xs text-[#e7e5e4] uppercase tracking-wider">Swahili Hospitality</div>
          </div>
          <div className="space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#d97706]">Private</div>
            <div className="text-xs text-[#e7e5e4] uppercase tracking-wider">Plunge Pools & Dining</div>
          </div>
          <div className="space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#d97706]">Diani</div>
            <div className="text-xs text-[#e7e5e4] uppercase tracking-wider">Kwale County, Kenya</div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#d97706] font-bold">Our Kenyan Heritage</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1c1917] leading-tight">
              Rooted in Swahili Culture & Coastal Elegance
            </h2>
            <p className="text-[#57534e] leading-relaxed">
              Situated along the world-renowned shores of Diani Beach in Kwale County, Mwambao Coral Villas is a sanctuary designed for discerning travelers seeking absolute tranquility and privacy. Our architecture honors centuries-old Swahili coastal craftsmanship while providing modern luxury.
            </p>
            <p className="text-[#57534e] leading-relaxed">
              Whether you are indulging in our private oceanfront dining featuring the freshest catches from the Indian Ocean or embarking on a tailor-made safari excursion to nearby reserves, every moment is crafted with authentic Kenyan warmth and personalized care.
            </p>
            <div className="pt-4 grid grid-cols-2 gap-6">
              <div className="border-l-2 border-[#d97706] pl-4">
                <h4 className="font-serif font-bold text-lg text-[#1c1917]">Private Sanctuary</h4>
                <p className="text-xs text-[#57534e] mt-1">Exclusive villas ensuring total seclusion and peace.</p>
              </div>
              <div className="border-l-2 border-[#d97706] pl-4">
                <h4 className="font-serif font-bold text-lg text-[#1c1917]">Oceanfront Dining</h4>
                <p className="text-xs text-[#57534e] mt-1">Culinary artistry paired with panoramic tides.</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-[#d97706]/10 rounded-3xl transform rotate-2"></div>
            <img
              src="/images/uploaded-4.webp"
              alt="Mwambao Operations in Diani Beach"
              className="relative rounded-2xl shadow-xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services & Packages Interactive Section */}
      <section id="services" className="bg-[#f5f2eb] py-24 border-y border-[#e7e5e4]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#d97706] font-bold">Exquisite Offerings</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1c1917]">Villas, Dining & Safari</h2>
            <p className="text-[#57534e]">
              Discover our carefully curated selection of luxury accommodations, private coastal dining experiences, and bespoke Kenyan excursions.
            </p>

            {/* Tab Navigation */}
            <div className="flex flex-wrap justify-center gap-3 pt-6">
              <button
                onClick={() => setActiveTab('villas')}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold transition-all ${
                  activeTab === 'villas'
                    ? 'bg-[#1c1917] text-[#fbf9f5] shadow-md'
                    : 'bg-[#e7e5e4] text-[#1c1917] hover:bg-[#d97706] hover:text-white'
                }`}
              >
                <Home className="w-4 h-4" />
                <span>Oceanfront Villas</span>
              </button>
              <button
                onClick={() => setActiveTab('dining')}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold transition-all ${
                  activeTab === 'dining'
                    ? 'bg-[#1c1917] text-[#fbf9f5] shadow-md'
                    : 'bg-[#e7e5e4] text-[#1c1917] hover:bg-[#d97706] hover:text-white'
                }`}
              >
                <Utensils className="w-4 h-4" />
                <span>Coastal Dining</span>
              </button>
              <button
                onClick={() => setActiveTab('safari')}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold transition-all ${
                  activeTab === 'safari'
                    ? 'bg-[#1c1917] text-[#fbf9f5] shadow-md'
                    : 'bg-[#e7e5e4] text-[#1c1917] hover:bg-[#d97706] hover:text-white'
                }`}
              >
                <Compass className="w-4 h-4" />
                <span>Safari Excursions</span>
              </button>
            </div>
          </div>

          {/* Tab Content Card */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <div className="relative h-[350px] lg:h-auto">
              <img
                src={servicesData[activeTab].image}
                alt={servicesData[activeTab].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-[#1c1917]/80 backdrop-blur-md text-[#fbf9f5] px-4 py-2 rounded-full text-xs font-semibold">
                {servicesData[activeTab].price}
              </div>
            </div>

            <div className="p-8 sm:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-[#d97706] font-bold">
                  {servicesData[activeTab].subtitle}
                </span>
                <h3 className="font-serif text-3xl font-bold text-[#1c1917]">
                  {servicesData[activeTab].title}
                </h3>
                <p className="text-[#57534e] leading-relaxed">
                  {servicesData[activeTab].desc}
                </p>

                <div className="pt-4 space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1c1917]">Key Highlights:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {servicesData[activeTab].features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#57534e]">
                        <CheckCircle className="w-4 h-4 text-[#d97706] flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#e7e5e4] flex items-center justify-between">
                <span className="text-xs text-[#57534e] italic">Inquire for seasonal rates & availability</span>
                <a
                  href="#contact"
                  className="bg-[#d97706] hover:bg-[#b45309] text-white px-6 py-3 rounded-full text-xs font-semibold transition-all shadow-md"
                >
                  Book This Experience
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#d97706] font-bold">Visual Showcase</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1c1917]">Glimpse of Paradise</h2>
          <p className="text-[#57534e]">Explore our pristine villas, exquisite dining setups, and the breathtaking coastline of Diani.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((img, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg h-80">
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1917]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-serif text-sm font-medium">{img.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-[#1c1917] text-[#fbf9f5] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#d97706] font-bold">Guest Testimonials</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#fbf9f5]">Loved by Travelers</h2>
            <p className="text-[#e7e5e4]">Read what our cherished guests have to say about their coastal getaway.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-[#292524] p-8 rounded-2xl border border-[#44403c] flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-[#d97706]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-[#e7e5e4] font-serif text-sm italic leading-relaxed">"{t.quote}"</p>
                </div>
                <div className="pt-4 border-t border-[#44403c]">
                  <div className="font-bold text-sm text-[#fbf9f5]">{t.name}</div>
                  <div className="text-xs text-[#a8a29e] mt-0.5">{t.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Reservation Section */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#d97706] font-bold">Plan Your Stay</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1c1917]">Reserve Your Experience</h2>
              <p className="text-[#57534e] leading-relaxed">
                Contact our reservation desk directly or fill out the form to secure your oceanfront villa, private dining table, or safari excursion.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#d97706]/10 flex items-center justify-center text-[#d97706] flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase text-[#57534e] font-semibold">Phone Enquiries</div>
                  <a href="tel:+254722890123" className="font-serif font-bold text-lg text-[#1c1917] hover:text-[#d97706]">
                    +254 722 890 123
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#d97706]/10 flex items-center justify-center text-[#d97706] flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase text-[#57534e] font-semibold">Email Reservations</div>
                  <a href="mailto:reservations@mwambaovillas.co.ke" className="font-serif font-bold text-lg text-[#1c1917] hover:text-[#d97706]">
                    reservations@mwambaovillas.co.ke
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#d97706]/10 flex items-center justify-center text-[#d97706] flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase text-[#57534e] font-semibold">Location</div>
                  <div className="font-serif font-bold text-lg text-[#1c1917]">
                    Diani Beach Road, Kwale County, Kenya
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-xl border border-[#e7e5e4]">
            {formSubmitted ? (
              <div className="text-center py-16 space-y-6">
                <div className="w-16 h-16 bg-[#d97706]/20 text-[#d97706] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#1c1917]">Reservation Request Received</h3>
                <p className="text-[#57534e] max-w-md mx-auto text-sm">
                  Thank you, <span className="font-semibold">{formData.name}</span>. Our reservation team at Mwambao Coral Villas will contact you via email or phone shortly to confirm your booking.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="bg-[#1c1917] text-white px-6 py-3 rounded-full text-xs font-semibold hover:bg-[#d97706] transition-all"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-serif text-2xl font-bold text-[#1c1917] mb-4">Booking Inquiry Form</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-[#1c1917]">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Amina Juma"
                      className="w-full bg-[#fbf9f5] border border-[#e7e5e4] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#d97706]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-[#1c1917]">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="amina@example.com"
                      className="w-full bg-[#fbf9f5] border border-[#e7e5e4] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#d97706]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-[#1c1917]">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+254 700 000000"
                      className="w-full bg-[#fbf9f5] border border-[#e7e5e4] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#d97706]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-[#1c1917]">Service Interest</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full bg-[#fbf9f5] border border-[#e7e5e4] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#d97706]"
                    >
                      <option value="Oceanfront Villas">Oceanfront Villas</option>
                      <option value="Swahili Coastal Dining">Swahili Coastal Dining</option>
                      <option value="Private Safari Excursions">Private Safari Excursions</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-[#1c1917]">Preferred Date</label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-[#fbf9f5] border border-[#e7e5e4] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#d97706]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-semibold text-[#1c1917]">Number of Guests</label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      className="w-full bg-[#fbf9f5] border border-[#e7e5e4] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#d97706]"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="6+">6+ Guests (Family/Group)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider font-semibold text-[#1c1917]">Special Requests or Dietary Notes</label>
                  <textarea
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Let us know any special dietary requirements, airport transfers needed from Ukunda/Moi International..."
                    className="w-full bg-[#fbf9f5] border border-[#e7e5e4] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#d97706]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1c1917] hover:bg-[#d97706] text-white py-4 rounded-xl text-sm font-semibold transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Reservation Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1c1917] text-[#fbf9f5] border-t border-[#292524]">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <img src="/images/logo.png" alt="Mwambao Coral Villas Logo" className="h-10 w-10 object-cover rounded-full border border-[#d97706]/40" />
              <span className="font-serif text-lg font-bold tracking-wide">Mwambao Coral Villas</span>
            </div>
            <p className="text-xs text-[#a8a29e] leading-relaxed">
              Swahili coastal serenity and private oceanfront dining on Diani's white sands.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-bold text-sm text-[#fbf9f5] mb-4">Quick Links</h4>
            <ul className="space-y-2 text-xs text-[#a8a29e]">
              <li><a href="#home" className="hover:text-[#d97706] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#d97706] transition-colors">Our Heritage</a></li>
              <li><a href="#services" className="hover:text-[#d97706] transition-colors">Villas & Dining</a></li>
              <li><a href="#gallery" className="hover:text-[#d97706] transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-[#d97706] transition-colors">Reservations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-sm text-[#fbf9f5] mb-4">Services</h4>
            <ul className="space-y-2 text-xs text-[#a8a29e]">
              <li><a href="#services" className="hover:text-[#d97706] transition-colors">Oceanfront Villas</a></li>
              <li><a href="#services" className="hover:text-[#d97706] transition-colors">Swahili Coastal Dining</a></li>
              <li><a href="#services" className="hover:text-[#d97706] transition-colors">Private Safari Excursions</a></li>
              <li><a href="#services" className="hover:text-[#d97706] transition-colors">Bespoke Butler Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-sm text-[#fbf9f5] mb-4">Contact Us</h4>
            <ul className="space-y-3 text-xs text-[#a8a29e]">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#d97706] flex-shrink-0" />
                <span>Diani Beach, Kwale County, Kenya</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#d97706] flex-shrink-0" />
                <a href="tel:+254722890123" className="hover:text-[#d97706]">+254 722 890 123</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#d97706] flex-shrink-0" />
                <a href="mailto:reservations@mwambaovillas.co.ke" className="hover:text-[#d97706]">reservations@mwambaovillas.co.ke</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-6 border-t border-[#292524] text-center text-xs text-[#a8a29e] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} Mwambao Coral Villas. All rights reserved.</p>
          <p className="text-[#d97706]">Diani Beach, Kwale | Proudly Kenyan</p>
        </div>
      </footer>
    </div>
  );
}
