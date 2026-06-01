// import { Routes, Route } from 'react-router-dom';
// import Dashboard from '../pages/Dashboard';
// import Academic from '../pages/Academic';
// import PlayMaterial from '../pages/PlayMaterial';
// import CulturalEvent from '../pages/CulturalEvent';
// import Infrastructure from '../pages/Infrastructure';
// import StudentsStaff from '../pages/StudentsStaff';
// import StudentInformation from '../pages/StudentInformation';

// const AppRoutes = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<Dashboard />} />
//       <Route path="/academic" element={<Academic />} />
//       <Route path="/play-material" element={<PlayMaterial />} />
//       <Route path="/cultural-event" element={<CulturalEvent />} />
//       <Route path="/infrastructure" element={<Infrastructure />} />
//       <Route path="/students-staff" element={<StudentsStaff />} />
//       <Route path="/StudentInformation" element={<StudentInformation/>} />
//     </Routes>
//   );
// };

// export default AppRoutes;


import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Dashboard from '../pages/Dashboard';
import Academic from '../pages/Academic';
import PlayMaterial from '../pages/PlayMaterial';
import CulturalEvent from '../pages/CulturalEvent';
import EventDetail from '../pages/EventDetail';
import Infrastructure from '../pages/Infrastructure';
import StudentsStaff from '../pages/StudentsStaff';
import StudentInformation from '../pages/StudentInformation';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={
        <MainLayout>
          <Dashboard />
        </MainLayout>
      } />
      <Route path="/academic" element={
        <MainLayout>
          <Academic />
        </MainLayout>
      } />
      <Route path="/play-material" element={
        <MainLayout>
          <PlayMaterial />
        </MainLayout>
      } />
      <Route path="/cultural-event" element={
        <MainLayout>
          <CulturalEvent />
        </MainLayout>
      } />
      <Route path="/cultural-event/event/:slug" element={
        <MainLayout>
          <EventDetail />
        </MainLayout>
      } />
      <Route path="/infrastructure" element={
        <MainLayout>
          <Infrastructure />
        </MainLayout>
      } />
      <Route path="/students-staff" element={
        <MainLayout>
          <StudentsStaff />
        </MainLayout>
      } />
      <Route path="/StudentInformation" element={
        <MainLayout>
          <StudentInformation />
        </MainLayout>
      } />
    </Routes>
  );
};

export default AppRoutes;