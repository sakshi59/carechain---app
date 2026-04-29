import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CursorEffect from './components/CursorEffect'
import Landing from './pages/Landing'
import SeniorProfile from './pages/SeniorProfile'
import Matches from './pages/Matches'
import CaregiverDetail from './pages/CaregiverDetail'
import Booking from './pages/Booking'
import Confirmation from './pages/Confirmation'
import JoyReport from './pages/JoyReport'
import FamilySignup from './pages/FamilySignup'
import FamilyLogin from './pages/FamilyLogin'
import FamilyDashboard from './pages/FamilyDashboard'
import NurseSignup from './pages/NurseSignup'
import NurseLogin from './pages/NurseLogin'
import NurseDashboard from './pages/NurseDashboard'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <CursorEffect />
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<FamilySignup />} />
        <Route path="/login" element={<FamilyLogin />} />
        <Route path="/dashboard" element={<FamilyDashboard />} />
        <Route path="/profile" element={<SeniorProfile />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/caregiver/:id" element={<CaregiverDetail />} />
        <Route path="/book/:id" element={<Booking />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/joy-report" element={<JoyReport />} />
        <Route path="/nurse/signup" element={<NurseSignup />} />
        <Route path="/nurse/login" element={<NurseLogin />} />
        <Route path="/nurse/dashboard" element={<NurseDashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}
