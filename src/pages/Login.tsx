import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';

export default function Login() { 
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login: authLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      const res = await authService.login(login, password);
      // Save user info to context/localStorage
      authLogin(res.data);
      
      // Redirect based on role
      // Note: Ensure your Go backend returns role_id in the login response
      if (res.data.role_id === 2) {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err: any) {
      setError(err.response?.data || 'Ошибка входа');
    }
  };

  return (
    // ... (Keep existing JSX from your file, it looks good) ...
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="card w-full max-w-md p-8">
        <h1 className="text-3xl font-black text-center mb-6 bg-gradient-to-r 
                      from-haribo-pink to-haribo-yellow bg-clip-text text-transparent">
          🍬 Вход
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
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Пароль</label>
            <input 
              type="password" 
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>
        
        <button type="submit" className="btn-primary w-full mt-6">
          Войти
        </button>
        
        <p className="text-center mt-4 text-sm text-gray-600">
          Нет аккаунта? <Link to="/register" className="text-haribo-pink hover:underline">
            Зарегистрироваться
          </Link>
        </p>
      </form>
    </div>
  );
}