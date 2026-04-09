import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [formData, setFormData] = useState({
    login: '',
    fullName: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await authService.register(
        formData.login, 
        formData.fullName, 
        formData.email, 
        formData.password
      );
      // Auto-login after registration
      authLogin(res.data);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="card w-full max-w-md p-8">
        <h1 className="text-3xl font-black text-center mb-6 bg-gradient-to-r from-haribo-pink to-haribo-yellow bg-clip-text text-transparent">
          🍬 Регистрация
        </h1>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Логин</label>
            <input 
              type="text" 
              className="input-field"
              value={formData.login}
              onChange={(e) => setFormData({...formData, login: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Полное имя</label>
            <input 
              type="text" 
              className="input-field"
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input 
              type="email" 
              className="input-field"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Пароль</label>
            <input 
              type="password" 
              className="input-field"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>
        </div>
        
        <button type="submit" className="btn-primary w-full mt-6">
          Зарегистрироваться
        </button>
        
        <p className="text-center mt-4 text-sm text-gray-600">
          Уже есть аккаунт? <Link to="/login" className="text-haribo-pink hover:underline">
            Войти
          </Link>
        </p>
      </form>
    </div>
  );
}