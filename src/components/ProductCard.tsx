import { Product } from '../data/mockData';
import { ShoppingCart } from 'lucide-react';

interface Props {
  product: Product;
  onAdd: () => void;
}

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-pink-100 overflow-hidden flex flex-col">
      <div className="relative h-48 bg-gradient-to-br from-pink-50 to-yellow-50 flex items-center justify-center p-4">
        {/* Эмодзи вместо картинки для надежности, можно заменить на <img> */}
        <span className="text-6xl drop-shadow-md group-hover:scale-110 transition-transform duration-300">
          {product.type === 'желеобразный' ? '🧸' : '🍬'}
        </span>
        
        <div className="absolute top-3 right-3">
           <span className={`px-2 py-1 text-xs font-bold rounded-full ${
             product.stock < 50 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
           }`}>
             {product.stock > 0 ? 'В наличии' : 'Нет'}
           </span>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="text-xs text-gray-500 mb-1 uppercase tracking-wide">{product.category.name}</div>
        <h3 className="font-bold text-gray-800 text-lg leading-tight mb-2 line-clamp-2">{product.name}</h3>
        
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100">
          <span className="text-xl font-black text-pink-600">{product.price.toFixed(2)} ₽</span>
          
          <button 
            onClick={onAdd}
            disabled={product.stock === 0}
            className="flex items-center gap-2 px-3 py-2 bg-gray-900 text-white rounded-xl hover:bg-pink-600 active:scale-95 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart size={18} />
            <span className="text-sm font-medium">В корзину</span>
          </button>
        </div>
      </div>
    </div>
  );
}