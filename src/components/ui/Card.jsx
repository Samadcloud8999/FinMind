import { motion } from 'framer-motion';

const Card = ({ children, className = "" }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white border border-slate-100 rounded-[24px] p-6 shadow-sm shadow-slate-200/50 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;