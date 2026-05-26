import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Car, MapPin, Calendar, User, Search, Navigation, 
  Phone, Clock, ArrowRight, ArrowLeft, CheckCircle2, AlertCircle, ZoomIn, ZoomOut 
} from 'lucide-react';

const showrooms = [
  {
    id: 1,
    name: 'Omoda Jaecoo Bắc Từ Liêm',
    city: 'Hà Nội',
    address: 'Số 1 Đỗ Nhuận, Phường Xuân Đỉnh, Quận Bắc Từ Liêm, Hà Nội',
    phone: '098 765 4321',
    hours: '08:00 - 18:00 (T2 - CN)',
    coords: { x: 45, y: 35 }
  },
  {
    id: 2,
    name: 'Omoda Jaecoo Cầu Giấy',
    city: 'Hà Nội',
    address: 'Số 268 Xuân Thủy, Phường Dịch Vọng Hậu, Quận Cầu Giấy, Hà Nội',
    phone: '091 234 5678',
    hours: '08:00 - 18:00 (T2 - CN)',
    coords: { x: 42, y: 45 }
  },
  {
    id: 3,
    name: 'Omoda Jaecoo Sài Gòn Đông',
    city: 'TP. Hồ Chí Minh',
    address: 'Số 99 Xa Lộ Hà Nội, Phường Thảo Điền, Quận 2, TP. HCM',
    phone: '090 999 8888',
    hours: '08:00 - 19:00 (T2 - CN)',
    coords: { x: 60, y: 70 }
  },
  {
    id: 4,
    name: 'Omoda Jaecoo Tân Bình',
    city: 'TP. Hồ Chí Minh',
    address: 'Số 120 Trường Chinh, Phường 12, Quận Tân Bình, TP. HCM',
    phone: '093 888 7777',
    hours: '08:00 - 18:00 (T2 - CN)',
    coords: { x: 50, y: 65 }
  },
  {
    id: 5,
    name: 'Omoda Jaecoo Đà Nẵng Trung Tâm',
    city: 'Đà Nẵng',
    address: 'Số 356 Điện Biên Phủ, Phường Hòa Khê, Quận Thanh Khê, Đà Nẵng',
    phone: '094 555 4444',
    hours: '08:00 - 18:00 (T2 - CN)',
    coords: { x: 55, y: 50 }
  },
  {
    id: 6,
    name: 'Omoda Jaecoo Hải Phòng',
    city: 'Hải Phòng',
    address: 'Số 12 Lạch Tray, Quận Ngô Quyền, TP. Hải Phòng',
    phone: '097 111 2222',
    hours: '08:00 - 18:00 (T2 - CN)',
    coords: { x: 62, y: 38 }
  }
];

const provinces = ['Tất cả', 'Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng'];

const vehicles = [
  { id: 'c5-premium', name: 'OMODA C5 EV - Bản Premium (Thuần Điện)', brand: 'omoda' },
  { id: 'c5-luxury', name: 'OMODA C5 EV - Bản Luxury (Thuần Điện)', brand: 'omoda' },
  { id: 'j7-elite', name: 'JAECOO 7 - Bản Elite (1.6T AWD)', brand: 'jaecoo' },
  { id: 'j7-luxury', name: 'JAECOO 7 - Bản Luxury (1.6T AWD)', brand: 'jaecoo' }
];

const timeSlots = [
  '08:30 - 10:30',
  '10:30 - 12:30',
  '14:00 - 16:00',
  '16:00 - 18:00'
];

export default function DealerTestDrive({ activeBrand }) {
  const isOmoda = activeBrand === 'omoda';
  
  // Brand Styling Variables
  const brandBg = isOmoda ? 'bg-[#080808]' : 'bg-[#0b0e0d]';
  const textTheme = isOmoda ? 'text-omoda-cyan' : 'text-jaecoo-bronze';
  const borderHighlight = isOmoda ? 'border-omoda-cyan/30' : 'border-jaecoo-emerald/30';
  const outlineFocus = isOmoda ? 'focus:border-omoda-cyan focus:ring-omoda-cyan/20' : 'focus:border-jaecoo-emerald focus:ring-jaecoo-emerald/20';
  const progressBg = isOmoda ? 'bg-omoda-cyan' : 'bg-jaecoo-emerald';
  const buttonGradient = isOmoda 
    ? 'bg-gradient-to-r from-omoda-cyan to-omoda-purple hover:shadow-[0_0_20px_rgba(0,242,254,0.3)] text-black' 
    : 'bg-gradient-to-r from-jaecoo-bronze to-jaecoo-emerald hover:shadow-[0_0_20px_rgba(0,128,96,0.2)] text-white';

  // 1. MULTI-STEP TEST DRIVE FORM STATE
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    vehicleId: vehicles[0].id,
    province: 'Hà Nội',
    showroomId: showrooms[0].id,
    date: '',
    timeSlot: timeSlots[0],
    fullName: '',
    phone: '',
    email: '',
    agreed: false
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  // 2. DEALER LOCATOR STATE
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('Tất cả');
  const [selectedShowroom, setSelectedShowroom] = useState(showrooms[0]);
  const [mapZoom, setMapZoom] = useState(1);
  const [directionsMessage, setDirectionsMessage] = useState(null);

  // Handlers for Form Progress
  const validateStep = (step) => {
    const errors = {};
    if (step === 3 && !formData.date) {
      errors.date = 'Vui lòng chọn ngày muốn lái thử';
    }
    if (step === 4) {
      if (!formData.fullName.trim()) errors.fullName = 'Vui lòng nhập họ và tên';
      if (!formData.phone.trim()) {
        errors.phone = 'Vui lòng nhập số điện thoại';
      } else if (!/^(0[3|5|7|8|9])+([0-9]{8})\b$/.test(formData.phone.trim())) {
        errors.phone = 'Số điện thoại không đúng định dạng (VD: 0987654321)';
      }
      if (!formData.email.trim()) {
        errors.email = 'Vui lòng nhập email';
      } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
        errors.email = 'Địa chỉ email không hợp lệ';
      }
      if (!formData.agreed) errors.agreed = 'Bạn cần đồng ý với các điều khoản';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (validateStep(4)) {
      setFormSubmitted(true);
    }
  };

  // Handlers for Locator
  const filteredShowrooms = showrooms.filter((sr) => {
    const matchesProvince = selectedProvince === 'Tất cả' || sr.city === selectedProvince;
    const matchesSearch = sr.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          sr.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesProvince && matchesSearch;
  });

  const triggerDirections = (showroom) => {
    setSelectedShowroom(showroom);
    setDirectionsMessage(`Chỉ đường thành công! Đang thiết lập tuyến đường tối ưu nhất từ vị trí của bạn đến ${showroom.name}. Khoảng cách ước tính: 4.8 km (khoảng 12 phút đi xe).`);
    setTimeout(() => {
      setDirectionsMessage(null);
    }, 6000);
  };

  const triggerGeolocation = () => {
    setDirectionsMessage('Đang tự động tìm kiếm vị trí của bạn thông qua GPS... Tìm thấy vị trí hiện tại: Quận Bắc Từ Liêm, Hà Nội. Đang hiển thị các đại lý gần bạn nhất.');
    setSelectedProvince('Hà Nội');
    setTimeout(() => {
      setDirectionsMessage(null);
    }, 5000);
  };

  return (
    <div className={`transition-all duration-700 ${brandBg} text-white min-h-screen pb-24`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Page Title */}
        <div className="text-center mb-12">
          <span className={`text-xs uppercase tracking-[0.3em] font-extrabold ${textTheme} mb-2 block`}>
            Omoda & Jaecoo Vietnam network
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight font-outfit uppercase">
            ĐĂNG KÝ LÁI THỬ & TÌM ĐẠI LÝ
          </h1>
          <div className={`w-20 h-1 mx-auto mt-4 rounded-full ${isOmoda ? 'bg-omoda-cyan' : 'bg-jaecoo-emerald'}`} />
        </div>

        {/* Dynamic Navigation/Directions Banner */}
        <AnimatePresence>
          {directionsMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`mb-6 p-4 rounded-xl border flex items-center space-x-3 text-sm text-left ${
                isOmoda 
                  ? 'bg-omoda-cyan/10 border-omoda-cyan/30 text-omoda-cyan' 
                  : 'bg-jaecoo-emerald/10 border-jaecoo-emerald/30 text-jaecoo-emerald'
              }`}
            >
              <Navigation className="w-5 h-5 flex-shrink-0 animate-bounce" />
              <span>{directionsMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* TWO-COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* LEFT COLUMN: MULTI-STEP TEST DRIVE FORM */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-3xl bg-white/5 border border-white/10 p-6 sm:p-8 backdrop-blur-md relative overflow-hidden">
            
            {/* Ambient Background Glow inside Form */}
            <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl pointer-events-none opacity-20 ${
              isOmoda ? 'bg-omoda-cyan' : 'bg-jaecoo-emerald'
            }`} />

            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.div 
                  key="form-active" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  className="flex flex-col h-full justify-between"
                >
                  <div>
                    {/* Header with Progress Steps indicator */}
                    <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                      <h2 className="text-xl font-bold font-outfit uppercase tracking-wider flex items-center space-x-2">
                        <Car className={`w-5 h-5 ${textTheme}`} />
                        <span>Đăng Ký Trải Nghiệm</span>
                      </h2>
                      <span className="text-xs font-semibold text-gray-400">
                        Bước <span className={textTheme}>{currentStep}</span> / 4
                      </span>
                    </div>

                    {/* Horizontal Progress Bar */}
                    <div className="w-full h-1 bg-white/10 rounded-full mb-8 overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${progressBg}`}
                        style={{ width: `${(currentStep / 4) * 100}%` }}
                      />
                    </div>

                    {/* STEPS ROUTER */}
                    <form onSubmit={handleFormSubmit} className="space-y-6 text-left">
                      
                      {/* STEP 1: CHOOSE VEHICLE */}
                      {currentStep === 1 && (
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="space-y-4"
                        >
                          <label className="block text-sm font-semibold uppercase tracking-wider text-gray-300">
                            Bước 1: Lựa Chọn Dòng Xe Lái Thử
                          </label>
                          <div className="grid grid-cols-1 gap-3">
                            {vehicles.map((v) => (
                              <div
                                key={v.id}
                                onClick={() => setFormData({ ...formData, vehicleId: v.id })}
                                className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex items-center justify-between ${
                                  formData.vehicleId === v.id
                                    ? isOmoda 
                                      ? 'border-omoda-cyan bg-omoda-cyan/5 shadow-[inset_0_0_10px_rgba(0,242,254,0.05)]' 
                                      : 'border-jaecoo-bronze bg-jaecoo-emerald/5 shadow-[inset_0_0_10px_rgba(0,128,96,0.05)]'
                                    : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20'
                                }`}
                              >
                                <span className={`text-sm font-semibold uppercase tracking-wide ${
                                  formData.vehicleId === v.id ? 'text-white' : 'text-gray-300'
                                }`}>
                                  {v.name}
                                </span>
                                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                                  formData.vehicleId === v.id
                                    ? isOmoda ? 'border-omoda-cyan bg-omoda-cyan' : 'border-jaecoo-bronze bg-jaecoo-bronze'
                                    : 'border-white/30'
                                }`}>
                                  {formData.vehicleId === v.id && (
                                    <div className="w-2 h-2 rounded-full bg-black" />
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {/* STEP 2: CHOOSE REGION & DEALER */}
                      {currentStep === 2 && (
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="space-y-4"
                        >
                          <label className="block text-sm font-semibold uppercase tracking-wider text-gray-300">
                            Bước 2: Chọn Đại Lý Thuận Tiện Nhất
                          </label>
                          
                          {/* Province select */}
                          <div className="space-y-2">
                            <span className="text-xs text-gray-400 block tracking-widest uppercase">Khu vực Tỉnh / Thành phố</span>
                            <select
                              value={formData.province}
                              onChange={(e) => {
                                const prov = e.target.value;
                                const firstSrInProv = showrooms.find(s => s.city === prov) || showrooms[0];
                                setFormData({ 
                                  ...formData, 
                                  province: prov, 
                                  showroomId: firstSrInProv.id 
                                });
                              }}
                              className={`w-full bg-black/40 border border-white/15 px-4 py-3.5 rounded-xl text-sm text-gray-200 outline-none transition ${outlineFocus}`}
                            >
                              {provinces.filter(p => p !== 'Tất cả').map((p) => (
                                <option key={p} value={p} className="bg-[#121212]">{p}</option>
                              ))}
                            </select>
                          </div>

                          {/* Showroom select based on province */}
                          <div className="space-y-2 pt-2">
                            <span className="text-xs text-gray-400 block tracking-widest uppercase">Showroom Trưng bày & Dịch vụ</span>
                            <select
                              value={formData.showroomId}
                              onChange={(e) => setFormData({ ...formData, showroomId: parseInt(e.target.value) })}
                              className={`w-full bg-black/40 border border-white/15 px-4 py-3.5 rounded-xl text-sm text-gray-200 outline-none transition ${outlineFocus}`}
                            >
                              {showrooms
                                .filter((s) => s.city === formData.province)
                                .map((s) => (
                                  <option key={s.id} value={s.id} className="bg-[#121212]">{s.name}</option>
                                ))
                              }
                            </select>
                          </div>
                        </motion.div>
                      )}

                      {/* STEP 3: BOOK DATE & TIME */}
                      {currentStep === 3 && (
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="space-y-5"
                        >
                          <label className="block text-sm font-semibold uppercase tracking-wider text-gray-300">
                            Bước 3: Chọn Ngày & Giờ Muốn Trải Nghiệm
                          </label>

                          <div className="space-y-2">
                            <span className="text-xs text-gray-400 block tracking-widest uppercase">Ngày hẹn</span>
                            <input
                              type="date"
                              value={formData.date}
                              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                              className={`w-full bg-black/40 border border-white/15 px-4 py-3.5 rounded-xl text-sm text-gray-200 outline-none transition ${outlineFocus} ${
                                formErrors.date ? 'border-red-500' : ''
                              }`}
                            />
                            {formErrors.date && (
                              <span className="text-xs text-red-400 flex items-center space-x-1 mt-1">
                                <AlertCircle className="w-3.5 h-3.5" />
                                <span>{formErrors.date}</span>
                              </span>
                            )}
                          </div>

                          <div className="space-y-2.5 pt-2">
                            <span className="text-xs text-gray-400 block tracking-widest uppercase">Khung giờ lái thử</span>
                            <div className="grid grid-cols-2 gap-3">
                              {timeSlots.map((slot) => (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() => setFormData({ ...formData, timeSlot: slot })}
                                  className={`py-3 rounded-xl border text-sm font-medium transition duration-300 ${
                                    formData.timeSlot === slot
                                      ? isOmoda 
                                        ? 'border-omoda-cyan bg-omoda-cyan/5 text-omoda-cyan' 
                                        : 'border-jaecoo-emerald bg-jaecoo-emerald/5 text-jaecoo-emerald'
                                      : 'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300'
                                  }`}
                                >
                                  {slot}
                                </button>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* STEP 4: PERSONAL DETAILS */}
                      {currentStep === 4 && (
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="space-y-4"
                        >
                          <label className="block text-sm font-semibold uppercase tracking-wider text-gray-300">
                            Bước 4: Cung Cấp Thông Tin Liên Hệ
                          </label>

                          {/* Full Name */}
                          <div className="space-y-1">
                            <span className="text-[10px] text-gray-400 uppercase tracking-widest block">Họ và tên</span>
                            <input
                              type="text"
                              placeholder="Nguyễn Văn A"
                              value={formData.fullName}
                              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                              className={`w-full bg-black/40 border border-white/15 px-4 py-3.5 rounded-xl text-sm text-gray-200 outline-none transition ${outlineFocus} ${
                                formErrors.fullName ? 'border-red-500/50 focus:border-red-500' : ''
                              }`}
                            />
                            {formErrors.fullName && (
                              <span className="text-xs text-red-400 flex items-center space-x-1 mt-1">
                                <AlertCircle className="w-3.5 h-3.5" />
                                <span>{formErrors.fullName}</span>
                              </span>
                            )}
                          </div>

                          {/* Phone & Email */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <span className="text-[10px] text-gray-400 uppercase tracking-widest block">Số điện thoại</span>
                              <input
                                type="tel"
                                placeholder="0987654321"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className={`w-full bg-black/40 border border-white/15 px-4 py-3.5 rounded-xl text-sm text-gray-200 outline-none transition ${outlineFocus} ${
                                  formErrors.phone ? 'border-red-500/50 focus:border-red-500' : ''
                                }`}
                              />
                              {formErrors.phone && (
                                <span className="text-xs text-red-400 flex items-center space-x-1 mt-1">
                                  <AlertCircle className="w-3.5 h-3.5" />
                                  <span>{formErrors.phone}</span>
                                </span>
                              )}
                            </div>

                            <div className="space-y-1">
                              <span className="text-[10px] text-gray-400 uppercase tracking-widest block">Địa chỉ Email</span>
                              <input
                                type="email"
                                placeholder="example@gmail.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className={`w-full bg-black/40 border border-white/15 px-4 py-3.5 rounded-xl text-sm text-gray-200 outline-none transition ${outlineFocus} ${
                                  formErrors.email ? 'border-red-500/50 focus:border-red-500' : ''
                                }`}
                              />
                              {formErrors.email && (
                                <span className="text-xs text-red-400 flex items-center space-x-1 mt-1">
                                  <AlertCircle className="w-3.5 h-3.5" />
                                  <span>{formErrors.email}</span>
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Terms Checkbox */}
                          <div className="space-y-2 pt-2">
                            <label className="flex items-start space-x-3 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={formData.agreed}
                                onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                                className={`mt-1 rounded text-black bg-black border-white/20 transition ${
                                  isOmoda ? 'focus:ring-omoda-cyan' : 'focus:ring-jaecoo-emerald'
                                }`}
                              />
                              <span className="text-xs text-gray-400 leading-normal text-left">
                                Tôi xác nhận đồng ý cung cấp thông tin cá nhân và chấp thuận cho Omoda & Jaecoo Vietnam liên lạc nhằm tư vấn, gửi khuyến mãi và tổ chức sự kiện lái thử xe.
                              </span>
                            </label>
                            {formErrors.agreed && (
                              <span className="text-xs text-red-400 flex items-center space-x-1 block mt-1">
                                <AlertCircle className="w-3.5 h-3.5" />
                                <span>{formErrors.agreed}</span>
                              </span>
                            )}
                          </div>
                        </motion.div>
                      )}

                    </form>
                  </div>

                  {/* BUTTONS ROW */}
                  <div className="flex items-center justify-between mt-12 pt-6 border-t border-white/5 gap-4">
                    {currentStep > 1 ? (
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="px-5 py-3 rounded-xl border border-white/10 hover:border-white/30 hover:bg-white/5 transition flex items-center space-x-2 text-sm font-semibold uppercase tracking-wider"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Quay Lại</span>
                      </button>
                    ) : (
                      <div />
                    )}

                    {currentStep < 4 ? (
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className={`px-6 py-3 rounded-xl transition flex items-center space-x-2 text-sm font-bold uppercase tracking-widest ${buttonGradient}`}
                      >
                        <span>Tiếp Theo</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleFormSubmit}
                        className={`px-8 py-4 rounded-xl transition flex items-center space-x-2 text-base font-black uppercase tracking-widest ${buttonGradient}`}
                      >
                        <span>Gửi Đăng Ký</span>
                        <CheckCircle2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>

                </motion.div>
              ) : (
                
                /* ANIMATED SUCCESS BANNER ON SUBMIT */
                <motion.div
                  key="form-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-16 px-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className={`p-4 rounded-full bg-white/5 border border-white/10 mb-6 ${textTheme}`}
                  >
                    <CheckCircle2 className="w-16 h-16" />
                  </motion.div>

                  <h2 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-wide mb-3">
                    ĐĂNG KÝ THÀNH CÔNG!
                  </h2>
                  <p className="text-gray-300 text-sm leading-relaxed max-w-sm mb-6 font-light">
                    Cảm ơn quý khách <span className={`font-bold ${textTheme}`}>{formData.fullName}</span>. 
                    Yêu cầu đăng ký lái thử xe <span className="font-semibold text-white">
                      {vehicles.find(v => v.id === formData.vehicleId)?.name}
                    </span> đã được ghi nhận thành công hệ thống.
                  </p>

                  <div className="w-full bg-black/40 border border-white/5 p-4 rounded-2xl text-left text-xs text-gray-400 space-y-2 mb-8">
                    <div>
                      <span className="block text-[10px] text-gray-500 uppercase tracking-widest">Đại lý đã chọn:</span>
                      <span className="font-semibold text-white">
                        {showrooms.find(s => s.id === formData.showroomId)?.name}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="block text-[10px] text-gray-500 uppercase tracking-widest">Thời gian hẹn:</span>
                        <span className="font-semibold text-white">{formData.date}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-gray-500 uppercase tracking-widest">Khung giờ:</span>
                        <span className="font-semibold text-white">{formData.timeSlot}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setCurrentStep(1);
                      setFormData({
                        vehicleId: vehicles[0].id,
                        province: 'Hà Nội',
                        showroomId: showrooms[0].id,
                        date: '',
                        timeSlot: timeSlots[0],
                        fullName: '',
                        phone: '',
                        email: '',
                        agreed: false
                      });
                    }}
                    className={`w-full py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm ${buttonGradient}`}
                  >
                    Đăng ký lái thử lượt mới
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* RIGHT COLUMN: DEALER LOCATOR */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* Mock Maps API Container */}
            <div className="relative rounded-3xl bg-black/40 border border-white/10 h-72 sm:h-96 overflow-hidden flex flex-col justify-between shadow-2xl">
              
              {/* Decorative grid pattern mimicking street map */}
              <div className="absolute inset-0 bg-[radial-gradient(#222_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none opacity-60 z-0" />
              
              {/* Stylized custom styled map drawing */}
              <svg className="absolute inset-0 w-full h-full opacity-35 z-0" xmlns="http://www.w3.org/2000/svg">
                {/* Simulated Roads */}
                <path d="M 0,100 L 800,200" stroke="#444" strokeWidth="4" fill="none" />
                <path d="M 100,0 L 200,600" stroke="#333" strokeWidth="8" fill="none" />
                <path d="M 350,0 L 350,600" stroke="#444" strokeWidth="5" fill="none" />
                <path d="M 0,400 L 800,350" stroke="#333" strokeWidth="12" fill="none" />
                
                {/* Rivers / Lakes */}
                <circle cx="200" cy="200" r="45" fill="#002d3d" opacity="0.3" />
                <rect x="500" y="50" width="100" height="180" rx="20" fill="#002d3d" opacity="0.3" />
              </svg>

              {/* Dynamic Coordinate markers representing Showrooms */}
              {filteredShowrooms.map((sr) => {
                const isActive = selectedShowroom.id === sr.id;
                return (
                  <motion.div
                    key={sr.id}
                    animate={isActive ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ repeat: isActive ? Infinity : 0, duration: 1.5 }}
                    style={{ left: `${sr.coords.x}%`, top: `${sr.coords.y}%` }}
                    className="absolute z-10 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                    onClick={() => setSelectedShowroom(sr)}
                  >
                    <MapPin className={`w-8 h-8 transition-colors duration-300 drop-shadow-md ${
                      isActive 
                        ? isOmoda 
                          ? 'text-omoda-cyan scale-125' 
                          : 'text-jaecoo-emerald scale-125'
                        : 'text-gray-500 hover:text-white'
                    }`} />
                    <span className="hidden group-hover:block absolute bottom-full left-1/2 transform -translate-x-1/2 bg-black text-white text-[10px] uppercase font-bold py-1 px-2 rounded border border-white/10 whitespace-nowrap">
                      {sr.name}
                    </span>
                  </motion.div>
                );
              })}

              {/* Map Floating UI Widgets (Top Search / Auto Locate) */}
              <div className="relative z-10 p-4 flex items-center justify-between w-full bg-gradient-to-b from-black/80 to-transparent">
                
                {/* Coordinates or City badge */}
                <div className="backdrop-blur-md bg-black/50 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-mono text-gray-300">
                  MAP MOCK UP: {selectedShowroom.city.toUpperCase()}
                </div>

                {/* Auto location button */}
                <button
                  onClick={triggerGeolocation}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold uppercase tracking-wider backdrop-blur-md transition ${
                    isOmoda 
                      ? 'bg-omoda-cyan/15 border-omoda-cyan/30 text-omoda-cyan' 
                      : 'bg-jaecoo-emerald/15 border-jaecoo-emerald/30 text-jaecoo-emerald'
                  }`}
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Tìm vị trí của tôi</span>
                </button>
              </div>

              {/* Map Zoom Widgets (Right Side) */}
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 flex flex-col space-y-2">
                <button 
                  onClick={() => setMapZoom(z => Math.min(z + 0.1, 1.5))}
                  className="w-8 h-8 bg-black/60 border border-white/10 hover:bg-black text-white rounded-lg flex items-center justify-center text-sm font-bold backdrop-blur-sm"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setMapZoom(z => Math.max(z - 0.1, 0.7))}
                  className="w-8 h-8 bg-black/60 border border-white/10 hover:bg-black text-white rounded-lg flex items-center justify-center text-sm font-bold backdrop-blur-sm"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
              </div>

              {/* Map Footer: Current Active Showroom Label */}
              <div className="relative z-10 p-4 bg-gradient-to-t from-black to-transparent w-full flex items-end justify-between">
                <div className="text-left">
                  <span className="block text-[10px] text-gray-400 uppercase tracking-widest">Đang chọn trên bản đồ</span>
                  <span className="text-sm font-bold font-outfit text-white uppercase">{selectedShowroom.name}</span>
                </div>
                <div className="text-xs text-gray-500 font-mono">
                  LAT: {(21.07 + selectedShowroom.coords.x/500).toFixed(4)}N / LON: {(105.78 + selectedShowroom.coords.y/500).toFixed(4)}E
                </div>
              </div>

            </div>

            {/* DIRECTORY SHOWROOM SEARCH & LIST */}
            <div className="rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-md flex-grow flex flex-col justify-between">
              
              <div>
                {/* Search Inputs */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                  
                  {/* Search query box */}
                  <div className="relative flex-grow">
                    <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Tìm theo tên đại lý hoặc địa chỉ..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={`w-full bg-black/30 border border-white/15 pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm text-gray-200 outline-none transition ${outlineFocus}`}
                    />
                  </div>

                  {/* Province filter dropdown */}
                  <select
                    value={selectedProvince}
                    onChange={(e) => setSelectedProvince(e.target.value)}
                    className={`bg-black/30 border border-white/15 px-4 py-3 rounded-xl text-xs sm:text-sm text-gray-200 outline-none transition sm:w-44 ${outlineFocus}`}
                  >
                    {provinces.map((prov) => (
                      <option key={prov} value={prov} className="bg-[#121212]">{prov}</option>
                    ))}
                  </select>
                </div>

                {/* Showrooms Listing (Filtered) */}
                <div className="space-y-3 max-h-72 sm:max-h-80 overflow-y-auto pr-1">
                  {filteredShowrooms.length > 0 ? (
                    filteredShowrooms.map((sr) => {
                      const isActive = selectedShowroom.id === sr.id;
                      return (
                        <div
                          key={sr.id}
                          onClick={() => setSelectedShowroom(sr)}
                          className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-300 ${
                            isActive
                              ? isOmoda 
                                ? 'border-omoda-cyan bg-omoda-cyan/5 shadow-[inset_0_0_10px_rgba(0,242,254,0.03)]' 
                                : 'border-jaecoo-bronze bg-jaecoo-emerald/5 shadow-[inset_0_0_10px_rgba(0,128,96,0.03)]'
                              : 'border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/15'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <h4 className="font-bold text-sm sm:text-base font-outfit uppercase tracking-wide text-white">
                              {sr.name}
                            </h4>
                            <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-400`}>
                              {sr.city}
                            </span>
                          </div>

                          <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                            {sr.address}
                          </p>

                          <div className="flex flex-wrap gap-4 mt-3 pt-3 border-t border-white/5 text-[10px] sm:text-xs text-gray-400">
                            <span className="flex items-center space-x-1">
                              <Phone className="w-3.5 h-3.5 text-gray-500" />
                              <span>{sr.phone}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3.5 h-3.5 text-gray-500" />
                              <span>{sr.hours}</span>
                            </span>
                          </div>

                          {/* Directions trigger link inside list card */}
                          {isActive && (
                            <motion.button
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                triggerDirections(sr);
                              }}
                              className={`w-full mt-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all duration-300 ${buttonGradient}`}
                            >
                              <Navigation className="w-3.5 h-3.5" />
                              <span>Nhận Chỉ Đường</span>
                            </motion.button>
                          )}

                        </div>
                      );
                    })
                  ) : (
                    <div className="py-8 text-center text-sm text-gray-500">
                      Không tìm thấy đại lý nào phù hợp với bộ lọc tìm kiếm.
                    </div>
                  )}
                </div>
              </div>

              {/* Showroom Count Tag */}
              <div className="mt-6 pt-4 border-t border-white/5 text-right">
                <span className="text-xs text-gray-500">
                  Hiển thị <span className={textTheme}>{filteredShowrooms.length}</span> đại lý hoạt động
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
