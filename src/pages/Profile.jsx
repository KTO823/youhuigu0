import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { User, Mail, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

// 個人資料頁面組件
const Profile = ({ user }) => {
  // 如果沒有用戶數據，則不渲染任何內容（理論上會被路由保護攔截）
  if (!user) return null;

  return (
    <>
      <Helmet>
        <title>個人資料 - 悠繪谷</title>
        <meta name="description" content="查看和管理您的悠繪谷帳戶資料。" />
      </Helmet>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto my-16 p-8 bg-white rounded-2xl shadow-xl"
      >
        <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                <User className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">{user.email}</h1>
            <p className="text-md text-gray-500 mt-1 capitalize">{user.type === 'artist' ? '藝術家' : '買家'}</p>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">帳戶資訊</h2>
            <div className="space-y-4">
                <div className="flex items-center">
                    <Mail className="w-5 h-5 text-gray-400 mr-3" />
                    <span className="text-gray-600">電子郵件: {user.email}</span>
                </div>
                <div className="flex items-center">
                    <Palette className="w-5 h-5 text-gray-400 mr-3" />
                    <span className="text-gray-600">帳戶類型: <span className="font-medium capitalize">{user.type}</span></span>
                </div>
            </div>
        </div>

        {/* 如果用戶是藝術家，顯示儀表板鏈接 */}
        {user.type === 'artist' && (
            <div className="mt-8 border-t border-gray-200 pt-8">
                <h2 className="text-xl font-semibold text-gray-700 mb-4">藝術家專區</h2>
                <p className="text-gray-600 mb-4">管理您的作品並查看銷售統計。</p>
                <Link to="/artist-dashboard">
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white transition-all">
                        前往藝術家儀表板
                    </Button>
                </Link>
            </div>
        )}
      </motion.div>
    </>
  );
};

export default Profile;