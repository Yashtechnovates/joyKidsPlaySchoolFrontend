import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Trophy,
  Sparkles,
  Flag,
  Gift,
  Star,
  ChevronRight,
  Music,
  Heart,
  MapPin,
  Clock,
  X,
  Phone,
  Mail,
  MessageCircle,
  Building2,
} from 'lucide-react';

const CulturalEvents = () => {
  const memorableRef = useRef(null);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  // School contact details (static)
  const schoolContact = {
    name: 'Joy Kids Play School',
    address: '123, Green Avenue, Near City Park, New Delhi - 110001',
    phone: '+91 8248743049',
    email: 'info@joykidsplayschool.com',
    whatsapp: '+91 8248743049',
    timing: 'Monday - Friday: 9:00 AM - 4:00 PM',
    website: 'www.joykidsplayschool.com'
  };

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/events');
        const data = await response.json();
        
        let allEvents = data.data || data || [];
        console.log('Fetched events:', allEvents.length);
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const upcoming = allEvents.filter(e => {
          const eventDate = new Date(e.date);
          return eventDate >= today;
        });
        
        const past = allEvents.filter(e => {
          const eventDate = new Date(e.date);
          return eventDate < today;
        });
        
        setUpcomingEvents(upcoming);
        setPastEvents(past);
        setError(null);
      } catch (err) {
        console.error('Error fetching events:', err);
        setError('Failed to load events data');
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const getIconComponent = (iconName) => {
    const icons = {
      Trophy, Sparkles, Flag, Gift, Star, Music, Heart, Calendar,
    };
    return icons[iconName] || Calendar;
  };

  const openEventDetails = (event) => {
    setSelectedEvent(event);
    setShowEventModal(true);
  };

  // WhatsApp: Opens with pre-filled message
  const handleWhatsApp = () => {
    const whatsappNumber = schoolContact.whatsapp.replace(/[^0-9]/g, '');
    const message = encodeURIComponent(`Hello, I'm interested in learning more about the upcoming events at ${schoolContact.name}. Could you please share more details?`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  // Email: Opens default email client with pre-filled recipient, subject, and body
  const handleEmail = () => {
    const email = schoolContact.email;
    const subject = encodeURIComponent('Enquiry about School Events');
    const body = encodeURIComponent(
      `Hello,\n\nI would like to know more about the upcoming events and activities at ${schoolContact.name}.\n\nPlease share the following details:\n- Upcoming event schedule\n- Participation details\n- Any registration requirements\n\nThank you.\n\nRegards,\n[Your Name]`
    );
    
    // Open default email client with pre-filled fields
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  // Phone call
  const handleCall = () => {
    const phoneNumber = schoolContact.phone.replace(/[^0-9]/g, '');
    window.location.href = `tel:${phoneNumber}`;
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500 mx-auto" />
          <p className="mt-4 text-sm text-gray-600">Loading events...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center px-4">
        <div className="text-center text-red-600 max-w-md">
          <p className="text-sm">{error}</p>
          <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-purple-500 text-white rounded-lg">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 overflow-x-hidden w-full max-w-full">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-1.5 mb-3 px-3 py-1.5 bg-purple-100/80 rounded-full">
              <Sparkles size={14} className="text-purple-600" />
              <span className="text-purple-800 font-medium text-xs tracking-wide">CELEBRATIONS & EVENTS</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-3 font-serif px-2">
              Cultural Events & Celebrations
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto mb-6 px-2">
              Encouraging creativity, confidence, and joyful memories for little learners through vibrant
              celebrations and engaging school events.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto mb-6 px-2">
              <div className="p-4 bg-white/90 rounded-lg shadow flex items-start gap-3">
                <Sparkles size={28} className="text-purple-600 mt-1" />
                <div>
                  <div className="text-lg font-semibold text-gray-800">100+ Performances</div>
                  <div className="text-sm text-gray-500">Showcasing music, dance and drama</div>
                </div>
              </div>

              <div className="p-4 bg-white/90 rounded-lg shadow flex items-start gap-3">
                <Star size={28} className="text-pink-500 mt-1" />
                <div>
                  <div className="text-lg font-semibold text-gray-800">50+ Activities</div>
                  <div className="text-sm text-gray-500">Workshops, competitions and exhibitions</div>
                </div>
              </div>

              <div className="p-4 bg-white/90 rounded-lg shadow flex items-start gap-3">
                <Trophy size={28} className="text-amber-500 mt-1" />
                <div>
                  <div className="text-lg font-semibold text-gray-800">20+ Awards</div>
                  <div className="text-sm text-gray-500">Recognitions for excellence and participation</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-6">
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">Annual Day</span>
              <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs">Yoga Day</span>
              <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-xs">Storytelling</span>
              <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs">Teachers Day</span>
            </div>

            <button
              onClick={() => memorableRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-xl transition-all"
            >
              Past Highlights
            </button>
          </motion.div>
        </div>
      </div>

      {/* Past Events Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-20" ref={memorableRef}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-3 font-serif px-2">
            Our Memorable Past Events
          </h2>
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full mb-4" />
          <p className="text-gray-600 max-w-2xl mx-auto text-sm px-4">
            Cherishing the beautiful moments from our past celebrations
          </p>
        </motion.div>

        <div className="space-y-8 sm:space-y-12 md:space-y-16">
          {pastEvents.length > 0 ? (
            pastEvents.map((event, idx) => (
              <motion.div
                key={event._id || event.id || idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group w-full cursor-pointer"
                onClick={() => openEventDetails(event)}
              >
                <div className="flex flex-col lg:flex-row gap-0 lg:gap-12 items-stretch bg-white rounded-xl sm:rounded-2xl md:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  <div className="w-full lg:w-1/2 relative overflow-hidden h-48 xs:h-56 sm:h-64 md:h-80 lg:h-[400px] bg-gradient-to-br from-amber-100 to-orange-100 shrink-0">
                    <img
                      src={event.image || event.imageUrl}
                      alt={event.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(event.title)}&background=f59e0b&color=fff&bold=true`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white bg-black/30 px-2 py-1 rounded-full">
                      <Calendar size={12} />
                      <span className="font-medium text-xs">{event.date}</span>
                    </div>
                  </div>

                  <div className="w-full lg:w-1/2 p-4 sm:p-6 md:p-8 lg:p-10 flex flex-col justify-center min-w-0">
                    <div className="mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                        <Trophy size={12} />
                        {event.badge || 'Special Event'}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3 font-serif">
                      {event.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-4">
                      {event.venue && (
                        <span className="flex items-center gap-1"><MapPin size={14} /> {event.venue}</span>
                      )}
                      {event.time && (
                        <span className="flex items-center gap-1"><Clock size={14} /> {event.time}</span>
                      )}
                    </div>
                    <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                      {event.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">No past events available.</div>
          )}
        </div>
      </div>

      {/* Event Gallery */}
      <div className="bg-white py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold gradient-text mb-2">Event Gallery</h2>
            <p className="text-gray-600 text-sm">Highlights and photos from our recent cultural events</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {(pastEvents && pastEvents.length > 0 ? pastEvents.slice(0, 12) : []).map((ev, i) => (
              <div key={ev._id || ev.id || i} className="rounded-lg overflow-hidden bg-gray-50 shadow-sm">
                <img
                  src={ev.image || ev.imageUrl || `https://picsum.photos/400/300?random=${i}`}
                  alt={ev.title}
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-2">
                  <p className="text-sm font-medium text-gray-800 truncate">{ev.title || 'Event'}</p>
                  <p className="text-xs text-gray-500">{ev.date}</p>
                </div>
              </div>
            ))}
            {(!pastEvents || pastEvents.length === 0) && Array.from({ length: 8 }).map((_, i) => (
              <div key={`placeholder-${i}`} className="rounded-lg overflow-hidden bg-gray-50 shadow-sm">
                <img src={`https://picsum.photos/400/300?random=gallery-${i}`} alt={`Placeholder ${i}`} className="w-full h-40 object-cover" />
                <div className="p-2">
                  <p className="text-sm font-medium text-gray-800">Event Highlight</p>
                  <p className="text-xs text-gray-500">Coming soon</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming Events Section */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 py-10 sm:py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-10 md:mb-12"
          >
            <div className="inline-flex items-center gap-2 mb-3">
              <Calendar size={20} className="text-purple-500" />
              <span className="text-purple-600 font-semibold text-sm">Stay Updated</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-3 font-serif px-2">
              Upcoming Events
            </h2>
            <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full" />
          </motion.div>

          <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl overflow-hidden">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((event, idx) => {
                const EventIcon = getIconComponent(event.icon);
                return (
                  <motion.div
                    key={event._id || event.id || idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => openEventDetails(event)}
                    className={`flex items-center justify-between gap-2 p-4 sm:p-5 hover:bg-purple-50 transition-all cursor-pointer group ${
                      idx !== upcomingEvents.length - 1 ? 'border-b border-gray-100' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="p-2 rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 text-purple-600 group-hover:scale-110 transition-transform shrink-0">
                        <EventIcon size={18} />
                      </div>
                      <div className="min-w-0 flex-1 text-left">
                        <p className="text-xs text-purple-600 font-semibold">{event.date}</p>
                        <h3 className="text-sm sm:text-base font-semibold text-gray-800 group-hover:text-purple-600 transition-colors leading-snug break-words">
                          {event.title}
                        </h3>
                        {event.venue && (
                          <p className="text-xs text-gray-500 mt-0.5">{event.venue}</p>
                        )}
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-gray-400 group-hover:text-purple-500 group-hover:translate-x-1 transition-all shrink-0" />
                  </motion.div>
                );
              })
            ) : (
              <div className="text-center py-8 text-gray-500">No upcoming events scheduled.</div>
            )}
          </div>

          {/* Contact Button - Auto width */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-8 px-4"
          >
            <button
              onClick={() => setShowContactModal(true)}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-transparent border-2 border-purple-500 text-purple-600 rounded-full font-semibold hover:bg-purple-500 hover:text-white transition-all text-sm"
            >
              <Building2 size={16} />
              Contact School Office
            </button>
          </motion.div>
        </div>
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={() => setShowContactModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-pink-50 rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-pink-50 border-b p-4 flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <Building2 size={22} className="text-purple-600" />
                  {schoolContact.name}
                </h3>
                <button onClick={() => setShowContactModal(false)} className="p-1 hover:bg-gray-100 rounded-full">
                  <X size={24} />
                </button>
              </div>
              <div className="p-6 space-y-5">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-purple-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Address</p>
                    <p className="text-gray-600 text-sm">{schoolContact.address}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <Phone size={20} className="text-green-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Phone Number</p>
                    <p className="text-gray-600 text-sm">{schoolContact.phone}</p>
                    <button
                      onClick={handleCall}
                      className="mt-1 text-xs text-green-600 hover:text-green-700 font-medium"
                    >
                      Tap to call →
                    </button>
                  </div>
                </div>

                {/* Email - Opens default email client with pre-filled content */}
                <div className="flex items-start gap-3">
                  <Mail size={20} className="text-blue-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Email</p>
                    <p className="text-gray-600 text-sm">{schoolContact.email}</p>
                    <button
                      onClick={handleEmail}
                      className="mt-1 text-xs text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Send email →
                    </button>
                  </div>
                </div>

                {/* WhatsApp - Opens WhatsApp with pre-filled message */}
                <div className="flex items-start gap-3">
                  <MessageCircle size={20} className="text-green-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">WhatsApp</p>
                    <p className="text-gray-600 text-sm">{schoolContact.whatsapp}</p>
                    <button
                      onClick={handleWhatsApp}
                      className="mt-1 text-xs text-green-400 hover:text-green-500 font-medium"
                    >
                      Chat on WhatsApp →
                    </button>
                  </div>
                </div>

                {/* Timing */}
                <div className="flex items-start gap-3">
                  <Clock size={20} className="text-orange-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">School Hours</p>
                    <p className="text-gray-600 text-sm">{schoolContact.timing}</p>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-xs text-gray-400 text-center">
                    Visit us for a campus tour or call to learn more about our events and admissions
                  </p>
                </div>
              </div>
              <div className="sticky bottom-0 bg-pink-50 border-t p-4">
                <button
                  onClick={() => setShowContactModal(false)}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg hover:opacity-90 transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Event Details Modal */}
      {showEventModal && selectedEvent && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={() => setShowEventModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-800">{selectedEvent.title}</h3>
                <button onClick={() => setShowEventModal(false)} className="p-1 hover:bg-gray-100 rounded-full">
                  <X size={24} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                {selectedEvent.image && (
                  <img src={selectedEvent.image} alt={selectedEvent.title} className="w-full h-64 object-cover rounded-lg" />
                )}
                <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-sm text-gray-500">Date</p><p className="font-medium">{selectedEvent.date}</p></div>
                  {selectedEvent.time && <div><p className="text-sm text-gray-500">Time</p><p className="font-medium">{selectedEvent.time}</p></div>}
                  {selectedEvent.venue && <div><p className="text-sm text-gray-500">Venue</p><p className="font-medium">{selectedEvent.venue}</p></div>}
                </div>
                <div>
                  <p className="text-sm text-gray-500">Description</p>
                  <p className="text-gray-700 mt-1 whitespace-pre-wrap">{selectedEvent.description}</p>
                </div>
              </div>
              <div className="sticky bottom-0 bg-white border-t p-4">
                <button onClick={() => setShowEventModal(false)} className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg hover:opacity-90 transition-all">
                  Close
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CulturalEvents;