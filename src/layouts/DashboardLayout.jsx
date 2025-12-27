import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/sidebar/Sidebar';
import MobileMenu from '../components/navbar/MobileMenu';
import { Menu } from 'lucide-react';

const DashboardLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-30">
          <span className="font-bold text-primary text-lg">FinMind</span>
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="p-2 bg-slate-100 rounded-lg"
          >
            <Menu size={24} />
          </button>
        </header>

        <main className="p-4 lg:p-8">
          <Outlet /> {/* Здесь рендерятся страницы Dashboard, Analysis и т.д. */}
        </main>
      </div>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default DashboardLayout;