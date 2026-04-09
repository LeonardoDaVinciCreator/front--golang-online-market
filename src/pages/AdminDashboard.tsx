import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { adminService } from '../services/api';
import { User, Order } from '../types';
import { Trash2, Eye } from 'lucide-react';

export default function AdminDashboard() {
  const { isAdmin, user } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedUserCart, setSelectedUserCart] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'users' | 'orders'>('users');
 
  useEffect(() => {
    if (isAdmin) {
      adminService.getUsers().then(res => setUsers(res.data));
      adminService.getAllOrders().then(res => setOrders(res.data));
    }
  }, [isAdmin]);

  const handleDeleteUser = async (id: number) => {
    if (!confirm('Удалить пользователя?')) return;
    await adminService.deleteUser(id);
    setUsers(users.filter(u => u.id !== id));
  };

  const viewUserCart = async (userId: number) => {
    const res = await adminService.getUserCart(userId);
    setSelectedUserCart(res.data);
  };

  if (!isAdmin) {
    return <div className="p-8 text-red-500">🔒 Доступ только для администраторов</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4">
        <h1 className="text-2xl font-bold">👮‍♂️ Админ-панель</h1>
        <p className="text-sm text-gray-500">Авторизован: {user?.full_name}</p>
      </header>

      <div className="max-w-7xl mx-auto p-6">
        {/* Вкладки */}
        <div className="flex gap-2 mb-6">
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-lg font-medium ${
              activeTab === 'users' ? 'bg-haribo-pink text-white' : 'bg-white'
            }`}
          >
            Пользователи
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-lg font-medium ${
              activeTab === 'orders' ? 'bg-haribo-pink text-white' : 'bg-white'
            }`}
          >
            Заказы
          </button>
        </div>

        {activeTab === 'users' && (
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ФИО</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Регистрация</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Действия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">{u.id}</td>
                    <td className="px-6 py-4 font-medium">{u.full_name}</td>
                    <td className="px-6 py-4">{u.email}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(u.created_at).toLocaleDateString('ru-RU')}
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button 
                        onClick={() => viewUserCart(u.id)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Посмотреть корзину"
                      >
                        <Eye size={18} />
                      </button>
                      {u.id !== user?.id && (
                        <button 
                          onClick={() => handleDeleteUser(u.id)}
                          className="text-red-600 hover:text-red-800"
                          title="Удалить"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="card p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="font-bold">Заказ #{order.id}</span>
                    <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                      order.order_status === 'delivered' ? 'bg-green-100 text-green-700' :
                      order.order_status === 'cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {order.order_status}
                    </span>
                  </div>
                  <span className="font-bold text-haribo-pink">
                    {order.total_amount.toFixed(2)} ₽
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{order.delivery_address}</p>
                <p className="text-xs text-gray-400">
                  {new Date(order.created_at).toLocaleString('ru-RU')}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Модальное окно корзины пользователя */}
        {selectedUserCart && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto">
              <h3 className="text-xl font-bold mb-4">
                🛒 Корзина пользователя #{selectedUserCart.user_id}
              </h3>
              {selectedUserCart.items?.length > 0 ? (
                <div className="space-y-3">
                  {selectedUserCart.items.map((item: any) => (
                    <div key={item.id} className="flex justify-between py-2 border-b">
                      <span>{item.product?.name || `Товар #${item.product_id}`}</span>
                      <span>{item.quantity} × {item.subtotal?.toFixed(2)} ₽</span>
                    </div>
                  ))}
                  <div className="font-bold text-lg pt-2">
                    Итого: {selectedUserCart.total?.toFixed(2)} ₽
                  </div>
                </div>
              ) : (
                <p className="text-gray-500">Корзина пуста</p>
              )}
              <button 
                onClick={() => setSelectedUserCart(null)}
                className="btn-primary w-full mt-4"
              >
                Закрыть
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}