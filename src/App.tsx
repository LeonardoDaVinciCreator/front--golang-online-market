import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import AdminUsers from './pages/AdminUsers';
import AdminDashboard from './pages/AdminDashboard';
import { ShoppingBag, User as UserIcon, LogOut } from 'lucide-react';
import Cart from './pages/Cart';

// Protected Route Component
const ProtectedRoute = ({ children, adminOnly = false }: { children: JSX.Element, adminOnly?: boolean }) => {
  const { user, isAdmin, isLoading } = useAuth();
  
  if (isLoading) return <div className="p-10 text-center">Loading...</div>;
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (adminOnly && !isAdmin) {
    return <Navigate to="/" />;
  }
  
  return children;
};

// Layout with Navbar
const Layout = ({ children }: { children: React.ReactNode }) => {
  const { user, logout, isAdmin } = useAuth();

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-gray-800">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🍬</span>
            <h1 className="text-xl font-black tracking-tight bg-gradient-to-r from-pink-500 to-yellow-500 bg-clip-text text-transparent">
              HARIBO SHOP
            </h1>
          </Link>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                {isAdmin && (
                  <Link to="/admin" className="text-sm font-medium text-gray-600 hover:text-pink-600">
                    Админка
                  </Link>
                )}
                <Link to="/profile" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-pink-600">
                  <UserIcon size={18} />
                  {user.full_name}
                </Link>
                <button onClick={logout} className="p-2 hover:bg-gray-100 rounded-full transition">
                  <LogOut className="text-gray-700" size={20} />
                </button>
              </>
            ) : (
              <Link to="/login" className="text-sm font-medium text-pink-600 hover:underline">
                Войти
              </Link>
            )}
            
            <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition">
              <ShoppingBag className="text-gray-700" size={24} />
              {/* Cart count logic would go here */}
            </Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
};

function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
        <Route path="/admin" element={
          <ProtectedRoute adminOnly>
            <AdminDashboard /> 
          </ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute adminOnly>
            <AdminUsers /> 
          </ProtectedRoute>
        } />
      </Routes>
    </Layout>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;