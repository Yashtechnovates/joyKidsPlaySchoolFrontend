import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  StarIcon,
  EnvelopeIcon,
  BriefcaseIcon,
} from '@heroicons/react/24/solid';
import { staffAPI } from '../services/staffAPI';


const StudentsStaff = () => {
  const [activeTab, setActiveTab] = useState('teachers');
  const [staff, setStaff] = useState({ teachers: [], support: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchStaff = async () => {
      try {
        setLoading(true);
        console.log('Fetching staff data...');
        
        // Use the new getCategorizedStaff method
        const categorizedData = await staffAPI.getCategorizedStaff();
        console.log('Categorized staff data:', categorizedData);
        
        setStaff({
          teachers: categorizedData.teachers || [],
          support: categorizedData.support || [],
        });
        setError(null);
      } catch (err) {
        console.error('Error fetching staff:', err);
        setError('Failed to load staff data. Please check if backend is running.');
      } finally {
        setLoading(false);
      }
    };
    fetchStaff();
  }, []);

  // ============ COMMENTED OUT - ACHIEVEMENTS SECTION ============
  // const achievements = [
  //   { title: 'Best Play School Award', year: '2023', icon: TrophyIcon, color: 'from-yellow-400 to-orange-500' },
  //   { title: 'Teacher Excellence Award', year: '2023', icon: StarIcon, color: 'from-blue-400 to-cyan-500' },
  //   { title: 'Innovation in Education', year: '2022', icon: ChartBarIcon, color: 'from-green-400 to-emerald-500' },
  // ];

  // ============ COMMENTED OUT - PERFORMANCE STATS SECTION ============
  // const performanceStats = [
  //   { label: 'Teacher Satisfaction', value: '96%', icon: UserGroupIcon },
  //   { label: 'Staff Retention', value: '92%', icon: BriefcaseIcon },
  //   { label: 'Training Hours/Year', value: '120+', icon: TrophyIcon },
  // ];

  if (loading) {
    return (
      <div className="min-h-[50vh] sm:min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-amber-500 mx-auto" />
          <p className="mt-4 text-sm sm:text-base text-gray-600">Loading staff data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[50vh] sm:min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-red-600 mb-4">
            <p className="text-base sm:text-xl font-semibold">⚠️ {error}</p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all text-sm sm:text-base"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-full space-y-4 sm:space-y-6 md:space-y-8 overflow-x-hidden">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 p-4 sm:p-6 md:p-8 text-white"
      >
        <div className="relative z-10 pr-0 sm:pr-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 leading-tight">
            Staff & Teachers
          </h1>
          <p className="text-sm sm:text-base md:text-xl opacity-90 leading-relaxed">
            Experienced teachers guiding every child with care ❤️
          </p>
        </div>
        <div className="absolute top-0 right-0 opacity-20 pointer-events-none hidden sm:block">
          <svg
            className="w-32 h-32 md:w-48 md:h-48 lg:w-64 lg:h-64"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2Z" />
          </svg>
        </div>
      </motion.div>

      {/* Tabs for Teachers and Support Staff */}
      <div className="flex flex-col xs:flex-row gap-2 bg-white/50 rounded-xl p-1">
        <button
          type="button"
          onClick={() => setActiveTab('teachers')}
          className={`flex-1 py-2.5 sm:py-3 px-2 sm:px-3 rounded-lg font-semibold transition-all text-xs sm:text-sm md:text-base ${
            activeTab === 'teachers'
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
              : 'text-gray-600 hover:bg-white/50'
          }`}
        >
          Teaching Staff ({staff.teachers?.length || 0})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('support')}
          className={`flex-1 py-2.5 sm:py-3 px-2 sm:px-3 rounded-lg font-semibold transition-all text-xs sm:text-sm md:text-base ${
            activeTab === 'support'
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
              : 'text-gray-600 hover:bg-white/50'
          }`}
        >
          Support Staff ({staff.support?.length || 0})
        </button>
      </div>

      {/* Staff Cards Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
        >
          {(staff[activeTab] || []).length > 0 ? (
            (staff[activeTab] || []).map((member, index) => (
              <motion.div
                key={member._id || index}
                whileHover={{ y: -10 }}
                className="glass-card rounded-xl sm:rounded-2xl overflow-hidden hover:shadow-2xl transition-all w-full"
              >
                <div className="relative h-36 sm:h-40 md:h-48 bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                  <img
                    src={member.image || 'https://via.placeholder.com/128'}
                    alt={member.name}
                    className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full border-4 border-white object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/128?text=No+Image';
                    }}
                  />
                </div>
                <div className="p-4 sm:p-5 md:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1 truncate">
                    {member.name}
                  </h3>
                  <p className="text-purple-600 font-semibold text-xs sm:text-sm mb-2 sm:mb-3">
                    {member.role}
                  </p>
                  <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                    <p className="flex items-start sm:items-center gap-2 text-gray-600 min-w-0">
                      <BriefcaseIcon className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" />
                      <span className="break-words">{member.experience || 'N/A'}</span>
                    </p>
                    <p className="flex items-start sm:items-center gap-2 text-gray-600 min-w-0">
                      <StarIcon className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" />
                      <span className="break-words">{member.subject || 'N/A'}</span>
                    </p>
                    <p className="flex items-start sm:items-center gap-2 text-gray-600 min-w-0">
                      <EnvelopeIcon className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" />
                      <span className="break-all">{member.contact || 'N/A'}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-8 sm:py-12 text-gray-500 text-sm sm:text-base px-4">
              No {activeTab} found. Please add staff data to the database.
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ============ COMMENTED OUT - PERFORMANCE OVERVIEW SECTION ============ */}
      {/*
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8"
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text mb-4 sm:mb-6">
          Performance Overview
        </h2>
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {performanceStats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="text-center p-4 sm:p-5 md:p-6 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100"
            >
              <stat.icon className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 sm:mb-3 text-purple-600" />
              <div className="text-2xl sm:text-3xl font-bold text-purple-600">{stat.value}</div>
              <div className="text-gray-600 mt-1 text-xs sm:text-sm md:text-base">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
      */}

      {/* ============ COMMENTED OUT - ACHIEVEMENTS SECTION ============ */}
      {/*
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8"
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text mb-4 sm:mb-6">
          Our Achievements 🏆
        </h2>
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              whileHover={{ rotate: 2 }}
              className={`rounded-xl p-4 sm:p-5 md:p-6 bg-gradient-to-br ${achievement.color} text-white ${
                index === achievements.length - 1 ? 'xs:col-span-2 md:col-span-1' : ''
              }`}
            >
              <achievement.icon className="w-10 h-10 sm:w-12 sm:h-12 mb-2 sm:mb-3" />
              <h3 className="text-base sm:text-lg md:text-xl font-bold leading-snug">
                {achievement.title}
              </h3>
              <p className="opacity-90 mt-1 sm:mt-2 text-sm sm:text-base">
                Year: {achievement.year}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
      */}
    </div>
  );
};

export default StudentsStaff;