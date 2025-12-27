import { Outlet, Link } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="flex items-center justify-between px-6 py-4 border-b">
        <Link to="/" className="text-2xl font-bold text-primary italic">FinMind</Link>
        <div className="space-x-6 hidden md:flex text-slate-600 font-medium">
          <Link to="/info/about" className="hover:text-primary">О нас</Link>
          <Link to="/info/partners" className="hover:text-primary">Партнеры</Link>
          <Link to="/info/contacts" className="hover:text-primary">Контакты</Link>
        </div>
        <Link to="/login"><Button variant="primary">Войти</Button></Link>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}