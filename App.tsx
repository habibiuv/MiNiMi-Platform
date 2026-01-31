
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, User, BookOpen, ChevronLeft, Search, Bell, Heart, Users } from 'lucide-react';
import { Product, CartItem } from './types.ts';
import { PRODUCTS } from './constants.tsx';

// --- Pages ---
import HomePage from './pages/Home.tsx';
import ShopPage from './pages/Shop.tsx';
import ArtisanListPage from './pages/ArtisanList.tsx';
import ArtisanProfilePage from './pages/ArtisanProfile.tsx';
import ProductDetailPage from './pages/ProductDetail.tsx';
import CartPage from './pages/Cart.tsx';
import CheckoutPage from './pages/Checkout.tsx';
import OrderCompletePage from './pages/OrderComplete.tsx';
import MyPage from './pages/MyPage.tsx';
import SocialLinkPage from './pages/SocialLink.tsx';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [appliedPrograms, setAppliedPrograms] = useState<string[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const applyProgram = (id: string) => {
    if (!appliedPrograms.includes(id)) {
      setAppliedPrograms(prev => [...prev, id]);
    }
  };

  return (
    <Router>
      <div className="max-w-md mx-auto min-h-screen bg-[#F8F9FA] flex flex-col relative shadow-2xl border-x border-gray-200/50 text-neutral-800">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/artisans" element={<ArtisanListPage />} />
            <Route path="/artisan/:id" element={<ArtisanProfilePage />} />
            <Route path="/product/:id" element={<ProductDetailPage onAddToCart={addToCart} onToggleFavorite={toggleFavorite} isFavorite={(id) => favorites.includes(id)} />} />
            <Route path="/cart" element={<CartPage cart={cart} onUpdateQuantity={updateCartQuantity} onRemove={removeFromCart} />} />
            <Route path="/checkout" element={<CheckoutPage cart={cart} />} />
            <Route path="/complete" element={<OrderCompletePage setCart={setCart} />} />
            <Route path="/mypage" element={<MyPage favorites={favorites} appliedPrograms={appliedPrograms} />} />
            <Route path="/link" element={<SocialLinkPage onApply={applyProgram} appliedPrograms={appliedPrograms} />} />
          </Routes>
        </main>
        <Navigation cartCount={cart.length} />
      </div>
    </Router>
  );
};

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isMPP = location.pathname === '/link';

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg px-5 py-4 flex items-center justify-between border-b border-gray-100 h-[65px] shadow-sm">
      {!isHome ? (
        <button onClick={() => navigate(-1)} className="p-1">
          <ChevronLeft className="w-6 h-6 text-neutral-800" />
        </button>
      ) : (
        <div className="w-8 h-8 p-1" />
      )}
      
      <div className="text-center flex flex-col items-center">
        <h1 
          className="text-lg font-bold tracking-[0.2em] text-neutral-900 cursor-pointer serif uppercase"
          onClick={() => navigate('/')}
        >
          {isMPP ? 'MPP' : 'MOULD'}
        </h1>
        {isMPP && <p className="text-[7px] text-[#D99026] font-bold uppercase tracking-tighter -mt-0.5">PARTNERS PROGRAM</p>}
      </div>

      <button className="p-1 text-neutral-400">
        {isMPP ? <Bell className="w-5 h-5" /> : <Search className="w-5 h-5" />}
      </button>
    </header>
  );
};

const Navigation: React.FC<{ cartCount: number }> = ({ cartCount }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const hideOnPaths = ['/product/', '/checkout', '/complete'];
  const shouldHide = hideOnPaths.some(path => location.pathname.startsWith(path));

  if (shouldHide) return null;

  const navItems = [
    { icon: Home, path: '/', label: 'HOME' },
    { icon: Search, path: '/shop', label: 'SHOP' },
    { icon: BookOpen, path: '/artisans', label: 'STORY' },
    { icon: Users, path: '/link', label: 'MPP' },
    { icon: ShoppingBag, path: '/cart', label: 'CART', count: cartCount },
    { icon: User, path: '/mypage', label: 'MY' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md border-t px-4 py-3 flex justify-between items-center z-50 bg-white/90 backdrop-blur-xl border-gray-100 shadow-[0_-5px_20px_rgba(0,0,0,0.03)]">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 transition-all flex-1 ${
              isActive ? 'text-[#D99026]' : 'text-neutral-300'
            }`}
          >
            <div className="relative">
              <item.icon className={`w-5 h-5 ${isActive ? 'scale-110 drop-shadow-sm' : ''}`} />
              {item.count !== undefined && item.count > 0 && (
                <span className="absolute -top-1.5 -right-2 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center bg-[#D99026] text-white shadow-sm">
                  {item.count}
                </span>
              )}
            </div>
            <span className="text-[10px] font-bold">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default App;
