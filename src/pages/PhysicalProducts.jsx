import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import ProductGrid from '@/components/ProductGrid';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';

// 實體商品頁面組件
const PhysicalProducts = ({ products, addToCart }) => {
  // 排序選項狀態
  const [sortOption, setSortOption] = useState('popular');
  // 選中的分類過濾器狀態
  const [selectedTypes, setSelectedTypes] = useState([]);
  // 側邊欄可見性狀態
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // 從產品中獲取所有唯一的子分類
  const productTypes = useMemo(() => {
    const types = new Set(products.map(p => p.type));
    return Array.from(types);
  }, [products]);

  // 分類選擇變化處理函數
  const handleTypeChange = (type) => {
    setSelectedTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  // 排序和過濾後的產品列表
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...products];
    if (selectedTypes.length > 0) filtered = filtered.filter(p => selectedTypes.includes(p.type));
    switch (sortOption) {
      case 'newest': filtered.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)); break;
      case 'oldest': filtered.sort((a, b) => new Date(a.dateAdded) - new Date(b.dateAdded)); break;
      case 'price-asc': filtered.sort((a, b) => a.price - b.price); break;
      case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
      case 'popular': default: filtered.sort((a, b) => (b.sales || 0) - (a.sales || 0)); break;
    }
    return filtered;
  }, [products, sortOption, selectedTypes]);

  return (
    <>
      <Helmet>
        <title>實體商品 - 悠繪谷</title>
        <meta name="description" content="瀏覽我們的實體商品收藏，包括壓克力板、徽章、海報、模型等。" />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            實體商品
          </h1>
          <div className="flex items-center space-x-4">
             <Button variant="outline" onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="flex items-center space-x-2">
                {isSidebarOpen ? <X className="w-4 h-4"/> : <SlidersHorizontal className="w-4 h-4" />}
                <span>篩選</span>
            </Button>
            <div className="flex items-center space-x-2">
              <Label htmlFor="sort-by" className="text-sm font-medium">排序方式:</Label>
              <Select onValueChange={setSortOption} defaultValue="popular">
                <SelectTrigger id="sort-by" className="w-[180px]"><SelectValue placeholder="選擇排序方式" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">熱門程度</SelectItem>
                  <SelectItem value="newest">最新上架</SelectItem>
                  <SelectItem value="oldest">最早上架</SelectItem>
                  <SelectItem value="price-asc">價格: 由低到高</SelectItem>
                  <SelectItem value="price-desc">價格: 由高到低</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* 過濾器側邊欄 */}
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.aside 
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: '16rem' }} // 256px
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="bg-white/80 p-6 rounded-2xl shadow-sm sticky top-24 w-64">
                  <h3 className="font-semibold text-lg mb-4">分類</h3>
                  <div className="space-y-3">
                    {productTypes.map(type => (
                      <div key={type} className="flex items-center space-x-2">
                        <Checkbox id={type} onCheckedChange={() => handleTypeChange(type)} checked={selectedTypes.includes(type)} />
                        <Label htmlFor={type} className="text-sm font-medium capitalize cursor-pointer">{type.replace('-', ' ')}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* 產品網格 */}
          <main className="flex-1 transition-all duration-300">
            <ProductGrid 
              products={filteredAndSortedProducts}
              emptyMessage="找不到符合條件的商品"
              addToCart={addToCart}
              gridCols={isSidebarOpen ? 3 : 4}
            />
          </main>
        </div>
      </div>
    </>
  );
};

export default PhysicalProducts;