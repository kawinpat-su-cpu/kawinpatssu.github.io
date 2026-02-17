"use client";
import { useState, useEffect } from 'react';

// --- DATASET: อัปเดตชื่อไฟล์รูปภาพตามที่คุณส่งมา (image_82819b.png) ---
const menuData = [
  // == ประเภท: ข้าว (Rice) ==
  { id: 1, name: "Basil Minced Pork (กะเพราหมูสับ)", type: "rice", spicy: 5, sweet: 1, price: 2, speed: 5, veg: 0, halal: 0, image: "/กระเพราหมูสับ.jpg" },
  { id: 2, name: "Crab Fried Rice (ข้าวผัดปู)", type: "rice", spicy: 0, sweet: 2, price: 4, speed: 4, veg: 0, halal: 1, image: "/ข้าวผัดปู2.jpg" },
  { id: 3, name: "Hainanese Chicken Rice (ข้าวมันไก่)", type: "rice", spicy: 1, sweet: 1, price: 2, speed: 5, veg: 0, halal: 1, image: "/ข้าวมันไก่2.jpg" },
  { id: 4, name: "Chicken Biryani (ข้าวหมกไก่)", type: "rice", spicy: 2, sweet: 2, price: 3, speed: 4, veg: 0, halal: 1, image: "/ข้าวหมกไก่2.jpg" },
  { id: 5, name: "Premium Omelette Rice (ข้าวไข่เจียว)", type: "rice", spicy: 0, sweet: 1, price: 1, speed: 5, veg: 1, halal: 1, image: "/ข้าวไข่เจียว2.jpeg" },
  { id: 6, name: "Shrimp Paste Rice (ข้าวคลุกกะปิ)", type: "rice", spicy: 2, sweet: 3, price: 2, speed: 3, veg: 0, halal: 0, image: "/ข้าวคลุกกะปิ2.jpg" },
  { id: 7, name: "Roasted Duck Rice (ข้าวหน้าเป็ด)", type: "rice", spicy: 0, sweet: 3, price: 4, speed: 5, veg: 0, halal: 1, image: "/ข้าวหน้าเป็ด2.jpg" },
  { id: 8, name: "Japanese Curry (ข้าวแกงกะหรี่)", type: "rice", spicy: 2, sweet: 2, price: 5, speed: 3, veg: 0, halal: 0, image: "/ข้าวแกงกะหรี่2.jpg" },
  
  // == ประเภท: เส้น (Noodle) ==
  { id: 9, name: "Boat Noodles Wagyu (ก๋วยเตี๋ยวเรือ)", type: "noodle", spicy: 4, sweet: 2, price: 1, speed: 5, veg: 0, halal: 0, image: "/ก๋วยเตี๋ยวเรือ.png" },
  { id: 10, name: "Pad Thai River Prawn (ผัดไทยกุ้งสด)", type: "noodle", spicy: 2, sweet: 4, price: 3, speed: 3, veg: 0, halal: 1, image: "/ผัดไทยกุ้งสด.jpg" },
  { id: 11, name: "Spicy Seafood Spaghetti (สปาเก็ตตี้ขี้เมา)", type: "noodle", spicy: 5, sweet: 1, price: 4, speed: 2, veg: 0, halal: 1, image: "/สปาเก็ตตี้ขี้เมา.jpg" },
  { id: 12, name: "Crab Curry Noodles (ขนมจีนน้ำยาปู)", type: "noodle", spicy: 5, sweet: 2, price: 5, speed: 4, veg: 0, halal: 1, image: "/ขนมจีนน้ำยาปู.jpg" },
  { id: 13, name: "Pork Gravy Noodles (ราดหน้าหมู)", type: "noodle", spicy: 1, sweet: 2, price: 2, speed: 4, veg: 0, halal: 0, image: "/ราดหน้าหมู.jpg" },
  { id: 14, name: "Red Pork Noodles (บะหมี่เกี๊ยวแห้ง)", type: "noodle", spicy: 1, sweet: 2, price: 2, speed: 5, veg: 0, halal: 0, image: "/บะหมี่เกี๊ยวแห้ง.jpg" },
  { id: 15, name: "Yakisoba (ยากิโซบะ)", type: "noodle", spicy: 1, sweet: 3, price: 3, speed: 3, veg: 1, halal: 1, image: "/ยากิโซบะ.jpg" },

  // == ประเภท: เครื่องดื่ม (Drink) ==
  { id: 16, name: "Royal Bubble Tea (ชานมไข่มุก)", type: "drink", spicy: 0, sweet: 5, price: 3, speed: 5, veg: 1, halal: 1, image: "/milk-tea.jpg" },
  { id: 17, name: "Iced Americano (อเมริกาโน่)", type: "drink", spicy: 0, sweet: 0, price: 3, speed: 5, veg: 1, halal: 1, image: "/GoldenCoffee.jpg" },
  { id: 18, name: "Red Lime Soda (แดงโซดา)", type: "drink", spicy: 0, sweet: 5, price: 1, speed: 5, veg: 1, halal: 1, image: "/แดงโซดา.jpg" },
  { id: 19, name: "Mixed Berry Smoothie (สมูทตี้)", type: "drink", spicy: 0, sweet: 3, price: 4, speed: 2, veg: 1, halal: 1, image: "/สมูทตี้.jpg" },
  { id: 20, name: "Matcha Latte (มัทฉะลาเต้)", type: "drink", spicy: 0, sweet: 3, price: 4, speed: 4, veg: 1, halal: 1, image: "/มัทฉะลาเต้.jpg" },
  { id: 21, name: "Fresh Orange Juice (น้ำส้มคั้น)", type: "drink", spicy: 0, sweet: 4, price: 3, speed: 4, veg: 1, halal: 1, image: "/น้ำส้มคั้น.jpg" },
  { id: 22, name: "Thai Black Coffee (โอเลี้ยง)", type: "drink", spicy: 0, sweet: 4, price: 1, speed: 5, veg: 1, halal: 1, image: "/โอเลี้ยง.jpg" },

  // == ประเภท: ของหวาน (Dessert) ==
  { id: 23, name: "Mango Sticky Rice (ข้าวเหนียวมะม่วง)", type: "dessert", spicy: 0, sweet: 5, price: 4, speed: 5, veg: 1, halal: 1, image: "/ข้าวเหนียวมะม่วง.jpeg" },
  { id: 24, name: "Strawberry Bingsu (บิงซู)", type: "dessert", spicy: 0, sweet: 4, price: 5, speed: 2, veg: 1, halal: 1, image: "/บิงซู.jpg" },
  { id: 25, name: "Honey Toast (ฮันนี่โทสต์)", type: "dessert", spicy: 0, sweet: 5, price: 5, speed: 2, veg: 1, halal: 1, image: "/ฮันนี่โทสต์.jpg" },
  { id: 26, name: "Sweet Dumplings (บัวลอยไข่หวาน)", type: "dessert", spicy: 0, sweet: 5, price: 2, speed: 3, veg: 1, halal: 1, image: "/บัวลอยไข่หวาน.jpg" },
  { id: 27, name: "Grass Jelly Milk (เฉาก๊วยนมสด)", type: "dessert", spicy: 0, sweet: 3, price: 2, speed: 5, veg: 1, halal: 1, image: "/เฉาก๊วยนมสด.jpg" },
  { id: 28, name: "Coconut Ice Cream (ไอศกรีมกะทิ)", type: "dessert", spicy: 0, sweet: 4, price: 2, speed: 5, veg: 1, halal: 1, image: "/ไอศกรีมกะทิ.jpg" },
  { id: 29, name: "Roti with Egg (โรตี)", type: "dessert", spicy: 0, sweet: 4, price: 2, speed: 3, veg: 1, halal: 1, image: "/โรตี.jpeg" },
  { id: 30, name: "Chocolate Lava (เค้กช็อกโกแลต)", type: "dessert", spicy: 0, sweet: 3, price: 4, speed: 5, veg: 0, halal: 1, image: "/เค้กช็อกโกแลต.png" },
];

// ใช้รูป Placeholder สำหรับ Slider ไปก่อน (เพื่อให้ UI ดูเต็ม)
const heroImages = [
  "กระเพราหมูสับ.jpg",
  "สมูทตี้.jpg",
  "เฉาก๊วยนมสด.jpg",
  ""
];

export default function Home() {
  const [formData, setFormData] = useState({
    type: 'all', spicy: 0, sweet: 0, price: 0, speed: 0, veg: false, halal: false
  });
  const [results, setResults] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isCalculating, setIsCalculating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const calculateAI = (e) => {
    e.preventDefault();
    setIsCalculating(true);
    setResults(null);

    // จำลองการคิดของ AI (Delay เล็กน้อยให้ดูขลัง)
    setTimeout(() => {
        const uSpicy = parseInt(formData.spicy);
        const uSweet = parseInt(formData.sweet);
        const uPrice = parseInt(formData.price);
        const uSpeed = parseInt(formData.speed);
    
        let candidates = menuData.filter(item => {
          if (formData.type !== 'all' && item.type !== formData.type) return false;
          if (formData.veg && item.veg !== 1) return false;
          if (formData.halal && item.halal !== 1) return false;
          return true;
        });
    
        candidates = candidates.map(item => {
          const diffSpicy = Math.pow(item.spicy - uSpicy, 2);
          const diffSweet = Math.pow(item.sweet - uSweet, 2);
          const diffPrice = Math.pow(item.price - uPrice, 2);
          const diffSpeed = Math.pow(item.speed - uSpeed, 2);
          const distance = Math.sqrt(diffSpicy + diffSweet + diffPrice + diffSpeed);
          return { ...item, distance: distance.toFixed(2) };
        });
    
        candidates.sort((a, b) => a.distance - b.distance);
        setResults(candidates.slice(0, 5));
        setIsCalculating(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-gray-200 font-sans selection:bg-yellow-600/30 selection:text-yellow-100 overflow-x-hidden">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Lato:wght@300;400;700&display=swap');
        
        body { font-family: 'Lato', sans-serif; background-color: #050505; }
        .serif { font-family: 'Playfair Display', serif; }
        
        /* Gold Gradients */
        .text-gold {
            background: linear-gradient(to right, #bf953f, #fcf6ba, #b38728, #fbf5b7, #aa771c);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent; 
        }
        .border-gold { border-color: #b38728; }
        .bg-gold-gradient { background: linear-gradient(135deg, #d4af37 0%, #aa8c2c 100%); }
        
        /* Custom Range Slider */
        input[type=range] {
            -webkit-appearance: none; 
            background: transparent; 
        }
        input[type=range]::-webkit-slider-thumb {
            -webkit-appearance: none;
            height: 16px; width: 16px;
            border-radius: 50%;
            background: #d4af37;
            cursor: pointer;
            margin-top: -6px; 
            box-shadow: 0 0 10px rgba(212,175,55,0.5);
        }
        input[type=range]::-webkit-slider-runnable-track {
            width: 100%; height: 2px;
            background: #333;
        }

        /* Animations */
        @keyframes fadeUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        
        @keyframes shimmer {
            0% { background-position: -200% center; }
            100% { background-position: 200% center; }
        }
        .shimmer-text {
            background: linear-gradient(90deg, #bf953f, #fff, #bf953f);
            background-size: 200% auto;
            background-clip: text;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: shimmer 4s linear infinite;
        }

        /* Stagger Delays */
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        
        /* Glassmorphism */
        .glass-panel {
            background: rgba(20, 20, 20, 0.6);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.08);
        }
      `}</style>

      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-yellow-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        
        {/* Header */}
        <header className="text-center mb-20 animate-fade-up">
          <div className="inline-block mb-4 px-4 py-1 border border-yellow-500/30 rounded-full">
            <span className="text-[10px] tracking-[0.4em] text-yellow-500 uppercase">AI Gastronomy V.2</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-medium text-white tracking-tight serif">
            Chef's <span className="shimmer-text italic font-bold">Selection</span>
          </h1>
          <p className="text-gray-400 mt-6 font-light text-lg tracking-wide max-w-2xl mx-auto">
            Experience the fusion of culinary arts and artificial intelligence.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* --- LEFT: CONTROL PANEL (Glassmorphism) --- */}
          <div className="lg:col-span-4 space-y-8 animate-fade-up delay-100">
            {/* Image Slider */}
            <div className="relative h-72 w-full overflow-hidden rounded-sm shadow-2xl">
              {heroImages.map((img, index) => (
                <div key={index} className={`absolute inset-0 transition-opacity duration-[2000ms] ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
                  <img src={img} alt="Mood" className={`w-full h-full object-cover transition-transform duration-[6000ms] ${index === currentSlide ? 'scale-110' : 'scale-100'}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                </div>
              ))}
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl serif text-white italic">Culinary <span className="text-yellow-500">Art</span></h3>
              </div>
            </div>

            {/* Form */}
            <div className="glass-panel p-8 rounded-sm shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-4">
                <span className="text-2xl">⚜️</span>
                <h2 className="text-xl serif italic text-white tracking-wide">Dining Preferences</h2>
              </div>
              
              <form onSubmit={calculateAI} className="space-y-8">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-3">Course</label>
                  <select name="type" value={formData.type} onChange={handleChange} 
                    className="w-full bg-[#111] text-gray-200 border border-white/10 p-3 outline-none focus:border-yellow-600/50 transition-colors font-serif">
                    <option value="all">All Courses</option>
                    <option value="rice">Rice Dishes</option>
                    <option value="noodle">Noodle Dishes</option>
                    <option value="drink">Beverages</option>
                    <option value="dessert">Desserts</option>
                  </select>
                </div>

                <div className="space-y-6">
                  {[
                    { label: "Spiciness", name: "spicy" },
                    { label: "Sweetness", name: "sweet" },
                    { label: "Budget", name: "price" },
                    { label: "Speed", name: "speed" }
                  ].map((field) => (
                    <div key={field.name}>
                      <div className="flex justify-between text-[10px] uppercase tracking-wider mb-2">
                        <span className="text-gray-400">{field.label}</span>
                        <span className="text-yellow-500">Level {formData[field.name]}</span>
                      </div>
                      <input type="range" min="0" max="5" name={field.name} value={formData[field.name]} onChange={handleChange} />
                    </div>
                  ))}
                </div>

                <div className="flex gap-6 pt-2">
                  {['veg', 'halal'].map((item) => (
                    <label key={item} className="flex items-center gap-3 cursor-pointer group">
                        <div className={`w-4 h-4 border transition-all duration-300 flex items-center justify-center ${formData[item] ? 'bg-yellow-600 border-yellow-600' : 'border-gray-600 group-hover:border-white'}`}>
                            {formData[item] && <span className="text-[8px] text-black">✓</span>}
                        </div>
                        <input type="checkbox" name={item} checked={formData[item]} onChange={handleChange} className="hidden" />
                        <span className="text-xs text-gray-400 uppercase tracking-widest group-hover:text-white transition-colors">{item}</span>
                    </label>
                  ))}
                </div>

                <button type="submit" disabled={isCalculating}
                  className="w-full bg-white text-black font-serif font-bold text-lg py-4 tracking-[0.2em] hover:bg-yellow-500 transition-all duration-500 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group">
                  <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                    {isCalculating ? "ANALYZING..." : "DISCOVER"}
                  </span>
                  <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0"></div>
                </button>
              </form>
            </div>
          </div>

          {/* --- RIGHT: RESULTS --- */}
          <div className="lg:col-span-8 min-h-[600px]">
            {isCalculating ? (
                 <div className="h-full flex flex-col items-center justify-center animate-fade-up">
                    <div className="w-20 h-20 border-[1px] border-white/10 rounded-full flex items-center justify-center relative">
                        <div className="absolute inset-0 border-t-[1px] border-yellow-500 rounded-full animate-spin"></div>
                        <span className="text-2xl animate-pulse">🔪</span>
                    </div>
                    <p className="text-gray-500 font-serif italic mt-6 tracking-wider">Consulting the Chef...</p>
                 </div>
            ) : results ? (
              <div className="space-y-8">
                <div className="flex items-end justify-between border-b border-white/10 pb-6 mb-8 animate-fade-up">
                  <h2 className="text-4xl text-white serif italic">Recommended <span className="text-gold">Signatures</span></h2>
                  <span className="text-[10px] text-gray-500 tracking-[0.3em] uppercase">Top 5 Matches</span>
                </div>

                {results.length === 0 ? (
                  <div className="glass-panel p-16 text-center animate-fade-up">
                    <p className="text-gray-400 serif text-xl italic mb-2">"No exact matches found."</p>
                    <p className="text-gray-600 text-xs uppercase tracking-widest">Try adjusting your preference sliders.</p>
                  </div>
                ) : (
                  <div className="grid gap-8">
                    {results.map((item, index) => (
                      <div key={item.id} 
                           className={`group relative flex flex-col md:flex-row bg-[#0f0f0f] border border-white/5 hover:border-yellow-900/50 transition-all duration-700 hover:-translate-y-1
                           animate-fade-up`}
                           style={{ animationDelay: `${index * 150}ms` }}>
                        
                        {/* Image Container */}
                        <div className="w-full md:w-80 h-64 md:h-auto relative overflow-hidden shrink-0">
                           {index === 0 && (
                             <div className="absolute top-4 left-4 z-10 bg-yellow-600 text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest shadow-lg">
                               Chef's Choice
                             </div>
                           )}
                           <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                           <img src={item.image} alt={item.name} className="w-full h-full object-cover transform transition-transform duration-[1000ms] group-hover:scale-110 filter sepia-[0.3] group-hover:sepia-0" />
                        </div>

                        {/* Content */}
                        <div className="p-8 flex-1 flex flex-col justify-center relative">
                          <div className="flex justify-between items-start mb-4">
                             <div>
                               <h3 className="text-2xl md:text-3xl text-white serif mb-2 group-hover:text-yellow-500 transition-colors duration-300 leading-tight">
                                 {item.name}
                               </h3>
                               <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em]">{item.type} Course</p>
                             </div>
                             <div className="text-right">
                                <span className="block text-4xl serif italic text-gold opacity-80">{item.distance}</span>
                                <span className="text-[8px] text-gray-600 uppercase tracking-widest block mt-1">Match Score</span>
                             </div>
                          </div>
                          
                          <div className="h-[1px] w-12 bg-white/10 mb-6 group-hover:w-full group-hover:bg-yellow-900/50 transition-all duration-700"></div>

                          <div className="grid grid-cols-4 gap-4 pt-2">
                             {[
                               { label: 'Spicy', val: item.spicy, icon: '♦' },
                               { label: 'Sweet', val: item.sweet, icon: '♦' },
                               { label: 'Price', val: item.price, icon: '$' },
                             ].map((stat) => (
                               <div key={stat.label} className="flex flex-col">
                                 <span className="text-[9px] text-gray-600 uppercase tracking-wider mb-1">{stat.label}</span>
                                 <span className="font-mono text-yellow-500/80 text-sm">
                                   {stat.icon.repeat(stat.val)}<span className="text-gray-800">{stat.icon.repeat(5-stat.val)}</span>
                                 </span>
                               </div>
                             ))}
                             
                             <div className="flex flex-col justify-center items-end gap-2">
                               {item.halal === 1 && <span className="text-[9px] border border-green-900 text-green-500/70 px-2 py-0.5 uppercase">Halal</span>}
                               {item.veg === 1 && <span className="text-[9px] border border-green-900 text-green-500/70 px-2 py-0.5 uppercase">Veg</span>}
                             </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center border border-white/5 bg-[#0a0a0a] animate-fade-up delay-200">
                <div className="text-6xl mb-6 opacity-10 grayscale">🍽️</div>
                <h3 className="text-3xl serif text-white italic mb-2 tracking-wide">Awaiting Selection</h3>
                <p className="text-gray-600 font-light text-sm tracking-widest uppercase">Configure preferences to begin</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}