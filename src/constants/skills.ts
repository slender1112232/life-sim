import { Skill } from '../types';

export const SKILLS: Skill[] = [
  // --- General & soft skills ---
  { id: 'reading_books', name: 'Kỹ năng Đọc & Tư duy Phản biện', cost: 500000, duration: 30, buffDesc: '+5% tỷ lệ đỗ kỳ thi & Giảm 15% thời gian học các khóa khác' },
  { id: 'systems_thinking', name: 'Tư duy Hệ thống & Tối ưu hóa', cost: 1500000, duration: 45, buffDesc: 'Giảm 15% phí bảo trì tài sản & +1 cơ hội sai phỏng vấn & Giảm 5% thời gian học các khóa' },
  { id: 'singing_skill', name: 'Thanh nhạc & Biểu diễn cơ bản', cost: 2000000, duration: 60 },
  { id: 'time_management', name: 'Quản lý thời gian & Tự động hóa', cost: 12000000, duration: 60, buffDesc: 'Mở khóa tính năng Tự động nhận việc Freelance (Auto Freelance)' },
  { id: 'driving_a1', name: 'Bằng lái xe máy (A1/A2)', cost: 1500000, duration: 30 },
  { id: 'driving_b2', name: 'Bằng lái ô tô (B1/B2)', cost: 15000000, duration: 90 },

  // --- English Tree ---
  { id: 'english_basic', name: 'Tiếng Anh Căn bản (A1/A2)', cost: 5000000, duration: 60 },
  { id: 'english_comm', name: 'Tiếng Anh Giao tiếp (B1/B2)', cost: 12000000, duration: 120, prerequisiteSkillId: 'english_basic' },
  { id: 'english_ielts', name: 'Chứng chỉ IELTS 7.0+', cost: 45000000, duration: 240, prerequisiteSkillId: 'english_comm' },

  // --- Office & Management Tree ---
  { id: 'office_basic', name: 'Tin học Văn phòng Căn bản', cost: 2000000, duration: 30 },
  { id: 'data_analysis', name: 'Phân tích dữ liệu & Dashboard', cost: 8000000, duration: 90, prerequisiteSkillId: 'office_basic' },
  { id: 'public_speaking', name: 'Thuyết trình & Nói trước công chúng', cost: 12000000, duration: 60 },

  // --- Creative & Marketing Tree ---
  { id: 'design_basic', name: 'Nguyên lý Thiết kế & Phối màu', cost: 3000000, duration: 45 },
  { id: 'design_graphic', name: 'Thiết kế Đồ họa (PS/AI/Figma)', cost: 25000000, duration: 180, prerequisiteSkillId: 'design_basic' },
  { id: 'video_editing', name: 'Dựng phim & Sáng tạo Video Tiktok/YT', cost: 15000000, duration: 120, prerequisiteSkillId: 'design_basic' },
  { id: 'social_media_mgmt', name: 'Quản trị Cộng đồng & Mạng xã hội', cost: 10000000, duration: 60, prerequisiteSkillId: 'office_basic' },

  // --- Tech & IT Tree ---
  { id: 'coding_logic', name: 'Tư duy Thuật toán & Logic', cost: 5000000, duration: 45 },
  { id: 'coding_basic', name: 'Lập trình Cơ bản (Python/C++)', cost: 12000000, duration: 90, prerequisiteSkillId: 'coding_logic' },
  { id: 'ai_prompting', name: 'Kỹ năng điều khiển AI (Prompt Engineering)', cost: 20000000, duration: 45, prerequisiteSkillId: 'coding_logic' },

  // --- Specialized / Licensed (Earned via Education) ---
  { id: 'medical_license', name: 'Chứng chỉ hành nghề Y tế', cost: 0, duration: 0, prerequisiteSkillId: 'medical_basic' },
  { id: 'office_pro', name: 'Chứng chỉ MOS (Office Professional)', cost: 0, duration: 0, prerequisiteSkillId: 'office_basic' },
  { id: 'management_mba', name: 'Quản trị Kinh doanh (Cấp độ MBA)', cost: 0, duration: 0, prerequisiteSkillId: 'office_pro' },
  { id: 'marketing_digital', name: 'Digital Marketing & Content AI', cost: 0, duration: 0, prerequisiteSkillId: 'office_pro' },
  { id: 'coding_fullstack', name: 'Lập trình Web Fullstack (JS/TS)', cost: 0, duration: 0, prerequisiteSkillId: 'coding_basic' },

  // Skilled derived from vocational/uni
  { id: 'electric_repair', name: 'Kỹ thuật Điện lạnh cơ bản', cost: 0, duration: 0 },
  { id: 'auto_mechanic', name: 'Kỹ thuật Cơ khí ô tô', cost: 0, duration: 0 },
  { id: 'professional_chef', name: 'Kỹ thuật Chế biến món ăn', cost: 0, duration: 0 },
  { id: 'tailoring', name: 'Kỹ thuật May mặc & Thiết kế phục trang', cost: 0, duration: 0 },
  { id: 'beauty_spa', name: 'Kỹ thuật viên Spa chuyên nghiệp', cost: 0, duration: 0 },
  { id: 'finance_mgmt', name: 'Chứng chỉ Phân tích Tài chính', cost: 0, duration: 0 },
  { id: 'legal_advice', name: 'Tư vấn Pháp luật chuyên sâu', cost: 0, duration: 0 },
  { id: 'medical_basic', name: 'Kiến thức Y khoa tổng quát', cost: 0, duration: 0 },
  { id: 'arch_design', name: 'Kỹ thuật Thiết kế Kiến trúc', cost: 0, duration: 0 },

  // Sách Kỹ năng (Skill Tree Books)
  { id: 'finance_mindset', name: 'Tư duy Tài chính Căn bản', cost: 0, duration: 0, buffDesc: 'Giảm 10% tổng chi phí sinh hoạt hàng ngày' },
  { id: 'stock_investment', name: 'Đầu tư Chứng khoán cơ bản', cost: 0, duration: 0, prerequisiteSkillId: 'finance_mindset' },
  { id: 'advanced_finance', name: 'Định giá & Đầu tư Mạo hiểm', cost: 0, duration: 0, prerequisiteSkillId: 'stock_investment' },
  { id: 'elite_network', name: 'Mạng lưới Elite', cost: 0, duration: 0, buffDesc: '+15% tổng lương, +2 lần sai phỏng vấn' },
];
