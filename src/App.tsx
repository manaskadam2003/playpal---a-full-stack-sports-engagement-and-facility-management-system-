import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Home from './pages/Home';
import FacilityManagement from './pages/FacilityManagement';
import Venues from './pages/Venues';
import Gear from './pages/Gear';
import Events from './pages/Events';
import Community from './pages/Community';
import VenueDetails from './components/VenueDetails';
import GearDetails from './components/GearDetails';
import EventDetails from './components/EventDetails';
import Navbar from './components/Navbar';
import WellnessAssistant from './pages/WellnessAssistant';
import TestPayment from './pages/TestPayment';

// Protected Route component
const ProtectedRoute: React.FC<{ children: React.ReactNode; roles?: string[] }> = ({ 
  children, 
  roles 
}) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (roles && user.role && !roles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return <>{children}</>;
};

const App: React.FC = () => {
  const { user } = useAuth();
  
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
          
          {/* Public Routes */}
          <Route path="/venues" element={<Venues />} />
          <Route path="/gear" element={<Gear />} />
          <Route path="/events" element={<Events />} />
          <Route path="/community" element={<Community />} />
          <Route path="/venues/:id" element={<VenueDetails />} />
          <Route path="/gear/:id" element={<GearDetails />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/wellness" element={<WellnessAssistant />} />
          <Route path="/test-payment" element={<TestPayment />} />
          
          {/* Protected Routes */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/facility-management"
            element={
              <ProtectedRoute roles={['facility_owner']}>
                <FacilityManagement />
              </ProtectedRoute>
            }
          />
          
          {/* Root path */}
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
      <Toaster position="top-right" />
    </div>
  );
};

export default App;