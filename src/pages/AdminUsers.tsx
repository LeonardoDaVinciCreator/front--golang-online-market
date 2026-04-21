// src/pages/AdminUsers.tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../services/api';
import { User, Order } from '../types';
import { ArrowLeft, Trash2, User as UserIcon, ShoppingBag, X } from 'lucide-react';

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userOrders, setUserOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Загрузка списка пользователей
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await adminService.getUsers();
      setUsers(res.data);
    } catch (err) {
      console.error("Ошибка загрузки пользователей:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Удаление пользователя
  const handleDelete = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Чтобы не открывалось модальное окно при клике на удаление
    if (!window.confirm('Вы уверены, что хотите удалить этого пользователя? Все его данные будут потеряны.')) return;
    
    try {
      await adminService.deleteUser(id);
      setUsers(users.filter(u => u.id !== id));
    } catch (err) {
      alert('Не удалось удалить пользователя');
    }
  };

  // Открытие деталей пользователя и загрузка его заказов
  const handleUserClick = async (user: User) => {
    setSelectedUser(user);
    setLoadingOrders(true);
    try {
      // Предполагаем, что у вас есть эндпоинт для получения заказов пользователя
      // Если его нет, можно использовать mock-данные или убрать этот блок
      const res = await adminService.getAllOrders(); 
      // Фильтруем заказы на фронтенде (в идеале должен быть эндпоинт /users/:id/orders)
      const orders = res.data.filter((order: Order) => order.user_id === user.id);
      setUserOrders(orders);
    } catch (err) {
      console.error("Ошибка загрузки заказов:", err);
      setUserOrders([]);
    } finally {
      setLoadingOrders(false);
    }
  };

  const closeModal = () => {
    setSelectedUser(null);
    setUserOrders([]);
  };

  if (loading) return <div className="p-10 text-center">Загрузка пользователей...</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto relative">
      {/* Шапка с навигацией */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <Link to="/admin" className="inline-flex items-center text-sm text-gray-500 hover:text-pink-600 mb-2 transition">
            <ArrowLeft size={16} className="mr-1" /> Назад к управлению товарами
          </Link>
          <h1 className="text-3xl font-bold text-gray-800">Пользователи</h1>
        </div>
        <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
          <span className="text-gray-500 text-sm">Всего пользователей:</span>
          <span className="ml-2 font-bold text-pink-600 text-lg">{users.length}</span>
        </div>
      </div>

      {/* Таблица пользователей */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Пользователь</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Роль</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Дата регистрации</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Действия</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {users.map((user) => (
                <tr 
                  key={user.id} 
                  onClick={() => handleUserClick(user)}
                  className="hover:bg-pink-50 cursor-pointer transition group"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">#{user.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 font-bold mr-3">
                        {user.full_name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900">{user.full_name}</div>
                        <div className="text-xs text-gray-500">@{user.login}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      user.role_id === 2 ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {user.role_id === 2 ? 'Администратор' : 'Покупатель'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button 
                      onClick={(e) => handleDelete(user.id, e)}
                      className="text-gray-400 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition opacity-0 group-hover:opacity-100"
                      title="Удалить пользователя"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {users.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            <p>Пользователей пока нет.</p>
          </div>
        )}
      </div>

      {/* Модальное окно с деталями */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            
            {/* Заголовок модального окна */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center z-10">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 text-xl font-bold">
                  {selectedUser.full_name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{selectedUser.full_name}</h2>
                  <p className="text-sm text-gray-500">ID: {selectedUser.id} • @{selectedUser.login}</p>
                </div>
              </div>
              <button onClick={closeModal} className="p-2 hover:bg-gray-100 rounded-full transition">
                <X size={24} className="text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              
              {/* Секция: Личные данные */}
              <section>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <UserIcon size={20} className="text-pink-500" /> Личные данные
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl">
                  <div>
                    <span className="text-xs text-gray-500 uppercase font-semibold">Email</span>
                    <p className="text-gray-900 font-medium">{selectedUser.email}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 uppercase font-semibold">Дата регистрации</span>
                    <p className="text-gray-900 font-medium">{new Date(selectedUser.created_at).toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 uppercase font-semibold">Роль</span>
                    <p className="text-gray-900 font-medium">{selectedUser.role_id === 2 ? 'Администратор' : 'Покупатель'}</p>
                  </div>
                  {selectedUser.image && (
                    <div className="col-span-2">
                      <span className="text-xs text-gray-500 uppercase font-semibold">Аватар</span>
                      <img src={selectedUser.image} alt="Avatar" className="mt-2 h-16 w-16 rounded-full object-cover border border-gray-200" />
                    </div>
                  )}
                </div>
              </section>

              {/* Секция: История заказов */}
              <section>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <ShoppingBag size={20} className="text-pink-500" /> История заказов
                </h3>
                
                {loadingOrders ? (
                  <div className="text-center py-4 text-gray-500">Загрузка истории...</div>
                ) : userOrders.length > 0 ? (
                  <div className="border border-gray-200 rounded-xl overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-100">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">№ Заказа</th>
                          <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">Дата</th>
                          <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">Статус</th>
                          <th className="px-4 py-3 text-right text-xs font-bold text-gray-500 uppercase">Сумма</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {userOrders.map(order => (
                          <tr key={order.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 text-sm font-medium text-gray-900">#{order.id}</td>
                            <td className="px-4 py-3 text-sm text-gray-500">{new Date(order.created_at).toLocaleDateString()}</td>
                            <td className="px-4 py-3 text-sm">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                order.order_status === 'delivered' ? 'bg-green-100 text-green-700' :
                                order.order_status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-gray-100 text-gray-700'
                              }`}>
                                {order.order_status}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-sm text-right font-bold text-gray-900">{order.total_amount} ₽</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-8 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                    <p className="text-gray-500">У пользователя пока нет заказов.</p>
                  </div>
                )}
              </section>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}