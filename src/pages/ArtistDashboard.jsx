import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from '@/components/ui/use-toast';
import { Upload, ShoppingBag, User } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// 藝術家儀表板頁面，用於上傳新產品和管理訂單
const ArtistDashboard = ({ onAddProduct }) => {
  // 表單狀態管理
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('physical');
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const { toast } = useToast();

  // 物理商品和數位商品的預定義分類選項
  const physicalTypes = ['acrylic-board', 'acrylic-plaque', 'badge', 'instant-photo', 'model', 'poster', 'doll', 'keychain'];
  const digitalTypes = ['character-art', 'line-sticker'];
  const currentTypes = category === 'physical' ? physicalTypes : digitalTypes;
  
  // 模擬訂單數據，用於訂單管理展示
  // 在真實應用中，這應該來自後端 API
  const mockOrders = [
    { id: 'ORD001', customer: 'buyer1@example.com', product: 'Acrylic Board - Sunset Dreams', date: '2025-11-16' },
    { id: 'ORD002', customer: 'buyer2@example.com', product: 'Plush Doll - Magical Girl', date: '2025-11-15' },
    { id: 'ORD003', customer: 'buyer1@example.com', product: 'Art Poster - Abstract Galaxy', date: '2025-11-14' },
  ];

  // 圖片文件選擇處理
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // 創建一個臨時 URL 用於預覽
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // 表單提交處理
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !category || !type || !description || !imageFile) {
      toast({ variant: "destructive", title: "錯誤", description: "請填寫所有欄位並上傳圖片" });
      return;
    }

    const newProduct = {
      id: Date.now(),
      name,
      price: parseFloat(price),
      category,
      type,
      description,
      image: imagePreview, // 在真實應用中，這裡應該是上傳到存儲服務後返回的 URL
      isNew: true,
      isPopular: false,
      sales: 0,
      dateAdded: new Date().toISOString().split('T')[0] // 格式 YYYY-MM-DD
    };

    onAddProduct(newProduct);
    toast({ title: "成功！", description: `產品 "${name}" 已成功上傳。` });

    // 重置表單
    setName('');
    setPrice('');
    setCategory('physical');
    setType('');
    setDescription('');
    setImageFile(null);
    setImagePreview('');
  };

  return (
    <>
      <Helmet>
        <title>藝術家儀表板 - 悠繪谷</title>
        <meta name="description" content="上傳您的新藝術作品到悠繪谷並管理您的訂單。" />
      </Helmet>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto my-16"
      >
        <Tabs defaultValue="upload" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="upload"><Upload className="w-4 h-4 mr-2"/>上傳產品</TabsTrigger>
            <TabsTrigger value="orders"><ShoppingBag className="w-4 h-4 mr-2"/>訂單管理</TabsTrigger>
          </TabsList>
          
          <TabsContent value="upload" className="mt-6 p-8 bg-white rounded-2xl shadow-xl">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">上傳新產品</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">產品名稱</Label>
                  <input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="例如：Acrylic Board - Sunset Dreams" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">價格 ($)</Label>
                  <input id="price" type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} placeholder="例如：45.00" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
                </div>
              </div>
              
              <div className="space-y-3">
                <Label>產品主分類</Label>
                <RadioGroup value={category} onValueChange={(value) => {setCategory(value); setType('');}} className="flex space-x-4">
                  <div className="flex items-center space-x-2"><RadioGroupItem value="physical" id="cat-physical" /><Label htmlFor="cat-physical">實體商品</Label></div>
                  <div className="flex items-center space-x-2"><RadioGroupItem value="digital" id="cat-digital" /><Label htmlFor="cat-digital">數位商品</Label></div>
                </RadioGroup>
              </div>
              
              <div className="space-y-2">
                  <Label htmlFor="type">產品子分類</Label>
                  <Select onValueChange={setType} value={type}>
                    <SelectTrigger id="type" className="w-full">
                      <SelectValue placeholder="選擇一個子分類" />
                    </SelectTrigger>
                    <SelectContent>
                      {currentTypes.map(typeOption => (
                        <SelectItem key={typeOption} value={typeOption} className="capitalize">{typeOption.replace('-', ' ')}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">產品描述</Label>
                <Textarea id="description" value={description} onChange={e => setDescription(e.target.value)} placeholder="詳細描述您的產品..." rows={4} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">產品圖片</Label>
                <div className="flex items-center space-x-4">
                  <input id="image" type="file" accept="image/*" onChange={handleImageChange} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"/>
                  {imagePreview && <img src={imagePreview} alt="Preview" className="w-20 h-20 rounded-lg object-cover" />}
                </div>
              </div>

              <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white transition-all text-base py-3">上傳產品</Button>
            </form>
          </TabsContent>
          
          <TabsContent value="orders" className="mt-6 p-8 bg-white rounded-2xl shadow-xl">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">訂單管理</h1>
            <div className="space-y-4">
              {mockOrders.length > 0 ? (
                mockOrders.map(order => (
                  <div key={order.id} className="p-4 border rounded-lg flex justify-between items-center bg-gray-50">
                    <div>
                      <p className="font-bold">{order.product}</p>
                      <p className="text-sm text-gray-600 flex items-center"><User className="w-3 h-3 mr-1.5"/>顧客: {order.customer}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-sm font-medium">{order.date}</p>
                       <p className="text-xs text-gray-500">訂單號: {order.id}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500 py-8">目前沒有訂單。</p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </>
  );
};

export default ArtistDashboard;