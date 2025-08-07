import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">PlayPal</h3>
            <p className="text-gray-400 mb-4">
              Your all-in-one sports engagement platform. Book venues, rent gear, join events, and connect with fellow sports enthusiasts.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-400 hover:text-white">Home</a>
              </li>
              <li>
                <a href="/venues" className="text-gray-400 hover:text-white">Venues</a>
              </li>
              <li>
                <a href="/gear" className="text-gray-400 hover:text-white">Gear Rental</a>
              </li>
              <li>
                <a href="/events" className="text-gray-400 hover:text-white">Events</a>
              </li>
              <li>
                <a href="/community" className="text-gray-400 hover:text-white">Community</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Sports</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white">Basketball</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white">Tennis</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white">Football</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white">Volleyball</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white">Badminton</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center text-gray-400">
                <MapPin size={16} className="mr-2" />
                FC Road, Shivajinagar, Pune 411004
              </li>
              <li className="flex items-center text-gray-400">
                <Phone size={16} className="mr-2" />
                (555) 123-4567
              </li>
              <li className="flex items-center text-gray-400">
                <Mail size={16} className="mr-2" />
                info@playpal.com
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} PlayPal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;