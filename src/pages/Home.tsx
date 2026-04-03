import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('http://localhost:8080/api/products')
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Не удалось загрузить товары. Бэкенд недоступен.');
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-10 text-center">Загрузка сладостей... 🍬</div>;
  if (error) return <div className="p-10 text-center text-red-500">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-pink-600">🍬 Каталог Haribo</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(p => (
          <div key={p.id} className="border p-4 rounded-xl shadow hover:shadow-lg transition">
            <div className="h-40 bg-pink-50 rounded-lg mb-4 flex items-center justify-center text-4xl">
              🐻
            </div>
            <h3 className="font-bold text-lg">{p.name}</h3>
            <p className="text-gray-500">{p.type}</p>
            <div className="flex justify-between items-center mt-4">
              <span className="text-xl font-bold text-pink-600">{p.price} ₽</span>
              <button className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600">
                В корзину
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}