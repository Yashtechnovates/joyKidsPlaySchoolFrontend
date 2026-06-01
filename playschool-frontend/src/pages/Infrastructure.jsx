/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Package,
  BookOpen,
  Home,
  Dumbbell,
  Globe,
  Shield,
  Heart,
  Bus,
  ChevronLeft,
  ChevronRight,
  Activity,
  ArrowRight,
  BadgeCheck,
  Phone,
  MessageCircle,
  Sparkles,
  Camera,
  CheckCircle,
} from 'lucide-react';

// Define helper functions
const getIconComponent = (iconName) => {
  const icons = {
    GraduationCap, Package, BookOpen, Home, Dumbbell, Globe, Shield, Heart, Bus, CheckCircle,
  };
  return icons[iconName] || GraduationCap;
};

const getColorByIndex = (idx) => {
  const colors = [
    'from-blue-500 to-cyan-600',
    'from-purple-500 to-pink-500',
    'from-green-500 to-emerald-600',
    'from-blue-500 to-cyan-600',
    'from-purple-500 to-pink-500',
    'from-green-500 to-emerald-600',
  ];
  return colors[idx % colors.length];
};

// Default facilities if API fails
const defaultFacilities = [
  { icon: 'GraduationCap', title: 'Smart Classrooms', desc: 'Interactive panels & digital learning tools', color: 'from-blue-500 to-cyan-600' },
  { icon: 'Package', title: 'Activity Rooms', desc: 'Dedicated spaces for creative exploration', color: 'from-purple-500 to-pink-500' },
  { icon: 'BookOpen', title: 'Kids Library', desc: 'Rich collection of age-appropriate books', color: 'from-green-500 to-emerald-600' },
  { icon: 'Home', title: 'Indoor Play Area', desc: 'Safe indoor recreation zone', color: 'from-blue-500 to-cyan-600' },
  { icon: 'Dumbbell', title: 'Outdoor Playground', desc: 'Spacious field and play structures', color: 'from-purple-500 to-pink-500' },
  { icon: 'Globe', title: 'Computer Labs', desc: 'Latest technology for digital literacy', color: 'from-green-500 to-emerald-600' },
  { icon: 'Shield', title: 'CCTV Security', desc: '24/7 monitored surveillance system', color: 'from-blue-500 to-cyan-600' },
  { icon: 'Heart', title: 'Medical Room', desc: 'Qualified nurse & first-aid facilities', color: 'from-purple-500 to-pink-500' },
  { icon: 'CheckCircle', title: 'Safety Audit', desc: 'Regular safety compliance checks', color: 'from-green-500 to-emerald-600' },
];

const Infrastructure = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [facilityCards, setFacilityCards] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch facilities and gallery images from backend API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/infrastructure');
        const data = await response.json();
        
        console.log('API Response:', data);
        
        let facilitiesData = [];
        if (data.success && Array.isArray(data.data)) {
          facilitiesData = data.data;
        } else if (Array.isArray(data)) {
          facilitiesData = data;
        }
        
        // SEPARATE: Facilities = items WITHOUT images (for cards section)
        const facilitiesOnly = facilitiesData.filter(item => !item.image || item.image === '');
        
        // SEPARATE: Gallery = items WITH images (for carousel)
        const galleryOnly = facilitiesData.filter(item => item.image && item.image !== '');
        
        console.log('Facilities (no image):', facilitiesOnly.length);
        console.log('Gallery (with image):', galleryOnly.length);
        
        // Map facilities to card format (for the "Our Class Facilities" section)
        const mappedFacilities = facilitiesOnly.map((item, idx) => ({
          iconName: 'GraduationCap',
          title: item.title,
          desc: item.desc,
          color: getColorByIndex(idx),
        }));
        
        setFacilityCards(mappedFacilities);
        
        // Map gallery images for carousel
        const mappedGallery = galleryOnly.map((item, idx) => ({
          id: item._id || idx,
          url: item.image,
          title: item.title,
          desc: item.desc
        }));
        
        setGalleryImages(mappedGallery);
        setError(null);
      } catch (err) {
        console.error('Error fetching infrastructure data:', err);
        setFacilityCards(defaultFacilities);
        setError('Using default facilities data');
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Auto-scroll carousel
  useEffect(() => {
    let interval;
    if (isAutoScrolling && galleryImages.length > 0) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isAutoScrolling, galleryImages.length]);

  const nextSlide = () => {
    setIsAutoScrolling(false);
    setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
    setTimeout(() => setIsAutoScrolling(true), 5000);
  };

  const prevSlide = () => {
    setIsAutoScrolling(false);
    setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    setTimeout(() => setIsAutoScrolling(true), 5000);
  };

  const handleWhatsAppContact = () => {
    const phoneNumber = '918248743049';
    const message = "Hello, I'm interested in learning more about your school infrastructure. Can you please provide more information?";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handlePhoneCall = () => {
    const phoneNumber = '+918248743049';
    window.location.href = `tel:${phoneNumber}`;
  };

  const displayFacilities = facilityCards.length > 0 ? facilityCards : defaultFacilities;
  const displayGallery = galleryImages.length > 0 ? galleryImages : [];

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-amber-500 mx-auto" />
          <p className="mt-4 text-sm sm:text-base text-gray-600">Loading infrastructure data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] bg-gradient-to-br from-indigo-50 via-teal-50 to-white overflow-x-hidden w-full max-w-full">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1565031491910-e57fac031c41?w=1920&h=1080&fit=crop')] bg-cover bg-center scale-105 blur-sm opacity-12" />
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/30 via-teal-50/30 to-white/60 backdrop-blur-[2px]" />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-indigo-200/8 to-transparent"
              animate={{ x: ['0%', '100%', '0%'] }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-block mb-3 sm:mb-4 px-3 sm:px-4 py-1.5 bg-indigo-100/80 backdrop-blur-sm rounded-full">
              <span className="text-indigo-800 font-medium text-xs sm:text-sm tracking-wide flex items-center gap-2">
                <Sparkles size={14} className="sm:w-4 sm:h-4" /> INFRASTRUCTURE EXCELLENCE
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-3 sm:mb-6 font-serif tracking-tight leading-tight px-2">
              School Infrastructure
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto px-2">
              A safe and smart environment designed for joyful learning, featuring state-of-the-art
              facilities that prioritize child development and well-being.
            </p>
          </motion.div>

          <div className="flex flex-row flex-nowrap justify-center items-stretch gap-4 mt-8 sm:mt-12 md:mt-16 max-w-4xl mx-auto overflow-x-auto px-2">
            {[
              { value: '15+', label: 'Classrooms', icon: GraduationCap },
              { value: '5+', label: 'Activity Zones', icon: Activity },
              { value: '24/7', label: 'CCTV Monitoring', icon: Shield },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card rounded-xl p-3 text-center flex-shrink-0 w-36 sm:w-44 md:w-52"
              >
                <div className="inline-flex p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-500 text-white mb-2 sm:mb-3 justify-center">
                  <stat.icon size={20} className="sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-0.5">{stat.value}</h3>
                <p className="text-gray-600 font-medium text-[11px] sm:text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Facilities Section (Cards - ONLY items WITHOUT images) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-3 sm:mb-4 font-serif px-2">
            Our Class Facilities
          </h2>
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full" />
          <p className="text-gray-600 mt-3 sm:mt-4 text-sm sm:text-base px-4">
            State-of-the-art infrastructure designed for holistic development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {displayFacilities.map((card, idx) => {
            const IconComponent = getIconComponent(card.iconName || card.icon);
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 border-purple-200 hover:border-purple-300 group cursor-pointer w-full"
              >
                <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                  <div
                    className={`p-2.5 sm:p-3 rounded-xl bg-gradient-to-br shrink-0 ${
                      card.color || 'from-amber-500 to-orange-600'
                    } text-white group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent size={24} className="sm:w-7 sm:h-7" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-1 sm:mb-2">
                      {card.title}
                    </h3>
                    <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Special Feature Section */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 py-10 sm:py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="p-2.5 sm:p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white w-fit mb-3 sm:mb-4">
                <Heart size={24} className="sm:w-7 sm:h-7" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1 sm:mb-2">Medical Room</h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Fully equipped infirmary with trained nurse and visiting pediatrician.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 shadow-lg hover:shadow-xl transition-all glass-card"
            >
              <Camera size={28} className="mb-2 sm:mb-3 sm:w-8 sm:h-8" />
              <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">CCTV Security</h3>
              <p className="text-xs sm:text-sm opacity-90 leading-relaxed">
                24/7 monitored surveillance with AI-based motion detection.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
            >
              <div className="p-2.5 sm:p-3 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 text-green-700 w-fit mb-2 sm:mb-3">
                <BadgeCheck size={24} className="sm:w-7 sm:h-7" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1 sm:mb-2">Safety Audit</h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Regular third-party safety audits with full compliance.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 xs:col-span-2 lg:col-span-1"
            >
              <div className="p-2.5 sm:p-3 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 text-purple-700 w-fit mb-2 sm:mb-3">
                <Bus size={24} className="sm:w-7 sm:h-7" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1 sm:mb-2">Smart Transport</h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                GPS-enabled buses with real-time tracking for parents.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Campus Gallery Carousel - ONLY items WITH images */}
        {displayGallery.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-10 md:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-3 sm:mb-4 font-serif px-2">
              Campus Gallery
            </h2>
            <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full" />
            <p className="text-gray-600 mt-3 sm:mt-4 text-sm sm:text-base px-4">
              Take a visual tour of our state-of-the-art facilities
            </p>
          </motion.div>

          <div className="relative">
            <div className="overflow-hidden rounded-xl sm:rounded-2xl shadow-2xl">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {displayGallery.map((image, idx) => (
                  <div key={image.id || idx} className="w-full flex-shrink-0 relative min-w-full">
                    <img
                      src={image.url}
                      alt={image.title || 'Gallery image'}
                      className="w-full h-48 xs:h-56 sm:h-64 md:h-80 lg:h-[400px] object-cover"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/800x500?text=Image+Not+Found';
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 sm:p-5 md:p-6">
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-0.5 sm:mb-1">
                        {image.title}
                      </h3>
                      <p className="text-white/80 text-xs sm:text-sm md:text-base">{image.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {displayGallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-1.5 sm:p-2 rounded-full shadow-lg hover:bg-white transition-all hover:scale-110"
                >
                  <ChevronLeft size={20} className="text-gray-800 sm:w-6 sm:h-6" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-1.5 sm:p-2 rounded-full shadow-lg hover:bg-white transition-all hover:scale-110"
                >
                  <ChevronRight size={20} className="text-gray-800 sm:w-6 sm:h-6" />
                </button>

                <div className="flex justify-center gap-2 mt-4 sm:mt-6 flex-wrap px-2">
                  {displayGallery.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => {
                        setIsAutoScrolling(false);
                        setCurrentSlide(idx);
                        setTimeout(() => setIsAutoScrolling(true), 5000);
                      }}
                      className={`transition-all duration-300 shrink-0 ${
                        currentSlide === idx
                          ? 'w-6 sm:w-8 h-2 bg-amber-500 rounded-full'
                          : 'w-2 h-2 bg-gray-300 rounded-full hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Contact Section */}
      <div className="bg-gradient-to-r from-amber-800 to-orange-800 py-10 sm:py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4 font-serif px-2">
              Get in Touch With Us
            </h2>
            <p className="text-purple-100 mb-6 sm:mb-8 max-w-2xl mx-auto text-sm sm:text-base px-4 leading-relaxed">
              Have questions about our infrastructure? We&apos;re here to help! Contact us for a personal campus tour.
            </p>

            <div className="flex gap-3 justify-center items-center flex-wrap max-w-2xl mx-auto sm:max-w-none">
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWhatsAppContact}
                className="inline-flex items-center justify-center px-4 sm:px-6 py-2.5 bg-green-600 text-white rounded-full font-semibold hover:shadow-xl transition-all gap-2 text-sm sm:text-base"
              >
                <MessageCircle size={18} className="group-hover:animate-pulse sm:w-5 sm:h-5" />
                Chat on WhatsApp
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const mailto = `mailto:info@playschool.com?subject=${encodeURIComponent(
                    'Inquiry about School Infrastructure'
                  )}&body=${encodeURIComponent(
                    'Hello,\n\nI would like more information about your school infrastructure and facilities. Please share details or contact me back.\n\nThank you.'
                  )}`;
                  window.location.href = mailto;
                }}
                className="inline-flex items-center justify-center px-4 sm:px-6 py-2.5 bg-white text-indigo-700 rounded-full font-semibold hover:shadow-xl transition-all gap-2 text-sm sm:text-base"
              >
                Email Us
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform sm:w-[18px] sm:h-[18px]" />
              </motion.button>
            </div>

            <div className="mt-6 sm:mt-8 text-center text-purple-100 px-4">
              <p className="text-xs sm:text-sm leading-relaxed break-words">
                📞 +91 8248743049 | 📍 123 School Street, Your City
              </p>
              <p className="text-[10px] sm:text-xs mt-2">Monday - Friday: 9:00 AM to 4:00 PM</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Infrastructure;