/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  RocketLaunchIcon, 
  SwatchIcon, 
  CubeIcon,
  MusicalNoteIcon,
  HomeIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  HeartIcon,
  SparklesIcon
} from '@heroicons/react/24/solid';
import { playMaterialAPI } from '../services/playMaterialAPI';

const PlayMaterial = () => {
  const [playMaterials, setPlayMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        setLoading(true);
        const response = await playMaterialAPI.getAll();
        console.log('=== FULL API RESPONSE ===', response);
        
        // Handle different response structures
        let materialsData = [];
        if (response && response.success === true && Array.isArray(response.data)) {
          materialsData = response.data;
        } else if (Array.isArray(response)) {
          materialsData = response;
        } else if (response && Array.isArray(response.data)) {
          materialsData = response.data;
        }
        
        console.log('=== ALL MATERIALS COUNT ===', materialsData.length);
        console.log('=== MATERIALS DATA ===', materialsData);
        
        // Log each material's category for debugging
        materialsData.forEach((material, index) => {
          console.log(`Material ${index + 1}: ${material.name} - Category: "${material.category}"`);
        });
        
        setPlayMaterials(materialsData);
        setError(null);
      } catch (err) {
        console.error('Error fetching play materials:', err);
        setError('Failed to load play materials data');
      } finally {
        setLoading(false);
      }
    };
    fetchMaterials();
  }, []);

  // Filter materials by category - case insensitive
  const indoorMaterials = playMaterials.filter(material => {
    const category = material.category?.toLowerCase();
    return category === 'indoor';
  });
  
  const outdoorMaterials = playMaterials.filter(material => {
    const category = material.category?.toLowerCase();
    return category === 'outdoor';
  });

  console.log('=== INDOOR MATERIALS COUNT ===', indoorMaterials.length);
  console.log('=== OUTDOOR MATERIALS COUNT ===', outdoorMaterials.length);

  const stats = [
    { value: playMaterials.length.toString(), label: 'Play Equipments', icon: CubeIcon, description: 'Variety of engaging toys' },
    { value: '100%', label: 'Safe Environment', icon: ShieldCheckIcon, description: 'Child-safe certified' },
    { value: '300+', label: 'Happy Kids', icon: HeartIcon, description: 'Loving our play area' },
  ];

  const safetyFeatures = [
    'Soft flooring throughout playground',
    'Rounded edges on all equipment',
    'Regular safety inspections',
    'First-aid trained staff',
    'Age-appropriate toys',
    'Non-toxic materials'
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading play materials...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-red-600">
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-green-500 text-white rounded-lg">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-500 via-teal-500 to-blue-500 p-8 text-white"
      >
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Kids Play Materials</h1>
          <p className="text-xl opacity-90">Learning through fun and play 🎮</p>
        </div>
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute bottom-0 right-10 text-8xl opacity-20"
        >
          🧸
        </motion.div>
      </motion.div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="glass-card rounded-2xl p-6 text-center group cursor-pointer"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <stat.icon className="w-16 h-16 mx-auto mb-4 text-purple-500 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="text-4xl font-bold gradient-text">{stat.value}</div>
            <div className="text-gray-600 mt-2 font-semibold">{stat.label}</div>
            <div className="text-gray-500 text-sm mt-1">{stat.description}</div>
          </motion.div>
        ))}
      </div>

      {/* Indoor Play Materials Section */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <SparklesIcon className="w-8 h-8 text-purple-500" />
          <h2 className="text-3xl font-bold gradient-text">🎪 Indoor Play Materials</h2>
          <span className="ml-auto text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {indoorMaterials.length} items
          </span>
        </div>
        
        {indoorMaterials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {indoorMaterials.map((material, index) => (
              <motion.div
                key={material._id || index}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                {material.image && (
                  <img 
                    src={material.image} 
                    alt={material.name} 
                    className="w-full h-40 object-cover rounded-lg mb-4" 
                    onError={(e) => e.target.src = 'https://via.placeholder.com/400x200?text=No+Image'}
                  />
                )}
                <h3 className="text-xl font-bold text-gray-800 mb-2">{material.name}</h3>
                <p className="text-gray-600">{material.desc}</p>
                {material.benefits && material.benefits.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {material.benefits.slice(0, 2).map((benefit, idx) => (
                      <li key={idx} className="text-sm text-green-600">✓ {benefit}</li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-2xl">
            <p className="text-gray-500 text-lg">No indoor play materials available.</p>
            <p className="text-gray-400 text-sm">Please check back later for updates.</p>
          </div>
        )}
      </motion.div>

      {/* Outdoor Play Materials Section */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6 mt-12">
          <SparklesIcon className="w-8 h-8 text-green-500" />
          <h2 className="text-3xl font-bold gradient-text">🌳 Outdoor Play Area</h2>
          <span className="ml-auto text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {outdoorMaterials.length} items
          </span>
        </div>
        
        {outdoorMaterials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {outdoorMaterials.map((material, index) => (
              <motion.div
                key={material._id || index}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                {material.image && (
                  <img 
                    src={material.image} 
                    alt={material.name} 
                    className="w-full h-40 object-cover rounded-lg mb-4" 
                    onError={(e) => e.target.src = 'https://via.placeholder.com/400x200?text=No+Image'}
                  />
                )}
                <h3 className="text-xl font-bold text-gray-800 mb-2">{material.name}</h3>
                <p className="text-gray-600">{material.desc}</p>
                {material.benefits && material.benefits.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {material.benefits.slice(0, 2).map((benefit, idx) => (
                      <li key={idx} className="text-sm text-green-600">✓ {benefit}</li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-2xl">
            <p className="text-gray-500 text-lg">No outdoor play materials available.</p>
            <p className="text-gray-400 text-sm">Please check back later for updates.</p>
          </div>
        )}
      </motion.div>

      {/* Safety Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card rounded-2xl p-8"
      >
        <h2 className="text-3xl font-bold gradient-text mb-6">🛡️ Safety Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {safetyFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02, x: 10 }}
              className="flex items-center gap-3 p-3 rounded-lg bg-green-50 cursor-pointer"
            >
              <ShieldCheckIcon className="w-6 h-6 text-green-600" />
              <span className="text-gray-700">{feature}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Animated Gallery */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card rounded-2xl p-8"
      >
        <h2 className="text-3xl font-bold gradient-text mb-6">🎨 Play Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['🧸', '🎪', '🎨', '🎭', '🎯', '🎮', '🧩', '🎲'].map((emoji, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1, rotate: 5 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, delay: index * 0.1, repeat: Infinity }}
              className="text-6xl p-6 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl text-center cursor-pointer"
            >
              {emoji}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default PlayMaterial;