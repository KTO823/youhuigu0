import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

const Auth = ({ setUser }) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('buyer');

  const handleAuth = (e, authType) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please fill in both email and password.",
      });
      return;
    }
    
    // NOTE: This is a mock authentication using localStorage.
    // For a production application, replace this with a secure backend service like Supabase.
    
    const user = { email, type: userType };
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    
    toast({
      title: "Success!",
      description: `You have successfully ${authType === 'login' ? 'logged in' : 'signed up'}.`,
    });
    
    navigate('/');
  };

  return (
    <>
      <Helmet>
        <title>登入 / 註冊 - 悠繪谷</title>
        <meta name="description" content="登入或註冊悠繪谷帳戶，開始您的藝術之旅。" />
      </Helmet>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md mx-auto my-16 p-8 bg-white rounded-2xl shadow-xl"
      >
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">登入</TabsTrigger>
            <TabsTrigger value="signup">註冊</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <form onSubmit={(e) => handleAuth(e, 'login')} className="space-y-6 pt-6">
              <h2 className="text-2xl font-bold text-center text-gray-800">歡迎回來！</h2>
              <div className="space-y-2">
                <Label htmlFor="login-email">電子郵件</Label>
                <input id="login-email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password">密碼</Label>
                <input id="login-password" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
              </div>
              <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white transition-all">登入</Button>
            </form>
          </TabsContent>
          
          <TabsContent value="signup">
            <form onSubmit={(e) => handleAuth(e, 'signup')} className="space-y-6 pt-6">
              <h2 className="text-2xl font-bold text-center text-gray-800">加入 悠繪谷</h2>
               <div className="space-y-2">
                <Label htmlFor="signup-email">電子郵件</Label>
                <input id="signup-email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password">密碼</Label>
                <input id="signup-password" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
              </div>
              <div className="space-y-3">
                <Label>您是？</Label>
                <RadioGroup defaultValue="buyer" value={userType} onValueChange={setUserType} className="flex space-x-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="buyer" id="r1" />
                    <Label htmlFor="r1">我是買家</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="artist" id="r2" />
                    <Label htmlFor="r2">我是藝術家/繪師</Label>
                  </div>
                </RadioGroup>
              </div>
              <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white transition-all">建立帳戶</Button>
            </form>
          </TabsContent>
        </Tabs>
      </motion.div>
    </>
  );
};

export default Auth;