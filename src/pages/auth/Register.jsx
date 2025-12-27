import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const Register = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', age: '', goal: ''
  });
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleNext = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleFinish = () => {
    login(formData);
    navigate('/dashboard');
  };

  const goals = [
    { id: 'save', label: 'Копить деньги', icon: '💰' },
    { id: 'control', label: 'Контролировать траты', icon: '📊' },
    { id: 'debt', label: 'Выбраться из долгов', icon: '💸' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-[32px] shadow-xl border border-slate-100">
        
        {step === 1 ? (
          <form onSubmit={handleNext} className="space-y-4">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold">Регистрация</h1>
              <p className="text-sm text-slate-500">Шаг 1 из 2: Личные данные</p>
            </div>
            <Input label="Имя" required onChange={e => setFormData({...formData, name: e.target.value})} />
            <Input label="Email" type="email" required onChange={e => setFormData({...formData, email: e.target.value})} />
            <Input label="Пароль" type="password" required onChange={e => setFormData({...formData, password: e.target.value})} />
            <Input label="Возраст" type="number" required onChange={e => setFormData({...formData, age: e.target.value})} />
            <Button type="submit" className="w-full">Далее</Button>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-2xl font-bold">Твоя цель?</h1>
              <p className="text-sm text-slate-500">Это поможет AI давать точные советы</p>
            </div>
            
            <div className="space-y-3">
              {goals.map(g => (
                <div 
                  key={g.id}
                  onClick={() => setFormData({...formData, goal: g.id})}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-4 ${
                    formData.goal === g.id ? 'border-primary bg-blue-50' : 'border-slate-100 hover:border-slate-200'
                  }`}
                >
                  <span className="text-2xl">{g.icon}</span>
                  <span className="font-semibold text-slate-700">{g.label}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1">Назад</Button>
              <Button onClick={handleFinish} className="flex-2" disabled={!formData.goal}>Завершить</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Register;