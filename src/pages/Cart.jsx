import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';

// 購物車頁面組件
const Cart = ({ cart, updateCartQuantity, removeFromCart }) => {
  const navigate = useNavigate();

  // 計算購物車商品總價
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // 處理前往結帳
  const handleCheckout = () => {
    // 這裡可以加入檢查，例如用戶是否登入
    navigate('/checkout');
  };

  return (
    <>
      <Helmet>
        <title>購物車 - 悠繪谷</title>
        <meta name="description" content="查看您的購物車、調整商品數量並準備結帳。" />
      </Helmet>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto my-16 p-8 bg-white rounded-2xl shadow-xl"
      >
        <div className="flex items-center mb-8">
            <ShoppingCart className="w-8 h-8 mr-4 text-purple-600"/>
            <h1 className="text-3xl font-bold text-gray-800">您的購物車</h1>
        </div>
        
        {cart.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">您的購物車是空的</p>
            <Link to="/physical">
              <Button>開始購物</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md"/>
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border rounded-md">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateCartQuantity(item.id, item.quantity - 1)}><Minus className="w-4 h-4"/></Button>
                      <span className="px-3 text-sm">{item.quantity}</span>
                       <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateCartQuantity(item.id, item.quantity + 1)}><Plus className="w-4 h-4"/></Button>
                    </div>
                    <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600" onClick={() => removeFromCart(item.id)}><Trash2 className="w-5 h-5"/></Button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="lg:col-span-1">
              <div className="bg-gray-50 p-6 rounded-lg sticky top-24">
                <h2 className="text-xl font-semibold mb-4">訂單摘要</h2>
                <div className="flex justify-between mb-2">
                  <p>小計</p>
                  <p>${subtotal.toFixed(2)}</p>
                </div>
                <div className="flex justify-between mb-4 text-gray-500 text-sm">
                  <p>運費</p>
                  <p>將於結帳時計算</p>
                </div>
                <div className="border-t pt-4 flex justify-between font-bold text-lg">
                  <p>總計</p>
                  <p>${subtotal.toFixed(2)}</p>
                </div>
                <Button onClick={handleCheckout} className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white transition-all">前往結帳</Button>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </>
  );
};

export default Cart;