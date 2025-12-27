import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const NotFound = () => (
  <div className="h-screen flex flex-col items-center justify-center text-center p-6">
    <h1 className="text-9xl font-black text-slate-200">404</h1>
    <p className="text-xl text-slate-500 mb-8 mt-2">Страница потерялась в лабиринтах финансов...</p>
    <Link to="/dashboard">
      <Button>Вернуться на главную</Button>
    </Link>
  </div>
);

export default NotFound;