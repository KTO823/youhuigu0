import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Menu, X, Edit3, User, LogOut, LayoutDashboard, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

// 頁首組件
const Header = ({ user, logoUrl, onLogout, onEditContent, cartCount }) => {
  // 移動端菜單開關狀態
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // 路由導航
  const navigate = useNavigate();

  // 登出點擊處理
  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  }

  // 導航鏈接樣式
  const navLinkClass = "text-gray-700 hover:text-purple-600 transition-colors font-medium";
  const activeNavLinkClass = "text-purple-600 font-semibold";

  // 導航鏈接數據
  const navLinks = [
    { to: "/", text: "首頁" },
    { to: "/physical", text: "實體商品" },
    { to: "/digital", text: "數位商品" },
    { to: "/about", text: "關於我們" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex-shrink-0">
            <motion.div 
              className="flex items-center space-x-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              {logoUrl ? (
                <img src={logoUrl} alt="悠繪谷 Logo" className="w-10 h-10 rounded-lg object-cover"/>
              ) : (
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">悠</span>
                </div>
              )}
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                悠繪谷
              </span>
            </motion.div>
          </Link>

          {/* 桌面端導航 */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink 
                key={link.to} 
                to={link.to} 
                className={({ isActive }) => `${navLinkClass} ${isActive ? activeNavLinkClass : ''}`}
                end={link.to === "/"}
              >
                {link.text}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onEditContent}
              className="hidden md:flex items-center space-x-2 hover:bg-purple-50 transition-colors"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Content</span>
            </Button>
            <Link to="/cart">
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-purple-50 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>
            
            {/* 用戶狀態顯示 */}
            {user ? (
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="ghost" size="icon" className="hover:bg-purple-50 transition-colors rounded-full">
                    <User className="w-5 h-5" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-56 mr-4">
                  <div className="p-2">
                    <p className="text-sm font-medium text-gray-900 truncate">{user.email}</p>
                    <p className="text-sm text-gray-500">{user.type === 'artist' ? '藝術家' : '買家'}</p>
                    <div className="mt-4 space-y-2">
                       <Link to="/profile" className="flex items-center w-full text-left p-2 rounded-md hover:bg-gray-100 transition-colors text-sm">
                         <Settings className="w-4 h-4 mr-2" />
                         個人資料
                      </Link>
                      {user.type === 'artist' && (
                        <Link to="/artist-dashboard" className="flex items-center w-full text-left p-2 rounded-md hover:bg-gray-100 transition-colors text-sm">
                           <LayoutDashboard className="w-4 h-4 mr-2" />
                           藝術家儀表板
                        </Link>
                      )}
                      <Button variant="ghost" onClick={handleLogoutClick} className="w-full flex justify-start p-2 text-red-500 hover:bg-red-50 hover:text-red-600 h-auto text-sm">
                         <LogOut className="w-4 h-4 mr-2" />
                         登出
                      </Button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            ) : (
              <Link to="/auth">
                <Button variant="ghost" size="icon" className="hover:bg-purple-50 transition-colors">
                  <User className="w-5 h-5" />
                </Button>
              </Link>
            )}
            
            {/* 移動端菜單按鈕 */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* 移動端菜單 */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden py-4 space-y-4"
          >
             {navLinks.map((link) => (
              <NavLink 
                key={link.to} 
                to={link.to} 
                className={({ isActive }) => `block py-2 text-center ${navLinkClass} ${isActive ? activeNavLinkClass : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
                end={link.to === "/"}
              >
                {link.text}
              </NavLink>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={() => { onEditContent(); setIsMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center space-x-2"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Content</span>
            </Button>
          </motion.div>
        )}
      </nav>
    </header>
  );
};

export default Header;