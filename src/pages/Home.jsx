import React from 'react';
import { Helmet } from 'react-helmet';
import Banner from '@/components/Banner';
import ProductGrid from '@/components/ProductGrid';

// 首頁組件
const Home = ({ bannerData, products, addToCart }) => {
  // 過濾出最新的 8 個產品
  const newProducts = products
    .sort((a,b) => new Date(b.dateAdded) - new Date(a.dateAdded))
    .slice(0, 8);
  
  // 過濾出最受歡迎的 8 個產品
  const popularProducts = products
    .filter(p => p.isPopular)
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 8);

  return (
    <>
      <Helmet>
        <title>悠繪谷 - 獨特的藝術與收藏品</title>
        <meta name="description" content="在悠繪谷探索並購買來自才華橫溢的藝術家的獨特實體和數位藝術產品，包括壓克力板、角色藝術、LINE貼圖、收藏品等。" />
      </Helmet>
      
      <Banner data={bannerData} />
      
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ProductGrid 
          title="最新商品" 
          products={newProducts}
          emptyMessage="目前沒有最新商品"
          addToCart={addToCart}
        />
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white/50 rounded-3xl mb-16">
        <ProductGrid 
          title="熱門商品" 
          products={popularProducts}
          emptyMessage="目前沒有熱門商品"
          addToCart={addToCart}
        />
      </section>
    </>
  );
};

export default Home;