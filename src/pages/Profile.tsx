import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">👤 Профиль: {user?.full_name}</h1>
      <p className="text-gray-600">История покупок и транзакций будет здесь.</p>
    </div>
  );
}