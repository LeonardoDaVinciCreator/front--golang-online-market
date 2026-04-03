import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cartService, orderService } from '../services/api';
import { Cart, CartItem } from '../types';
import { Trash2, Plus, Minus } from 'lucide-react';

export default function Cart() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchCart();
  }, [user]);

  const fetchCart = async () => {
    if (!user) return;
    try {
      const res = await cartService.get(user.id);
      setCart(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId: number, newQty: number) => {
    // В мок-версии просто перезагружаем корзину
    // В реальной: PUT /api/cart/items/{id}
    fetchCart();
  };

  const handleCheckout = async () => {
    if (!user || !cart || cart.items.length === 0) return;
    
    const address = prompt('Введите адрес доставки:', 'Россия, Москва, ул. Примерная, д. 1');
    if (!address) return;
    
    const method = confirm('Оплата картой? (Отмена = наличными)') ? 'Card' : 'Cash';
    
    try {
      await orderService.create({
        user_id: user.id,
        delivery_address: address,
        payment_method: method,
      });
      alert('✅ Заказ оформлен!');
      navigate('/profile');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Ошибка оформления');
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">🔒 <a href="/login" className="text-haribo-pink underline">
          Войдите, чтобы увидеть корзину
        </a></p>
      </div>
    );
  }

  if (loading) return <div className="p-8 text-center">Загрузка...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">🛒 Ваша корзина</h1>
      
      {!cart || cart.items.length === 0 ? (
        <div className="card p-8 text-center">
          <p className="text-gray-500 mb-4">Корзина пуста 🐻</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Перейти в каталог
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {cart.items.map((item: CartItem) => (
              <div key={item.id} className="card p-4 flex items-center gap-4">
                <div className="w-20 h-20 bg-pink-50 rounded-lg flex items-center justify-center">
                  {item.product?.image ? (
                    <img src={item.product.image} alt={item.product.name} 
                         className="w-full h-full object-cover rounded-lg"/>
                  ) : (
                    <span className="text-2xl">🍬</span>
                  )}
                </div>
                
                <div className="flex-1">
                  <h3 className="font-bold">{item.product?.name}</h3>
                  <p className="text-haribo-pink font-bold">
                    {item.product?.price?.toFixed(2)} ₽ × {item.quantity}
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 hover:bg-gray-100 rounded"
                    disabled={item.quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 hover:bg-gray-100 rounded"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                <span className="font-bold w-24 text-right">
                  {item.subtotal?.toFixed(2)} ₽
                </span>
              </div>
            ))}
          </div>
          
          <div className="mt-6 card p-6">
            <div className="flex justify-between items-center text-xl font-bold mb-4">
              <span>Итого:</span>
              <span className="text-haribo-pink">{cart.total?.toFixed(2)} ₽</span>
            </div>
            <button 
              onClick={handleCheckout}
              className="btn-primary w-full py-3 text-lg"
            >
              Оформить заказ
            </button>
          </div>
        </>
      )}
    </div>
  );
}