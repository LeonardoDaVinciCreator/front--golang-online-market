import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/api';
import { OrderWithItems } from '../types';
import OrderHistory from '../components/OrderHistory';

export default function Profile() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      orderService.getUserOrders()
        .then(res => setOrders(res.data))
        .catch(err => console.error('Ошибка загрузки заказов:', err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (!user) {
    return <div className="p-8 text-center">Войдите для просмотра профиля</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-2">Профиль</h1>
      <div className="bg-gray-50 p-4 rounded-xl mb-6">
        <p><span className="font-semibold">Имя:</span> {user.full_name}</p>
        <p><span className="font-semibold">Email:</span> {user.email}</p>
        <p><span className="font-semibold">Логин:</span> {user.login}</p>
      </div>

      <h2 className="text-xl font-semibold mb-4">История заказов</h2>
      <OrderHistory orders={orders} loading={loading} />
    </div>
  );
}