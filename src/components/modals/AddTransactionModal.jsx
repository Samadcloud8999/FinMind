// src/components/modals/AddTransactionModal.jsx
import React, { useState, useRef } from 'react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useFinance } from '../../contexts/FinanceContext';
import { Plus, Image, MapPin, Tag, Calendar, X, TrendingDown, ShoppingBag } from 'lucide-react';

const CATEGORIES = [
  { id: 'еда', label: '🍔 Еда', color: 'bg-orange-500' },
  { id: 'транспорт', label: '🚗 Транспорт', color: 'bg-blue-500' },
  { id: 'развлечения', label: '🎮 Развлечения', color: 'bg-purple-500' },
  { id: 'здоровье', label: '💊 Здоровье', color: 'bg-green-500' },
  { id: 'одежда', label: '👕 Одежда', color: 'bg-pink-500' },
  { id: 'продукты', label: '🛒 Продукты', color: 'bg-yellow-500' },
  { id: 'кредит', label: '💳 Кредит', color: 'bg-red-500' },
  { id: 'подписка', label: '📱 Подписка', color: 'bg-indigo-500' }
];

const AddTransactionModal = ({ isOpen, onClose }) => {
  const { addTx } = useFinance();
  const [data, setData] = useState({ 
    title: '', 
    amount: '', 
    category: 'еда',
    location: '',
    photo: null 
  });
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const txData = {
      id: Date.now(),
      title: data.title || 'Без названия',
      amount: -Math.abs(parseFloat(data.amount) || 0),
      date: new Date().toLocaleDateString('ru-KG'),
      time: new Date().toLocaleTimeString('ru-KG', { hour: '2-digit', minute: '2-digit' }),
      category: data.category,
      location: data.location || '',
      photo: data.photo ? URL.createObjectURL(data.photo) : null
    };

    // Имитация сохранения
    setTimeout(() => {
      addTx(txData);
      setLoading(false);
      onClose();
      setData({ title: '', amount: '', category: 'еда', location: '', photo: null });
    }, 800);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setData({ ...data, photo: file });
    }
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="➕ Новая трата" size="lg">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Фото чека */}
        <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 hover:border-primary hover:bg-slate-50 transition-all text-center group cursor-pointer">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex flex-col items-center gap-3 p-4"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
              {data.photo ? (
                <img src={URL.createObjectURL(data.photo)} alt="Чек" className="w-16 h-16 object-cover rounded-xl" />
              ) : (
                <Image className="w-8 h-8" />
              )}
            </div>
            <div>
              <p className="font-semibold text-lg mb-1">
                {data.photo ? '✅ Фото добавлено' : '📸 Добавить фото чека'}
              </p>
              <p className="text-xs text-slate-500">PNG, JPG до 5MB</p>
            </div>
          </button>
        </div>

        <Input
          label={
            <span className="flex items-center gap-2">
              <ShoppingBag size={18} />
              Что купили / Куда перевели *
            </span>
          }
          placeholder="Обед в Макдак, такси Yandex, оплата Netflix"
          value={data.title}
          onChange={(e) => setData({ ...data, title: e.target.value })}
          required
          autoFocus
        />

        <Input
          label={
            <span className="flex items-center gap-2">
              <TrendingDown size={18} />
              Сумма (сом) *
            </span>
          }
          type="number"
          placeholder="1250"
          value={data.amount}
          onChange={(e) => setData({ ...data, amount: e.target.value })}
          min="0"
          step="0.01"
          required
        />

        <div>
          <label className="flex items-center gap-2 text-sm font-semibold mb-3 block">
            <Tag size={18} />
            Категория *
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setData({ ...data, category: cat.id })}
                className={`p-4 rounded-2xl border-2 font-semibold transition-all flex items-center gap-3 text-left group ${
                  data.category === cat.id
                    ? `${cat.color} text-white shadow-xl scale-102 border-transparent`
                    : 'border-slate-200 bg-slate-50 hover:border-primary hover:shadow-md hover:scale-102'
                }`}
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${data.category === cat.id ? 'bg-white/20 backdrop-blur-sm' : 'bg-white'}`}>
                  <span className="text-lg font-black">{cat.label[0]}</span>
                </span>
                <div>
                  <div className="font-bold text-sm">{cat.label}</div>
                  <div className="text-xs opacity-75">Пример</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <Input
          label={
            <span className="flex items-center gap-2">
              <MapPin size={18} />
              Место (необязательно)
            </span>
          }
          placeholder="ТЦ Азия Молл, Бazar KG, Glovo"
          value={data.location}
          onChange={(e) => setData({ ...data, location: e.target.value })}
        />

        <Button
          type="submit"
          className="w-full !py-4 !text-lg font-bold !shadow-2xl bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary"
          disabled={loading || !data.title || !data.amount}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-6 h-6 animate-spin" />
              Сохраняем...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Plus size={22} />
              Зафиксировать трату
            </span>
          )}
        </Button>
      </form>

      {data.photo && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
          <ShoppingBag className="text-green-600 w-5 h-5" />
          <span className="text-sm text-green-800">Фото чека добавлено ✅</span>
          <button
            type="button"
            onClick={() => setData({ ...data, photo: null })}
            className="ml-auto p-1 hover:bg-green-200 rounded-lg transition-all"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </Modal>
  );
};

export default AddTransactionModal;