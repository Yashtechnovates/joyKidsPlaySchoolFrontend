/* eslint-disable no-unused-vars */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SparklesIcon, TrophyIcon, RocketLaunchIcon, CalendarIcon } from '@heroicons/react/24/solid';
import { eventAPI } from '../../services/eventAPI';

const DashboardBanner = () => {
  const navigate = useNavigate();
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [currentEventIndex, setCurrentEventIndex] = useState(0);

  // Inspiring quotes for events
  const eventQuotes = [
    "✨ Celebrate the moments that matter and make memories that last forever!",
    "🎊 Every event is a new opportunity to shine and create joy!",
    "🌟 Together we create magic, one event at a time!",
    "💫 Let's make this event unforgettable and filled with happiness!",
    "🎭 The best moments come from celebrating together!",
    "🎨 Events bring color and joy to our lives!",
    "🚀 Get ready for an amazing experience ahead!",
    "❤️ Moments like these are what make life beautiful!",
    "🎯 Join us for something special and extraordinary!",
    "🌈 Events create memories, memories create bonds!"
  ];

  // Fetch upcoming events from API
  useEffect(() => {
    const fetchUpcomingEvents = async () => {
      try {
        const response = await eventAPI.getAll();
        let eventsData = [];
        
        if (response && response.success === true && Array.isArray(response.data)) {
          eventsData = response.data;
        } else if (Array.isArray(response)) {
          eventsData = response;
        }
        
        // Format and filter upcoming events (next 5)
        const formattedEvents = eventsData.map(event => ({
          id: event._id || event.id,
          title: event.title,
          date: event.date,
          time: event.time || '',
          venue: event.venue || '',
          status: new Date(event.date) >= new Date() ? 'Upcoming' : 'Completed'
        }));
        
        const upcoming = formattedEvents
          .filter(e => e.status === 'Upcoming')
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .slice(0, 5);
        
        setUpcomingEvents(upcoming);
      } catch (err) {
        console.error('Error fetching events:', err);
      }
    };

    fetchUpcomingEvents();
  }, []);

  // Auto-rotate events every 5 seconds
  useEffect(() => {
    if (upcomingEvents.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentEventIndex((prevIndex) => (prevIndex + 1) % upcomingEvents.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [upcomingEvents.length]);

  const currentEvent = upcomingEvents[currentEventIndex];

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        weekday: 'short'
      });
    } catch {
      return dateString;
    }
  };

  // Get quote for current event
  const getCurrentQuote = () => {
    return eventQuotes[currentEventIndex % eventQuotes.length];
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.1 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-6 md:p-8 text-white shadow-2xl"
    >
      <div className="relative z-10"> 
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              🎉 Special Announcement
            </h2>
            {currentEvent ? (
              <motion.div
                key={currentEventIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-3"
              >
                <div>
                  <p className="font-bold text-xl mb-2">{currentEvent.title}</p>
                  <div className="flex items-center gap-2 text-sm text-white/80">
                    <CalendarIcon className="w-4 h-4" />
                    <span>{formatDate(currentEvent.date)}</span>
                    {currentEvent.time && <span>| ⏰ {currentEvent.time}</span>}
                  </div>
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-sm italic text-white/80 mt-3 leading-relaxed"
                >
                  "{getCurrentQuote()}"
                </motion.p>
              </motion.div>
            ) : (
              <p className="text-white/90">Stay tuned for upcoming events!</p>
            )}
          </div>
          <button
            onClick={() => navigate('/cultural-event')}
            className="bg-white text-purple-600 px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all whitespace-nowrap"
          >
            Upcoming Events
          </button>
        </div>

        {/* Event indicators/dots */}
        {upcomingEvents.length > 0 && (
          <div className="flex justify-center gap-2 mt-4">
            {upcomingEvents.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentEventIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentEventIndex ? 'bg-white w-6' : 'bg-white/50 w-2'
                }`}
              />
            ))}
          </div>
        )}
      </div>
      
      {/* Animated background elements */}
      <div className="absolute top-0 right-0 opacity-10">
        <TrophyIcon className="w-32 h-32" />
      </div>
      <motion.div
        animate={{ x: [0, 100, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute bottom-0 left-0 opacity-10"
      >
        <RocketLaunchIcon className="w-24 h-24" />
      </motion.div>
    </motion.div>
  );
};

export default DashboardBanner;