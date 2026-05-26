import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gauge, Milestone, Battery, Zap, Eye, Shield, Music, Sparkles, Navigation } from 'lucide-react';

const omodaColors = [
  { id: 'grey', name: 'Xám Vũ Trụ', hex: '#58595b', image: '/assets/omoda_c5_grey.png' },
  { id: 'blue', name: 'Xanh Đại Dương', hex: '#005b82', image: '/assets/omoda_c5_blue.png' },
  { id: 'black', name: 'Đen Huyền Bí', hex: '#111111', image: '/assets/omoda_c5_black.png' },
];

const jaecooColors = [
  { id: 'emerald', name: 'Xanh Lục Bảo', hex: '#004b32', image: '/assets/jaecoo7_emerald.png' },
  { id: 'bronze', name: 'Đồng Kim Loại', hex: '#876947', image: '/assets/jaecoo7_bronze.png' },
];

export default function VehicleDetails({ activeBrand, setActivePage }) {
  const isOmoda = activeBrand === 'omoda';
  
  // Set up available colors based on brand
  const colors = isOmoda ? omodaColors : jaecooColors;
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [hoverColorName, setHoverColorName] = useState(null);

  // Sync state if activeBrand changes
  useEffect(() => {
    setSelectedColor(colors[0]);
  }, [activeBrand]);

  const carName = isOmoda ? 'OMODA C5 EV' : 'JAECOO 7';
  const carPrice = isOmoda ? '920.000.000 VNĐ' : '880.000.000 VNĐ';

  const brandBg = isOmoda ? 'bg-[#080808]' : 'bg-[#0b0e0d]';
  const textTheme = isOmoda ? 'text-omoda-cyan' : 'text-jaecoo-bronze';
  const borderHighlight = isOmoda ? 'border-omoda-cyan/30' : 'border-jaecoo-emerald/30';
  const activeDotBg = isOmoda ? 'bg-omoda-cyan' : 'bg-jaecoo-emerald';
  const ctaGradient = isOmoda 
    ? 'bg-gradient-to-r from-omoda-cyan to-omoda-purple hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] text-black' 
    : 'bg-gradient-to-r from-jaecoo-bronze to-jaecoo-emerald hover:shadow-[0_0_20px_rgba(0,128,96,0.3)] text-white';

  // Specific vehicle parameters
  const specs = isOmoda 
    ? [
        { icon: Gauge, label: 'Tăng Tốc (0-100 km/h)', value: '7.8 giây' },
        { icon: Milestone, label: 'Quãng Đường (WLTP)', value: '430 km' },
        { icon: Battery, label: 'Dung Lượng Pin', value: '61 kWh' },
        { icon: Zap, label: 'Tốc Độ Tối Đa', value: '170 km/h' }
      ]
    : [
        { icon: Gauge, label: 'Động Cơ Tăng Áp', value: '1.6T AWD' },
        { icon: Milestone, label: 'Hệ Dẫn Động ARDIS', value: '7 Chế Độ Lái' },
        { icon: Battery, label: 'Mô-men Xoắn', value: '290 Nm' },
        { icon: Zap, label: 'Hộp Số Nhạy Bén', value: '7DCT Thể Thao' }
      ];

  const scrollytelling = [
    {
      id: 'adas',
      icon: Eye,
      title: 'Hệ Thống Trợ Lái Thông Minh ADAS',
      desc: 'Trải nghiệm sự yên tâm tuyệt đối với 18 tính năng hỗ trợ lái xe tự động cấp độ 2.5 (ADAS) bao gồm: Kiểm soát hành trình thích ứng toàn dải tốc độ (ACC), Hệ thống giữ làn đường khẩn cấp (ELK), Phanh khẩn cấp tự động (AEB) và Cảnh báo điểm mù nhạy cảm.',
      image: '/assets/interior_luxury.png', // Interior screen details
      tag: 'FUTURE SECURITY'
    },
    {
      id: 'interior',
      icon: Music,
      title: 'Không Gian Khoang Lái Đẳng Cấp & Đèn Ambient Light',
      desc: 'Thiết kế tối giản sang trọng bọc da Napa mềm mại. Tận hưởng rạp hát di động với hệ thống âm thanh vòm Sony 8 loa cao cấp kết hợp dải đèn Ambient Light 64 màu thay đổi linh hoạt theo giai điệu nhạc và chế độ lái, tạo bầu không khí sống động khó quên.',
      image: '/assets/interior_luxury.png',
      tag: 'PREMIUM COMFORT'
    },
    {
      id: 'safety',
      icon: Shield,
      title: 'An Toàn 5 Sao Vượt Trội Toàn Cầu',
      desc: 'Khung gầm được chế tạo bằng thép cường lực kép thế hệ mới chiếm tới 80% cấu trúc, kết hợp với 6 túi khí an toàn thông minh xung quanh xe. Được chứng nhận an toàn đạt chuẩn Euro NCAP và ANCAP 5 sao cao nhất thế giới, sẵn sàng che chở gia đình bạn trên mọi hành trình.',
      image: '/assets/jaecoo7_bronze.png',
      tag: '5-STAR ARCHITECTURE'
    }
  ];

  return (
    <div className={`transition-all duration-700 ${brandBg} text-white min-h-screen pb-20`}>
      
      {/* 1. STICKY SUB-NAVIGATION */}
      <nav className={`sticky top-[80px] z-40 w-full backdrop-blur-md border-b border-white/5 py-4 transition-all duration-500 ${
        isOmoda ? 'bg-black/80 shadow-[0_4px_20px_rgba(0,0,0,0.4)]' : 'bg-[#0c0f0e]/95 shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:space-x-4">
            <h2 className="text-xl sm:text-2xl font-black font-outfit tracking-wider uppercase">
              {carName}
            </h2>
            <div className="flex items-center space-x-1.5 mt-0.5 sm:mt-0">
              <span className="text-xs text-gray-400 uppercase tracking-widest">Giá từ:</span>
              <span className={`text-sm sm:text-base font-extrabold font-outfit ${textTheme}`}>
                {carPrice}
              </span>
            </div>
          </div>
          
          <button
            onClick={() => setActivePage('testdrive')}
            className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-0.5 shadow-md ${ctaGradient}`}
          >
            Đặt Cọc Ngay
          </button>
        </div>
      </nav>

      {/* 2. VEHICLE VISUALIZER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        
        {/* visualizer Header */}
        <div className="mb-6">
          <span className={`text-xs uppercase tracking-[0.3em] font-extrabold ${textTheme} mb-2 block`}>
            3D Color Visualizer
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight font-outfit uppercase">
            BỘ CHỌN MÀU SẮC TRỰC QUAN
          </h1>
          <p className="text-gray-400 text-sm max-w-xl mx-auto mt-3 font-light">
            Trải nghiệm các phối màu độc quyền được chế tác tỉ mỉ dành riêng cho mẫu xe {carName}. Chạm để thay đổi ngay lập tức.
          </p>
        </div>

        {/* Large Image Visualizer Box with Crossfade */}
        <div className="relative w-full max-w-5xl mx-auto h-[40vh] sm:h-[50vh] md:h-[60vh] bg-black/30 border border-white/5 rounded-3xl overflow-hidden flex items-center justify-center p-6 shadow-2xl mb-10">
          
          {/* Subtle Cyberpunk/Luxury Glowing Radial Background behind car */}
          <div className={`absolute inset-0 z-0 opacity-20 pointer-events-none transition-all duration-700 ${
            isOmoda 
              ? 'bg-[radial-gradient(circle_at_center,rgba(0,242,254,0.3)_0%,transparent_70%)]' 
              : 'bg-[radial-gradient(circle_at_center,rgba(191,163,122,0.25)_0%,transparent_70%)]'
          }`} />

          <AnimatePresence mode="wait">
            <motion.img
              key={selectedColor.id}
              src={selectedColor.image}
              alt={`${carName} - ${selectedColor.name}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="max-h-full max-w-full object-contain relative z-10"
            />
          </AnimatePresence>

          {/* Color Display Label on top right */}
          <div className="absolute top-6 right-6 z-20 backdrop-blur-md bg-black/40 border border-white/10 px-4 py-2 rounded-xl">
            <span className="text-xs text-gray-400 block tracking-widest uppercase mb-0.5">Màu đã chọn</span>
            <span className="text-sm font-bold uppercase font-outfit tracking-wider text-white">
              {selectedColor.name}
            </span>
          </div>

        </div>

        {/* Interactive Circular Color Selectors */}
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="flex items-center justify-center space-x-6 bg-white/5 p-4 rounded-full border border-white/5 shadow-inner">
            {colors.map((color) => {
              const isSelected = selectedColor.id === color.id;
              return (
                <div key={color.id} className="relative">
                  <button
                    onClick={() => setSelectedColor(color)}
                    onMouseEnter={() => setHoverColorName(color.name)}
                    onMouseLeave={() => setHoverColorName(null)}
                    style={{ backgroundColor: color.hex }}
                    className={`w-12 h-12 rounded-full border-2 transition-all duration-300 transform active:scale-95 ${
                      isSelected 
                        ? isOmoda 
                          ? 'border-omoda-cyan scale-110 shadow-[0_0_15px_rgba(0,242,254,0.6)]' 
                          : 'border-jaecoo-bronze scale-110 shadow-[0_0_15px_rgba(191,163,122,0.6)]'
                        : 'border-white/20 hover:border-white/50 hover:scale-105'
                    }`}
                  />
                  {/* Miniature Indicator inside button */}
                  {isSelected && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-2.5 h-2.5 rounded-full bg-white shadow-md animate-pulse" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Dynamic Color Name on Hover or Selection */}
          <div className="h-6">
            <AnimatePresence mode="wait">
              <motion.span
                key={hoverColorName || selectedColor.name}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className={`text-sm font-semibold uppercase tracking-widest ${
                  hoverColorName ? 'text-gray-300' : textTheme
                }`}
              >
                {hoverColorName || selectedColor.name}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

      </section>

      {/* 3. QUICK SPECS RIBBON */}
      <section className="border-t border-b border-white/5 py-12 bg-black/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {specs.map((spec, i) => {
              const SpecIcon = spec.icon;
              return (
                <div 
                  key={i} 
                  className={`flex flex-col items-center justify-center p-4 text-center ${
                    i > 1 ? 'pt-8 md:pt-4' : ''
                  }`}
                >
                  <div className={`p-3 rounded-xl bg-white/5 border border-white/10 mb-4 ${
                    isOmoda ? 'text-omoda-cyan' : 'text-jaecoo-emerald'
                  }`}>
                    <SpecIcon className="w-6 h-6" />
                  </div>
                  <span className="text-xs text-gray-500 uppercase tracking-widest mb-1">
                    {spec.label}
                  </span>
                  <span className="text-xl sm:text-2xl font-black font-outfit tracking-wide text-white">
                    {spec.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SCROLLYTELLING BLOCKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-32">
        
        <div className="text-center">
          <span className={`text-xs uppercase tracking-[0.3em] font-extrabold ${textTheme} mb-2 block`}>
            Premium Highlights
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight font-outfit uppercase">
            HÀNH TRÌNH KHÁM PHÁ CÔNG NGHỆ
          </h2>
          <div className={`w-20 h-1 mx-auto mt-4 rounded-full ${isOmoda ? 'bg-omoda-cyan' : 'bg-jaecoo-emerald'}`} />
        </div>

        {scrollytelling.map((section, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 ${
                isEven ? '' : 'lg:flex-row-reverse'
              }`}
            >
              
              {/* Text Info Column */}
              <div className="flex-1 text-left space-y-6">
                <span className={`text-xs uppercase font-extrabold tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/10 ${textTheme} inline-block`}>
                  {section.tag}
                </span>
                
                <h3 className="text-2xl sm:text-4xl font-extrabold uppercase font-outfit tracking-wide text-white leading-tight">
                  {section.title}
                </h3>
                
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
                  {section.desc}
                </p>

                <div className="pt-4 flex items-center space-x-6 text-xs text-gray-400">
                  <div className="flex items-center space-x-2">
                    <Sparkles className={`w-4 h-4 ${textTheme}`} />
                    <span>Chứng nhận toàn cầu</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Shield className={`w-4 h-4 ${textTheme}`} />
                    <span>Độc quyền thương hiệu</span>
                  </div>
                </div>
              </div>

              {/* Cinematic Display Visualizer Column */}
              <div className="flex-1 w-full max-w-xl">
                <div className={`relative aspect-video rounded-3xl overflow-hidden bg-black/40 border border-white/10 p-2 shadow-2xl group transition-all duration-500 hover:border-white/20`}>
                  
                  {/* Decorative corner glows */}
                  <div className={`absolute -top-12 -left-12 w-24 h-24 rounded-full blur-2xl pointer-events-none transition duration-500 ${
                    isOmoda ? 'bg-omoda-cyan/30 group-hover:bg-omoda-cyan/50' : 'bg-jaecoo-emerald/20 group-hover:bg-jaecoo-emerald/40'
                  }`} />
                  
                  <img 
                    src={section.image} 
                    alt={section.title} 
                    className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-103"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                </div>
              </div>

            </motion.div>
          );
        })}

      </section>

    </div>
  );
}
