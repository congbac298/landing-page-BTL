import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, BatteryCharging, Cpu, ArrowRight, Activity, 
  Zap, Compass, MapPin, Sparkles, Users, Leaf, Atom 
} from 'lucide-react';

export default function Homepage({ activeBrand, setActiveBrand, setActivePage }) {
  const isOmoda = activeBrand === 'omoda';

  const handleBrandSwitch = (brand) => {
    setActiveBrand(brand);
  };

  // Background and styles based on active brand
  const pageBg = isOmoda ? 'bg-[#080808]' : 'bg-[#0b0e0d]';
  const accentText = isOmoda ? 'text-omoda-cyan' : 'text-jaecoo-emerald';
  const ctaBtn = isOmoda 
    ? 'bg-gradient-to-r from-omoda-cyan to-omoda-purple hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] text-black' 
    : 'bg-gradient-to-r from-jaecoo-bronze to-jaecoo-emerald hover:shadow-[0_0_20px_rgba(0,128,96,0.3)] text-white';

  // OMODA MAIN SMART VEHICLE LINEUP
  const omodaLineup = [
    {
      id: 'omoda-c5',
      name: 'Omoda C5',
      tagline: 'Công Nghệ Đột Phá - Gắn Kết Thế Hệ Mới',
      desc: 'Được định vị là mẫu xe tiên tiến với công nghệ đột phá, mang đến cảm giác gắn kết – được tạo ra dành cho thế hệ mới với cá tính riêng biệt.',
      image: '/assets/omoda_c5_blue.png',
      specs: [
        { label: 'Quãng Đường', value: '430 km' },
        { label: 'Công Suất', value: '204 Hp' },
        { label: 'Tốc Độ Tối Đa', value: '170 km/h' },
        { label: 'Sạc Nhanh 30-80%', value: '28 Phút' }
      ]
    },
    {
      id: 'omoda-c5-shs',
      name: 'Omoda C5 SHS',
      tagline: 'Đẳng Cấp Thể Thao - Đột Phá Thiết Kế',
      desc: 'Phiên bản C5 SHS nâng cấp sở hữu gói trang bị khí động học thể thao, mang phong cách thể thao lôi cuốn độc bản kiến tạo trải nghiệm đầy cá tính.',
      image: '/assets/omoda_c5_grey.png',
      specs: [
        { label: 'Quãng Đường', value: '450 km' },
        { label: 'Công Suất', value: '215 Hp' },
        { label: 'Tốc Độ Tối Đa', value: '180 km/h' },
        { label: 'Sạc Nhanh 30-80%', value: '26 Phút' }
      ]
    },
    {
      id: 'omoda-c7',
      name: 'Omoda C7',
      tagline: 'Flagship SUV Tương Lai - Công Nghệ Đỉnh Cao',
      desc: 'Mẫu SUV cỡ trung thông minh thể hiện triết lý thiết kế Art in Motion ở cấp độ cao cấp nhất kết hợp màn hình tương tác kỹ thuật số đỉnh cao.',
      image: '/assets/omoda_c5_black.png',
      specs: [
        { label: 'Quãng Đường', value: '550 km' },
        { label: 'Công Suất', value: '272 Hp' },
        { label: 'Tốc Độ Tối Đa', value: '200 km/h' },
        { label: 'Sạc Nhanh 30-80%', value: '24 Phút' }
      ]
    }
  ];

  // JAECOO PREMIUM SUV LINEUP
  const jaecooLineup = [
    {
      id: 'jaecoo-7',
      name: 'JAECOO 7',
      tagline: 'Tinh Hoa Việt Dã & Đẳng Cấp Sang Trọng',
      desc: 'Chiếc SUV đô thị việt dã cao cấp đại diện cho tinh thần phiêu lưu kiêu hãnh. Được trang bị hệ dẫn động thông minh ARDIS cùng khoang lái gỗ sang trọng bậc nhất.',
      image: '/assets/jaecoo7_emerald.png',
      specs: [
        { label: 'Động Cơ', value: '1.6T AWD' },
        { label: 'Công Suất', value: '197 Hp' },
        { label: 'Hộp Số', value: '7DCT' },
        { label: 'Chế Độ Lái', value: '7 Chế Độ' }
      ]
    },
    {
      id: 'jaecoo-7-hybrid',
      name: 'JAECOO 7 PHEV',
      tagline: 'Phiêu Lưu Xanh - Hiệu Năng Hybrid Đột Phá',
      desc: 'Sở hữu động cơ xăng lai điện cắm sạc (PHEV) siêu việt mang tới hành trình xanh thân thiện với môi trường kéo dài ấn tượng trên 1200 km.',
      image: '/assets/jaecoo7_bronze.png',
      specs: [
        { label: 'Động Cơ', value: 'Plug-in Hybrid' },
        { label: 'Tầm Vận Hành', value: '1200+ km' },
        { label: 'Mô-men Xoắn', value: '510 Nm' },
        { label: 'Tiêu Thụ Xăng', value: '1.2L/100km' }
      ]
    }
  ];

  // OMODA LIFESTYLE ECOSYSTEM (4 "O" CORE VALUES)
  const omodaEcosystem = [
    {
      icon: Users,
      title: 'O - CLUB',
      desc: 'Không ngại rủi ro, với tư duy phi thường, sáng tạo và sẵn sàng đón nhận cái mới... O-CLUB là cộng đồng fan độc quyền của các OMODER. Chúng tôi sẽ xây dựng một nền tảng mạng xã hội ảo toàn cầu, nơi chúng ta có thể vui chơi cùng người dùng khắp thế giới, đồng điệu trái tim và cùng nhau tạo nên những kỷ niệm đẹp...',
      accent: 'group-hover:text-omoda-cyan group-hover:border-omoda-cyan/30'
    },
    {
      icon: Leaf,
      title: 'O - LIFE',
      desc: 'O-LIFE đề xướng khái niệm sống xanh, ít phát thải carbon, bảo vệ môi trường và tiết kiệm năng lượng nhờ ứng dụng công nghệ cao, đại diện cho các kịch bản cuộc sống tương lai với hệ sinh thái thông minh và lối sống thông minh.',
      accent: 'group-hover:text-omoda-purple group-hover:border-omoda-purple/30'
    },
    {
      icon: Atom,
      title: 'O - UNIVERSE',
      desc: 'OMODA là một chiếc chìa khóa mở ra các vũ trụ song song, nơi bạn có thể gặp chính mình ở một không gian khác và khám phá những khả năng vô hạn. OMODA tôn trọng mọi phong cách sống và truyền cảm hứng cho mỗi OMODER sống là chính mình, tỏa sáng vô hạn qua OMODA.',
      accent: 'group-hover:text-omoda-pink group-hover:border-omoda-pink/30'
    },
    {
      icon: Cpu,
      title: 'O - LAB',
      desc: 'O-LAB là một nền tảng nghiên cứu hướng tới tương lai, đồng thời là phòng thí nghiệm dành cho sự đồng sáng tạo của trí tưởng tượng và cảm hứng. Chúng tôi không ngừng phát triển, nghiên cứu và tạo ra các công nghệ mới, chia sẻ và thử nghiệm cùng người dùng, đổi mới và thực hành cùng người dùng, đồng thời khám phá mọi vùng đất chưa được khai phá cùng nhau.',
      accent: 'group-hover:text-omoda-cyan group-hover:border-omoda-cyan/30'
    }
  ];

  // JAECOO ADVENTURE TECHNOLOGIES
  const jaecooEcosystem = [
    {
      icon: Compass,
      title: 'Hệ Thống ARDIS Thông Minh',
      desc: 'Hệ dẫn động thích ứng thông minh đáp ứng phản hồi mili-giây, thiết lập 7 chế độ địa hình tối ưu bao gồm cát, bùn, tuyết và lội nước vượt trội.',
      accent: 'group-hover:text-jaecoo-bronze group-hover:border-jaecoo-emerald/30'
    },
    {
      icon: ShieldCheck,
      title: 'Cabin Thép Cường Lực 5 Sao',
      desc: 'Khung gầm bảo vệ vững chắc cấu thành từ 80% thép siêu chịu lực, đạt chuẩn bảo vệ an toàn tối đa 5 sao của tổ chức EURO NCAP toàn cầu.',
      accent: 'group-hover:text-jaecoo-emerald group-hover:border-jaecoo-emerald/30'
    },
    {
      icon: BatteryCharging,
      title: 'Động Lực Xanh Hybrid Cắm Sạc',
      desc: 'Hệ truyền động xăng kết hợp động cơ điện hiệu năng cao, tối ưu công suất khởi hành nhạy bén đồng thời giảm triệt để phát thải carbon khí nhà kính.',
      accent: 'group-hover:text-jaecoo-bronze group-hover:border-jaecoo-bronze/30'
    }
  ];

  const activeLineup = isOmoda ? omodaLineup : jaecooLineup;
  const activeEcosystem = isOmoda ? omodaEcosystem : jaecooEcosystem;

  return (
    <div className={`transition-all duration-700 ${pageBg} text-white min-h-screen overflow-hidden pb-20`}>
      
      {/* 1. HERO SECTION WITH DUAL BRAND SPLIT / TOGGLE */}
      <section className="relative w-full h-[90vh] md:h-screen flex items-center justify-center overflow-hidden">
        
        {/* Dynamic Background Image & Color Filter Overlay */}
        <AnimatePresence mode="wait">
          {isOmoda ? (
            <motion.div
              key="omoda-hero"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 z-0 bg-cover bg-center"
              style={{ 
                backgroundImage: 'url("/assets/omoda_c5_grey.png")', 
                filter: 'brightness(0.65)' 
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-omoda-purple/10 via-transparent to-omoda-cyan/15" />
            </motion.div>
          ) : (
            <motion.div
              key="jaecoo-hero"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 z-0 bg-cover bg-center"
              style={{ 
                backgroundImage: 'url("/assets/jaecoo7_bronze.png")', 
                filter: 'brightness(0.65)' 
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e0d] via-[#0b0e0d]/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-jaecoo-emerald/10 via-transparent to-jaecoo-bronze/15" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ambient Grid Effect (Omoda neon style vs Jaecoo luxury classic style) */}
        <div className={`absolute inset-0 z-0 opacity-15 pointer-events-none transition-all duration-700 ${
          isOmoda ? 'bg-[linear-gradient(rgba(0,242,254,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,242,254,0.05)_1px,transparent_1px)] bg-[size:40px_40px]' : 'bg-[radial-gradient(rgba(0,128,96,0.08)_1px,transparent_1px)] bg-[size:24px_24px]'
        }`} />

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12 sm:mt-0">
          
          {/* Dual Brand Switch Tabs at top of Hero */}
          <div className="inline-flex p-1.5 rounded-full backdrop-blur-lg bg-white/5 border border-white/10 mb-8 max-w-sm sm:max-w-xl mx-auto shadow-2xl">
            <button
              onClick={() => handleBrandSwitch('omoda')}
              className={`flex-1 px-6 sm:px-8 py-3.5 rounded-full text-sm sm:text-base font-extrabold uppercase tracking-widest font-outfit transition-all duration-500 flex items-center justify-center space-x-2.5 ${
                isOmoda 
                  ? 'bg-gradient-to-r from-omoda-cyan to-omoda-purple text-black shadow-lg shadow-omoda-cyan/30' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Zap className={`w-5 h-5 ${isOmoda ? 'text-black' : 'text-gray-400'}`} />
              <span>Khám Phá OMODA</span>
            </button>
            <button
              onClick={() => handleBrandSwitch('jaecoo')}
              className={`flex-1 px-6 sm:px-8 py-3.5 rounded-full text-sm sm:text-base font-extrabold uppercase tracking-widest font-outfit transition-all duration-500 flex items-center justify-center space-x-2.5 ${
                !isOmoda 
                  ? 'bg-gradient-to-r from-jaecoo-bronze to-jaecoo-emerald text-white shadow-lg shadow-jaecoo-emerald/30' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Compass className={`w-5 h-5 ${!isOmoda ? 'text-white' : 'text-gray-400'}`} />
              <span>Khám Phá JAECOO</span>
            </button>
          </div>

          {/* Cinematic Headline with Brand Transition Animation */}
          <AnimatePresence mode="wait">
            {isOmoda ? (
              <motion.div
                key="omoda-text"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto"
              >
                <span className="text-omoda-cyan uppercase font-extrabold font-outfit text-sm sm:text-base md:text-lg tracking-[0.35em] mb-5 block cyber-text-glow">
                  Omoda Future Technology Ecosystem
                </span>
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight font-outfit uppercase mb-6 leading-none">
                  KHÁM PHÁ THẾ GIỚI <br className="hidden sm:inline" />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-omoda-cyan to-omoda-purple font-black">
                    KỸ THUẬT SỐ CYBER
                  </span>
                </h1>
                <p className="text-gray-300 text-sm sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-10">
                  Dẫn đầu phong cách tương lai cùng dòng xe điện OMODA C5 EV. Tích hợp trí tuệ nhân tạo và ngôn ngữ Art in Motion thời thượng.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="jaecoo-text"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto"
              >
                <span className="text-jaecoo-bronze uppercase font-extrabold font-outfit text-sm sm:text-base md:text-lg tracking-[0.35em] mb-5 block luxury-text-glow">
                  Jaecoo Urban Adventure Luxury
                </span>
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight font-outfit uppercase mb-6 leading-none">
                  BẢN LĨNH VIỆT DÃ <br className="hidden sm:inline" />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-jaecoo-bronze to-jaecoo-emerald font-black">
                    ĐẲNG CẤP THỜI THƯỢNG
                  </span>
                </h1>
                <p className="text-gray-300 text-sm sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-10">
                  Chinh phục mọi địa hình với hệ dẫn động ARDIS thông minh và nội thất gỗ sang trọng tinh tế của JAECOO 7.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Call to Action */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={() => setActivePage('configurator')}
              className={`w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg ${ctaBtn}`}
            >
              Trải Nghiệm Bộ Chọn Màu
            </button>
            <button
              onClick={() => setActivePage('testdrive')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold uppercase tracking-widest border border-white/20 hover:border-white/50 bg-white/5 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
            >
              Đăng Ký Lái Thử
            </button>
          </div>

        </div>

        {/* Floating Spec Indicator at Bottom */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center">
          <span className="text-xs text-gray-500 uppercase tracking-widest mb-1.5 animate-pulse-slow">
            Kéo xuống để khám phá dòng xe
          </span>
          <motion.div 
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className={`w-1 h-6 rounded-full ${isOmoda ? 'bg-omoda-cyan' : 'bg-jaecoo-emerald'}`}
          />
        </div>

      </section>

      {/* 2. MODEL LINEUP GRID (OMODA DNA vs JAECOO MODELS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        
        <div className="text-center mb-16">
          <span className={`text-xs uppercase tracking-[0.3em] font-extrabold ${accentText} mb-2 block`}>
            {isOmoda ? 'OMODA DNA' : 'JAECOO PREMIUM SERIES'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase font-outfit">
            {isOmoda ? 'DANH MỤC DÒNG XE THÔNG MINH OMODA' : 'DANH MỤC DÒNG XE SUV JAECOO'}
          </h2>
          <div className={`w-20 h-1 mx-auto mt-4 rounded-full ${isOmoda ? 'bg-omoda-cyan' : 'bg-jaecoo-emerald'}`} />
        </div>

        {/* Dynamic Grid Layout: 3 columns for Omoda, 2 columns for Jaecoo */}
        <div className={`grid grid-cols-1 ${
          isOmoda ? 'lg:grid-cols-3 gap-8' : 'lg:grid-cols-2 gap-12 sm:gap-16'
        }`}>
          {activeLineup.map((car) => {
            const carBorder = isOmoda 
              ? 'hover:border-omoda-cyan/30 hover:shadow-[0_0_20px_rgba(0,242,254,0.08)]' 
              : 'hover:border-jaecoo-emerald/30 hover:shadow-[0_0_30px_rgba(0,128,96,0.08)]';
            const carTextGlow = isOmoda ? 'text-omoda-cyan' : 'text-jaecoo-bronze';
            const cardAccentBtn = isOmoda 
              ? 'bg-omoda-cyan hover:bg-omoda-cyan/90 text-black shadow-lg shadow-omoda-cyan/20' 
              : 'bg-jaecoo-bronze hover:bg-jaecoo-bronze/90 text-white shadow-lg shadow-jaecoo-bronze/20';

            return (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col justify-between rounded-3xl bg-white/5 border border-white/10 p-6 sm:p-7 backdrop-blur-md transition-all duration-500 cursor-default group ${carBorder}`}
              >
                <div>
                  {/* Car Brand Indicator */}
                  <span className={`text-[10px] uppercase font-extrabold tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/10 ${carTextGlow} mb-4 inline-block`}>
                    {isOmoda ? 'Omoda Future Tech' : 'Jaecoo Adventure'}
                  </span>

                  {/* Car Title */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold uppercase font-outfit tracking-wide mb-1 group-hover:scale-102 transition duration-300">
                    {car.name}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm font-medium mb-5">{car.tagline}</p>

                  {/* High Quality Render Visualizer */}
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden rounded-2xl bg-black/20 flex items-center justify-center p-3 mb-5">
                    <img 
                      src={car.image} 
                      alt={car.name} 
                      className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
                  </div>

                  {/* Short description */}
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-6 font-light h-20 overflow-hidden">
                    {car.desc}
                  </p>

                  {/* Dynamic Specs Ribbon inside card */}
                  <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-black/30 border border-white/5 mb-6">
                    {car.specs.map((spec, i) => (
                      <div key={i} className="text-left">
                        <span className="block text-[9px] text-gray-500 uppercase tracking-widest mb-0.5">{spec.label}</span>
                        <span className="block text-xs sm:text-sm font-extrabold font-outfit text-white group-hover:text-white transition duration-300">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Links */}
                <div className="grid grid-cols-2 gap-3 mt-auto">
                  <button
                    onClick={() => {
                      setActiveBrand(isOmoda ? 'omoda' : 'jaecoo');
                      setActivePage('configurator');
                    }}
                    className={`px-3 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-1 ${cardAccentBtn}`}
                  >
                    <span>Chi Tiết Xe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setActivePage('testdrive')}
                    className="px-3 py-3 rounded-xl text-xs font-bold uppercase tracking-wider border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 text-white transition-all duration-300"
                  >
                    Lái Thử
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </section>

      {/* 3. BRAND PHILOSOPHY & TECHNOLOGY SECTION (OMODA CORE ECOSYSTEM vs JAECOO TECH) */}
      <section className="relative py-24 bg-black/40 border-t border-b border-white/5">
        
        {/* Decorative Grid Mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] opacity-75 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className={`text-xs uppercase tracking-[0.3em] font-extrabold ${accentText} mb-2 block`}>
              {isOmoda ? 'Core Brand Values' : 'Advanced Safety & Chassis'}
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase font-outfit">
              {isOmoda ? 'HỆ SINH THÁI PHONG CÁCH SỐNG OMODA' : 'TRIẾT LÝ CÔNG NGHỆ & ĐỘNG LỰC JAECOO'}
            </h2>
            <div className={`w-20 h-1 mx-auto mt-4 rounded-full ${isOmoda ? 'bg-omoda-cyan' : 'bg-jaecoo-emerald'}`} />
          </div>

          {/* Grid Layout: 2x2 for Omoda (4 items), 1x3 for Jaecoo (3 items) */}
          <div className={`grid grid-cols-1 gap-8 ${
            isOmoda ? 'md:grid-cols-2 lg:gap-10' : 'md:grid-cols-3 lg:gap-12'
          }`}>
            {activeEcosystem.map((tech, i) => {
              const TechIcon = tech.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="flex flex-col items-center text-center p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md hover:bg-white/10 hover:border-white/20 transition-all duration-500 group"
                >
                  {/* Glowing Animated Icon */}
                  <div className={`p-4 rounded-full bg-black/40 border border-white/10 mb-6 transition-all duration-500 ${tech.accent} group-hover:scale-110 shadow-lg`}>
                    <TechIcon className="w-7 h-7 text-gray-300 group-hover:text-white transition duration-500" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold font-outfit uppercase tracking-wide mb-3 text-white group-hover:text-white transition duration-300">
                    {tech.title}
                  </h3>
                  
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-light text-justify sm:text-center">
                    {tech.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Eco Philosophy Summary Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`mt-16 p-8 sm:p-10 rounded-3xl backdrop-blur-lg border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-8 ${
              isOmoda 
                ? 'bg-gradient-to-r from-omoda-cyan/5 via-omoda-purple/5 to-transparent' 
                : 'bg-gradient-to-r from-jaecoo-emerald/5 via-jaecoo-bronze/5 to-transparent'
            }`}
          >
            <div className="max-w-2xl text-left">
              <h3 className="text-xl sm:text-2xl font-extrabold uppercase font-outfit tracking-wide mb-3">
                KIẾN TẠO HỆ SINH THÁI XANH TIÊN PHONG
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
                {isOmoda 
                  ? 'Hướng tới tương lai với lối sống OMODER hiện đại. Chúng tôi kiến tạo không gian kết nối không giới hạn, đồng hành cùng thế hệ trẻ toàn cầu bảo vệ môi trường, làm chủ phong cách thông minh và khám phá vũ trụ song song đầy cảm hứng.'
                  : 'Kiến tạo vị thế đỉnh cao cùng JAECOO. Tận hưởng cảm giác tự do chinh phục tự nhiên hoang dã với động lực xanh bền vững, kết hợp hoàn mỹ giữa độ bền bỉ cơ khí và tinh thần phiêu lưu kiêu hãnh của giới thượng lưu.'
                }
              </p>
            </div>
            
            <button 
              onClick={() => setActivePage('testdrive')}
              className={`w-full lg:w-auto px-8 py-3.5 rounded-xl text-sm font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-300 ${ctaBtn}`}
            >
              <span>Đại lý & Lái thử gần bạn</span>
              <MapPin className="w-4 h-4" />
            </button>
          </motion.div>

        </div>

      </section>
      
    </div>
  );
}
