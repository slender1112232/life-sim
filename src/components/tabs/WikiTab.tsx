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
            <h3 className="flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-400 uppercase tracking-widest">
              <TrendingUp className="w-4 h-4" /> Kinh tế & Thuế
            </h3>
            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl space-y-3 shadow-md">
              <p className="text-xs text-slate-300 leading-relaxed">
                Hệ thống thuế TNCN được tính lũy tiến, ngoài ra bạn có thể quản lý tài sản linh hoạt:
              </p>
              <ul className="space-y-2">
                <li className="flex justify-between text-xs font-bold py-1 border-b border-white/5">
                  <span className="text-slate-400">Lương trên 30tr/tháng</span>
                  <span className="text-red-400">Thuế 20%</span>
                </li>
                <li className="flex justify-between text-xs font-bold py-1 border-b border-white/5">
                  <span className="text-slate-400">Thanh lý tài sản cũ</span>
                  <span className="text-emerald-400">Hoàn phí 70%</span>
                </li>
                <li className="flex justify-between text-xs font-bold py-1 border-b border-white/5">
                  <span className="text-slate-400">Buff Thu nhập (IQ)</span>
                  <span className="text-blue-400">100 IQ = +0% | 200 IQ = +10%</span>
                </li>
              </ul>
              <p className="text-[10px] text-slate-500 italic">
                * Thu nhập từ công việc được nhân hệ số dựa trên chỉ số IQ của bạn.
              </p>
            </div>

            <h3 className="flex items-center gap-2 text-xs sm:text-sm font-black text-indigo-400 uppercase tracking-widest pt-2">
              <Truck className="w-4 h-4" /> Giao thông & Cơ hội
            </h3>
            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl space-y-3 shadow-md">
              <p className="text-xs text-slate-300 leading-relaxed">
                Phương tiện di chuyển ảnh hưởng trực tiếp đến số lượng việc làm Freelancer (Cộng dồn thông minh):
              </p>
              <ul className="space-y-2">
                <li className="text-xs text-slate-400 flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-500 mt-0.5 flex-shrink-0" /> 
                  <span><b>Cơ chế Cộng dồn:</b> Buff từ Lối sống + Buff từ Xe sở hữu thực tế.</span>
                </li>
                <li className="text-xs text-slate-400 flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-500 mt-0.5 flex-shrink-0" /> 
                  <span><b>Bằng lái:</b> Cần bằng A1/A2 cho Xe máy và B1/B2 cho Ô tô để nhận Buff.</span>
                </li>
                <li className="text-xs text-slate-400 flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-500 mt-0.5 flex-shrink-0" /> 
                  <span><b>Mặc định (Đi bộ):</b> 2 việc phổ thông, 1 việc kỹ năng.</span>
                </li>
                <li className="text-xs text-slate-400 flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-500 mt-0.5 flex-shrink-0" /> 
                  <span><b>Xe hơi (Tối đa):</b> Có thể mở khóa lên tới 12-16 vị trí công việc.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Giáo dục Section */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs sm:text-sm font-black text-blue-400 uppercase tracking-widest">
              <GraduationCap className="w-4 h-4" /> Giáo dục & Đặc quyền
            </h3>
            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl space-y-4 shadow-md">
              <div>
                <div className="text-xs font-black text-white uppercase mb-1">Trường Công lập</div>
                <p className="text-xs text-slate-400">Học phí rẻ, phù hợp cho giai đoạn đầu game. Thời gian học tiêu chuẩn.</p>
              </div>
              <div className="pt-2.5 border-t border-white/5">
                <div className="text-xs font-black text-emerald-400 uppercase mb-1">Cơ chế Học phí theo kỳ</div>
                <p className="text-xs text-slate-400">Bạn không cần đóng toàn bộ tiền một lần. Học phí được chia nhỏ và đóng theo từng quý (mỗi 90 ngày). Nếu không đóng học phí đúng hạn, tiến trình học sẽ bị tạm dừng.</p>
              </div>
              <div className="pt-2.5 border-t border-white/5">
                <div className="text-xs font-black text-purple-400 uppercase mb-1.5">Trường Dân lập (Chất lượng cao)</div>
                <ul className="space-y-1.5">
                  <li className="text-xs text-slate-300 flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" /> <span>Nhanh hơn 20% thời gian học</span>
                  </li>
                  <li className="text-xs text-slate-300 flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" /> <span>+15% tỷ lệ đỗ mọi kỳ thi</span>
                  </li>
                  <li className="text-xs text-slate-300 flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" /> <span>Nhận "Elite Network" sau khi tốt nghiệp ĐH/PHD</span>
                  </li>
                </ul>
              </div>
              <div className="pt-2.5 border-t border-white/5">
                <div className="text-xs font-black text-blue-400 uppercase mb-1.5">Phần thưởng Khuyến học</div>
                <ul className="space-y-1 text-xs text-slate-400">
                  <li className="flex justify-between border-b border-white/5 pb-1"><span>Lớp 10 (Bà nội mừng)</span> <span className="text-emerald-400">300k</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-1"><span>Lớp 11 (Ông hàng xóm)</span> <span className="text-emerald-400">500k</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-1"><span>Lớp 12 (Họ hàng mừng)</span> <span className="text-emerald-400">2M</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-1"><span>Trung cấp / Nghề</span> <span className="text-emerald-400">3M</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-1"><span>Đại học (Cử nhân)</span> <span className="text-emerald-400">8M</span></li>
                  <li className="flex justify-between pb-1"><span>Tiến sĩ (PHD)</span> <span className="text-emerald-400">20M</span></li>
                </ul>
              </div>
              <div className="pt-2.5 border-t border-white/5">
                <div className="text-xs font-black text-red-400 uppercase mb-1">Cơ chế Hối lộ (Bribe)</div>
                <ul className="space-y-1.5">
                  <li className="text-xs text-slate-300 flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 text-red-500 flex-shrink-0 mt-0.5" /> 
                    <span><b>Rủi ro 30%:</b> Bị bắt sẽ phạt 1tr và trừ 10 EQ.</span>
                  </li>
                  <li className="text-xs text-slate-300 flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 text-orange-500 flex-shrink-0 mt-0.5" /> 
                    <span><b>Cắt thưởng:</b> Phụ huynh sẽ không thưởng tiền nếu hối lộ.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Elite Network Section */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs sm:text-sm font-black text-purple-400 uppercase tracking-widest">
              <Sparkles className="w-4 h-4" /> Mạng lưới Elite (Elite Network)
            </h3>
            <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20 p-4 rounded-xl shadow-md">
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Kỹ năng độc quyền dành cho những người tốt nghiệp hệ Dân lập cao cấp.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-black/20 p-3 rounded-lg border border-white/5">
                  <div className="text-[10px] text-slate-500 font-black uppercase mb-1">Thu nhập</div>
                  <div className="text-base font-black text-emerald-400">+15%</div>
                  <div className="text-[9px] text-slate-500 font-bold uppercase mt-1">Tổng lương nhận</div>
                </div>
                <div className="bg-black/20 p-3 rounded-lg border border-white/5">
                  <div className="text-[10px] text-slate-500 font-black uppercase mb-1">Phỏng vấn</div>
                  <div className="text-base font-black text-blue-400">+2 lần sai</div>
                  <div className="text-[9px] text-slate-500 font-bold uppercase mt-1">Cơ hội việc làm</div>
                </div>
              </div>
            </div>
          </div>

          {/* Kỹ năng & Thư viện */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs sm:text-sm font-black text-orange-400 uppercase tracking-widest">
              <Zap className="w-4 h-4" /> Học tập & Kỹ năng
            </h3>
            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl space-y-4 shadow-md">
              <div>
                <div className="text-xs font-black text-white uppercase mb-1">Học tăng cường</div>
                <p className="text-xs text-slate-400">Chi phí 50.000đ/ngày nhưng nhân đôi (x2) tốc độ hoàn thành khóa học.</p>
              </div>
              <div className="pt-2 border-t border-white/5">
                <div className="text-xs font-black text-white uppercase mb-1">Thư viện 180 ngày</div>
                <p className="text-xs text-slate-400">Danh mục sách được làm mới mỗi 6 tháng (180 ngày). Hãy săn tìm các đầu sách hiếm!</p>
              </div>
              <div className="pt-2 border-t border-white/5">
                <div className="text-xs font-black text-emerald-400 uppercase mb-1">Freelancer (90 - 165 ngày)</div>
                <p className="text-xs text-slate-400">Danh sách việc làm Freelancer tự động làm mới định kỳ. Chế độ ăn uống tốt hơn sẽ giúp kéo dài thời hạn công việc. Có thể dùng <b>Môi giới</b> để làm mới ngay lập tức.</p>
              </div>
              <div className="pt-2 border-t border-white/5">
                <div className="text-xs font-black text-blue-400 uppercase mb-1">Bằng lái & Chứng chỉ</div>
                <p className="text-xs text-slate-400">Một số công việc và phương tiện yêu cầu Bằng lái (A1, B2) hoặc Chứng chỉ nghề. Hãy hoàn thành khóa học trong Thư viện và vượt qua kỳ thi để sở hữu chúng.</p>
              </div>
              <div className="pt-2 border-t border-white/5">
                <div className="text-xs font-black text-orange-400 uppercase mb-1">Sách đặc biệt (Risky)</div>
                <p className="text-xs text-slate-400 italic">Một số cuốn sách có thể kích hoạt sự kiện ngay khi đọc (Trúng số, hack bank...). Hãy cẩn thận!</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 border-t border-white/5 pt-6">
          {/* Mẹo & Buff ẩn */}
          <div className="space-y-4 md:col-span-2">
            <h3 className="flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-400 uppercase tracking-widest">
              <Heart className="w-4 h-4" /> Mẹo & Chỉ số ẩn
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white/[0.02] border border-white/5 p-3.5 rounded-xl">
                <div className="text-xs font-black text-orange-400 uppercase mb-1">Chế độ Ăn uống</div>
                <p className="text-xs text-slate-400 leading-relaxed">Cấp độ ăn uống cao hơn sẽ <b>thay thế</b> mức thấp. Tăng <b>5-15%</b> tỷ lệ đỗ thi và kéo dài thời hạn Freelancer thêm <b>15-75 ngày</b>.</p>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-3.5 rounded-xl">
                <div className="text-xs font-black text-blue-400 uppercase mb-1">Môi trường Cư trú</div>
                <p className="text-xs text-slate-400 leading-relaxed">Nơi ở chất lượng cao (Căn hộ trở lên) giúp tăng <b>10-30%</b> tỷ lệ đỗ thi và tăng tốc độ học tập lên tới <b>1.2x - 1.6x</b>.</p>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-3.5 rounded-xl">
                <div className="text-xs font-black text-emerald-400 uppercase mb-1">Thói quen Đọc sách</div>
                <p className="text-xs text-slate-400 leading-relaxed">Sở hữu kỹ năng "Đọc sách" tăng vĩnh viễn <b>5%</b> tỷ lệ đỗ thi và giảm 15% thời gian học các kỹ năng khác.</p>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-3.5 rounded-xl">
                <div className="text-xs font-black text-blue-400 uppercase mb-1">Tư duy Hệ thống</div>
                <p className="text-xs text-slate-400 leading-relaxed">Sở hữu "Tư duy Hệ thống" giảm <b>15%</b> phí bảo trì tài sản, thêm <b>1 cơ hội sai</b> phỏng vấn và giảm <b>5%</b> thời gian học.</p>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-3.5 rounded-xl">
                <div className="text-xs font-black text-blue-500 uppercase mb-1">Chỉ số EQ & Thăng tiến</div>
                <p className="text-xs text-slate-400 leading-relaxed">EQ cao giúp bạn xử lý các tình huống xã hội tốt hơn. EQ ảnh hưởng trực tiếp đến tốc độ <b>thăng chức</b>.</p>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-3.5 rounded-xl">
                <div className="text-xs font-black text-indigo-400 uppercase mb-1">Tối ưu Mobile</div>
                <p className="text-xs text-slate-400 leading-relaxed">Để mượt mà, các hiệu ứng đổ bóng nặng, làm mờ (blur) và hoạt ảnh liên tục tự động giảm thiểu trên mobile.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-500/5 border border-blue-500/10 rounded-xl">
          <h4 className="text-xs font-black text-blue-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
            <AlertCircle className="w-3.5 h-3.5" /> Lưu ý về Sự kiện ngẫu nhiên
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Mỗi 50 ngày có 30% xảy ra sự kiện ngẫu nhiên. Ngoài ra, đọc <b>sách đặc biệt</b> trong thư viện cũng kích hoạt sự kiện tức thì. Hãy duy trì dự phòng 10-20tr để an toàn trước các mức phạt nặng.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default WikiTab;
