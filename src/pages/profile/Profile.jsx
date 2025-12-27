import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import PageTransition from '../../components/animations/PageTransition';
import { User, Mail, Target, LogOut, Edit3, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editData, setEditData] = useState({ ...user });

  const handleSave = () => {
    login(editData); // Обновляем данные в контексте и localStorage
    setIsEditModalOpen(false);
  };

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Мой профиль</h1>
          <Button variant="outline" onClick={() => setIsEditModalOpen(true)} className="flex gap-2 items-center">
            <Edit3 size={18} /> Редактировать
          </Button>
        </div>
        
        <Card className="flex flex-col md:flex-row items-center gap-8 py-8">
          <div className="relative">
            <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center border-4 border-white shadow-xl">
              <User size={60} className="text-primary" />
            </div>
            <div className="absolute bottom-1 right-1 bg-green-500 w-6 h-6 rounded-full border-4 border-white"></div>
          </div>
          
          <div className="flex-1 text-center md:text-left space-y-2">
            <h2 className="text-3xl font-black text-slate-900">{user?.name}</h2>
            <p className="text-slate-500 font-medium flex items-center justify-center md:justify-start gap-2">
              <Mail size={16} /> {user?.email}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
              <span className="px-3 py-1 bg-blue-50 text-primary text-xs font-bold rounded-full border border-blue-100 uppercase">
                {user?.goal || 'Цель не задана'}
              </span>
              <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full border border-slate-200 uppercase">
                ID: 77412
              </span>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="space-y-4">
            <h3 className="font-bold flex items-center gap-2 border-b pb-3">
              <Shield size={18} className="text-accent" /> Безопасность
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Статус аккаунта</span>
                <span className="text-green-600 font-bold">Верифицирован</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Двухфакторка</span>
                <span className="text-slate-400 font-bold italic">Отключено</span>
              </div>
            </div>
          </Card>

          <Card className="flex flex-col justify-center gap-4">
            <Button variant="outline" onClick={() => navigate('/settings')} className="w-full">
              Перейти в настройки
            </Button>
            <Button variant="outline" onClick={logout} className="w-full text-red-500 border-red-100 hover:bg-red-50">
              Выйти из системы
            </Button>
          </Card>
        </div>

        {/* Модалка редактирования */}
        <Modal 
          isOpen={isEditModalOpen} 
          onClose={() => setIsEditModalOpen(false)} 
          title="Редактировать профиль"
        >
          <div className="space-y-4">
            <Input 
              label="Ваше имя" 
              value={editData.name} 
              onChange={(e) => setEditData({...editData, name: e.target.value})} 
            />
            <Input 
              label="Email" 
              value={editData.email} 
              onChange={(e) => setEditData({...editData, email: e.target.value})} 
            />
            <div className="pt-4 flex gap-3">
              <Button onClick={handleSave} className="flex-1">Сохранить</Button>
              <Button variant="outline" onClick={() => setIsEditModalOpen(false)} className="flex-1">Отмена</Button>
            </div>
          </div>
        </Modal>
      </div>
    </PageTransition>
  );
};

export default Profile;