import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PaintBrushIcon,
  BookOpenIcon,
  MusicalNoteIcon,
  PuzzlePieceIcon,
  ChartBarIcon,
  TrophyIcon,
  DocumentTextIcon,
  UserGroupIcon,
  CheckCircleIcon,
  XCircleIcon,
  HeartIcon,
  AcademicCapIcon,
  StarIcon,
} from '@heroicons/react/24/solid';
import DashboardBanner from '../components/dashboard/DashboardBanner';
import QuickStats from '../components/dashboard/QuickStats';
import WelcomeSection from '../components/dashboard/WelcomeSection';
import { dailyReportAPI } from '../services/dailyReportAPI';
import { syllabusAPI } from '../services/syllabusAPI';

const Academic = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('curriculum');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [dailyReportData, setDailyReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

 useEffect(() => {
  const fetchDailyReports = async () => {
    try {
      setLoading(true);
      console.log('Fetching daily reports...');
      
      // apiClient now returns just the data array directly
      const reports = await dailyReportAPI.getAll();
      console.log('Reports array from API:', reports);
      
      // Transform the data
      const transformedReports = (reports || []).map(report => ({
        _id: report._id,
        id: report.id,
        name: report.name,
        profileImg: report.profileImg || `https://ui-avatars.com/api/?name=${encodeURIComponent(report.name || 'Student')}&background=3b82f6&color=fff`,
        todayActivity: report.todayActivity || 'No activity recorded',
        participation: report.participation === true,
        health: report.health || 'good',
        behavior: report.behavior || 'good',
        teacherNote: report.teacherNote || '',
        date: report.date,
        class: report.class || 'N/A'
      }));
      
      console.log('Transformed reports count:', transformedReports.length);
      setDailyReportData(transformedReports);
      setError(null);
    } catch (err) {
      console.error('Error fetching daily reports:', err);
      setError('Failed to load daily reports: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchDailyReports();
}, []);

  // Rest of your static data remains the same
  const activities = [
    { icon: PaintBrushIcon, title: 'Drawing & Coloring', desc: 'Express creativity through colors', color: 'from-pink-400 to-rose-500' },
    { icon: BookOpenIcon, title: 'Alphabet Learning', desc: 'Fun with ABCs and phonics', color: 'from-blue-400 to-cyan-500' },
    { icon: MusicalNoteIcon, title: 'Rhymes & Storytelling', desc: 'Nursery rhymes and stories', color: 'from-green-400 to-emerald-500' },
    { icon: PuzzlePieceIcon, title: 'Number Activities', desc: 'Counting made fun', color: 'from-purple-400 to-indigo-500' },
  ];

  const [syllabusData, setSyllabusData] = useState({});

// Add this useEffect after the daily reports fetch
useEffect(() => {
  const fetchSyllabus = async () => {
    try {
      const response = await syllabusAPI.getAll();
      let syllabusArray = [];
      if (response && response.success === true && Array.isArray(response.data)) {
        syllabusArray = response.data;
      } else if (Array.isArray(response)) {
        syllabusArray = response;
      }
      
      // Convert array to object with grade as key
      const syllabusObj = {};
      syllabusArray.forEach(item => {
        syllabusObj[item.grade] = item.subjects;
      });
      setSyllabusData(syllabusObj);
    } catch (err) {
      console.error('Error fetching syllabus:', err);
    }
  };
  
  fetchSyllabus();
}, []);

  const achievements = [
    { title: 'Best Curriculum Award', year: '2023', icon: TrophyIcon },
    { title: '100% Parent Satisfaction', year: '2023', icon: ChartBarIcon },
    { title: 'Innovation in Learning', year: '2022', icon: StarIcon },
  ];

  const curriculumDetails = {
    title: 'Comprehensive Learning Curriculum',
    description: 'Our play-based curriculum focuses on holistic development through engaging activities and experiential learning.',
    features: [
      'Child-centric learning approach',
      'Multi-sensory teaching methods',
      'Regular progress assessments',
      'Parent-teacher collaboration',
      'Creative expression opportunities',
      'Social-emotional learning',
    ],
    weeklyTopics: [
      'Week 1: Colors and Shapes',
      'Week 2: Animals and Nature',
      'Week 3: Numbers and Counting',
      'Week 4: Letters and Phonics',
    ],
  };

  const statsData = [
    { label: 'Total Students', value: dailyReportData.length.toString(), icon: UserGroupIcon, change: '+12%', color: 'from-blue-500 to-cyan-500' },
    { label: 'Activities Today', value: '8', icon: StarIcon, change: '+2', color: 'from-purple-500 to-pink-500' },
    { label: 'Completion Rate', value: '94%', icon: CheckCircleIcon, change: '+5%', color: 'from-green-500 to-emerald-500' },
    { label: 'Happy Students', value: '98%', icon: HeartIcon, change: '+3%', color: 'from-orange-500 to-red-500' },
  ];

  const summaryStats = {
    presentCount: dailyReportData.filter((s) => s.participation === true).length,
    healthyCount: dailyReportData.filter((s) => s.health === 'good').length,
    excellentBehavior: dailyReportData.filter((s) => s.behavior === 'excellent').length,
    participationRate: dailyReportData.length > 0
      ? Math.round((dailyReportData.filter((s) => s.participation === true).length * 100) / dailyReportData.length)
      : 0,
  };

  const renderParticipation = (participation) => {
    const isPresent = participation === true;
    return isPresent ? (
      <div className="flex items-center justify-center gap-1.5">
        <CheckCircleIcon className="w-5 h-5 text-green-500 shrink-0" />
        <span className="text-green-600 font-semibold text-sm">Present</span>
      </div>
    ) : (
      <div className="flex items-center justify-center gap-1.5">
        <XCircleIcon className="w-5 h-5 text-red-500 shrink-0" />
        <span className="text-red-600 font-semibold text-sm">Absent</span>
      </div>
    );
  };

  const renderHealthBadge = (health) => (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs ${
        health === 'good'
          ? 'bg-green-100 text-green-700'
          : health === 'sick'
          ? 'bg-red-100 text-red-700'
          : 'bg-yellow-100 text-yellow-700'
      }`}
    >
      <HeartIcon className="w-3 h-3 shrink-0" />
      <span className="capitalize font-medium">{health || 'good'}</span>
    </div>
  );

  const renderBehaviorBadge = (behavior) => (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs ${
        behavior === 'excellent'
          ? 'bg-purple-100 text-purple-700'
          : behavior === 'good'
          ? 'bg-blue-100 text-blue-700'
          : 'bg-orange-100 text-orange-700'
      }`}
    >
      <StarIcon className="w-3 h-3 shrink-0" />
      <span className="capitalize font-medium">{behavior || 'good'}</span>
    </div>
  );

  
  const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'N/A';
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return dateString;
  }
};

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-amber-500 mx-auto" />
          <p className="mt-4 text-gray-600">Loading academic data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="text-center text-red-600">
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-amber-500 text-white rounded-lg">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-full space-y-6 overflow-x-hidden">
      <WelcomeSection />
      <DashboardBanner />
      <QuickStats stats={statsData} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-6 text-white"
      >
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Academic Activities</h1>
          <p className="text-base md:text-lg opacity-90">Fun-based learning for growing minds 📚</p>

          <div className="flex flex-wrap gap-3 mt-4">
            <button
              onClick={() => setActiveTab('curriculum')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeTab === 'curriculum'
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <div className="flex items-center gap-2">
                <AcademicCapIcon className="w-4 h-4" />
                Curriculum
              </div>
            </button>
            <button
              onClick={() => setActiveTab('dailyReport')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeTab === 'dailyReport'
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <div className="flex items-center gap-2">
                <DocumentTextIcon className="w-4 h-4" />
                Daily Report ({dailyReportData.length})
              </div>
            </button>
            <button
              onClick={() => navigate('/cultural-event')}
              className="px-6 py-2 rounded-full font-semibold transition-all bg-white/20 text-white hover:bg-white/30"
            >
              <div className="flex items-center gap-2">
                <StarIcon className="w-4 h-4" />
                Upcoming Events
              </div>
            </button>
          </div>
        </div>
        <div className="absolute -bottom-6 -right-6 opacity-20 pointer-events-none">
          <BookOpenIcon className="w-32 h-32" />
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {activeTab === 'curriculum' ? (
          <motion.div
            key="curriculum"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-purple-50 to-pink-50">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-2xl font-bold gradient-text mb-3">{curriculumDetails.title}</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">{curriculumDetails.description}</p>
                  <div className="space-y-2">
                    {curriculumDetails.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <CheckCircleIcon className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-purple-600 mb-3">Weekly Learning Topics</h3>
                  <div className="space-y-2">
                    {curriculumDetails.weeklyTopics.map((topic, index) => (
                      <div key={index} className="p-3 bg-white/60 rounded-xl">
                        <span className="text-gray-800">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold gradient-text mb-4">Learning Activities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {activities.map((activity, index) => (
                  <div key={index} className={`rounded-xl p-5 bg-gradient-to-br ${activity.color} text-white`}>
                    <activity.icon className="w-10 h-10 mb-3" />
                    <h3 className="text-lg font-bold mb-1">{activity.title}</h3>
                    <p className="opacity-90 text-sm">{activity.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Dynamic Syllabus Section */}
<div>
  <h2 className="text-2xl font-bold gradient-text mb-4">Our Syllabus</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
    {Object.keys(syllabusData).length > 0 ? (
      Object.entries(syllabusData).map(([grade, subjects], index) => (
        <div key={index} className="glass-card rounded-xl p-5">
          <h3 className="text-xl font-bold text-purple-600 mb-3">{grade}</h3>
          <ul className="space-y-2">
            {subjects?.map((subject, idx) => (
              <li key={idx} className="flex items-center gap-2 text-gray-700">
                <div className="w-2 h-2 bg-purple-500 rounded-full" />
                {subject}
              </li>
            ))}
          </ul>
        </div>
      ))
    ) : (
      <div className="col-span-full text-center py-8 text-gray-500">
        No syllabus data available. Please check back later.
      </div>
    )}
  </div>
</div>


            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="glass-card rounded-xl p-5 text-center">
                  <achievement.icon className="w-12 h-12 mx-auto mb-2 text-purple-500" />
                  <h3 className="font-bold text-gray-800">{achievement.title}</h3>
                  <p className="text-gray-600 text-sm">Year: {achievement.year}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="dailyReport"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="glass-card rounded-xl p-5">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <h2 className="text-xl font-bold gradient-text">Daily Student Report</h2>
                <div className="flex items-center gap-2">
                  <label className="text-gray-600 font-semibold text-sm">Filter by Date:</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="px-3 py-2 rounded-lg border-2 border-purple-200 focus:border-purple-500 outline-none text-sm"
                  />
                </div>
              </div>
            </div>

            {(() => {
              const filteredByDate = dailyReportData.filter(report => {
  if (!report.date) return false;
  let reportDate;
  try {
    // Handle both string dates and Date objects
    reportDate = new Date(report.date).toISOString().split('T')[0];
  } catch (e) {
    console.error('Date parsing error:', e);
    return false;
  }
  return reportDate === selectedDate;
});
              const displayData = filteredByDate.length > 0 ? filteredByDate : dailyReportData;

              if (displayData.length === 0) {
                return (
                  <div className="glass-card rounded-xl p-8 text-center">
                    <p className="text-gray-500">No daily reports found.</p>
                    <p className="text-gray-400 text-sm mt-2">Please add data from Admin Panel.</p>
                  </div>
                );
              }

              return (
                <>
                  {/* Mobile View */}
                  <div className="md:hidden space-y-4">
                    {displayData.map((student, index) => (
                      <motion.div
                        key={student._id || student.id || index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="glass-card rounded-xl p-4 space-y-3"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={student.profileImg || 'https://via.placeholder.com/50'}
                            alt={student.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-semibold text-gray-800">{student.name}</p>
                            <p className="text-xs text-gray-500">ID: {student.id || student._id?.slice(-6)}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 py-2 border-t border-gray-100">
                          <div>
                            <p className="text-xs text-gray-400">Date</p>
                            <p className="text-sm font-medium text-gray-700">{formatDate(student.date)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-400">Class</p>
                            <p className="text-sm font-medium text-gray-700">{student.class || 'Pre-KG'}</p>
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-purple-600">Today's Activity</p>
                          <p className="text-sm text-gray-700 mt-1">{student.todayActivity}</p>
                        </div>

                        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100">
                          <div className="text-center">
                            <p className="text-xs text-gray-500">Participation</p>
                            <div className="mt-1">{renderParticipation(student.participation)}</div>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-gray-500">Health</p>
                            <div className="mt-1">{renderHealthBadge(student.health)}</div>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-gray-500">Behavior</p>
                            <div className="mt-1">{renderBehaviorBadge(student.behavior)}</div>
                          </div>
                        </div>

                        {student.teacherNote && (
                          <div className="pt-2 border-t border-gray-100">
                            <p className="text-xs text-gray-400">Teacher's Note</p>
                            <p className="text-xs text-gray-600 mt-1">{student.teacherNote}</p>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {/* Desktop View */}
                  <div className="hidden md:block glass-card rounded-xl p-5 overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                      <thead>
                        <tr className="border-b-2 border-purple-200">
                          <th className="text-left py-3 px-3 text-purple-600 font-semibold">Profile</th>
                          <th className="text-left py-3 px-3 text-purple-600 font-semibold">Student Name</th>
                          <th className="text-left py-3 px-3 text-purple-600 font-semibold">Student ID</th>
                          <th className="text-left py-3 px-3 text-purple-600 font-semibold">Date</th>
                          <th className="text-left py-3 px-3 text-purple-600 font-semibold">Class</th>
                          <th className="text-left py-3 px-3 text-purple-600 font-semibold">Activity</th>
                          <th className="text-center py-3 px-3 text-purple-600 font-semibold">Participation</th>
                          <th className="text-center py-3 px-3 text-purple-600 font-semibold">Health</th>
                          <th className="text-center py-3 px-3 text-purple-600 font-semibold">Behavior</th>
                        </tr>
                      </thead>
                      <tbody>
                        {displayData.map((student, index) => (
                          <tr key={student._id || student.id || index} className="border-b hover:bg-purple-50 transition-colors">
                            <td className="py-3 px-3">
                              <img 
                                src={student.profileImg || 'https://via.placeholder.com/40'} 
                                alt={student.name} 
                                className="w-10 h-10 rounded-full object-cover" 
                              />
                            </td>
                            <td className="py-3 px-3 font-medium text-gray-800">{student.name}</td>
                            <td className="py-3 px-3 text-gray-500 text-sm">{student.id || student._id?.slice(-6)}</td>
                            <td className="py-3 px-3 text-gray-600 text-sm">{formatDate(student.date)}</td>
                            <td className="py-3 px-3">
                              <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                                {student.class || 'Pre-KG'}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-gray-700 max-w-xs">
                              <div className="truncate" title={student.todayActivity}>
                                {student.todayActivity}
                              </div>
                            </td>
                            <td className="py-3 px-3 text-center">{renderParticipation(student.participation)}</td>
                            <td className="py-3 px-3 text-center">{renderHealthBadge(student.health)}</td>
                            <td className="py-3 px-3 text-center">{renderBehaviorBadge(student.behavior)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Summary Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="glass-card rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">{summaryStats.presentCount}/{displayData.length}</div>
                      <div className="text-sm text-gray-600">Present Today</div>
                    </div>
                    <div className="glass-card rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">{summaryStats.healthyCount}</div>
                      <div className="text-sm text-gray-600">Healthy Students</div>
                    </div>
                    <div className="glass-card rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-purple-600">{summaryStats.excellentBehavior}</div>
                      <div className="text-sm text-gray-600">Excellent Behavior</div>
                    </div>
                    <div className="glass-card rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-blue-600">{summaryStats.participationRate}%</div>
                      <div className="text-sm text-gray-600">Participation Rate</div>
                    </div>
                  </div>

                  {/* Teacher's Observations */}
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="text-lg font-bold gradient-text mb-3">Teacher's Observations</h3>
                    <div className="space-y-3">
                      {displayData.slice(0, 3).map((student, index) => (
                        <div key={index} className="p-3 bg-purple-50 rounded-lg">
                          <p className="font-semibold text-purple-700">{student.name}</p>
                          <p className="text-gray-600 text-sm mt-1">{student.teacherNote || 'No notes available'}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Academic;