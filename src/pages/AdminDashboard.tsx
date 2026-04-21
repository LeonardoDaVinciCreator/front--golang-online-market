// src/pages/AdminDashboard.tsx
import { useEffect, useState, DragEvent } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/api';
import { Product } from '../types';
import { Trash2, Plus, Save, X, UploadCloud, Image as ImageIcon, ArrowLeft, Package } from 'lucide-react';

// Временный список категорий
const CATEGORIES = [
  { id: 1, name: "Сыпучие конфеты" },
  { id: 2, name: "Желеобразные" },
  { id: 3, name: "Мармелад" },
  { id: 4, name: "Кислые" },
  { id: 5, name: "Мини-форматы" },
];

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // State for Modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Form State
  const [isCreating, setIsCreating] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    type: 'желеобразный',
    price: 0,
    stock: 0,
    category_id: 2,
    image: ''
  });

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await productService.getAll();
      setProducts(res.data);
      setError(null);
    } catch (err) {
      setError('Не удалось загрузить товары');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening modal
    if (!window.confirm('Вы уверены, что хотите удалить этот товар?')) return;
    try {
      await productService.delete(id);
      setProducts(products.filter(p => p.id !== id));
      if (selectedProduct?.id === id) setSelectedProduct(null);
    } catch (err) {
      alert('Не удалось удалить товар.');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: newProduct.name,
      type: newProduct.type,
      price: Number(newProduct.price),
      stock: Number(newProduct.stock),
      category_id: Number(newProduct.category_id),
      image: null 
    };

    try {
      await productService.create(payload);
      setIsCreating(false);
      setNewProduct({ name: '', type: 'желеобразный', price: 0, stock: 0, category_id: 2, image: '' });
      fetchProducts(); 
    } catch (err: any) {
      console.error("Ошибка создания:", err);
      const msg = err.response?.data || err.message || "Неизвестная ошибка сервера";
      alert('Ошибка создания: ' + JSON.stringify(msg));
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setNewProduct({ ...newProduct, image: file.name }); 
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  if (loading) return <div className="p-10 text-center">Загрузка товаров...</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto relative">
      {/* Шапка с навигацией */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <Link to="/admin/users" className="inline-flex items-center text-sm text-gray-500 hover:text-pink-600 mb-2 transition">
            <ArrowLeft size={16} className="mr-1" /> Назад к списку пользователей
          </Link>
          <h1 className="text-3xl font-bold text-gray-800">Управление товарами</h1>
        </div>
        <div className="flex gap-4">
           <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
            <span className="text-gray-500 text-sm">Всего товаров:</span>
            <span className="ml-2 font-bold text-pink-600 text-lg">{products.length}</span>
          </div>
          <button 
            onClick={() => setIsCreating(!isCreating)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all shadow-sm ${
              isCreating 
                ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' 
                : 'bg-pink-600 text-white hover:bg-pink-700 hover:shadow-md'
            }`}
          >
            {isCreating ? <X size={18} /> : <Plus size={18} />}
            {isCreating ? 'Отмена' : 'Добавить товар'}
          </button>
        </div>
      </div>

      {error && <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl">{error}</div>}

      {/* Форма создания (скрыта/показана) */}
      {isCreating && (
        <div className="bg-white p-8 rounded-2xl shadow-lg mb-8 border border-gray-100 animate-in fade-in slide-in-from-top-4 duration-300">
          <h2 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2">
            <Plus className="text-pink-500" /> Новый товар
          </h2>
          
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Название товара</label>
              <input 
                placeholder="Например: Haribo Goldbären" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 outline-none transition"
                value={newProduct.name} 
                onChange={e => setNewProduct({...newProduct, name: e.target.value})} 
                required 
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Тип</label>
              <select 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 outline-none bg-white"
                value={newProduct.type} 
                onChange={e => setNewProduct({...newProduct, type: e.target.value})}
              >
                <option value="желеобразный">Желеобразный (Мармелад)</option>
                <option value="сыпучий">Сыпучий (Конфеты)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Категория</label>
              <select 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 outline-none bg-white"
                value={newProduct.category_id} 
                onChange={e => setNewProduct({...newProduct, category_id: parseInt(e.target.value)})}
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Цена (₽)</label>
              <input 
                type="number" 
                placeholder="0.00" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 outline-none"
                value={newProduct.price} 
                onChange={e => setNewProduct({...newProduct, price: parseFloat(e.target.value)})} 
                required 
                min="0" step="0.01"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Остаток на складе (шт)</label>
              <input 
                type="number" 
                placeholder="0" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 outline-none"
                value={newProduct.stock} 
                onChange={e => setNewProduct({...newProduct, stock: parseInt(e.target.value)})} 
                required 
                min="0"
              />
            </div>

            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Изображение (Имя файла)</label>
              <div 
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-pink-400 transition cursor-pointer group"
              >
                {newProduct.image ? (
                  <div className="text-center">
                    <ImageIcon className="mx-auto h-8 w-8 text-pink-500 mb-2" />
                    <p className="font-medium text-gray-900">{newProduct.image}</p>
                  </div>
                ) : (
                  <>
                    <UploadCloud className="h-8 w-8 text-gray-400 group-hover:text-pink-500 mb-2 transition" />
                    <p className="text-sm">Перетащите изображение сюда</p>
                  </>
                )}
              </div>
            </div>

            <div className="col-span-1 md:col-span-2 flex gap-4 mt-4 pt-4 border-t border-gray-100">
              <button 
                type="button"
                onClick={() => setIsCreating(false)}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition"
              >
                Отмена
              </button>
              <button 
                type="submit" 
                className="flex-1 px-6 py-3 bg-pink-600 text-white font-medium rounded-xl hover:bg-pink-700 shadow-md transition flex justify-center items-center gap-2"
              >
                <Save size={18} /> Сохранить товар
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Таблица товаров */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Товар</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Тип</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Цена</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Склад</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Действия</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {products.map((product) => (
                <tr 
                  key={product.id} 
                  onClick={() => setSelectedProduct(product)}
                  className="hover:bg-pink-50 cursor-pointer transition group"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">#{product.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-lg bg-yellow-50 flex items-center justify-center text-2xl mr-3 border border-yellow-100">
                        {product.type === 'желеобразный' ? '🧸' : '🍬'}
                      </div>
                      <div className="text-sm font-bold text-gray-900">{product.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      product.type === 'желеобразный' ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {product.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">{product.price} ₽</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    <span className={`${product.stock < 10 ? 'text-red-500 font-bold' : ''}`}>
                      {product.stock} шт.
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button 
                      onClick={(e) => handleDelete(product.id, e)}
                      className="text-gray-400 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition opacity-0 group-hover:opacity-100"
                      title="Удалить товар"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {products.length === 0 && !loading && (
          <div className="p-12 text-center text-gray-500">
            <p className="text-lg">Список товаров пуст</p>
            <button onClick={() => setIsCreating(true)} className="text-pink-600 hover:underline mt-2">Добавить первый товар</button>
          </div>
        )}
      </div>

      {/* Модальное окно товара */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="relative h-48 bg-gradient-to-br from-pink-100 to-yellow-100 flex items-center justify-center">
               <span className="text-8xl drop-shadow-lg">
                  {selectedProduct.type === 'желеобразный' ? '🧸' : '🍬'}
               </span>
               <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white rounded-full transition shadow-sm"
               >
                 <X size={24} className="text-gray-600" />
               </button>
            </div>
            
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedProduct.name}</h2>
                  <div className="flex gap-2">
                     <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                       ID: {selectedProduct.id}
                     </span>
                     <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        selectedProduct.type === 'желеобразный' ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {selectedProduct.type}
                      </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-pink-600">{selectedProduct.price} ₽</div>
                  <div className={`text-sm font-medium ${selectedProduct.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {selectedProduct.stock > 0 ? `В наличии: ${selectedProduct.stock} шт.` : 'Нет в наличии'}
                  </div>
                </div>
              </div>

              <div className="space-y-4 border-t border-gray-100 pt-6">
                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-gray-50 p-4 rounded-xl">
                      <span className="text-xs text-gray-500 uppercase font-bold">Категория (ID)</span>
                      <p className="text-gray-900 font-medium mt-1">
                        {CATEGORIES.find(c => c.id === selectedProduct.category_id)?.name || `ID: ${selectedProduct.category_id}`}
                      </p>
                   </div>
                   <div className="bg-gray-50 p-4 rounded-xl">
                      <span className="text-xs text-gray-500 uppercase font-bold">Дата создания</span>
                      <p className="text-gray-900 font-medium mt-1">
                        {selectedProduct.created_at ? new Date(selectedProduct.created_at).toLocaleDateString() : 'Н/Д'}
                      </p>
                   </div>
                </div>
                
                {selectedProduct.image && (
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <span className="text-xs text-gray-500 uppercase font-bold">Файл изображения</span>
                    <p className="text-gray-900 font-medium mt-1 break-all">{selectedProduct.image}</p>
                  </div>
                )}
              </div>

              <div className="mt-8 flex gap-4">
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition"
                >
                  Закрыть
                </button>
                <button 
                  onClick={(e) => {
                    handleDelete(selectedProduct.id, e);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 px-6 py-3 bg-red-50 text-red-600 font-medium rounded-xl hover:bg-red-100 transition flex justify-center items-center gap-2"
                >
                  <Trash2 size={18} /> Удалить товар
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}