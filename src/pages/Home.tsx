// src/pages/Home.tsx
import { useEffect, useState } from 'react';
import { productService } from '../services/api';
import { cartService } from '../services/api';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await productService.getAll();
        setProducts(res.data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError('Не удалось загрузить товары. Проверьте подключение к бэкенду.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = async (productId: number) => {
    try {
      await cartService.addItem(productId, 1);
      alert('✅ Товар добавлен в корзину');
    } catch (err: any) {
      if (err.response?.status === 401) {
        alert('Необходимо войти в систему');
      } else {
        alert('Ошибка добавления в корзину');
      }
    }
  };

  if (loading) return <div className="p-10 text-center text-gray-500">Загрузка сладостей... 🍬</div>;
  if (error) return <div className="p-10 text-center text-red-500">{error}</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-pink-600">🍬 Каталог Haribo</h1>
      
      {products.length === 0 ? (
        <div className="text-center text-gray-500 mt-10">Товары пока не добавлены.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p => (
            <ProductCard 
              key={p.id} 
              product={{
                ...p,
                // Mocking category name for display since backend returns ID only in GetAll
                // Ideally, update Go backend to return category name or fetch categories separately
                category: { id: p.category_id || 0, name: `Category ${p.category_id || '?'}` } 
              }} 
              onAdd={() => handleAddToCart(p.id)} 
            />
          ))}
        </div>
      )}
    </div>
  );
}