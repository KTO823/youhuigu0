import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from '@/components/ProductCard';

// 產品網格組件
const ProductGrid = ({ title, products, emptyMessage, addToCart, gridCols = 4 }) => {
  // 根據 gridCols 參數動態生成網格列樣式
  const gridClass = `grid grid-cols-1 sm:grid-cols-2 md:grid-cols-${gridCols} lg:grid-cols-${gridCols} gap-6`;

  return (
    <div>
      {title && (
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          {title}
        </motion.h2>
      )}

      {products.length === 0 ? (
        <p className="text-gray-500 text-center py-12">{emptyMessage}</p>
      ) : (
        <div className={gridClass}>
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} addToCart={addToCart} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGrid;