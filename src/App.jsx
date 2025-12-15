import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EditContentModal from '@/components/EditContentModal';
import { Toaster } from '@/components/ui/toaster';
import { Loader2 } from 'lucide-react'; // 載入圖示

// 1. 使用 Lazy Loading 導入頁面
const Home = lazy(() => import('@/pages/Home'));
const PhysicalProducts = lazy(() => import('@/pages/PhysicalProducts'));
const DigitalProducts = lazy(() => import('@/pages/DigitalProducts'));
const About = lazy(() => import('@/pages/About'));
const Auth = lazy(() => import('@/pages/Auth'));
const Profile = lazy(() => import('@/pages/Profile'));
const ArtistDashboard = lazy(() => import('@/pages/ArtistDashboard'));
const Cart = lazy(() => import('@/pages/Cart'));
const Checkout = lazy(() => import('@/pages/Checkout'));

// 2. 創建 ScrollToTop 組件
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// 3. 創建載入中組件
const PageLoader = () => (
  <div className="flex h-[50vh] w-full items-center justify-center">
    <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
  </div>
);

function App() {
  // ... (保留原有的 state: bannerData, logoUrl, products, cart, user 等邏輯)
  const [bannerData, setBannerData] = useState(() => {
    const savedBanner = localStorage.getItem('bannerData');
    return savedBanner ? JSON.parse(savedBanner) : {
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=1600&h=600&fit=crop',
      title: '悠繪谷',
      subtitle: '探索獨特的藝術與收藏品'
    };
  });
  
  const [logoUrl, setLogoUrl] = useState(() => localStorage.getItem('logoUrl') || '');

  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('products');
    // 如果沒有數據，使用預設數據 (為了版面簡潔，這裡省略具體數據，請保留原本的 default data)
    return savedProducts ? JSON.parse(savedProducts) : [ /* ...保留原本的預設產品數據... */ ]; 
  });

  // ... (保留 products 如果為空則初始化的 useEffect)
  useEffect(() => {
      if (localStorage.getItem('products') === null && products.length === 0) {
          // ...保留原本初始化邏輯
      }
  }, []);

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if(storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // ... (保留 handleSaveBanner, handleLogout, handleAddProduct, addToCart 等所有函數)
  const handleSaveBanner = (newBannerData) => {
    setBannerData(newBannerData);
    localStorage.setItem('bannerData', JSON.stringify(newBannerData));
    if (newBannerData.logoUrl !== undefined) {
      setLogoUrl(newBannerData.logoUrl);
      localStorage.setItem('logoUrl', newBannerData.logoUrl);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  const handleAddProduct = (newProduct) => {
    const newProducts = [...products, newProduct];
    setProducts(newProducts);
    localStorage.setItem('products', JSON.stringify(newProducts));
  };

  const addToCart = (productToAdd, quantity) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === productToAdd.id);
      if (existingItem) {
        return prevCart.map(item => item.id === productToAdd.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prevCart, { ...productToAdd, quantity }];
    });
  };

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prevCart => prevCart.map(item => item.id === productId ? { ...item, quantity: newQuantity } : item));
    }
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };
  
  const clearCart = () => {
    setCart([]);
  }

  const ArtistRoute = ({ children }) => {
    if (!user || user.type !== 'artist') {
      return <Navigate to="/" />;
    }
    return children;
  };
  
  const ProfileRoute = ({ children }) => {
    if (!user) {
      return <Navigate to="/auth" />;
    }
    return children;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 flex flex-col">
      <Header user={user} logoUrl={logoUrl} onLogout={handleLogout} onEditContent={() => setIsEditModalOpen(true)} cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />
      <main className="flex-grow">
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home bannerData={bannerData} products={products} addToCart={addToCart} />} />
            <Route path="/physical" element={<PhysicalProducts products={products.filter(p => p.category === 'physical')} addToCart={addToCart} />} />
            <Route path="/digital" element={<DigitalProducts products={products.filter(p => p.category === 'digital')} addToCart={addToCart} />} />
            <Route path="/about" element={<About />} />
            <Route path="/auth" element={<Auth setUser={setUser} />} />
            <Route path="/cart" element={<Cart cart={cart} updateCartQuantity={updateCartQuantity} removeFromCart={removeFromCart} />} />
            <Route path="/checkout" element={<Checkout cart={cart} clearCart={clearCart} user={user} />} />
            <Route path="/profile" element={<ProfileRoute><Profile user={user} /></ProfileRoute>} />
            <Route path="/artist-dashboard" element={
              <ArtistRoute>
                <ArtistDashboard onAddProduct={handleAddProduct} />
              </ArtistRoute>
            } />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <EditContentModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        bannerData={bannerData}
        logoUrl={logoUrl}
        onSave={handleSaveBanner}
      />
      <Toaster />
    </div>
  );
}

export default App;