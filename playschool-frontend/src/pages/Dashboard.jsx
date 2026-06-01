import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  UsersIcon,
  AcademicCapIcon,
  StarIcon,
  CalendarIcon,
  FaceSmileIcon,
  PaintBrushIcon,
  MusicalNoteIcon,
} from '@heroicons/react/24/solid';

import joyKidsPlaySchool from '../assets/joykidsPlaySchool.png';
import TeacherWithKids from '../assets/teacherwith.png';
import playGround from '../assets/playGround.png';
import { dashboardAPI } from '../services/apiClient';

const Dashboard = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [dashboardData, setDashboardData] = useState({
    studentsCount: 0,
    staffCount: 0,
    activitiesCount: 0,
    loading: true
  });

  const carouselImages = [
    joyKidsPlaySchool,
    TeacherWithKids,
    playGround,
  ];

  // Fetch dynamic data from backend
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await dashboardAPI.getAllDashboardData();
        setDashboardData({
          studentsCount: data.studentsCount,
          staffCount: data.staffCount,
          activitiesCount: data.activitiesCount,
          loading: false
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setDashboardData(prev => ({ ...prev, loading: false }));
      }
    };

    fetchDashboardData();
  }, []);

  // Carousel auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [carouselImages.length]);

  // Dynamic stats with real data and descriptive text
  const stats = [
    { 
      icon: UsersIcon, 
      label: 'Happy Students', 
      value: dashboardData.loading ? 'Loading...' : dashboardData.studentsCount,
      description: 'Our School Strength',
      subtext: 'Growing minds, bright futures',
      color: 'from-blue-500 to-cyan-500' 
    },
    { 
      icon: AcademicCapIcon, 
      label: 'Expert Teachers', 
      value: dashboardData.loading ? 'Loading...' : dashboardData.staffCount,
      description: 'Dedicated Educators',
      subtext: 'Passionate about teaching',
      color: 'from-purple-500 to-pink-500' 
    },
    { 
      icon: StarIcon, 
      label: 'Activities', 
      value: dashboardData.loading ? 'Loading...' : dashboardData.activitiesCount,
      description: 'Learning Programs',
      subtext: 'Fun & educational activities',
      color: 'from-orange-500 to-red-500' 
    },
  ];

  const features = [
    { icon: FaceSmileIcon, title: 'Safe Environment', desc: 'Child-safe infrastructure with CCTV monitoring' },
    { icon: PaintBrushIcon, title: 'Creative Learning', desc: 'Art, music, and creative activities daily' },
    { icon: MusicalNoteIcon, title: 'Music & Dance', desc: 'Professional music and dance classes' },
    { icon: CalendarIcon, title: 'Regular Events', desc: 'Monthly events and celebrations' },
  ];

  return (
    <div className="w-full space-y-4 sm:space-y-6 md:space-y-8 overflow-x-hidden box-border">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8"
      >
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-1 sm:mb-2 leading-tight">
          Welcome to PlaySchool!
        </h1>
        <p className="text-gray-600 text-sm sm:text-base md:text-lg">
          Where learning meets fun and every child shines bright ✨
        </p>
      </motion.div>

      {/* Carousel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl h-44 xs:h-48 sm:h-64 md:h-80 lg:h-96"
      >
        {carouselImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 overflow-hidden ${
              index === currentImage ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={img}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover block"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        ))}
        <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 flex justify-center gap-2 px-4 overflow-hidden">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-full transition-all shrink-0 ${
                index === currentImage ? 'bg-white w-6 sm:w-8' : 'bg-white/50 w-2'
              }`}
              onClick={() => setCurrentImage(index)}
            />
          ))}
        </div>
      </motion.div>

      {/* Stats Grid - 3 cards with descriptions */}
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 bg-gradient-to-br ${stat.color} text-white`}
          >
            <stat.icon className="w-10 h-10 sm:w-12 sm:h-12 mb-3 sm:mb-4 text-white/90" />
            <h3 className="text-3xl sm:text-4xl font-bold">{stat.value}</h3>
            <p className="text-base sm:text-lg font-semibold mt-1">{stat.label}</p>
            <div className="mt-3 pt-3 border-t border-white/20">
              <p className="text-xs sm:text-sm opacity-90 font-medium">{stat.description}</p>
              <p className="text-xs opacity-75 mt-1">{stat.subtext}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Features Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8"
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text mb-4 sm:mb-6">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-white/50 hover:bg-white/80 transition-all"
            >
              <feature.icon className="w-10 h-10 sm:w-12 sm:h-12 text-purple-500 shrink-0" />
              <div className="min-w-0">
                <h3 className="font-semibold text-base sm:text-lg mb-0.5 sm:mb-1">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;