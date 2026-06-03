// import { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import {
//   Users,
//   UserCheck,
//   Activity,
//   Calendar,
//   Search,
//   Plus,
//   ChevronLeft,
//   ChevronRight,
//   GraduationCap,
//   X,
// } from 'lucide-react';

// // Enroll Student Modal Component
// const EnrollStudentModal = ({ isOpen, onClose }) => {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     dateOfBirth: '',
//     gender: 'Boy',
//     class: 'PKG',
//     email: '',
//     phoneNumber: '',
//     fatherName: '',
//     motherName: '',
//     parentPhone: '',
//     parentEmail: '',
//     address: '',
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setError('');
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;
    
//     setLoading(true);
    
//     const studentData = {
//       firstName: formData.firstName,
//       lastName: formData.lastName,
//       dateOfBirth: formData.dateOfBirth,
//       gender: formData.gender,
//       class: formData.class,
//       email: formData.email,
//       phoneNumber: formData.phoneNumber,
//       fatherName: formData.fatherName,
//       motherName: formData.motherName,
//       parentPhone: formData.parentPhone,
//       parentEmail: formData.parentEmail,
//       address: formData.address
//     };

//     try {
//       const response = await fetch('http://localhost:5000/api/enrollment/submit', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(studentData)
//       });
      
//       const result = await response.json();
      
//       if (result.success) {
//         alert(result.message || 'Enrollment submitted successfully');
//         onClose();
//         setFormData({
//           firstName: '', lastName: '', dateOfBirth: '', gender: 'Boy', class: 'PKG',
//           email: '', phoneNumber: '', fatherName: '', motherName: '',
//           parentPhone: '', parentEmail: '', address: ''
//         });
//       } else {
//         alert(result.message || 'Submission failed');
//       }
//     } catch (error) {
//       console.error('Enrollment error:', error);
//       alert('Unable to submit enrollment. Please try again later.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Basic form validation
//   function validateForm() {
//     if (!formData.firstName.trim()) { setError('First name is required'); return false; }
//     if (!formData.lastName.trim()) { setError('Last name is required'); return false; }
//     if (!formData.dateOfBirth) { setError('Date of birth is required'); return false; }
//     if (!formData.email || !formData.email.includes('@')) { setError('Valid email is required'); return false; }
//     if (!formData.phoneNumber || formData.phoneNumber.length < 7) { setError('Valid phone number is required'); return false; }
//     if (!formData.fatherName.trim()) { setError("Father's name is required"); return false; }
//     if (!formData.parentPhone || formData.parentPhone.length < 7) { setError('Valid parent phone is required'); return false; }
//     setError('');
//     return true;
//   }

//   if (!isOpen) return null;

//   return (
//     <>
//       <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} aria-hidden="true" />
//       <div className="fixed inset-0 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-50 w-full sm:max-w-4xl sm:w-[calc(100%-2rem)] max-h-full sm:max-h-[90vh] overflow-y-auto bg-white sm:rounded-2xl shadow-2xl">
//         <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-start sm:items-center gap-3">
//           <div className="min-w-0 flex-1">
//             <h2 className="text-lg sm:text-2xl font-bold text-gray-800">Enroll New Student</h2>
//             <p className="text-xs sm:text-sm text-gray-500">Fill in the student details below</p>
//           </div>
//           <button
//             type="button"
//             onClick={onClose}
//             className="p-2 hover:bg-gray-100 rounded-full transition-colors shrink-0"
//             aria-label="Close modal"
//           >
//             <X size={22} />
//           </button>
//         </div>

//         <form onSubmit={handleSubmit} className="p-4 sm:p-6">
//           {error && (
//             <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
//               ❌ {error}
//             </div>
//           )}
          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//             <div className="md:col-span-2">
//               <h3 className="text-base sm:text-lg font-semibold text-purple-700 mb-2 sm:mb-3">
//                 Personal Information
//               </h3>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
//               <input
//                 type="text"
//                 name="firstName"
//                 required
//                 value={formData.firstName}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
//               <input
//                 type="text"
//                 name="lastName"
//                 required
//                 value={formData.lastName}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
//               <input
//                 type="date"
//                 name="dateOfBirth"
//                 required
//                 value={formData.dateOfBirth}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
//               <select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
//               >
//                 <option value="Boy">Boy</option>
//                 <option value="Girl">Girl</option>
//               </select>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Class *</label>
//               <select
//                 name="class"
//                 value={formData.class}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
//               >
//                 <option value="PKG">PKG</option>
//                 <option value="LKG">LKG</option>
//                 <option value="UKG">UKG</option>
//               </select>
//             </div>

//             <div className="md:col-span-2">
//               <h3 className="text-base sm:text-lg font-semibold text-purple-700 mb-2 sm:mb-3">
//                 Contact Information
//               </h3>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
//               <input
//                 type="email"
//                 name="email"
//                 required
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
//               <input
//                 type="tel"
//                 name="phoneNumber"
//                 required
//                 value={formData.phoneNumber}
//                 onChange={handleChange}
//                 placeholder="10-digit mobile number"
//                 maxLength="10"
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
//               />
//             </div>

//             <div className="md:col-span-2">
//               <h3 className="text-base sm:text-lg font-semibold text-purple-700 mb-2 sm:mb-3">
//                 Parent Information
//               </h3>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Father's Name *</label>
//               <input
//                 type="text"
//                 name="fatherName"
//                 required
//                 value={formData.fatherName}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Mother's Name</label>
//               <input
//                 type="text"
//                 name="motherName"
//                 value={formData.motherName}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Parent Email *</label>
//               <input
//                 type="email"
//                 name="parentEmail"
//                 required
//                 value={formData.parentEmail}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Parent Phone *</label>
//               <input
//                 type="tel"
//                 name="parentPhone"
//                 required
//                 value={formData.parentPhone}
//                 onChange={handleChange}
//                 placeholder="10-digit mobile number"
//                 maxLength="10"
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
//               />
//             </div>

//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
//               <textarea
//                 name="address"
//                 rows="3"
//                 value={formData.address}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
//               />
//             </div>
//           </div>

//           <div className="flex flex-col-reverse xs:flex-row gap-3 justify-end mt-6 sm:mt-8 pt-4 border-t border-gray-200">
//             <button
//               type="button"
//               onClick={onClose}
//               className="w-full xs:w-auto px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm sm:text-base"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full xs:w-auto px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 text-sm sm:text-base"
//             >
//               {loading ? 'Enrolling...' : 'Enroll Student'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </>
//   );
// };

// // Main StudentInformation Component
// const StudentInformation = () => {
//   const [selectedClass, setSelectedClass] = useState('PKG');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch('http://localhost:5000/api/students');
//         const data = await response.json();
        
//         let studentsData = [];
//         if (data.success && Array.isArray(data.data)) {
//           studentsData = data.data;
//         } else if (Array.isArray(data)) {
//           studentsData = data;
//         }
        
//         setStudents(studentsData);
//         setError(null);
//       } catch (err) {
//         console.error('Error fetching students:', err);
//         setError('Failed to load student data');
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchStudents();
//   }, []);

//   const selectedClassStudents = students.filter(student => student.class === selectedClass);

//   const selectedClassBoys = selectedClassStudents.filter(s => s.gender === 'Boy' || s.gender === 'Male').length;
//   const selectedClassGirls = selectedClassStudents.filter(s => s.gender === 'Girl' || s.gender === 'Female').length;
//   const selectedClassAttendance = selectedClassStudents.length
//     ? Math.round(selectedClassStudents.reduce((sum, s) => sum + (s.attendance || 0), 0) / selectedClassStudents.length)
//     : 0;

//   const stats = [
//     {
//       label: `Total Students (${selectedClass})`,
//       value: selectedClassStudents.length.toString(),
//       icon: Users,
//       color: 'from-blue-500 to-cyan-600',
//     },
//     {
//       label: 'Boys / Girls Count',
//       value: `${selectedClassBoys} / ${selectedClassGirls}`,
//       icon: UserCheck,
//       color: 'from-purple-500 to-pink-500',
//     },
//     {
//       label: 'Activities Completed',
//       value: '85%',
//       icon: Activity,
//       color: 'from-green-500 to-emerald-600',
//     },
//     {
//       label: 'Average Attendance',
//       value: `${selectedClassAttendance}%`,
//       icon: Calendar,
//       color: 'from-orange-500 to-red-500',
//     },
//   ];

//   const filteredStudents = selectedClassStudents
//     .filter((student) => student.name?.toLowerCase().includes(searchTerm.toLowerCase()));

//   const itemsPerPage = 5;
//   const totalPages = Math.ceil(filteredStudents.length / itemsPerPage) || 1;
//   const paginatedStudents = filteredStudents.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   const getAttendanceColor = (percentage) => {
//     if (percentage >= 90) return 'text-green-600 bg-green-100';
//     if (percentage >= 80) return 'text-yellow-600 bg-yellow-100';
//     return 'text-red-600 bg-red-100';
//   };

//   const handleEnrollStudent = (newStudent) => {
//     setStudents(prevStudents => [...prevStudents, newStudent]);
//   };

//   if (loading) {
//     return (
//       <div className="min-h-[50vh] flex items-center justify-center px-4">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500 mx-auto" />
//           <p className="mt-4 text-sm text-gray-600">Loading student data...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-[50vh] flex items-center justify-center px-4">
//         <div className="text-center text-red-600">
//           <p>{error}</p>
//           <button
//             type="button"
//             onClick={() => window.location.reload()}
//             className="mt-4 px-4 py-2 bg-purple-500 text-white rounded-lg"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-teal-50 to-white">
//       {/* Hero Section */}
//       <div className="relative overflow-hidden bg-gradient-to-b from-purple-800 to-pink-700">
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
//           <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6 }}
//               className="flex-1 text-center lg:text-left"
//             >
//               <div className="inline-block mb-3 px-3 py-1.5 bg-white/20 rounded-full">
//                 <span className="text-white font-medium text-sm tracking-wide">
//                   STUDENT INFORMATION
//                 </span>
//               </div>
//               <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-serif">
//                 Student Information
//               </h1>
//               <p className="text-white/90 mb-6">
//                 Happy learning journey of our little stars
//               </p>
//               <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
//                 <motion.button
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   onClick={() => setIsModalOpen(true)}
//                   className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold flex items-center justify-center gap-2"
//                 >
//                   <Plus size={18} /> Enroll New Student
//                 </motion.button>
//               </div>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6 }}
//               className="flex-1 flex justify-center"
//             >
//               <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 shadow-2xl">
//                 <GraduationCap size={56} className="text-purple-600 mx-auto mb-4" />
//                 <div className="flex gap-2 justify-center mb-4">
//                   <Users size={28} className="text-purple-500" />
//                   <Users size={28} className="text-pink-500" />
//                   <Users size={28} className="text-purple-600" />
//                 </div>
//                 <p className="text-gray-700 font-semibold text-center">{students.length}+ Happy Students</p>
//                 <p className="text-sm text-gray-500 text-center">Building Bright Futures</p>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </div>

//       {/* Statistics Cards */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-20">
//         <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4">
//           {stats.map((stat, idx) => (
//             <motion.div
//               key={idx}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: idx * 0.1 }}
//               whileHover={{ y: -5 }}
//               className="bg-white rounded-xl p-4 shadow-lg"
//             >
//               <div className={`inline-flex p-2 rounded-xl bg-gradient-to-br ${stat.color} text-white mb-3`}>
//                 <stat.icon size={20} />
//               </div>
//               <h3 className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</h3>
//               <p className="text-gray-600 text-sm">{stat.label}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* Filter + List Section */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="bg-white rounded-xl shadow-lg p-6">
//           <div className="flex flex-col gap-4 mb-6">
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
//                 <select
//                   value={selectedClass}
//                   onChange={(e) => { setSelectedClass(e.target.value); setCurrentPage(1); }}
//                   className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none"
//                 >
//                   <option value="PKG">PKG</option>
//                   <option value="LKG">LKG</option>
//                   <option value="UKG">UKG</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
//                 <div className="relative">
//                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
//                   <input
//                     type="text"
//                     placeholder="Search by name..."
//                     value={searchTerm}
//                     onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
//                     className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Desktop Table - Contact Details Column Removed */}
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gradient-to-r from-purple-50 to-pink-50">
//                 <tr>
//                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Profile</th>
//                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
//                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Roll Number</th>
//                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Attendance %</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {paginatedStudents.map((student, idx) => (
//                   <tr key={student._id || student.id || idx} className="border-b border-gray-100 hover:bg-purple-50/50 transition-colors">
//                     <td className="px-4 py-3">
//                       <img 
//                         src={student.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=f59e0b&color=fff&bold=true`} 
//                         alt={student.name} 
//                         className="w-10 h-10 rounded-full object-cover" 
//                       />
//                     </td>
//                     <td className="px-4 py-3 font-semibold text-gray-800">{student.name}</td>
//                     <td className="px-4 py-3 text-gray-600">{student.rollNumber}</td>
//                     <td className="px-4 py-3">
//                       <span className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${getAttendanceColor(student.attendance)}`}>
//                         {student.attendance}%
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             {paginatedStudents.length === 0 && (
//               <p className="text-center py-8 text-gray-500">No students found for this class.</p>
//             )}
//           </div>

//           {/* Pagination */}
//           {totalPages > 1 && (
//             <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 pt-4 border-t border-gray-100">
//               <button
//                 onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
//                 disabled={currentPage === 1}
//                 className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-purple-50 hover:border-purple-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
//               >
//                 <ChevronLeft size={18} /> Previous
//               </button>
//               <div className="flex gap-2">
//                 {[...Array(totalPages)].map((_, idx) => (
//                   <button
//                     key={idx}
//                     onClick={() => setCurrentPage(idx + 1)}
//                     className={`w-9 h-9 rounded-lg transition-all ${
//                       currentPage === idx + 1
//                         ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
//                         : 'border border-gray-200 text-gray-600 hover:bg-purple-50'
//                     }`}
//                   >
//                     {idx + 1}
//                   </button>
//                 ))}
//               </div>
//               <button
//                 onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
//                 disabled={currentPage === totalPages}
//                 className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-purple-50 hover:border-purple-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
//               >
//                 Next <ChevronRight size={18} />
//               </button>
//             </div>
//           )}
//         </div>
//       </div>

//       <EnrollStudentModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onEnroll={handleEnrollStudent}
//       />
//     </div>
//   );
// };

// export default StudentInformation;

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  UserCheck,
  Activity,
  Calendar,
  Search,
  Plus,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  X,
} from 'lucide-react';

// Enroll Student Modal Component
const EnrollStudentModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: 'Boy',
    class: 'PKG',
    email: '',
    phoneNumber: '',
    fatherName: '',
    motherName: '',
    parentPhone: '',
    parentEmail: '',
    address: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setLoading(true);
    
    const studentData = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      class: formData.class,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      fatherName: formData.fatherName,
      motherName: formData.motherName,
      parentPhone: formData.parentPhone,
      parentEmail: formData.parentEmail,
      address: formData.address
    };

    try {
      const response = await fetch('http://localhost:5000/api/enrollment/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      });
      
      const result = await response.json();
      
      if (result.success) {
        alert(result.message || 'Enrollment submitted successfully');
        onClose();
        setFormData({
          firstName: '', lastName: '', dateOfBirth: '', gender: 'Boy', class: 'PKG',
          email: '', phoneNumber: '', fatherName: '', motherName: '',
          parentPhone: '', parentEmail: '', address: ''
        });
      } else {
        alert(result.message || 'Submission failed');
      }
    } catch (error) {
      console.error('Enrollment error:', error);
      alert('Unable to submit enrollment. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Basic form validation
  function validateForm() {
    if (!formData.firstName.trim()) { setError('First name is required'); return false; }
    if (!formData.lastName.trim()) { setError('Last name is required'); return false; }
    if (!formData.dateOfBirth) { setError('Date of birth is required'); return false; }
    if (!formData.email || !formData.email.includes('@')) { setError('Valid email is required'); return false; }
    if (!formData.phoneNumber || formData.phoneNumber.length < 7) { setError('Valid phone number is required'); return false; }
    if (!formData.fatherName.trim()) { setError("Father's name is required"); return false; }
    if (!formData.parentPhone || formData.parentPhone.length < 7) { setError('Valid parent phone is required'); return false; }
    setError('');
    return true;
  }

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} aria-hidden="true" />
      <div className="fixed inset-0 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-50 w-full sm:max-w-4xl sm:w-[calc(100%-2rem)] max-h-full sm:max-h-[90vh] overflow-y-auto bg-white sm:rounded-2xl shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-start sm:items-center gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-800">Enroll New Student</h2>
            <p className="text-xs sm:text-sm text-gray-500">Fill in the student details below</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors shrink-0"
            aria-label="Close modal"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              ❌ {error}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="md:col-span-2">
              <h3 className="text-base sm:text-lg font-semibold text-purple-700 mb-2 sm:mb-3">
                Personal Information
              </h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
              <input
                type="text"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
              <input
                type="text"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
              <input
                type="date"
                name="dateOfBirth"
                required
                value={formData.dateOfBirth}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
              >
                <option value="Boy">Boy</option>
                <option value="Girl">Girl</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class *</label>
              <select
                name="class"
                value={formData.class}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
              >
                <option value="PKG">PKG</option>
                <option value="LKG">LKG</option>
                <option value="UKG">UKG</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-base sm:text-lg font-semibold text-purple-700 mb-2 sm:mb-3">
                Contact Information
              </h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
              <input
                type="tel"
                name="phoneNumber"
                required
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                maxLength="10"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
              />
            </div>

            <div className="md:col-span-2">
              <h3 className="text-base sm:text-lg font-semibold text-purple-700 mb-2 sm:mb-3">
                Parent Information
              </h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Father's Name *</label>
              <input
                type="text"
                name="fatherName"
                required
                value={formData.fatherName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mother's Name</label>
              <input
                type="text"
                name="motherName"
                value={formData.motherName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Parent Email *</label>
              <input
                type="email"
                name="parentEmail"
                required
                value={formData.parentEmail}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Parent Phone *</label>
              <input
                type="tel"
                name="parentPhone"
                required
                value={formData.parentPhone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                maxLength="10"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <textarea
                name="address"
                rows="3"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none text-sm sm:text-base"
              />
            </div>
          </div>

          <div className="flex flex-col-reverse xs:flex-row gap-3 justify-end mt-6 sm:mt-8 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="w-full xs:w-auto px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm sm:text-base"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="w-full xs:w-auto px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 text-sm sm:text-base"
            >
              {loading ? 'Enrolling...' : 'Enroll Student'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

// Main StudentInformation Component
const StudentInformation = () => {
  const [selectedClass, setSelectedClass] = useState('PKG');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/students');
        const data = await response.json();
        
        let studentsData = [];
        if (data.success && Array.isArray(data.data)) {
          studentsData = data.data;
        } else if (Array.isArray(data)) {
          studentsData = data;
        }
        
        setStudents(studentsData);
        setError(null);
      } catch (err) {
        console.error('Error fetching students:', err);
        setError('Failed to load student data');
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const selectedClassStudents = students.filter(student => student.class === selectedClass);

  const selectedClassBoys = selectedClassStudents.filter(s => s.gender === 'Boy' || s.gender === 'Male').length;
  const selectedClassGirls = selectedClassStudents.filter(s => s.gender === 'Girl' || s.gender === 'Female').length;
  const selectedClassAttendance = selectedClassStudents.length
    ? Math.round(selectedClassStudents.reduce((sum, s) => sum + (s.attendance || 0), 0) / selectedClassStudents.length)
    : 0;

  const stats = [
    {
      label: `Total Students (${selectedClass})`,
      value: selectedClassStudents.length.toString(),
      icon: Users,
      color: 'from-blue-500 to-cyan-600',
    },
    {
      label: 'Boys / Girls Count',
      value: `${selectedClassBoys} / ${selectedClassGirls}`,
      icon: UserCheck,
      color: 'from-purple-500 to-pink-500',
    },
    {
      label: 'Activities Completed',
      value: '85%',
      icon: Activity,
      color: 'from-green-500 to-emerald-600',
    },
    {
      label: 'Average Attendance',
      value: `${selectedClassAttendance}%`,
      icon: Calendar,
      color: 'from-orange-500 to-red-500',
    },
  ];

  const filteredStudents = selectedClassStudents
    .filter((student) => student.name?.toLowerCase().includes(searchTerm.toLowerCase()));

  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage) || 1;
  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getAttendanceColor = (percentage) => {
    if (percentage >= 90) return 'text-green-600 bg-green-100';
    if (percentage >= 80) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const handleEnrollStudent = (newStudent) => {
    setStudents(prevStudents => [...prevStudents, newStudent]);
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500 mx-auto" />
          <p className="mt-4 text-sm text-gray-600">Loading student data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center px-4">
        <div className="text-center text-red-600">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-purple-500 text-white rounded-lg"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-teal-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-purple-800 to-pink-700">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 text-center lg:text-left"
            >
              <div className="inline-block mb-3 px-3 py-1.5 bg-white/20 rounded-full">
                <span className="text-white font-medium text-sm tracking-wide">
                  STUDENT INFORMATION
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-serif">
                Student Information
              </h1>
              <p className="text-white/90 mb-6">
                Happy learning journey of our little stars
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsModalOpen(true)}
                  className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold flex items-center justify-center gap-2"
                >
                  <Plus size={18} /> Enroll New Student
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 flex justify-center"
            >
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 shadow-2xl">
                <GraduationCap size={56} className="text-purple-600 mx-auto mb-4" />
                <div className="flex gap-2 justify-center mb-4">
                  <Users size={28} className="text-purple-500" />
                  <Users size={28} className="text-pink-500" />
                  <Users size={28} className="text-purple-600" />
                </div>
                <p className="text-gray-700 font-semibold text-center">{students.length}+ Happy Students</p>
                <p className="text-sm text-gray-500 text-center">Building Bright Futures</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-20">
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl p-4 shadow-lg"
            >
              <div className={`inline-flex p-2 rounded-xl bg-gradient-to-br ${stat.color} text-white mb-3`}>
                <stat.icon size={20} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</h3>
              <p className="text-gray-600 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Filter + List Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex flex-col gap-4 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                <select
                  value={selectedClass}
                  onChange={(e) => { setSelectedClass(e.target.value); setCurrentPage(1); }}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none"
                >
                  <option value="PKG">PKG</option>
                  <option value="LKG">LKG</option>
                  <option value="UKG">UKG</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Table - Contact Details Column Removed */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-purple-50 to-pink-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Profile</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Roll Number</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Attendance %</th>
                </tr>
              </thead>
              <tbody>
                {paginatedStudents.map((student, idx) => (
                  <tr key={student._id || student.id || idx} className="border-b border-gray-100 hover:bg-purple-50/50 transition-colors">
                    <td className="px-4 py-3">
                      <img 
                        src={student.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=f59e0b&color=fff&bold=true`} 
                        alt={student.name} 
                        className="w-10 h-10 rounded-full object-cover" 
                      />
                    </td>
                    <td className="px-4 py-3 font-semibold text-gray-800">{student.name}</td>
                    <td className="px-4 py-3 text-gray-600">{student.rollNumber}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${getAttendanceColor(student.attendance)}`}>
                        {student.attendance}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {paginatedStudents.length === 0 && (
              <p className="text-center py-8 text-gray-500">No students found for this class.</p>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 pt-4 border-t border-gray-100">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-purple-50 hover:border-purple-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <ChevronLeft size={18} /> Previous
              </button>
              <div className="flex gap-2">
                {[...Array(totalPages)].map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(idx + 1)}
                    className={`w-9 h-9 rounded-lg transition-all ${
                      currentPage === idx + 1
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                        : 'border border-gray-200 text-gray-600 hover:bg-purple-50'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-purple-50 hover:border-purple-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                Next <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>

      <EnrollStudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onEnroll={handleEnrollStudent}
      />
    </div>
  );
};

export default StudentInformation;