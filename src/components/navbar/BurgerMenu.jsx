import { motion } from 'framer-motion';

const BurgerMenu = ({ isOpen, onClick }) => (
  <button onClick={onClick} className="flex flex-col gap-1.5 p-2 focus:outline-none z-[60]">
    <motion.div 
      animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
      className="w-6 h-0.5 bg-slate-800 rounded-full" 
    />
    <motion.div 
      animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
      className="w-6 h-0.5 bg-slate-800 rounded-full" 
    />
    <motion.div 
      animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
      className="w-6 h-0.5 bg-slate-800 rounded-full" 
    />
  </button>
);

export default BurgerMenu;