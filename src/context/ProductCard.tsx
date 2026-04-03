import { Product } from '../types';
import { ShoppingCart } from 'lucide-react';

interface Props {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: Props) {
  return (
    <div className="card overflow-hidden group">
      <div className="relative h-48 bg-gradient-to-br from-pink-50 to-yellow-50 
                      flex items-center justify-center overflow-hidden">
        {product.image ? (
          <img 
            src={product.image} 
            alt={product.name}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200x200?text=🐻';
            }}
          />
        ) : (
          <span className="text-6xl">🐻</span>
        )}
        {product.stock < 20 && product.stock > 0 && (
          <span className="absolute top-2 left-2 px-2 py-1 text-xs font-medium 
                          bg-orange-500 text-white rounded-full">
            🔥 Мало
          </span>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-gray-800 text-lg mb-1 line-clamp-2">
          {product.name}
        </h3>
        {product.category && (
          <p className="text-sm text-gray-500 mb-2">{product.category.name}</p>
        )}
        
        <div className="flex items-center justify-between mt-3">
          <span className="text-2xl font-bold text-haribo-pink">
            {product.price.toFixed(2)} ₽
          </span>
          
          <button 
            onClick={() => onAddToCart(product)}
            disabled={product.stock === 0}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            <ShoppingCart size={16} />
            {product.stock > 0 ? 'В корзину' : 'Нет'}
          </button>
        </div>
      </div>
    </div>
  );
}