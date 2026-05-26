import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Homepage from './pages/Homepage';
import VehicleDetails from './pages/VehicleDetails';
import DealerTestDrive from './pages/DealerTestDrive';
import { Shield, Sparkles, Navigation, Globe, Mail, Phone, MapPin } from 'lucide-react';

const footerTranslations = {
  VN: {
    rights: 'Tất cả quyền được bảo lưu.',
    phone: 'Hotline Chăm Sóc Khách Hàng: 1900 8888',
    hours: 'Giờ làm việc: 08:00 - 18:00 (Thứ 2 - Chủ Nhật)',
    tagline: 'Omoda & Jaecoo Bắc Từ Liêm - Đại lý ủy quyền chính thức 5S toàn cầu tại Việt Nam.',
    desc: 'Được thiết kế và vận hành nhằm mang tới những trải nghiệm di chuyển thông minh, sang trọng đột phá hàng đầu thế giới.'
  },
  EN: {
    rights: 'All rights reserved.',
    phone: 'Customer Care Hotline: 1900 8888',
    hours: 'Working hours: 08:00 - 18:00 (Mon - Sun)',
    tagline: 'Omoda & Jaecoo Bac Tu Liem - Authorized Global 5S Dealership in Vietnam.',
    desc: 'Engineered and operated to deliver world-leading smart, luxurious, and groundbreaking mobility experiences.'
  },
  TH: {
    rights: 'สงวนลิขสิทธิ์ทั้งหมด.',
    phone: 'สายด่วนบริการลูกค้า: 1900 8888',
    hours: 'เวลาทำการ: 08:00 - 18:00 น. (จันทร์ - อาทิตย์)',
    tagline: 'Omoda & Jaecoo Bac Tu Liem - ตัวแทนจำหน่ายอย่างเป็นทางการระดับ 5S ในเวียดนาม',
    desc: 'ออกแบบและดำเนินการเพื่อมอบประสบการณ์การเดินทางอัจฉริยะ หรูหรา และล้ำสมัยระดับแนวหน้าของโลก'
  }
};

function App() {
  const [activePage, setActivePage] = useState('home');
  const [activeBrand, setActiveBrand] = useState('omoda'); // 'omoda' | 'jaecoo'
  const [language, setLanguage] = useState('VN'); // 'VN' | 'EN' | 'TH'

  const isOmoda = activeBrand === 'omoda';
  const footerBg = isOmoda ? 'bg-[#050505]' : 'bg-[#070908]';
  const textTheme = isOmoda ? 'text-omoda-cyan' : 'text-jaecoo-bronze';
  const borderHighlight = isOmoda ? 'border-omoda-cyan/10' : 'border-jaecoo-emerald/10';

  const t = footerTranslations[language];

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-700 bg-black`}>
      {/* Premium Sticky Navigation */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        activeBrand={activeBrand} 
        language={language}
        setLanguage={setLanguage}
      />

      {/* Pages Container with animation */}
      <main className="flex-grow">
        {activePage === 'home' && (
          <Homepage 
            activeBrand={activeBrand} 
            setActiveBrand={setActiveBrand} 
            setActivePage={setActivePage}
          />
        )}
        {activePage === 'configurator' && (
          <VehicleDetails 
            activeBrand={activeBrand} 
            setActivePage={setActivePage}
          />
        )}
        {activePage === 'testdrive' && (
          <DealerTestDrive 
            activeBrand={activeBrand}
          />
        )}
      </main>

      {/* Premium Footer Section */}
      <footer className={`border-t border-white/5 py-16 transition-colors duration-700 ${footerBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-16 pb-12 border-b border-white/5">
            
            {/* Column 1: Brand Info */}
            <div className="text-left space-y-4">
              <div className="flex items-center">
                <img 
                  src="/assets/logo2.png" 
                  alt="Omoda & Jaecoo Logo" 
                  className="h-10 w-auto object-contain hover:brightness-110 hover:scale-102 transition duration-300"
                />
              </div>
              <p className="text-xs text-gray-500 font-light leading-relaxed max-w-sm">
                {t.tagline} <br />
                {t.desc}
              </p>
            </div>

            {/* Column 2: Direct Contact */}
            <div className="text-left space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-300">
                Thông Tin Liên Hệ
              </h4>
              <ul className="space-y-2 text-xs text-gray-500 font-light">
                <li className="flex items-center space-x-2">
                  <Phone className={`w-4 h-4 ${textTheme}`} />
                  <span>{t.phone}</span>
                </li>
                <li className="flex items-center space-x-2">
                  <MapPin className={`w-4 h-4 ${textTheme}`} />
                  <span>Số 1 Đỗ Nhuận, Xuân Đỉnh, Bắc Từ Liêm, Hà Nội</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className={`w-4 h-4 ${textTheme}`} />
                  <span>contact@omodajaecoo-btl.vn</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Brand Attributes */}
            <div className="text-left space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-300">
                Dịch Vụ Toàn Diện 5S
              </h4>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Đầy đủ các tiêu chuẩn cốt lõi: Bán hàng (Sales), Dịch vụ bảo hành (Service), Phụ tùng chính hãng (Spare Parts), Khảo sát ý kiến (Survey), và Hoạt động xã hội xanh (Sustainability).
              </p>
              <div className="flex space-x-3 pt-1">
                <div className={`p-1.5 rounded-lg bg-white/5 border ${borderHighlight}`}>
                  <Shield className={`w-4 h-4 ${textTheme}`} />
                </div>
                <div className={`p-1.5 rounded-lg bg-white/5 border ${borderHighlight}`}>
                  <Sparkles className={`w-4 h-4 ${textTheme}`} />
                </div>
                <div className={`p-1.5 rounded-lg bg-white/5 border ${borderHighlight}`}>
                  <Navigation className={`w-4 h-4 ${textTheme}`} />
                </div>
              </div>
            </div>

          </div>

          {/* Copy Rights bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-light">
            <div>
              &copy; {new Date().getFullYear()} OMODA & JAECOO Bắc Từ Liêm. {t.rights}
            </div>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition duration-300">Điều khoản pháp lý</a>
              <a href="#" className="hover:text-white transition duration-300">Chính sách bảo mật</a>
              <a href="#" className="hover:text-white transition duration-300">Bản đồ trang web</a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}

export default App;
