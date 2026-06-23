import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { EventProvider } from './context/EventContext';
import LandingPage from './pages/LandingPage';
import SolarSystemPage from './pages/SolarSystemPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/admin/ProtectedRoute';
import Navbar from './components/Navbar';
import EasterEgg from './components/EasterEgg';

export default function App() {
  return (
    <AuthProvider>
      <EventProvider>
        <Router>
          <Navbar />
          <EasterEgg />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/explore" element={<SolarSystemPage />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route 
              path="/admin/dashboard/*" 
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </Router>
      </EventProvider>
    </AuthProvider>
  );
}
