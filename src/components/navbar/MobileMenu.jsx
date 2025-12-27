import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { navItems } from '../../utils/navigation';
import { X } from 'lucide-react';

const MobileMenu = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm lg:hidden"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 w-72 bg-white z-50 p-6 shadow-2xl lg:hidden"
          >
            <div className="flex justify-between items-center mb-10">
              <span className="text-xl font-bold text-primary">FinMind</span>
              <button onClick={onClose} className="p-2 bg-slate-100 rounded-full">
                <X size={20} />
              </button>
            </div>

            <nav className="space-y-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-4 p-4 rounded-2xl transition-all ${
                      isActive ? 'bg-primary text-white' : 'text-slate-600'
                    }`
                  }
                >
                  <item.icon size={24} />
                  <span className="text-lg font-medium">{item.name}</span>
                </NavLink>
              ))}
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;