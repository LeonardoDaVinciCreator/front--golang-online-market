import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();

  return (
    <nav className="bg-white/90 backdrop-blur shadow-sm px-6 py-3 flex justify-between items-center">
      <h1 className="text-xl font-bold text-haribo-pink">🍬 Haribo Shop</h1>
      <div className="flex gap-4 text-sm">
        <Link to="/" className="hover:text-haribo-pink">Каталог</Link>
        {user && <Link to="/cart" className="hover:text-haribo-pink">Корзина</Link>}
        {user ? (
          <>
            <Link to="/profile" className="hover:text-haribo-pink">Профиль</Link>
            {isAdmin && <Link to="/admin" className="text-red-500 hover:underline">Админка</Link>}
            <button onClick={logout} className="text-gray-500 hover:text-red-500">Выйти</button>
          </>
        ) : (
          <Link to="/login" className="hover:text-haribo-pink">Войти</Link>
        )}
      </div>
    </nav>
  );
}