import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Download, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

// 產品卡片組件
const ProductCard = ({ product, index, addToCart }) => {
  const { toast } = useToast();

  // 添加到購物車處理函數
  const handleAddToCart = () => {
    addToCart(product, 1);
    toast({
      description: (
        <div className="flex items-center">
          <CheckCircle className="mr-2 text-green-500" />
          <span>"{product.name}" 已加入購物車！</span>
        </div>
      ),
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
    >
      <div className="relative overflow-hidden aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            NEW
          </span>
        )}
        {product.category === 'digital' && (
          <span className="absolute top-3 right-3 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1">
            <Download className="w-3 h-3" />
            <span>Digital</span>
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-semibold text-lg mb-2 text-gray-800 line-clamp-2 group-hover:text-purple-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mb-4 line-clamp-2 flex-grow">{product.description}</p>
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-purple-600">
            ${product.price.toFixed(2)}
          </span>
          {product.isPopular && (
            <span className="text-xs text-gray-500">
              {product.sales} sold
            </span>
          )}
        </div>
        <Button
          onClick={handleAddToCart}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white transition-all duration-300"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </motion.div>
  );
};

export default ProductCard;