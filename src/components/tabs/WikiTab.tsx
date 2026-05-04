import React from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, TrendingUp, Truck, GraduationCap, Sparkles, Zap, 
  Heart, Check, AlertCircle 
} from 'lucide-react';

const WikiTab: React.FC = () => {
  return (
    <motion.div
      key="wiki"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 pb-10"
    >
      <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-4 mb-8 sm:mb-10">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/10 rounded-xl sm:rounded-2xl flex items-center justify-center text-blue-400">
            <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h2 className="text-lg sm:text-2xl font-black text-white tracking-tight">Cơ chế Simulator Wiki</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-1">Cẩm nang sinh tồn</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Kinh tế Section */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-black text-emerald-400 uppercase tracking-widest">
              <TrendingUp className="w-4 h-4" /> Kinh tế & Thuế
            </h3>
            <div className="bg-white/[0.03] backdrop-blur-md border border-white/5 p-5 rounded-2xl space-y-3 shadow-lg">
              <p className="text-xs text-slate-300 leading-relaxed">
                Hệ thống thuế TNCN được tính lũy tiến, ngoài ra bạn có thể quản lý tài sản linh hoạt:
              </p>
              <ul className="space-y-2">
                <li className="flex justify-between text-[10px] font-bold py-1 border-b border-white/5">
                  <span className="text-slate-400">Lương trên 30tr/tháng</span>
                  <span className="text-red-400">Thuế 20%</span>
                </li>
                <li className="flex justify-between text-[10px] font-bold py-1 border-b border-white/5">
                  <span className="text-slate-400">Thanh lý tài sản cũ</span>
                  <span className="text-emerald-400">Hoàn phí 70%</span>
                </li>
                <li className="flex justify-between text-[10px] font-bold py-1 border-b border-white/5">
                  <span className="text-slate-400">Buff Thu nhập (IQ)</span>
                  <span className="text-blue-400">100 IQ = +0% | 200 IQ = +10%</span>
                </li>
              </ul>
              <p className="text-[10px] text-slate-500 italic">
                * Thu nhập từ công việc được nhân hệ số dựa trên chỉ số IQ của bạn.
              </p>
            </div>

            <h3 className="flex items-center gap-2 text-sm font-black text-indigo-400 uppercase tracking-widest pt-4">
              <Truck className="w-4 h-4" /> Giao thông & Cơ hội
            </h3>
            <div className="bg-white/[0.03] backdrop-blur-md border border-white/5 p-5 rounded-2xl space-y-3 shadow-lg">
              <p className="text-xs text-slate-300 leading-relaxed">
                Phương tiện di chuyển ảnh hưởng trực tiếp đến số lượng việc làm Freelancer (Cộng dồn thông minh):
              </p>
              <ul className="space-y-1.5">
                <li className="text-[9px] text-slate-400 flex items-center gap-2">
                  <Check className="w-3 h-3 text-indigo-500" /> <b>Cơ chế Cộng dồn:</b> Buff từ Lối sống + Buff từ Xe sở hữu thực tế.
                </li>
                <li className="text-[9px] text-slate-400 flex items-center gap-2">
                  <Check className="w-3 h-3 text-indigo-500" /> <b>Bằng lái:</b> Cần bằng A1/A2 cho Xe máy và B1/B2 cho Ô tô để nhận Buff.
                </li>
                <li className="text-[9px] text-slate-400 flex items-center gap-2">
                  <Check className="w-3 h-3 text-indigo-500" /> <b>Mặc định (Đi bộ):</b> 2 việc phổ thông, 1 việc kỹ năng.
                </li>
                <li className="text-[9px] text-slate-400 flex items-center gap-2">
                  <Check className="w-3 h-3 text-indigo-500" /> <b>Xe hơi (Tối đa):</b> Có thể mở khóa lên tới 12-16 vị trí công việc.
                </li>
              </ul>
            </div>
          </div>

          {/* Giáo dục Section */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-black text-blue-400 uppercase tracking-widest">
              <GraduationCap className="w-4 h-4" /> Giáo dục & Đặc quyền
            </h3>
            <div className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-4">
              <div>
                <div className="text-[10px] font-black text-white uppercase mb-2">Trường Công lập</div>
                <p className="text-[10px] text-slate-400">Học phí rẻ, phù hợp cho giai đoạn đầu game. Thời gian học tiêu chuẩn.</p>
              </div>
              <div className="pt-2 border-t border-white/5">
                <div className="text-[10px] font-black text-emerald-400 uppercase mb-2">Cơ chế Học phí theo kỳ</div>
                <p className="text-[10px] text-slate-400">Bạn không cần đóng toàn bộ tiền một lần. Học phí được chia nhỏ và đóng theo từng quý (mỗi 90 ngày). Nếu không đóng học phí đúng hạn, tiến trình học sẽ bị tạm dừng.</p>
              </div>
              <div className="pt-2 border-t border-white/5">
                <div className="text-[10px] font-black text-purple-400 uppercase mb-2">Trường Dân lập (Chất lượng cao)</div>
                <ul className="space-y-1.5">
                  <li className="text-[10px] text-slate-300 flex items-center gap-2">
                    <Check className="w-3 h-3 text-emerald-500" /> Nhanh hơn 20% thời gian học
                  </li>
                  <li className="text-[10px] text-slate-300 flex items-center gap-2">
                    <Check className="w-3 h-3 text-emerald-500" /> +15% tỷ lệ đỗ mọi kỳ thi
                  </li>
                  <li className="text-[10px] text-slate-300 flex items-center gap-2">
                    <Check className="w-3 h-3 text-emerald-500" /> Nhận "Elite Network" sau khi tốt nghiệp ĐH/PHD
                  </li>
                </ul>
              </div>
              <div className="pt-2 border-t border-white/5">
                <div className="text-[10px] font-black text-blue-400 uppercase mb-2">Phần thưởng Khuyến học</div>
                <ul className="space-y-1 text-[9px] text-slate-400">
                  <li className="flex justify-between border-b border-white/5 pb-1"><span>Lớp 10 (Bà nội mừng)</span> <span className="text-emerald-400">300k</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-1"><span>Lớp 11 (Ông hàng xóm)</span> <span className="text-emerald-400">500k</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-1"><span>Lớp 12 (Họ hàng mừng)</span> <span className="text-emerald-400">2M</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-1"><span>Trung cấp / Nghề</span> <span className="text-emerald-400">3M</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-1"><span>Đại học (Cử nhân)</span> <span className="text-emerald-400">8M</span></li>
                  <li className="flex justify-between pb-1"><span>Tiến sĩ (PHD)</span> <span className="text-emerald-400">20M</span></li>
                </ul>
              </div>
              <div className="pt-2 border-t border-white/5">
                <div className="text-[10px] font-black text-red-400 uppercase mb-2">Cơ chế Hối lộ (Bribe)</div>
                <ul className="space-y-1.5">
                  <li className="text-[10px] text-slate-300 flex items-center gap-2">
                    <AlertCircle className="w-3 h-3 text-red-500" /> <b>Rủi ro 30%:</b> Bị bắt sẽ phạt 1tr và trừ 10 EQ.
                  </li>
                  <li className="text-[10px] text-slate-300 flex items-center gap-2">
                    <AlertCircle className="w-3 h-3 text-orange-500" /> <b>Cắt thưởng:</b> Phụ huynh sẽ không thưởng tiền nếu hối lộ.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Elite Network Section */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-black text-purple-400 uppercase tracking-widest">
              <Sparkles className="w-4 h-4" /> Mạng lưới Elite (Elite Network)
            </h3>
            <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20 p-5 rounded-2xl">
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Kỹ năng độc quyền dành cho những người tốt nghiệp hệ Dân lập cao cấp.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                  <div className="text-[9px] text-slate-500 font-black uppercase mb-1">Thu nhập</div>
                  <div className="text-lg font-black text-emerald-400">+15%</div>
                  <div className="text-[8px] text-slate-500 font-bold uppercase mt-1">Tổng lương nhận</div>
                </div>
                <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                  <div className="text-[9px] text-slate-500 font-black uppercase mb-1">Phỏng vấn</div>
                  <div className="text-lg font-black text-blue-400">+2 lần sai</div>
                  <div className="text-[8px] text-slate-500 font-bold uppercase mt-1">Cơ hội việc làm</div>
                </div>
              </div>
            </div>
          </div>

          {/* Kỹ năng & Thư viện */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-black text-orange-400 uppercase tracking-widest">
              <Zap className="w-4 h-4" /> Học tập & Kỹ năng
            </h3>
            <div className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-4">
              <div>
                <div className="text-[10px] font-black text-white uppercase mb-2">Học tăng cường</div>
                <p className="text-[10px] text-slate-400">Chi phí 50.000đ/ngày nhưng nhân đôi (x2) tốc độ hoàn thành khóa học.</p>
              </div>
              <div>
                <div className="text-[10px] font-black text-white uppercase mb-2">Thư viện 180 ngày</div>
                <p className="text-[10px] text-slate-400">Danh mục sách được làm mới mỗi 6 tháng (180 ngày). Hãy săn tìm các đầu sách hiếm!</p>
              </div>
              <div>
                <div className="text-[10px] font-black text-emerald-400 uppercase mb-2">Freelancer (90 - 165 ngày)</div>
                <p className="text-[10px] text-slate-400">Danh sách việc làm Freelancer tự động làm mới định kỳ. Chế độ ăn uống tốt hơn sẽ giúp kéo dài thời hạn công việc. Có thể dùng <b>Môi giới</b> để làm mới ngay lập tức.</p>
              </div>
              <div>
                <div className="text-[10px] font-black text-blue-400 uppercase mb-2">Bằng lái & Chứng chỉ</div>
                <p className="text-[10px] text-slate-400">Một số công việc và phương tiện yêu cầu Bằng lái (A1, B2) hoặc Chứng chỉ nghề. Hãy hoàn thành khóa học trong Thư viện và vượt qua kỳ thi để sở hữu chúng.</p>
              </div>
              <div>
                <div className="text-[10px] font-black text-orange-400 uppercase mb-2">Sách đặc biệt (Risky)</div>
                <p className="text-[10px] text-slate-400 italic">Một số cuốn sách có thể kích hoạt sự kiện ngay khi đọc (Trúng số, hack bank...). Hãy cẩn thận!</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 border-t border-white/5 pt-8">
          {/* Mẹo & Buff ẩn */}
          <div className="space-y-4 md:col-span-2">
            <h3 className="flex items-center gap-2 text-sm font-black text-emerald-400 uppercase tracking-widest">
              <Heart className="w-4 h-4" /> Mẹo & Chỉ số ẩn
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white/5 border border-white/5 p-4 rounded-2xl">
                <div className="text-[10px] font-black text-orange-400 uppercase mb-1">Chế độ Ăn uống</div>
                <p className="text-[9px] text-slate-400 leading-relaxed">Cấp độ ăn uống cao hơn sẽ <b>thay thế</b> mức thấp. Tăng <b>5-15%</b> tỷ lệ đỗ thi và kéo dài thời hạn Freelancer thêm <b>15-75 ngày</b>.</p>
              </div>
              <div className="bg-white/5 border border-white/5 p-4 rounded-2xl">
                <div className="text-[10px] font-black text-blue-400 uppercase mb-1">Môi trường Cư trú</div>
                <p className="text-[9px] text-slate-400 leading-relaxed">Nơi ở chất lượng cao (Căn hộ trở lên) giúp tăng <b>10-30%</b> tỷ lệ đỗ thi và tăng tốc độ học tập lên tới <b>1.2x - 1.6x</b>.</p>
              </div>
              <div className="bg-white/5 border border-white/5 p-4 rounded-2xl">
                <div className="text-[10px] font-black text-emerald-400 uppercase mb-1">Thói quen Đọc sách</div>
                <p className="text-[9px] text-slate-400 leading-relaxed">Sở hữu kỹ năng "Đọc sách" tăng vĩnh viễn <b>5%</b> tỷ lệ đỗ thi và giảm 15% thời gian học các kỹ năng khác.</p>
              </div>
              <div className="bg-white/5 border border-white/5 p-4 rounded-2xl">
                <div className="text-[10px] font-black text-blue-400 uppercase mb-1">Tư duy Hệ thống</div>
                <p className="text-[9px] text-slate-400 leading-relaxed">Sở hữu "Tư duy Hệ thống" giảm <b>15%</b> phí bảo trì tài sản, thêm <b>1 cơ hội sai</b> phỏng vấn và giảm <b>5%</b> thời gian học.</p>
              </div>
              <div className="bg-white/5 border border-white/5 p-4 rounded-2xl">
                <div className="text-[10px] font-black text-blue-500 uppercase mb-1">Chỉ số EQ & Thăng tiến</div>
                <p className="text-[9px] text-slate-400 leading-relaxed">EQ cao giúp bạn xử lý các tình huống xã hội tốt hơn. Trong tương lai, EQ sẽ ảnh hưởng trực tiếp đến thời gian được <b>thăng chức</b> trong công việc.</p>
              </div>
              <div className="bg-white/5 border border-white/5 p-4 rounded-2xl">
                <div className="text-[10px] font-black text-indigo-400 uppercase mb-1">Tối ưu Mobile</div>
                <p className="text-[9px] text-slate-400 leading-relaxed">Để đảm bảo mượt mà, các hiệu ứng đổ bóng, làm mờ (blur) và hoạt ảnh liên tục sẽ được tự động giảm thiểu trên thiết bị di động.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
          <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2 flex items-center gap-2">
            <AlertCircle className="w-3.5 h-3.5" /> Lưu ý về Sự kiện ngẫu nhiên
          </h4>
          <p className="text-[10px] text-slate-400 leading-relaxed">
            Mỗi 50 ngày có 30% xảy ra sự kiện ngẫu nhiên. Ngoài ra, đọc <b>sách đặc biệt</b> trong thư viện cũng kích hoạt sự kiện tức thì. Hãy duy trì dự phòng 10-20tr để an toàn trước các mức phạt nặng.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default WikiTab;
