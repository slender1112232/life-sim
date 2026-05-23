import React from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, TrendingUp, Truck, GraduationCap, Sparkles, Zap, 
  Heart, Check, AlertCircle, X 
} from 'lucide-react';

interface WikiTabProps {
  onClose: () => void;
}

const WikiTab: React.FC<WikiTabProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-md overflow-y-auto px-3 py-4 sm:p-8 flex items-start justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="w-full max-w-4xl bg-zinc-950 border border-white/10 rounded-2xl p-4 sm:p-8 shadow-2xl relative my-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 active:scale-95 transition-all touch-target"
          aria-label="Đóng"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6 sm:mb-8 pr-12">
          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 flex-shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-2xl font-black text-white tracking-tight">Cơ chế Simulator Wiki</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-0.5">Cẩm nang sinh tồn</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Kinh tế Section */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-300 uppercase tracking-widest text-shadow-premium">
              <TrendingUp className="w-4 h-4" /> Kinh tế & Thuế
            </h3>
            <div className="relative overflow-hidden bg-zinc-900/40 backdrop-blur-md border border-white/10 p-4 rounded-xl space-y-3 shadow-md group">
              {/* Card Background Photo */}
              <div className="absolute inset-0 z-0 pointer-events-none">
                <img
                  src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=92"
                  alt=""
                  className="w-full h-full object-cover opacity-[0.20] group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/65 to-zinc-950/20" />
              </div>
              <div className="relative z-10 space-y-3">
                <p className="text-xs text-slate-200 leading-relaxed text-shadow-subtle">
                  Hệ thống thuế TNCN được tính lũy tiến, ngoài ra bạn có thể quản lý tài sản linh hoạt:
                </p>
                <ul className="space-y-2">
                  <li className="flex justify-between text-xs font-bold py-1 border-b border-white/5">
                    <span className="text-slate-300 text-shadow-subtle">Lương trên 30tr/tháng</span>
                    <span className="text-red-300 text-shadow-premium">Thuế 20%</span>
                  </li>
                  <li className="flex justify-between text-xs font-bold py-1 border-b border-white/5">
                    <span className="text-slate-300 text-shadow-subtle">Thanh lý tài sản cũ</span>
                    <span className="text-emerald-300 text-shadow-premium">Hoàn phí 70%</span>
                  </li>
                  <li className="flex justify-between text-xs font-bold py-1 border-b border-white/5">
                    <span className="text-slate-300 text-shadow-subtle">Buff Thu nhập (IQ)</span>
                    <span className="text-blue-300 text-shadow-premium">100 IQ = +0% | 200 IQ = +10%</span>
                  </li>
                </ul>
                <p className="text-[10px] text-slate-400 italic text-shadow-subtle">
                  * Thu nhập từ công việc được nhân hệ số dựa trên chỉ số IQ của bạn.
                </p>
              </div>
            </div>

            <h3 className="flex items-center gap-2 text-xs sm:text-sm font-black text-indigo-300 uppercase tracking-widest pt-2 text-shadow-premium">
              <Truck className="w-4 h-4" /> Giao thông & Cơ hội
            </h3>
            <div className="relative overflow-hidden bg-zinc-900/40 backdrop-blur-md border border-white/10 p-4 rounded-xl space-y-3 shadow-md group">
              {/* Card Background Photo */}
              <div className="absolute inset-0 z-0 pointer-events-none">
                <img
                  src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=92"
                  alt=""
                  className="w-full h-full object-cover opacity-[0.20] group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/65 to-zinc-950/20" />
              </div>
              <div className="relative z-10 space-y-3">
                <p className="text-xs text-slate-200 leading-relaxed text-shadow-subtle">
                  Phương tiện di chuyển ảnh hưởng trực tiếp đến số lượng việc làm Freelancer (Cộng dồn thông minh):
                </p>
                <ul className="space-y-2">
                  <li className="text-xs text-slate-300 flex items-start gap-2 text-shadow-subtle">
                    <Check className="w-3.5 h-3.5 text-indigo-400 mt-0.5 flex-shrink-0" /> 
                    <span><b className="text-white">Cơ chế Cộng dồn:</b> Buff từ Lối sống + Buff từ Xe sở hữu thực tế.</span>
                  </li>
                  <li className="text-xs text-slate-300 flex items-start gap-2 text-shadow-subtle">
                    <Check className="w-3.5 h-3.5 text-indigo-400 mt-0.5 flex-shrink-0" /> 
                    <span><b className="text-white">Bằng lái:</b> Cần bằng A1/A2 cho Xe máy và B1/B2 cho Ô tô để nhận Buff.</span>
                  </li>
                  <li className="text-xs text-slate-300 flex items-start gap-2 text-shadow-subtle">
                    <Check className="w-3.5 h-3.5 text-indigo-400 mt-0.5 flex-shrink-0" /> 
                    <span><b className="text-white">Mặc định (Đi bộ):</b> 2 việc phổ thông, 1 việc kỹ năng.</span>
                  </li>
                  <li className="text-xs text-slate-300 flex items-start gap-2 text-shadow-subtle">
                    <Check className="w-3.5 h-3.5 text-indigo-400 mt-0.5 flex-shrink-0" /> 
                    <span><b className="text-white">Xe hơi (Tối đa):</b> Có thể mở khóa lên tới 12-16 vị trí công việc.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Giáo dục Section */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs sm:text-sm font-black text-blue-300 uppercase tracking-widest text-shadow-premium">
              <GraduationCap className="w-4 h-4" /> Giáo dục & Đặc quyền
            </h3>
            <div className="relative overflow-hidden bg-zinc-900/40 backdrop-blur-md border border-white/10 p-4 rounded-xl space-y-4 shadow-md group">
              {/* Card Background Photo */}
              <div className="absolute inset-0 z-0 pointer-events-none">
                <img
                  src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=92"
                  alt=""
                  className="w-full h-full object-cover opacity-[0.20] group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/65 to-zinc-950/20" />
              </div>
              <div className="relative z-10 space-y-4">
                <div>
                  <div className="text-xs font-black text-white uppercase mb-1 text-shadow-premium">Trường Công lập</div>
                  <p className="text-xs text-slate-300 text-shadow-subtle">Học phí rẻ, phù hợp cho giai đoạn đầu game. Thời gian học tiêu chuẩn.</p>
                </div>
                <div className="pt-2.5 border-t border-white/5">
                  <div className="text-xs font-black text-emerald-300 uppercase mb-1 text-shadow-premium">Cơ chế Học phí theo kỳ</div>
                  <p className="text-xs text-slate-300 text-shadow-subtle">Bạn không cần đóng toàn bộ tiền một lần. Học phí được chia nhỏ và đóng theo từng quý (mỗi 90 ngày). Nếu không đóng học phí đúng hạn, tiến trình học sẽ bị tạm dừng.</p>
                </div>
                <div className="pt-2.5 border-t border-white/5">
                  <div className="text-xs font-black text-purple-300 uppercase mb-1.5 text-shadow-premium">Trường Dân lập (Chất lượng cao)</div>
                  <ul className="space-y-1.5">
                    <li className="text-xs text-slate-200 flex items-center gap-2 text-shadow-subtle">
                      <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> <span>Nhanh hơn 20% thời gian học</span>
                    </li>
                    <li className="text-xs text-slate-200 flex items-center gap-2 text-shadow-subtle">
                      <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> <span>+15% tỷ lệ đỗ mọi kỳ thi</span>
                    </li>
                    <li className="text-xs text-slate-200 flex items-center gap-2 text-shadow-subtle">
                      <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> <span>Nhận "Elite Network" sau khi tốt nghiệp ĐH/PHD</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-2.5 border-t border-white/5">
                  <div className="text-xs font-black text-blue-300 uppercase mb-1.5 text-shadow-premium">Phần thưởng Khuyến học</div>
                  <ul className="space-y-1 text-xs text-slate-300">
                    <li className="flex justify-between border-b border-white/5 pb-1 text-shadow-subtle"><span>Lớp 10 (Bà nội mừng)</span> <span className="text-emerald-300 font-extrabold">300k</span></li>
                    <li className="flex justify-between border-b border-white/5 pb-1 text-shadow-subtle"><span>Lớp 11 (Ông hàng xóm)</span> <span className="text-emerald-300 font-extrabold">500k</span></li>
                    <li className="flex justify-between border-b border-white/5 pb-1 text-shadow-subtle"><span>Lớp 12 (Họ hàng mừng)</span> <span className="text-emerald-300 font-extrabold">2M</span></li>
                    <li className="flex justify-between border-b border-white/5 pb-1 text-shadow-subtle"><span>Trung cấp / Nghề</span> <span className="text-emerald-300 font-extrabold">3M</span></li>
                    <li className="flex justify-between border-b border-white/5 pb-1 text-shadow-subtle"><span>Đại học (Cử nhân)</span> <span className="text-emerald-300 font-extrabold">8M</span></li>
                    <li className="flex justify-between pb-1 text-shadow-subtle"><span>Tiến sĩ (PHD)</span> <span className="text-emerald-300 font-extrabold">20M</span></li>
                  </ul>
                </div>
                <div className="pt-2.5 border-t border-white/5">
                  <div className="text-xs font-black text-red-300 uppercase mb-1 text-shadow-premium">Cơ chế Hối lộ (Bribe)</div>
                  <ul className="space-y-1.5">
                    <li className="text-xs text-slate-300 flex items-start gap-2 text-shadow-subtle">
                      <AlertCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5" /> 
                      <span><b className="text-white">Rủi ro 30%:</b> Bị bắt sẽ phạt 1tr và trừ 10 EQ.</span>
                    </li>
                    <li className="text-xs text-slate-300 flex items-start gap-2 text-shadow-subtle">
                      <AlertCircle className="w-3.5 h-3.5 text-orange-400 flex-shrink-0 mt-0.5" /> 
                      <span><b className="text-white">Cắt thưởng:</b> Phụ huynh sẽ không thưởng tiền nếu hối lộ.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Elite Network Section */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs sm:text-sm font-black text-purple-300 uppercase tracking-widest text-shadow-premium">
              <Sparkles className="w-4 h-4" /> Mạng lưới Elite (Elite Network)
            </h3>
            <div className="relative overflow-hidden bg-purple-950/10 backdrop-blur-md border border-purple-500/30 p-4 rounded-xl shadow-md group">
              {/* Card Background Photo */}
              <div className="absolute inset-0 z-0 pointer-events-none">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=92"
                  alt=""
                  className="w-full h-full object-cover opacity-[0.20] group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/65 to-zinc-950/20" />
              </div>
              <div className="relative z-10 space-y-3">
                <p className="text-xs text-slate-200 leading-relaxed mb-4 text-shadow-subtle">
                  Kỹ năng độc quyền dành cho những người tốt nghiệp hệ Dân lập cao cấp.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-black/40 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                    <div className="text-[10px] text-slate-400 font-black uppercase mb-1 text-shadow-subtle">Thu nhập</div>
                    <div className="text-base font-black text-emerald-300 text-shadow-premium">+15%</div>
                    <div className="text-[9px] text-slate-400 font-bold uppercase mt-1 text-shadow-subtle">Tổng lương nhận</div>
                  </div>
                  <div className="bg-black/40 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                    <div className="text-[10px] text-slate-400 font-black uppercase mb-1 text-shadow-subtle">Phỏng vấn</div>
                    <div className="text-base font-black text-blue-300 text-shadow-premium">+2 lần sai</div>
                    <div className="text-[9px] text-slate-400 font-bold uppercase mt-1 text-shadow-subtle">Cơ hội việc làm</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Kỹ năng & Thư viện */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs sm:text-sm font-black text-orange-300 uppercase tracking-widest text-shadow-premium">
              <Zap className="w-4 h-4" /> Học tập & Kỹ năng
            </h3>
            <div className="relative overflow-hidden bg-zinc-900/40 backdrop-blur-md border border-white/10 p-4 rounded-xl space-y-4 shadow-md group">
              {/* Card Background Photo */}
              <div className="absolute inset-0 z-0 pointer-events-none">
                <img
                  src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=92"
                  alt=""
                  className="w-full h-full object-cover opacity-[0.20] group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/65 to-zinc-950/20" />
              </div>
              <div className="relative z-10 space-y-4">
                <div>
                  <div className="text-xs font-black text-white uppercase mb-1 text-shadow-premium">Học tăng cường</div>
                  <p className="text-xs text-slate-300 text-shadow-subtle">Chi phí 50.000đ/ngày nhưng nhân đôi (x2) tốc độ hoàn thành khóa học.</p>
                </div>
                <div className="pt-2 border-t border-white/5">
                  <div className="text-xs font-black text-white uppercase mb-1 text-shadow-premium">Thư viện 180 ngày</div>
                  <p className="text-xs text-slate-300 text-shadow-subtle">Danh mục sách được làm mới mỗi 6 tháng (180 ngày). Hãy săn tìm các đầu sách hiếm!</p>
                </div>
                <div className="pt-2 border-t border-white/5">
                  <div className="text-xs font-black text-emerald-300 uppercase mb-1 text-shadow-premium">Freelancer (90 - 165 ngày)</div>
                  <p className="text-xs text-slate-300 text-shadow-subtle">Danh sách việc làm Freelancer tự động làm mới định kỳ. Chế độ ăn uống tốt hơn sẽ giúp kéo dài thời hạn công việc. Có thể dùng <b>Môi giới</b> để làm mới ngay lập tức.</p>
                </div>
                <div className="pt-2 border-t border-white/5">
                  <div className="text-xs font-black text-blue-300 uppercase mb-1 text-shadow-premium">Bằng lái & Chứng chỉ</div>
                  <p className="text-xs text-slate-300 text-shadow-subtle">Một số công việc và phương tiện yêu cầu Bằng lái (A1, B2) hoặc Chứng chỉ nghề. Hãy hoàn thành khóa học trong Thư viện và vượt qua kỳ thi để sở hữu chúng.</p>
                </div>
                <div className="pt-2 border-t border-white/5">
                  <div className="text-xs font-black text-orange-300 uppercase mb-1 text-shadow-premium">Sách đặc biệt (Risky)</div>
                  <p className="text-xs text-slate-300 italic text-shadow-subtle">Một số cuốn sách có thể kích hoạt sự kiện ngay khi đọc (Trúng số, hack bank...). Hãy cẩn thận!</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 border-t border-white/5 pt-6">
          {/* Mẹo & Buff ẩn */}
          <div className="space-y-4 md:col-span-2">
            <h3 className="flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-300 uppercase tracking-widest text-shadow-premium">
              <Heart className="w-4 h-4" /> Mẹo & Chỉ số ẩn
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-zinc-900/40 backdrop-blur-md border border-white/10 p-3.5 rounded-xl hover:border-white/20 transition-all">
                <div className="text-xs font-black text-orange-300 uppercase mb-1 text-shadow-premium">Chế độ Ăn uống</div>
                <p className="text-xs text-slate-300 leading-relaxed text-shadow-subtle">Cấp độ ăn uống cao hơn sẽ <b className="text-white">thay thế</b> mức thấp. Tăng <b className="text-emerald-300">5-15%</b> tỷ lệ đỗ thi và kéo dài thời hạn Freelancer thêm <b className="text-emerald-300">15-75 ngày</b>. <span className="text-orange-300/90 font-bold">(Nhà hàng sang trọng yêu cầu Âu phục, Đầu bếp riêng yêu cầu Nhà riêng)</span></p>
              </div>
              <div className="bg-zinc-900/40 backdrop-blur-md border border-white/10 p-3.5 rounded-xl hover:border-white/20 transition-all">
                <div className="text-xs font-black text-blue-300 uppercase mb-1 text-shadow-premium">Môi trường Cư trú</div>
                <p className="text-xs text-slate-300 leading-relaxed text-shadow-subtle">Nơi ở chất lượng cao (Căn hộ trở lên) giúp tăng <b className="text-blue-300">10-30%</b> tỷ lệ đỗ thi và tăng tốc độ học tập lên tới <b className="text-blue-300">1.2x - 1.6x</b>.</p>
              </div>
              <div className="bg-zinc-900/40 backdrop-blur-md border border-white/10 p-3.5 rounded-xl hover:border-white/20 transition-all">
                <div className="text-xs font-black text-emerald-300 uppercase mb-1 text-shadow-premium">Thói quen Đọc sách</div>
                <p className="text-xs text-slate-300 leading-relaxed text-shadow-subtle">Sở hữu kỹ năng "Đọc sách" tăng vĩnh viễn <b className="text-emerald-300">5%</b> tỷ lệ đỗ thi và giảm 15% thời gian học các kỹ năng khác.</p>
              </div>
              <div className="bg-zinc-900/40 backdrop-blur-md border border-white/10 p-3.5 rounded-xl hover:border-white/20 transition-all">
                <div className="text-xs font-black text-blue-300 uppercase mb-1 text-shadow-premium">Tư duy Hệ thống</div>
                <p className="text-xs text-slate-300 leading-relaxed text-shadow-subtle">Sở hữu "Tư duy Hệ thống" giảm <b className="text-blue-300">15%</b> phí bảo trì tài sản, thêm <b className="text-blue-300">1 cơ hội sai</b> phỏng vấn và giảm <b className="text-blue-300">5%</b> thời gian học.</p>
              </div>
              <div className="bg-zinc-900/40 backdrop-blur-md border border-white/10 p-3.5 rounded-xl hover:border-white/20 transition-all">
                <div className="text-xs font-black text-indigo-300 uppercase mb-1 text-shadow-premium">Chỉ số EQ & Thăng tiến</div>
                <p className="text-xs text-slate-300 leading-relaxed text-shadow-subtle">EQ cao giúp bạn xử lý các tình huống xã hội tốt hơn. EQ ảnh hưởng trực tiếp đến tốc độ <b className="text-indigo-300">thăng chức</b>.</p>
              </div>
              <div className="bg-zinc-900/40 backdrop-blur-md border border-white/10 p-3.5 rounded-xl hover:border-white/20 transition-all">
                <div className="text-xs font-black text-slate-300 uppercase mb-1 text-shadow-premium">Tối ưu Mobile</div>
                <p className="text-xs text-slate-300 leading-relaxed text-shadow-subtle">Để mượt mà, các hiệu ứng đổ bóng nặng, làm mờ (blur) và hoạt ảnh liên tục tự động giảm thiểu trên mobile.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden mt-6 p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl group">
          {/* Card Background Photo */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=92"
              alt=""
              className="w-full h-full object-cover opacity-[0.12] group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent" />
          </div>
          <div className="relative z-10">
            <h4 className="text-xs font-black text-amber-300 uppercase tracking-widest mb-1.5 flex items-center gap-2 text-shadow-premium">
              <AlertCircle className="w-3.5 h-3.5" /> Lưu ý về Sự kiện ngẫu nhiên
            </h4>
            <p className="text-xs text-slate-200 leading-relaxed text-shadow-subtle">
              Mỗi 50 ngày có 30% xảy ra sự kiện ngẫu nhiên. Ngoài ra, đọc <b className="text-amber-300">sách đặc biệt</b> trong thư viện cũng kích hoạt sự kiện tức thì. Hãy duy trì dự phòng 10-20tr để an toàn trước các mức phạt nặng.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default WikiTab;
