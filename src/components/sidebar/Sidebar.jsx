import { NavLink } from 'react-router-dom';
import { navItems } from '../../utils/navigation';

const Sidebar = () => {
  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen bg-white border-r border-slate-200 sticky top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg"></div>
          FinMind
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive 
                ? 'bg-primary text-white shadow-lg shadow-blue-900/20' 
                : 'text-slate-500 hover:bg-slate-100'
              }`
            }
          >
            <item.icon size={20} />
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;