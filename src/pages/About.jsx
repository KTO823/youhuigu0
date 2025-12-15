import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, Palette, Target } from 'lucide-react';
import { Button } from '@/components/ui/button'; // Import Button component

const About = () => {
  return (
    <>
      <Helmet>
        <title>關於我們 - 悠繪谷</title>
        <meta name="description" content="了解更多關於悠繪谷的使命，我們是一個為藝術家提供展示和銷售其獨特創作的平台。" />
      </Helmet>
      <div className="bg-white/50">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              關於 悠繪谷
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
              一個為創作者喝采，為藝術愛好者打造的社群。我們致力於連接才華橫溢的藝術家與尋找獨特作品的收藏家。
            </p>
          </motion.div>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center p-8 bg-white rounded-2xl shadow-lg"
            >
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 mx-auto mb-6">
                <Palette className="w-8 h-8 text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">我們的願景</h2>
              <p className="text-gray-600">
                成為全球藝術家展示創意、分享故事的首選平台，讓每一件藝術品都能找到欣賞它的知音。
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center p-8 bg-white rounded-2xl shadow-lg"
            >
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 mx-auto mb-6">
                <Target className="w-8 h-8 text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">我們的使命</h2>
              <p className="text-gray-600">
                透過提供易於使用的工具和充滿活力的社群，賦予藝術家力量，幫助他們將熱情轉化為事業。
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-center p-8 bg-white rounded-2xl shadow-lg"
            >
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 mx-auto mb-6">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">我們的社群</h2>
              <p className="text-gray-600">
                我們相信藝術的力量可以連結人心。加入我們，成為一個充滿創意、支持與靈感的大家庭的一份子。
              </p>
            </motion.div>
          </div>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
         <h2 className="text-3xl font-bold text-gray-800 mb-6">加入我們的旅程</h2>
         <p className="text-gray-600 mb-8">
            無論您是尋找下一件收藏品的藝術愛好者，還是準備分享您作品的創作者，悠繪谷都歡迎您的加入。
         </p>
         <div className="flex justify-center space-x-4">
             <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white transition-all">成為創作者</Button>
             <Button variant="outline">探索作品</Button>
         </div>
      </div>

    </>
  );
};

export default About;