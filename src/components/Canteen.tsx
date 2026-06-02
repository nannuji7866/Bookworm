import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Check, 
  Clock, 
  ChevronRight, 
  Sparkles, 
  Heart, 
  Trash2, 
  Compass, 
  Activity, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

interface CanteenProps {
  darkMode: boolean;
  selectedSeat: string;
  onSelectTab: (tab: 'home' | 'seats' | 'plans' | 'gallery' | 'profile') => void;
}

interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'beverages' | 'snacks' | 'healthy' | 'desserts';
  isPopular?: boolean;
  isHealthy?: boolean;
  estimatedMinutes: number;
  image: string;
}

interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  sugarLevel?: 'none' | 'medium' | 'high';
  customisation?: string;
}

interface CafeOrder {
  id: string;
  timestamp: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  deliveryMethod: 'cabin' | 'pickup';
  cabinNumber?: string;
  status: 'Received' | 'Preparing' | 'Out for Delivery' | 'Delivered';
  estimatedTime: string;
}

const CANTEEN_MENU: MenuItem[] = [
  // Beverages
  {
    id: 'b1',
    name: 'Kadak Masala Chai',
    price: 20,
    description: 'Authentic hand-brewed tea infused with fresh ginger, cardamom, and clove to revive focus.',
    category: 'beverages',
    isPopular: true,
    estimatedMinutes: 6,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b2',
    name: 'Aroma Cappuccino',
    price: 45,
    description: 'Freshly ground robusta espresso shot with dense steam microfoam to beat late-night slumber.',
    category: 'beverages',
    isPopular: true,
    estimatedMinutes: 7,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b3',
    name: 'Antioxidant Green Tea',
    price: 25,
    description: 'Pure organic Himalayan green tea leaves delivering sharp cognitive clarity and calmness.',
    category: 'beverages',
    isHealthy: true,
    estimatedMinutes: 5,
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b4',
    name: 'Creamy Iced Café',
    price: 55,
    description: 'Chilled rich coffee whipped with classic dairies and dynamic dark chocolate sprinkles.',
    category: 'beverages',
    estimatedMinutes: 8,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80'
  },
  // Snacks
  {
    id: 's1',
    name: 'Desi Butter Maggi',
    price: 45,
    description: 'The golden student essential. Hot steaming noodles loaded with veggies and melted table butter.',
    category: 'snacks',
    isPopular: true,
    estimatedMinutes: 8,
    image: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 's2',
    name: 'Cheese Grilled Toastie',
    price: 50,
    description: 'Crispy multigrain slices packed with melted local cheddar, sweet onions, and crisp bell peppers.',
    category: 'snacks',
    estimatedMinutes: 9,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 's3',
    name: 'Baked Golden Samosa (Duo)',
    price: 30,
    description: 'Two non-greasy baked pastry pyramids filled with seasoned potatoes, green peas, and tangy chutney.',
    category: 'snacks',
    estimatedMinutes: 8,
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=400&q=80'
  },
  // Healthy Focus
  {
    id: 'h1',
    name: 'Power Sprouts Chaat',
    price: 35,
    description: 'High-protein sprouted mung beans, chickpeas, fresh coriander, lime juice, and rock salt sprinkles.',
    category: 'healthy',
    isHealthy: true,
    estimatedMinutes: 5,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'h2',
    name: 'Almonds & Walnut Boost',
    price: 40,
    description: 'Handful of unsalted Californian almonds, premium Chilean walnut halves, and black raisins.',
    category: 'healthy',
    isHealthy: true,
    estimatedMinutes: 3,
    image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'h3',
    name: 'Hydrating Fruit Medley',
    price: 45,
    description: 'Diced crisp Himachal apples, sweet bananas, and refreshing seasonal orange bulbs for persistent energy.',
    category: 'healthy',
    isHealthy: true,
    estimatedMinutes: 6,
    image: 'https://images.unsplash.com/photo-1519996521430-02b798c1d881?auto=format&fit=crop&w=400&q=80'
  },
  // Desserts
  {
    id: 'd1',
    name: 'Dark Chocolate Bite (75%)',
    price: 25,
    description: 'Anti-cortisol cacao treat containing low sugar to naturally lower stress and pump memory metrics.',
    category: 'desserts',
    isHealthy: true,
    estimatedMinutes: 2,
    image: 'https://images.unsplash.com/photo-1548907040-4d42b52115ca?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'd2',
    name: 'Creamy Chocolate Muffin',
    price: 40,
    description: 'Fluffy whole-wheat cocoa sponge muffin top with rich melted chocolate chips center.',
    category: 'desserts',
    estimatedMinutes: 6,
    image: 'https://images.unsplash.com/photo-1587960786411-9a7216f56476?auto=format&fit=crop&w=400&q=80'
  }
];

export default function Canteen({ darkMode, selectedSeat, onSelectTab }: CanteenProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'beverages' | 'snacks' | 'healthy' | 'desserts'>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [deliveryMethod, setDeliveryMethod] = useState<'cabin' | 'pickup'>('cabin');
  const [cabinInput, setCabinInput] = useState<string>(selectedSeat || '');
  const [orderComments, setOrderComments] = useState<string>('');
  
  // Orders State (persisted and simulated)
  const [orders, setOrders] = useState<CafeOrder[]>(() => {
    const saved = localStorage.getItem('bw_cafe_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [checkoutStep, setCheckoutStep] = useState<'browse' | 'confirming' | 'ordered'>('browse');
  const [currentOrderedItem, setCurrentOrderedItem] = useState<CafeOrder | null>(null);

  // Sync state with selected seat when global seat choice shifts
  useEffect(() => {
    if (selectedSeat) {
      setCabinInput(selectedSeat);
    }
  }, [selectedSeat]);

  // Persist order history
  useEffect(() => {
    localStorage.setItem('bw_cafe_orders', JSON.stringify(orders));
  }, [orders]);

  // Handle addition and subtraction logic for cart items
  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(ci => ci.menuItem.id === item.id);
      if (existing) {
        return prev.map(ci => ci.menuItem.id === item.id 
          ? { ...ci, quantity: ci.quantity + 1 }
          : ci
        );
      }
      return [...prev, { menuItem: item, quantity: 1, sugarLevel: item.category === 'beverages' ? 'medium' : undefined }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const existing = prev.find(ci => ci.menuItem.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(ci => ci.menuItem.id === itemId
          ? { ...ci, quantity: ci.quantity - 1 }
          : ci
        );
      }
      return prev.filter(ci => ci.menuItem.id !== itemId);
    });
  };

  // Modify sugar level for beverage items
  const handleSugarChange = (itemId: string, sugarLevel: 'none' | 'medium' | 'high') => {
    setCart(prev => prev.map(ci => ci.menuItem.id === itemId
      ? { ...ci, sugarLevel }
      : ci
    ));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.menuItem.price * item.quantity), 0);
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    if (deliveryMethod === 'cabin' && !cabinInput.trim()) {
      alert('Please enter or select a Cabin Number for desk delivery.');
      return;
    }

    const newOrder: CafeOrder = {
      id: 'BW-CAF-' + Math.floor(1000 + Math.random() * 9000),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      items: cart.map(ci => ({
        name: ci.menuItem.name + (ci.sugarLevel ? ` (${ci.sugarLevel} sugar)` : ''),
        quantity: ci.quantity,
        price: ci.menuItem.price
      })),
      total: getCartTotal(),
      deliveryMethod,
      cabinNumber: deliveryMethod === 'cabin' ? cabinInput.toUpperCase() : undefined,
      status: 'Received',
      estimatedTime: Math.max(...cart.map(ci => ci.menuItem.estimatedMinutes)) + ' mins'
    };

    setOrders(prev => [newOrder, ...prev]);
    setCurrentOrderedItem(newOrder);
    setCheckoutStep('ordered');
    setCart([]);
    setOrderComments('');
  };

  // Simulate order status update for fun engagement!
  useEffect(() => {
    if (orders.length === 0) return;
    
    const interval = setInterval(() => {
      setOrders(prevOrders => {
        let morphed = false;
        const nextOrders = prevOrders.map(ord => {
          if (ord.status === 'Received') {
            morphed = true;
            return { ...ord, status: 'Preparing' as const };
          }
          if (ord.status === 'Preparing') {
            morphed = true;
            return { 
              ...ord, 
              status: ord.deliveryMethod === 'cabin' ? 'Out for Delivery' as const : 'Delivered' as const 
            };
          }
          if (ord.status === 'Out for Delivery') {
            morphed = true;
            return { ...ord, status: 'Delivered' as const };
          }
          return ord;
        });
        
        if (morphed) {
          localStorage.setItem('bw_cafe_orders', JSON.stringify(nextOrders));
          // Update currently visual progress order if applicable
          if (currentOrderedItem) {
            const freshRef = nextOrders.find(no => no.id === currentOrderedItem.id);
            if (freshRef) {
              setCurrentOrderedItem(freshRef);
            }
          }
        }
        return nextOrders;
      });
    }, 15000); // Shift state every 15 seconds for simulation speed

    return () => clearInterval(interval);
  }, [orders, currentOrderedItem]);

  const filteredItems = CANTEEN_MENU.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  return (
    <div id="canteen-screen" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
      
      {/* Decorative Blur Backgrounds */}
      <div className={`absolute top-10 right-10 w-[250px] h-[250px] rounded-full filter blur-[80px] pointer-events-none -z-10 ${
        darkMode ? 'bg-[#0A5D78]/10' : 'bg-[#2F9FC4]/10'
      }`} />
      
      {/* Section Indicator */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className={`inline-flex items-center space-x-1.5 text-xs font-mono font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${
          darkMode 
            ? 'bg-[#137A9C]/15 text-[#2F9FC4]' 
            : 'bg-[#0A5D78]/10 text-[#0A5D78]'
        }`}>
          <Coffee size={13} className="animate-bounce" />
          <span>LIBRARY REFRESHMENTS</span>
        </span>
        <h1 className={`font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight mt-3 mb-2 ${
          darkMode ? 'text-white' : 'text-neutral-900'
        }`}>
          BookWorm Smart Café
        </h1>
        <p className={`text-xs sm:text-sm mt-3 max-w-md mx-auto leading-relaxed ${
          darkMode ? 'text-neutral-400' : 'text-neutral-600'
        }`}>
          Recharge your focus with hot hand-brewed tea, refreshing coffee, and healthy organic snacks delivered straight to your personal cabin carrel.
        </p>
      </div>

      {checkoutStep === 'ordered' && currentOrderedItem ? (
        /* SUCCESS ORDER SCREEN VIEW */
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`max-w-xl mx-auto p-6 sm:p-8 rounded-3xl border text-center shadow-xl ${
            darkMode 
              ? 'bg-[#0E2831] border-[#137A9C]/20 text-white' 
              : 'bg-white border-neutral-200 text-neutral-800'
          }`}
          id="order-success-card"
        >
          <div className="w-16 h-16 bg-[#2F9FC4]/20 text-[#2F9FC4] rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={36} className="animate-pulse" />
          </div>
          
          <h2 className="font-display font-bold text-2xl tracking-tight mb-2">
            Order Placed Successfully!
          </h2>
          <p className="text-xs text-neutral-400 font-mono mb-6">
            Track Receipt ID: {currentOrderedItem.id}
          </p>

          <div className={`p-4 rounded-2xl text-left text-xs mb-6 border ${
            darkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-neutral-50 border-neutral-200'
          }`}>
            <h3 className="font-bold text-sm mb-3 border-b pb-2 border-dashed border-neutral-700/30 flex justify-between items-center">
              <span>Order Breakdown</span>
              <span className={`text-[10px] uppercase px-2 py-0.5 rounded-full font-mono ${
                currentOrderedItem.status === 'Received' ? 'bg-[#2F9FC4]/20 text-[#2F9FC4]' :
                currentOrderedItem.status === 'Preparing' ? 'bg-amber-400/20 text-amber-300' :
                currentOrderedItem.status === 'Out for Delivery' ? 'bg-purple-400/20 text-purple-300' :
                'bg-green-400/20 text-green-300'
              }`}>
                ● {currentOrderedItem.status}
              </span>
            </h3>
            
            <div className="space-y-2 mb-4">
              {currentOrderedItem.items.map((it, idx) => (
                <div key={idx} className="flex justify-between font-mono">
                  <span>{it.quantity}x {it.name}</span>
                  <span className="font-bold">₹{it.price * it.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-dashed border-neutral-700/30 pt-3 flex justify-between font-mono font-bold text-sm">
              <span>Grand Total Paid</span>
              <span className="text-[#2F9FC4]">₹{currentOrderedItem.total}</span>
            </div>

            <div className="mt-4 pt-3 border-t border-neutral-700/20 flex items-center justify-between font-sans text-neutral-400 text-[11px]">
              <span className="flex items-center space-x-1">
                <Clock size={11} />
                <span>Est. Time: {currentOrderedItem.estimatedTime}</span>
              </span>
              <span>
                Method: {currentOrderedItem.deliveryMethod === 'cabin' ? `Cabin delivery to [${currentOrderedItem.cabinNumber}]` : 'Takeaway Counter'}
              </span>
            </div>
          </div>

          {/* Progress stepper tracker inside ticket */}
          <div className="mb-8 px-2">
            <h4 id="stepper-title" className="text-left text-xs font-mono text-neutral-400 mb-3">Live Delivery Status:</h4>
            <div className="flex items-center justify-between text-left relative">
              <div className="absolute top-4 left-1 right-1 h-0.5 bg-neutral-700 z-0"></div>
              {[
                { label: 'Received', key: 'Received' },
                { label: 'Pantry Cook', key: 'Preparing' },
                { label: currentOrderedItem.deliveryMethod === 'cabin' ? 'Dispatch' : 'Ready', key: 'Out for Delivery' },
                { label: 'Done', key: 'Delivered' }
              ].map((step, sIdx) => {
                const statuses = ['Received', 'Preparing', 'Out for Delivery', 'Delivered'];
                const curIdx = statuses.indexOf(currentOrderedItem.status);
                const stepIdx = statuses.indexOf(step.key);
                const isActive = stepIdx <= curIdx;
                
                return (
                  <div key={sIdx} className="flex flex-col items-center relative z-10">
                    <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center text-xs font-mono transition-all duration-500 font-bold ${
                      isActive 
                        ? 'bg-[#2F9FC4] text-[#0E2831] scale-110 shadow-[0_0_12px_rgba(47,159,196,0.4)]' 
                        : 'bg-neutral-800 text-neutral-500'
                    }`}>
                      {stepIdx < curIdx ? <Check size={14} strokeWidth={3} /> : sIdx + 1}
                    </div>
                    <span className={`text-[9px] font-medium tracking-tight mt-1.5 ${
                      isActive ? 'text-white' : 'text-neutral-500'
                    }`}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => setCheckoutStep('browse')}
              className={`px-5 py-2.5 rounded-xl font-display text-xs font-bold tracking-wide transition-all ${
                darkMode ? 'bg-[#137A9C]/20 hover:bg-[#137A9C]/35 text-white' : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-800'
              }`}
              id="back-to-cafe"
            >
              Order Something Else
            </button>
            <button
              onClick={() => onSelectTab('home')}
              className="px-5 py-2.5 rounded-xl font-display text-xs font-bold tracking-wide text-[#0E2831] bg-[#2F9FC4] hover:bg-[#258EB1] transition-all shadow-md shadow-[#2F9FC4]/25"
              id="back-to-home"
            >
              Back to Study Desk
            </button>
          </div>
        </motion.div>
      ) : (
        /* CAFE BROWSE & CART SYSTEM */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT CONTAINER: MENUS */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Category selection scroll bar */}
            <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none snap-x" id="cafe-categories">
              {[
                { id: 'all', label: 'Full Menu', icon: Compass },
                { id: 'beverages', label: 'Beverages (Tea/Café)', icon: Coffee },
                { id: 'snacks', label: 'Quick Bites', icon: Activity },
                { id: 'healthy', label: 'Healthy Brain Food', icon: Heart },
                { id: 'desserts', label: 'Desserts & Sweets', icon: Sparkles }
              ].map((category) => {
                const CatIcon = category.icon;
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id as any)}
                    className={`flex items-center space-x-1 px-3.5 py-2 rounded-full text-xs font-display font-semibold select-none whitespace-nowrap cursor-pointer transition-all snap-start ${
                      isSelected 
                        ? 'bg-[#0A5D78] text-white shadow-md font-bold' 
                        : darkMode 
                          ? 'bg-neutral-900/60 text-neutral-400 border border-neutral-800/80 hover:text-white hover:bg-neutral-850'
                          : 'bg-white text-neutral-600 border border-neutral-200/80 hover:text-[#0A5D78] hover:bg-neutral-50'
                    }`}
                  >
                    <CatIcon size={13} strokeWidth={isSelected ? 2.5 : 2} />
                    <span>{category.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Menu List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="cafe-menu-grid">
              {filteredItems.map((item) => {
                const quantityInCart = cart.find(ci => ci.menuItem.id === item.id)?.quantity || 0;
                return (
                  <motion.div
                    layout
                    key={item.id}
                    className={`flex flex-col sm:flex-row rounded-2xl border overflow-hidden p-3 transition-all duration-300 ${
                      darkMode 
                        ? 'bg-[#0E2831]/80 hover:bg-[#11323D] border-[#137A9C]/15 hover:border-[#2F9FC4]/30' 
                        : 'bg-white hover:bg-neutral-50 border-neutral-200/80 hover:shadow-md shadow-neutral-100/50'
                    }`}
                    id={`menu-item-${item.id}`}
                  >
                    {/* Item Image with badges */}
                    <div className="relative w-full sm:w-24 h-28 sm:h-24 rounded-lg overflow-hidden bg-neutral-800 flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                      />
                      {item.isPopular && (
                        <span className="absolute top-1 left-1 text-[8px] font-mono font-bold bg-[#2F9FC4] text-neutral-950 px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                          Best Seller
                        </span>
                      )}
                      {item.isHealthy && (
                        <span className="absolute bottom-1 left-1 text-[8px] font-mono font-bold bg-emerald-500 text-white px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                          Mind Fit
                        </span>
                      )}
                    </div>

                    {/* Meta Details container */}
                    <div className="flex-1 mt-2.5 sm:mt-0 sm:ml-3 flex flex-col justify-between text-left min-w-0">
                      <div>
                        <div className="flex items-center justify-between gap-1.5">
                          <h3 className={`font-sans font-extrabold text-[13px] sm:text-[14px] truncate ${
                            darkMode ? 'text-white' : 'text-neutral-900'
                          }`}>
                            {item.name}
                          </h3>
                          <span className="text-xs font-mono font-black text-[#2F9FC4] shrink-0">
                            ₹{item.price}
                          </span>
                        </div>
                        <p className={`text-[10.5px] mt-1 leading-normal line-clamp-2 ${
                          darkMode ? 'text-neutral-400' : 'text-neutral-500'
                        }`}>
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3 pt-2 sm:pt-0 border-t sm:border-0 border-dashed border-neutral-850">
                        <span className="text-[9px] font-mono text-neutral-400 flex items-center space-x-1">
                          <Clock size={11} className="shrink-0" />
                          <span>~{item.estimatedMinutes} mins</span>
                        </span>

                        {quantityInCart > 0 ? (
                          <div className="flex items-center space-x-2.5 bg-[#2F9FC4]/20 border border-[#2F9FC4]/45 px-1.5 py-0.5 rounded-lg">
                            <button
                              onClick={() => removeFromCart(item.id)}
                              aria-label="Reduce units"
                              className="w-6 h-6 flex items-center justify-center rounded bg-[#2F9FC4] text-neutral-900 hover:scale-105 active:scale-90 transition-transform"
                            >
                              <Minus size={11} strokeWidth={3} />
                            </button>
                            <span className="text-xs font-mono font-extrabold text-white min-w-[14px] text-center">
                              {quantityInCart}
                            </span>
                            <button
                              onClick={() => addToCart(item)}
                              aria-label="Add units"
                              className="w-6 h-6 flex items-center justify-center rounded bg-[#2F9FC4] text-neutral-900 hover:scale-105 active:scale-90 transition-transform"
                            >
                              <Plus size={11} strokeWidth={3} />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => addToCart(item)}
                            className={`flex items-center space-x-1.5 text-[10px] font-display font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg transition-transform active:scale-[0.98] ${
                              darkMode 
                                ? 'bg-[#137A9C]/25 text-[#2F9FC4] border border-[#2F9FC4]/30 hover:bg-[#137A9C]/40' 
                                : 'bg-[#0A5D78]/10 text-[#0A5D78] hover:bg-[#0A5D78]/15'
                            }`}
                          >
                            <Plus size={11} strokeWidth={2.5} />
                            <span>Add</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Direct Cabin Delivery Promise Info Block */}
            <div className={`p-4 rounded-2xl flex items-start space-x-3 border ${
              darkMode ? 'bg-[#0E2831]/40 border-[#137A9C]/10 text-neutral-400' : 'bg-neutral-50 border-neutral-200 text-neutral-600'
            }`} id="pantry-promise-alert">
              <Sparkles size={18} className="text-sun-gold shrink-0 mt-0.5" />
              <div className="text-left text-xs leading-relaxed">
                <span className="font-bold text-white block mb-0.5">Focus-First Study Guarantee</span>
                Our librarian delivers hot beverages and snacks in special silence bags right to your cabin. Orders are completed quietly with no loud kitchen buzz inside study rooms.
              </div>
            </div>
          </div>

          {/* RIGHT CONTAINER: SHOPPING CART & SETTING DELIVERIES */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* CART FORM BOX */}
            <div className={`p-5 rounded-2xl border text-left shadow-md ${
              darkMode ? 'bg-[#0E2831] border-[#137A9C]/15 text-white' : 'bg-white border-neutral-200 text-neutral-800'
            }`} id="cafe-checkout-pane">
              <h2 className="font-display font-black text-base uppercase tracking-wider mb-4 border-b border-dashed border-neutral-800/30 pb-2.5 flex items-center justify-between">
                <span>Pantry Cart</span>
                <span className="text-[10px] font-mono font-medium px-2 py-0.5 bg-neutral-800 rounded-full flex items-center space-x-1 text-[#2F9FC4]">
                  <ShoppingBag size={11} />
                  <span>{cart.reduce((s, c) => s + c.quantity, 0)} Items</span>
                </span>
              </h2>

              {cart.length === 0 ? (
                <div className="py-12 text-center text-neutral-500 space-y-3">
                  <ShoppingBag size={36} className="mx-auto stroke-current opacity-40 text-neutral-600" />
                  <p className="text-xs">Your basket is currently empty.</p>
                  <p className="text-[10px] max-w-[200px] mx-auto text-neutral-400 leading-normal">
                    Pick brain booster tea, robusta espressos, or light energy bars above to load focus stamina.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Cart Items List */}
                  <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                    {cart.map((ci) => (
                      <div key={ci.menuItem.id} className="text-xs flex flex-col space-y-1.5 border-b border-neutral-800/20 pb-3" id={`cart-row-${ci.menuItem.id}`}>
                        <div className="flex justify-between items-start gap-2">
                          <span className="font-bold">{ci.quantity}x {ci.menuItem.name}</span>
                          <span className="font-mono font-bold font-black shrink-0 text-[#2F9FC4]">₹{ci.menuItem.price * ci.quantity}</span>
                        </div>
                        
                        {/* Customisation Controls on select beverage categories */}
                        {ci.menuItem.category === 'beverages' && (
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-[9px] text-neutral-400">Sugar Custom:</span>
                            <div className="flex gap-1">
                              {(['none', 'medium', 'high'] as const).map((lvl) => (
                                <button
                                  key={lvl}
                                  onClick={() => handleSugarChange(ci.menuItem.id, lvl)}
                                  className={`text-[8.5px] px-1.5 py-0.5 rounded cursor-pointer capitalize ${
                                    ci.sugarLevel === lvl 
                                      ? 'bg-[#2F9FC4] text-neutral-900 font-bold' 
                                      : 'bg-neutral-850 text-neutral-400 hover:text-white'
                                  }`}
                                >
                                  {lvl}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Delivery Configuration */}
                  <div className="space-y-3.5 pt-2 border-t border-dashed border-neutral-850">
                    <h3 className="font-mono text-[10.5px] font-bold text-neutral-400 uppercase tracking-widest">
                      DELIVERY ADDRESS METHOD
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <button
                        onClick={() => setDeliveryMethod('cabin')}
                        className={`py-2 px-3 rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-all ${
                          deliveryMethod === 'cabin'
                            ? 'bg-[#2F9FC4]/15 border-[#2F9FC4] text-white font-bold'
                            : 'bg-neutral-900/40 border-neutral-800 text-neutral-400 hover:bg-neutral-800/30'
                        }`}
                      >
                        <span className="text-[11px] mb-0.5">Drop at Cabin</span>
                        <span className="text-[9px] font-normal text-neutral-400">Silence bag delivery</span>
                      </button>

                      <button
                        onClick={() => setDeliveryMethod('pickup')}
                        className={`py-2 px-3 rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-all ${
                          deliveryMethod === 'pickup'
                            ? 'bg-[#2F9FC4]/15 border-[#2F9FC4] text-white font-bold'
                            : 'bg-neutral-900/40 border-neutral-800 text-neutral-400 hover:bg-neutral-800/30'
                        }`}
                      >
                        <span className="text-[11px] mb-0.5">Self-Pickup</span>
                        <span className="text-[9px] font-normal text-neutral-400">Collect at pantry</span>
                      </button>
                    </div>

                    {deliveryMethod === 'cabin' && (
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-neutral-400 font-medium">Deliver directly to Cabin Desk #:</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. A4, B11"
                            value={cabinInput}
                            onChange={(e) => setCabinInput(e.target.value)}
                            className={`flex-1 px-3 py-1.5 rounded-lg border text-xs focus:ring-1 focus:ring-[#2F9FC4] focus:outline-none ${
                              darkMode 
                                ? 'bg-neutral-900 border-neutral-800 text-white placeholder-neutral-600' 
                                : 'bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400'
                            }`}
                          />
                          {!selectedSeat && (
                            <button
                              onClick={() => onSelectTab('seats')}
                              className="px-2.5 bg-neutral-800 hover:bg-neutral-750 text-[#2F9FC4] text-[10px] font-medium rounded-lg shrink-0 flex items-center justify-center border border-neutral-800/80"
                              title="Pick from Seat Map"
                            >
                              Browse SeatMap
                            </button>
                          )}
                        </div>
                        {selectedSeat && (
                          <p className="text-[9.5px] text-[#2F9FC4]/90 flex items-center space-x-1 mt-1">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#2F9FC4] animate-ping"></span>
                            <span>Mapped to reserved active desk: <strong>Cabin {selectedSeat}</strong></span>
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Special Note */}
                  <div className="space-y-1 mt-2">
                    <label className="text-[10px] text-neutral-400 font-medium">Any special pantry request? (sugar-free, hot water):</label>
                    <textarea
                      placeholder="Add custom preparation instructions..."
                      rows={2}
                      value={orderComments}
                      onChange={(e) => setOrderComments(e.target.value)}
                      className={`w-full px-3 py-1.5 rounded-lg border text-xs leading-normal resize-none focus:ring-1 focus:ring-[#2F9FC4] focus:outline-none ${
                        darkMode 
                          ? 'bg-neutral-900 border-neutral-800 text-white placeholder-neutral-600' 
                          : 'bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-450'
                      }`}
                    />
                  </div>

                  {/* Billing Details list */}
                  <div className="border-t border-dashed border-neutral-850 pt-3 space-y-1.5 text-xs font-mono">
                    <div className="flex justify-between text-neutral-450">
                      <span>Items Subtotal</span>
                      <span>₹{getCartTotal()}</span>
                    </div>
                    <div className="flex justify-between text-neutral-450">
                      <span>Study Room Delivery</span>
                      <span className="text-emerald-500 font-bold uppercase text-[9px]">₹0 Free</span>
                    </div>
                    <div className="flex justify-between text-white font-bold border-t border-neutral-850 pt-2 text-sm leading-none mt-1">
                      <span>Payment Total</span>
                      <span className="text-[#2F9FC4]">₹{getCartTotal()}</span>
                    </div>
                  </div>

                  {/* Order Button */}
                  <button
                    onClick={handlePlaceOrder}
                    className="w-full mt-3 py-2.5 rounded-xl font-display font-extrabold text-xs tracking-wider text-[#0E2831] bg-[#2F9FC4] hover:bg-[#258EB1] transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md shadow-[#2F9FC4]/15 flex items-center justify-center space-x-1.5 cursor-pointer"
                    id="place-simulated-order"
                  >
                    <ShoppingBag size={13} />
                    <span>PLACE ORDER (FREE IN-APP TRIAL)</span>
                  </button>
                </div>
              )}
            </div>

            {/* ORDER HISTORY BOX */}
            {orders.length > 0 && (
              <div className={`p-5 rounded-2xl border text-left ${
                darkMode ? 'bg-[#0E2831]/80 border-[#137A9C]/10 text-white' : 'bg-white border-neutral-200 text-neutral-800'
              }`} id="cafe-history-pane">
                <h3 className="font-display font-black text-xs uppercase tracking-wider mb-3 pb-2 border-b border-dashed border-neutral-800/30 flex justify-between items-center text-neutral-400">
                  <span>Order Desk History</span>
                  <button 
                    onClick={() => {
                      setOrders([]);
                      localStorage.removeItem('bw_cafe_orders');
                    }}
                    className="text-[10px] text-red-400 hover:text-red-300 flex items-center space-x-1 font-mono hover:underline cursor-pointer"
                    title="Clear order cache log"
                  >
                    <Trash2 size={11} />
                    <span>Clear logs</span>
                  </button>
                </h3>
                
                <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                  {orders.map((ord) => (
                    <div 
                      key={ord.id} 
                      className={`p-3 rounded-xl border text-[11px] leading-relaxed relative ${
                        ord.status === 'Delivered' 
                          ? 'bg-neutral-900/30 border-neutral-850 text-neutral-400' 
                          : 'bg-[#2F9FC4]/5 border-[#2F9FC4]/20 text-neutral-200'
                      }`}
                    >
                      <div className="flex justify-between font-mono font-bold mb-1">
                        <span className="text-[#2F9FC4]">{ord.id}</span>
                        <span>{ord.timestamp}</span>
                      </div>
                      
                      <div className="text-[10.5px] space-y-0.5 text-neutral-400 font-medium font-sans">
                        {ord.items.map((it, i) => (
                          <div key={i}>• {it.quantity}x {it.name}</div>
                        ))}
                      </div>

                      <div className="mt-2 pt-2 border-t border-neutral-850/30 flex items-center justify-between font-mono text-[9px]">
                        <div>Total paid: <strong className="text-white">₹{ord.total}</strong></div>
                        <div className={`font-bold uppercase px-2 py-0.5 rounded-full ${
                          ord.status === 'Received' ? 'bg-[#2F9FC4]/20 text-[#2F9FC4]' :
                          ord.status === 'Preparing' ? 'bg-amber-400/20 text-text-amber-300 text-amber-300' :
                          ord.status === 'Out for Delivery' ? 'bg-purple-400/20 text-purple-300' :
                          'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          {ord.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
