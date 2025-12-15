import React from 'react';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">悠</span>
              </div>
              <span className="text-xl font-bold">悠繪谷</span>
            </div>
            <p className="text-gray-300 text-sm">
              您尋找全球才華藝術家獨特藝術品與收藏品的最佳去處。
            </p>
          </div>

          <div>
            <span className="font-semibold text-lg mb-4 block">商店</span>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><Link to="/physical" className="hover:text-purple-400 transition-colors">實體商品</Link></li>
              <li><Link to="/digital" className="hover:text-purple-400 transition-colors">數位商品</Link></li>
              <li><Link to="/" className="hover:text-purple-400 transition-colors">最新商品</Link></li>
              <li><Link to="/" className="hover:text-purple-400 transition-colors">熱門商品</Link></li>
            </ul>
          </div>

          <div>
            <span className="font-semibold text-lg mb-4 block">支援</span>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-purple-400 transition-colors">聯絡我們</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">運送資訊</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">退貨政策</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">常見問題</a></li>
            </ul>
          </div>

          <div>
            <span className="font-semibold text-lg mb-4 block">保持聯繫</span>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="hover:text-purple-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <p className="text-gray-300 text-sm">
              訂閱我們的電子報以獲得最新資訊與獨家優惠。
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2025 悠繪谷. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;