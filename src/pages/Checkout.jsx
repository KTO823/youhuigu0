import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { CreditCard, Lock } from 'lucide-react';

// 結帳頁面組件
const Checkout = ({ cart, clearCart, user }) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // 計算總價
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 5.00 : 0; // 模擬運費
  const total = subtotal + shipping;

  // 處理下單
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!user) {
        toast({ variant: "destructive", title: "錯誤", description: "請先登入再結帳。" });
        navigate('/auth');
        return;
    }
    
    // 模擬下單成功
    // 在真實應用中，這裡會處理支付並創建訂單記錄
    toast({ title: "訂單成功！", description: "感謝您的購買！" });
    clearCart();
    navigate('/');
  };
  
  // 如果購物車為空，重定向到首頁
  if (cart.length === 0) {
    navigate('/');
    return null;
  }

  return (
    <>
      <Helmet>
        <title>結帳 - 悠繪谷</title>
        <meta name="description" content="完成您的購買流程。" />
      </Helmet>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto my-16"
      >
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">結帳</h1>
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* 左側：配送和支付資訊 */}
          <div className="bg-white p-8 rounded-2xl shadow-xl space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">配送地址</h2>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">電子郵件</Label>
                  <input id="email" type="email" defaultValue={user?.email || ''} required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="name">姓名</Label>
                  <input id="name" type="text" placeholder="您的姓名" required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">地址</Label>
                  <input id="address" type="text" placeholder="街道地址" required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-4">支付資訊</h2>
              <div className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="card-number">卡號</Label>
                    <div className="relative">
                        <input id="card-number" type="text" placeholder="•••• •••• •••• ••••" required className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg" />
                        <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
                    </div>
                </div>
                {/* 更多支付欄位... */}
              </div>
            </div>
          </div>
          
          {/* 右側：訂單摘要 */}
          <div className="bg-white p-8 rounded-2xl shadow-xl">
             <h2 className="text-xl font-semibold mb-4">訂單摘要</h2>
             <div className="space-y-3 mb-6">
                {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                        <div className="flex items-center space-x-3">
                            <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-md"/>
                            <div>
                                <p className="font-medium line-clamp-1">{item.name}</p>
                                <p className="text-gray-500">數量: {item.quantity}</p>
                            </div>
                        </div>
                        <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                ))}
             </div>
             <div className="border-t space-y-2 pt-4">
                <div className="flex justify-between text-sm"><p>小計</p><p>${subtotal.toFixed(2)}</p></div>
                <div className="flex justify-between text-sm"><p>運費</p><p>${shipping.toFixed(2)}</p></div>
                <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2"><p>總計</p><p>${total.toFixed(2)}</p></div>
             </div>
             <Button type="submit" className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white transition-all text-base py-3">
                <Lock className="w-4 h-4 mr-2"/>
                安全下單
            </Button>
          </div>
        </form>
      </motion.div>
    </>
  );
};

export default Checkout;