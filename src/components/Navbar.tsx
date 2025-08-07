import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, User, LogOut, LogIn, UserPlus, MapPin, ShoppingBag, Calendar, Users, Heart } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-primary-700 text-transparent bg-clip-text">
              PlayPal
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link 
              to="/venues" 
              className={`px-3 py-2 rounded-md text-sm font-medium flex items-center transition-colors ${
                isActive('/venues') 
                  ? 'bg-primary-50 text-primary-700' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <MapPin size={16} className="mr-1" />
              Venues
            </Link>
            <Link 
              to="/gear" 
              className={`px-3 py-2 rounded-md text-sm font-medium flex items-center transition-colors ${
                isActive('/gear') 
                  ? 'bg-secondary-50 text-secondary-700' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <ShoppingBag size={16} className="mr-1" />
              Gear
            </Link>
            <Link 
              to="/events" 
              className={`px-3 py-2 rounded-md text-sm font-medium flex items-center transition-colors ${
                isActive('/events') 
                  ? 'bg-accent-50 text-accent-700' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Calendar size={16} className="mr-1" />
              Events
            </Link>
            <Link 
              to="/community" 
              className={`px-3 py-2 rounded-md text-sm font-medium flex items-center transition-colors ${
                isActive('/community') 
                  ? 'bg-gray-100 text-gray-800' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Users size={16} className="mr-1" />
              Community
            </Link>
            <Link 
              to="/wellness" 
              className={`px-3 py-2 rounded-md text-sm font-medium flex items-center transition-colors ${
                isActive('/wellness') 
                  ? 'bg-red-50 text-red-700' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Heart size={16} className="mr-1" />
              Wellness
            </Link>
          </div>

          {/* Auth Buttons (Desktop) */}
          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <>
                {user.role === 'facility_owner' && (
                  <Link
                    to="/facility-management"
                    className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Manage Facility
                  </Link>
                )}
                <div className="relative group">
                  <Link
                    to="/profile"
                    className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-8 h-8 rounded-full mr-2 border-2 border-white shadow-sm"
                    />
                    <span>{user.name}</span>
                  </Link>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center px-4 py-2 rounded-md text-sm font-medium text-white bg-red-500 hover:bg-red-600 transition-colors"
                >
                  <LogOut size={16} className="mr-1" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="flex items-center px-4 py-2 rounded-md text-sm font-medium text-primary-600 border border-primary-600 hover:bg-primary-50 transition-colors"
                >
                  <LogIn size={16} className="mr-1" />
                  Login
                </Link>
                <Link
                  to="/register"
                  className="flex items-center px-4 py-2 rounded-md text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition-colors"
                >
                  <UserPlus size={16} className="mr-1" />
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-gray-900 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-white border-t`}>
        <div className="px-4 py-3 space-y-2">
          <Link
            to="/venues"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            onClick={toggleMenu}
          >
            <MapPin size={16} className="inline-block mr-2" />
            Venues
          </Link>
          <Link
            to="/gear"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            onClick={toggleMenu}
          >
            <ShoppingBag size={16} className="inline-block mr-2" />
            Gear
          </Link>
          <Link
            to="/events"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            onClick={toggleMenu}
          >
            <Calendar size={16} className="inline-block mr-2" />
            Events
          </Link>
          <Link
            to="/community"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            onClick={toggleMenu}
          >
            <Users size={16} className="inline-block mr-2" />
            Community
          </Link>
          <Link
            to="/wellness"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            onClick={toggleMenu}
          >
            <Heart size={16} className="inline-block mr-2" />
            Wellness
          </Link>

          <div className="pt-4 pb-2 border-t border-gray-200">
            {user ? (
              <>
                {user.role === 'facility_owner' && (
                  <Link
                    to="/facility-management"
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
                    onClick={toggleMenu}
                  >
                    Manage Facility
                  </Link>
                )}
                <Link
                  to="/profile"
                  className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
                  onClick={toggleMenu}
                >
                  <User size={16} className="mr-2" />
                  Profile
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    toggleMenu();
                  }}
                  className="flex items-center w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50"
                >
                  <LogOut size={16} className="mr-2" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
                  onClick={toggleMenu}
                >
                  <LogIn size={16} className="inline-block mr-2" />
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-3 py-2 rounded-md text-base font-medium text-primary-600 hover:bg-primary-50"
                  onClick={toggleMenu}
                >
                  <UserPlus size={16} className="inline-block mr-2" />
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 