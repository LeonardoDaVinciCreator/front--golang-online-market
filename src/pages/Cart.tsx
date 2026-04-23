// src/pages/Cart.tsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cartService, productService, orderService } from '../services/api';
import { CartItem, Product } from '../types';
import { Trash2, Plus, Minus } from 'lucide-react';

interface EnrichedCartItem extends CartItem {
  product?: Product;
  subtotal: number;
}

export default function Cart() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cartInfo, setCartInfo] = useState<{ id: number; user_id: number } | null>(null);
  const [items, setItems] = useState<EnrichedCartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchCart();
  }, [user]);

  const fetchCart = async () => {
    if (!user) return;
    try {
      const res = await cartService.get();
      const { cart, items } = res.data;

      const enrichedItems = await Promise.all(
        items.map(async (item: any) => {
          const productRes = await productService.getById(item.product_id);
          const product = productRes.data;
          return {
            ...item,
            product,
            subtotal: product.price * item.quantity,
          };
        })
      );

      setCartInfo(cart);
      setItems(enrichedItems);
    } catch (err) {
      console.error('Ошибка загрузки корзины:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId: number, newQty: number) => {
    if (newQty < 1) return;
    try {
      await cartService.updateItem(itemId, newQty);
      await fetchCart();
    } catch (err) {
      console.error('Ошибка обновления количества:', err);
    }
  };

  const removeItem = async (itemId: number) => {
    try {
      await cartService.removeItem(itemId);
      await fetchCart();
    } catch (err) {
      console.error('Ошибка удаления товара:', err);
    }
  };

  const clearCart = async () => {
    if (!confirm('Очистить корзину?')) return;
    try {
      await cartService.clear();
      setItems([]);
      setCartInfo(null);
    } catch (err) {
      console.error('Ошибка очистки корзины:', err);
    }
  };

  const handleCheckout = async () => {
    if (!user || items.length === 0) return;    

    const method = confirm('Оплата картой? (Отмена = наличными)') ? 'Card' : 'Cash';

    let address = '';

    while (true) {
      address = prompt(
        'Введите адрес доставки в формате:\n' +
        'Россия, Московская область, Москва, ул. Тверская, д. 10\n',
        address || 'Россия, Московская область, Москва, ул. Примерная, д. 1'
      );

      if (address === null) {
        return;
      }

      try {
        await orderService.create({
          delivery_address: address,
          payment_method: method,
        });
        alert('✅ Заказ оформлен!');
        setItems([]);
        setCartInfo(null);
        navigate('/profile');
        break; // <-- выход из цикла после успеха
      } catch (err: any) {
        const errorMsg = err.response?.data || 'Ошибка оформления заказа';
        alert(`❌ ${errorMsg}\nВведите адрес согласно примеру.`);
        // цикл продолжается, пользователь вводит адрес снова
      }
    }
  };

  const total = items.reduce((sum, item) => sum + item.subtotal, 0);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">
          🔒{' '}
          <a href="/login" className="text-pink-600 underline">
            Войдите, чтобы увидеть корзину
          </a>
        </p>
      </div>
    );
  }

  if (loading) return <div className="p-8 text-center">Загрузка...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">🛒 Ваша корзина</h1>
        {items.length > 0 && (
          <button
            onClick={clearCart}
            className="text-red-500 hover:text-red-700 text-sm"
          >
            Очистить корзину
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="card p-8 text-center">
          <p className="text-gray-500 mb-4">Корзина пуста 🐻</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Перейти в каталог
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="card p-4 flex items-center gap-4">
                <div className="w-20 h-20 bg-pink-50 rounded-lg flex items-center justify-center">
                  {item.product?.image ? (
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <span className="text-2xl">🍬</span>
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="font-bold">{item.product?.name}</h3>
                  <p className="text-pink-600 font-bold">
                    {item.product?.price.toFixed(2)} ₽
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
                  {item.subtotal.toFixed(2)} ₽
                </span>

                <button
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-gray-400 hover:text-red-600"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-6 card p-6">
            <div className="flex justify-between items-center text-xl font-bold mb-4">
              <span>Итого:</span>
              <span className="text-pink-600">{total.toFixed(2)} ₽</span>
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