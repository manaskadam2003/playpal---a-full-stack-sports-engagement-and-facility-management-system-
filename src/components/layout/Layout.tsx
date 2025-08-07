import React, { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import SearchBar from '../shared/SearchBar';
import { useApp } from '../../context/AppContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { setSearchTerm } = useApp();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 pt-20 pb-4">
        <div className="mb-6">
          <SearchBar onSearch={setSearchTerm} />
        </div>
        <main className="flex-grow mb-8">{children}</main>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;