import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const Login = () => {
  const [email, setEmail] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Имитация логики
    login({ name: 'Пользователь', email });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-[32px] shadow-xl border border-slate-100">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-2xl mx-auto mb-4 flex items-center justify-center text-white font-bold text-xl">F</div>
          <h1 className="text-2xl font-bold text-slate-900">С возвращением!</h1>
          <p className="text-slate-500">Войди в свой FinMind</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Email" type="email" placeholder="mail@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input label="Пароль" type="password" placeholder="••••••••" required />
          <Button type="submit" className="w-full mt-2">Войти</Button>
        </form>

        <p className="text-center mt-6 text-sm text-slate-600">
          Нет аккаунта? <Link to="/register" className="text-primary font-bold">Создать</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;