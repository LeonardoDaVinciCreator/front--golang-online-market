import { useState, useMemo } from 'react';
import { products, categories } from './data/mockData';
import ProductCard from './components/ProductCard';
import { ShoppingBag, Search } from 'lucide-react';

function App() {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<number | null>(null);
  const [cartItems, setCartItems] = useState<{id: number, qty: number}[]>([]);

  // Логика фильтрации
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCat = selectedCat ? p.category.id === selectedCat : true;
      return matchesSearch && matchesCat;
    });
  }, [search, selectedCat]);

  // Добавление в корзину
  const addToCart = (id: number) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing) {
        return prev.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { id, qty: 1 }];
    });
  };

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cartItems.reduce((acc, item) => {
    const product = products.find(p => p.id === item.id);
    return acc + (product ? product.price * item.qty : 0);
  }, 0);

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-gray-800">
      
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍬</span>
            <h1 className="text-xl font-black tracking-tight bg-gradient-to-r from-pink-500 to-yellow-500 bg-clip-text text-transparent">
              HARIBO SHOP
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Поиск сладостей..." 
                className="pl-10 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 w-64 transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
            <button className="relative p-2 hover:bg-gray-100 rounded-full transition">
              <ShoppingBag className="text-gray-700" size={24} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-pink-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* HERO BANNER */}
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl p-8 mb-10 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-lg">
            <h2 className="text-3xl md:text-4xl font-black mb-4">Сладкая жизнь начинается здесь!</h2>
            <p className="text-pink-100 mb-6 text-lg">Лучший выбор мармелада и конфет Haribo с доставкой.</p>
            <button className="bg-white text-pink-600 px-6 py-3 rounded-xl font-bold hover:bg-pink-50 transition shadow-md">
              Смотреть новинки
            </button>
          </div>
          <div className="absolute right-0 bottom-0 opacity-20 text-9xl select-none pointer-events-none transform translate-x-10 translate-y-10">
            🐻
          </div>
        </div>

        {/* FILTERS */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          <button 
            onClick={() => setSelectedCat(null)}
            className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              !selectedCat ? 'bg-gray-900 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            Все товары
          </button>
          {categories.map(cat => (
            <button 
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedCat === cat.id ? 'bg-pink-500 text-white shadow-md shadow-pink-200' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* GRID */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAdd={() => addToCart(product.id)} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">😕</div>
            <h3 className="text-xl font-bold text-gray-400">Ничего не найдено</h3>
            <p className="text-gray-400">Попробуйте изменить параметры поиска</p>
          </div>
        )}
      </main>

      {/* FLOATING CART SUMMARY (Mobile/Desktop) */}
      {totalItems > 0 && (
        <div className="fixed bottom-6 right-6 bg-gray-900 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-bounce-in z-50">
          <div>
            <div className="text-xs text-gray-400">Итого:</div>
            <div className="font-bold text-lg">{totalPrice.toFixed(2)} ₽</div>
          </div>
          <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-xl font-medium transition">
            Оформить ({totalItems})
          </button>
        </div>
      )}
    </div>
  );
}

export default App;