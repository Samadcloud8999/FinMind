const Button = ({ children, variant = 'primary', className = "", ...props }) => {
  const variants = {
    primary: 'bg-[#1E3A8A] text-white hover:bg-[#1e3a8a]/90 shadow-blue-900/10',
    accent: 'bg-[#22C55E] text-white hover:bg-[#22C55E]/90 shadow-green-500/10',
    outline: 'border-2 border-slate-200 text-slate-600 hover:bg-slate-50',
  };

  return (
    <button 
      className={`px-6 py-3 rounded-xl font-semibold transition-all active:scale-95 shadow-lg ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;