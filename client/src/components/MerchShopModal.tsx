import React, { useState, useEffect } from 'react';
import { MerchProduct } from '../types';
import { X, ShoppingBag, Check, Flame, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MerchShopModalProps {
  products: MerchProduct[];
  isOpen: boolean;
  onClose: () => void;
}

export const MerchShopModal: React.FC<MerchShopModalProps> = ({
  products,
  isOpen,
  onClose,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<MerchProduct>(products[0]);
  const [selectedSize, setSelectedSize] = useState<string>(products[0].sizes[0]);
  const [cartCount, setCartCount] = useState(0);
  const [addedAlert, setAddedAlert] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
    setAddedAlert(true);
    setTimeout(() => setAddedAlert(false), 2000);
  };

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md cursor-pointer"
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#121319] border border-zinc-700/80 rounded-2xl p-6 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col cursor-default"
        >
          {/* Close & Cart Header */}
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800 shrink-0">
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-black tracking-[0.25em] text-red-500 uppercase">
                <Flame className="w-3.5 h-3.5 text-red-500" />
                <span>OFFICIAL STREET APPAREL</span>
              </div>
              <h2 className="font-heading text-3xl font-black text-white">
                STREET TEAM STORE
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded-full text-xs font-bold text-white">
                <ShoppingBag className="w-4 h-4 text-red-500" />
                <span>Bag ({cartCount})</span>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-white hover:border-red-500 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Store View: Left Featured Item / Right Product List */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-6 overflow-y-auto">
            {/* Left Product Detail */}
            <div className="md:col-span-6 space-y-4">
              <div className="relative h-64 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 flex items-center justify-center p-2">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-red-600 px-2.5 py-0.5 rounded-full text-[10px] font-black text-white uppercase tracking-wider">
                  {selectedProduct.tag}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-2xl font-black text-white">
                    {selectedProduct.name}
                  </h3>
                  <span className="font-heading text-2xl font-black text-red-500">
                    DA{selectedProduct.price}
                  </span>
                </div>

                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Size Selector */}
                <div className="mt-4">
                  <div className="text-[10px] font-black uppercase text-zinc-500 tracking-wider mb-1.5">
                    Select Size
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 py-1 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                          selectedSize === size
                            ? 'bg-red-600 border-red-500 text-white shadow'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add to Bag Button */}
                <div className="mt-5">
                  <button
                    onClick={handleAddToCart}
                    className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(225,29,72,0.5)] transition-all cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag • DA{selectedProduct.price}</span>
                  </button>

                  {addedAlert && (
                    <div className="text-center text-xs text-emerald-400 font-bold mt-2 animate-bounce">
                      ✓ Added {selectedProduct.name} ({selectedSize}) to Bag!
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Product Grid Selection */}
            <div className="md:col-span-6 space-y-2.5">
              <div className="text-xs font-black uppercase tracking-wider text-zinc-400 mb-2">
                All Drop Items ({products.length})
              </div>

              {products.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    setSelectedProduct(item);
                    setSelectedSize(item.sizes[0]);
                  }}
                  className={`p-3 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${
                    selectedProduct.id === item.id
                      ? 'bg-zinc-800/90 border-red-500'
                      : 'bg-zinc-900/50 border-zinc-800/80 hover:bg-zinc-800/50 hover:border-zinc-700'
                  }`}
                >
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-zinc-950 border border-zinc-800 shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="font-heading text-sm font-bold text-white truncate">
                      {item.name}
                    </div>
                    <div className="text-[10px] text-zinc-500 font-medium">{item.category}</div>
                    <div className="font-heading text-base font-black text-red-500">DA{item.price}</div>
                  </div>

                  <span className="text-[10px] font-black text-zinc-500 px-2 py-0.5 rounded bg-black/40 border border-zinc-800">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
