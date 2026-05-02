/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Career, LifeAsset, PartTimeJob, Skill, EducationLevel } from './types';

export const INITIAL_LIFE_STATE = {
  playerName: '',
  time: 1,
  money: 50000, 
  education: 'JuniorHigh' as const,
  activeEducation: {
    level: 'Highschool' as const,
    type: 'Public' as const,
    startTime: 1,
    duration: 30 * 12 * 3
  },
  currentJob: null,
  pendingJobApplication: null,
  currentPartTime: null,
  availablePartTimeJobs: [],
  availableBooks: [],
  skills: [],
  activeLearning: null,
  assets: [],
  history: ['[Ngày 1] Chào mừng bạn đến với Lớp 10! Hành trình Cấp 3 chính thức bắt đầu. Hãy cố gắng học tập và vượt qua các kỳ thi nhé.'],
  passedGrades: [],
  jobRejections: {},
  iq: 100,
  eq: 100,
  jobExperience: {},
  lifestyle: {
    foodLevel: 0, // Cơm gia đình
    rentLevel: 0,
    transportLevel: 0,
    hasBeenKickedOut: false,
  },
  examState: null,
  interviewState: null,
  transactions: [],
  motivations: [],
  isGameOver: false,
  lastTransaction: null as { amount: number, time: number, type: 'income' | 'expense' } | null,
  oneTimeEventsTriggered: [],
  readBookNames: []
};

export const EXAM_QUESTIONS_G10 = [
  { 
    question: "Số nào là số hữu tỉ?", 
    options: ["Căn bậc 2 của 2", "Số Pi", "0.75", "Căn bậc 2 của 3"], 
    correct: 2 
  },
  { 
    question: "Nguyên tố hóa học nào có ký hiệu là O?", 
    options: ["Sắt", "Vàng", "Oxy", "Đồng"], 
    correct: 2 
  },
  { 
    question: "Trong bài thơ 'Đoàn thuyền đánh cá', tác giả sử dụng hình ảnh nào để tả mặt trời?", 
    options: ["Hòn lửa", "Chiếc mâm quạt", "Cái gương", "Quả cầu lửa"], 
    correct: 0 
  }
];

export const EXAM_QUESTIONS_G11 = [
  { 
    question: "Đạo hàm của x^2 là gì?", 
    options: ["x", "2x", "2", "x^3"], 
    correct: 1 
  },
  { 
    question: "Định luật I Newton còn được gọi là gì?", 
    options: ["Định luật bảo toàn năng lượng", "Định luật vạn vật hấp dẫn", "Định luật quán tính", "Định luật phản lực"], 
    correct: 2 
  },
  { 
    question: "Nhà thơ Xuân Diệu được mệnh danh là gì?", 
    options: ["Ông hoàng thơ tình", "Nhà thơ của nông dân", "Thi sĩ của đồng quê", "Nhà thơ cách mạng"], 
    correct: 0 
  }
];

export const EXAM_QUESTIONS_G12 = [
  { 
    question: "Nguyên hàm của hàm số f(x) = cos(x) là?", 
    options: ["sin(x) + C", "-sin(x) + C", "tan(x) + C", "cos(x) + C"], 
    correct: 0 
  },
  { 
    question: "Chiến dịch Điện Biên Phủ kết thúc vào năm nào?", 
    options: ["1945", "1954", "1968", "1975"], 
    correct: 1 
  },
  { 
    question: "Ai là tác giả của tác phẩm 'Vợ chồng A Phủ'?", 
    options: ["Nam Cao", "Tô Hoài", "Kim Lân", "Nguyễn Minh Châu"], 
    correct: 1 
  }
];

export const EXAM_QUESTIONS = EXAM_QUESTIONS_G10;

export const INTERVIEW_QUESTIONS: Record<string, { question: string; options: string[]; correct: number }[]> = {
  'security': [
    {
       question: "Nếu thấy người lạ đột nhập vào ban đêm, bạn sẽ làm gì đầu tiên?",
       options: ["Hét lên và đuổi theo", "Giữ khoảng cách, quan sát và báo cáo cấp trên", "Lại gần hỏi chuyện", "Bỏ đi chỗ khác"],
       correct: 1
    },
    {
       question: "Tố chất quan trọng nhất của một nhân viên bảo vệ là gì?",
       options: ["Sức khỏe tốt", "Sự trung thực và tinh thần trách nhiệm", "Khả năng võ thuật", "Ngoại hình đẹp"],
       correct: 1
    },
    {
       question: "Bạn thấy một đồng nghiệp đang ngủ gật trong ca trực, bạn sẽ làm gì?",
       options: ["Để họ ngủ tiếp", "Nhắc nhở nhẹ nhàng để họ tỉnh dậy", "Báo cáo ngay lên giám đốc để họ bị đuổi việc", "Ngủ cùng họ"],
       correct: 1
    }
  ],
  'labor': [
    {
       question: "Khi làm việc trong nhà máy, quy tắc nào là quan trọng nhất?",
       options: ["Hoàn thành nhanh nhất có thể", "An toàn lao động và kỷ luật", "Nói chuyện với đồng nghiệp cho vui", "Làm việc theo ý mình"],
       correct: 1
    },
    {
       question: "Nếu máy móc gặp sự cố, bạn nên làm gì?",
       options: ["Tự mình sửa chữa ngay", "Tiếp tục làm việc bình thường", "Dừng máy và báo cho kỹ thuật", "Bỏ mặc máy đó"],
       correct: 2
    }
  ],
  'default': [
    {
       question: "Tại sao chúng tôi nên nhận bạn vào làm việc?",
       options: ["Vì tôi cần tiền", "Vì tôi có kỹ năng phù hợp và thái độ cầu tiến", "Vì tôi không có việc gì làm", "Tôi cũng không biết"],
       correct: 1
    },
    {
       question: "Bạn sẽ làm gì nếu gặp áp lực lớn trong công việc?",
       options: ["Nghỉ việc ngay", "Cố gắng giữ bình tĩnh và giải quyết từng việc một", "Than phiền với đồng nghiệp", "Đi ngủ"],
       correct: 1
    }
  ]
};


export const EDUCATION_LABELS: Record<EducationLevel, string> = {
  'JuniorHigh': 'THCS (Cấp 2)',
  'Highschool': 'THPT (Cấp 3)',
  'Vocational': 'Trung cấp/Nghề',
  'University': 'Đại học',
  'PHD': 'Tiến sĩ/PHD'
};

export const EDUCATION_TYPES = {
  'JuniorHigh': { 
    Public: { cost: 0, duration: 180 }, 
    Private: { cost: 50000000, duration: 120 } 
  },
  'Highschool': { 
    Public: { cost: 10000000, duration: 360 }, // Giảm xuống 6 phút
    Private: { cost: 200000000, duration: 300 } 
  },
  'Vocational': { 
    Public: { cost: 40000000, duration: 300 }, 
    Private: { cost: 120000000, duration: 240 } 
  },
  'University': { 
    Public: { cost: 100000000, duration: 600 }, // Giảm xuống 10 phút
    Private: { cost: 400000000, duration: 480 } 
  },
  'PHD': { 
    Public: { cost: 150000000, duration: 450 }, 
    Private: { cost: 600000000, duration: 360 } 
  },
};

export const MAJORS = {
  Vocational: [
    { id: 'voc_electric', name: 'Sửa chữa điện lạnh', skillEarned: 'electric_repair' },
    { id: 'voc_auto', name: 'Cơ khí ô tô', skillEarned: 'auto_mechanic' },
    { id: 'voc_chef', name: 'Bếp trưởng nhà hàng', skillEarned: 'professional_chef' },
    { id: 'voc_tailor', name: 'Thiết kế thời trang & May mặc', skillEarned: 'tailoring' },
    { id: 'voc_beauty', name: 'Chăm sóc sắc đẹp (Spa)', skillEarned: 'beauty_spa' },
  ],
  University: [
    { id: 'uni_cs', name: 'Khoa học máy tính', skillEarned: 'coding_basic' },
    { id: 'uni_finance', name: 'Tài chính ngân hàng', skillEarned: 'finance_mgmt' },
    { id: 'uni_accounting', name: 'Kế toán kiểm toán', skillEarned: 'office_pro' },
    { id: 'uni_marketing', name: 'Marketing & Truyền thông', skillEarned: 'marketing_digital' },
    { id: 'uni_law', name: 'Luật kinh tế', skillEarned: 'legal_advice' },
    { id: 'uni_med', name: 'Y đa khoa', skillEarned: 'medical_basic' },
    { id: 'uni_arch', name: 'Kiến trúc & Quy hoạch', skillEarned: 'arch_design' },
  ],
  PHD: [
    { id: 'phd_data', name: 'Tiến sĩ Khoa học dữ liệu', skillEarned: 'coding_fullstack' },
    { id: 'phd_physics', name: 'Tiến sĩ Vật lý lượng tử', skillEarned: 'coding_fullstack' },
    { id: 'phd_econ', name: 'Tiến sĩ Kinh tế học', skillEarned: 'advanced_finance' },
    { id: 'phd_medicine', name: 'Tiến sĩ Y khoa chuyên sâu', skillEarned: 'medical_license' },
  ]
};

export const SKILLS: Skill[] = [
  // --- General & soft skills ---
  { id: 'reading_books', name: 'Kỹ năng Đọc & Tư duy Phản biện', cost: 500000, duration: 30, buffDesc: '+5% tỷ lệ đỗ kỳ thi & Giảm 15% thời gian học các khóa khác' },
  { id: 'systems_thinking', name: 'Tư duy Hệ thống & Tối ưu hóa', cost: 1500000, duration: 45, buffDesc: 'Giảm 15% phí bảo trì tài sản & +1 cơ hội sai phỏng vấn & Giảm 5% thời gian học các khóa' },
  { id: 'singing_skill', name: 'Thanh nhạc & Biểu diễn cơ bản', cost: 2000000, duration: 60 },
  { id: 'driving_b2', name: 'Bằng lái ô tô (Hạng B2)', cost: 20000000, duration: 120 },

  // --- English Tree ---
  { id: 'english_basic', name: 'Tiếng Anh Căn bản (A1/A2)', cost: 5000000, duration: 60 },
  { id: 'english_comm', name: 'Tiếng Anh Giao tiếp (B1/B2)', cost: 12000000, duration: 120, prerequisiteSkillId: 'english_basic' },
  { id: 'english_ielts', name: 'Chứng chỉ IELTS 7.0+', cost: 45000000, duration: 240, prerequisiteSkillId: 'english_comm' },

  // --- Office & Management Tree ---
  { id: 'office_basic', name: 'Tin học Văn phòng Căn bản', cost: 2000000, duration: 30 },
  { id: 'office_pro', name: 'Chứng chỉ MOS (Office Professional)', cost: 5000000, duration: 60, prerequisiteSkillId: 'office_basic' },
  { id: 'management_mba', name: 'Quản trị Kinh doanh (Cấp độ MBA)', cost: 250000000, duration: 730, prerequisiteSkillId: 'office_pro' },

  // --- Creative & Marketing Tree ---
  { id: 'design_basic', name: 'Nguyên lý Thiết kế & Phối màu', cost: 3000000, duration: 45 },
  { id: 'design_graphic', name: 'Thiết kế Đồ họa (PS/AI/Figma)', cost: 25000000, duration: 180, prerequisiteSkillId: 'design_basic' },
  { id: 'marketing_digital', name: 'Digital Marketing & Content AI', cost: 15000000, duration: 90, prerequisiteSkillId: 'office_pro' },

  // --- Tech & IT Tree ---
  { id: 'coding_logic', name: 'Tư duy Thuật toán & Logic', cost: 5000000, duration: 45 },
  { id: 'coding_basic', name: 'Lập trình Cơ bản (Python/C++)', cost: 12000000, duration: 90, prerequisiteSkillId: 'coding_logic' },
  { id: 'coding_fullstack', name: 'Lập trình Web Fullstack (JS/TS)', cost: 50000000, duration: 240, prerequisiteSkillId: 'coding_basic' },

  // --- Specialized / Licensed (Earned via Education) ---
  { id: 'medical_license', name: 'Chứng chỉ hành nghề Y tế', cost: 150000000, duration: 540, prerequisiteSkillId: 'medical_basic' },
  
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

export const PART_TIME_JOBS_POOL: Omit<PartTimeJob, 'id'>[] = [
  // Entry level (No skills required)
  { name: 'Phục vụ quán cafe', salary: 180000, duration: 20 },
  { name: 'Phát tờ rơi', salary: 250000, duration: 5 },
  { name: 'Rửa bát thuê', salary: 200000, duration: 10 },
  { name: 'Bốc xếp kho bãi', salary: 450000, duration: 7 },
  { name: 'Trông trẻ theo giờ', salary: 300000, duration: 7 },
  { name: 'Giao cơm hộp', salary: 220000, duration: 14 },
  { name: 'Dọn dẹp nhà cửa', salary: 350000, duration: 5 },
  { name: 'Dịch thuật tài liệu đơn giản', salary: 500000, duration: 7, requiredSkill: 'english_basic' },
  { name: 'Trực fanpage bán hàng', salary: 320000, duration: 30, requiredSkill: 'office_basic', rewardSkill: 'marketing_digital', daysToReward: 30 },
  { name: 'Tài xế công nghệ (GrabCar)', salary: 650000, duration: 30, requiredSkill: 'driving_b2', requiredAssetTypes: ['Vehicle_Car'] },
  { name: 'Gia sư Tiếng Anh (IELTS)', salary: 1200000, duration: 30, requiredSkill: 'english_ielts', requiredAssetTypes: ['Apparel_Office'] },
  { name: 'Gia sư Tiếng Anh cơ bản', salary: 550000, duration: 20, requiredSkill: 'english_comm', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Freelance Designer (UI/UX)', salary: 1800000, duration: 21, requiredSkill: 'design_graphic' }, 
  { name: 'Content Creator (Tiếng Anh)', salary: 950000, duration: 30, requiredSkill: 'english_comm' },
  { name: 'Cộng tác viên Code (Junior)', salary: 1550000, duration: 45, requiredSkill: 'coding_basic' },
  { name: 'Quản trị trang Web (Hành chính)', salary: 750000, duration: 30, requiredSkill: 'office_pro', rewardSkill: 'coding_basic', daysToReward: 30 },
  { name: 'Hát phòng trà cuối tuần', salary: 1500000, duration: 5, requiredSkill: 'singing_skill', requiredAssetTypes: ['Apparel_Office'] },
  { name: 'Chơi chứng khoán lướt sóng', salary: 3000000, duration: 7, requiredSkill: 'stock_investment' },
  { name: 'Cố vấn Quỹ đầu tư (Part-time)', salary: 15000000, duration: 15, requiredSkill: 'advanced_finance', requiredAssetTypes: ['Apparel_Formal'] },
];

export const BROKER_FEE = 1500000;

export const DAILY_CONSUMPTION = {
  clothes_maint: 10000,
  rent: 150000,
  transport: 40000,
};

export const FOOD_LEVELS = [
  { name: 'Ăn cùng gia đình', cost: 0, availability: 'family_only', buffDesc: 'Mặc định (90 ngày Freelancer)' },
  { name: 'Mì gói cầm hơi', cost: 30000, availability: 'independent_only', buffDesc: '+15 ngày hạn Freelancer' },
  { name: 'Cơm bình dân', cost: 80000, availability: 'independent_only', buffDesc: '+30 ngày hạn Freelancer' },
  { name: 'Cơm văn phòng', cost: 150000, availability: 'independent_only', buffDesc: '+45 ngày Freelancer, +5% Tỷ lệ đỗ' },
  { name: 'Nhà hàng sang trọng', cost: 500000, availability: 'always', buffDesc: '+60 ngày Freelancer, +10% Tỷ lệ đỗ' },
  { name: 'Đầu bếp riêng', cost: 2000000, availability: 'always', buffDesc: '+75 ngày Freelancer, +15% Tỷ lệ đỗ' },
];

export const RENT_LEVELS = [
  { name: 'Ở với phụ huynh', cost: 0, availability: 'family_only', buffDesc: 'Mặc định' },
  { name: 'Gầm cầu / Khu ổ chuột', cost: 10000, availability: 'independent_only', buffDesc: '-10% Tỷ lệ đỗ, Giảm 20% tốc độ học' },
  { name: 'Ký túc xá / Ở ghép', cost: 40000, availability: 'independent_only', buffDesc: '+2% Tỷ lệ đỗ, +5% tốc độ học' },
  { name: 'Phòng trọ sinh viên', cost: 100000, availability: 'independent_only', buffDesc: '+5% Tỷ lệ đỗ, +10% tốc độ học' },
  { name: 'Căn hộ chung cư', cost: 250000, availability: 'independent_only', buffDesc: '+10% Tỷ lệ đỗ, +20% tốc độ học, +1 lần sai PV' },
  { name: 'Căn hộ cao cấp', cost: 700000, availability: 'independent_only', buffDesc: '+15% Tỷ lệ đỗ, +35% tốc độ học, +2 lần sai PV' },
  { name: 'Penthouse / Biệt thự', cost: 3000000, availability: 'independent_only', buffDesc: '+25% Tỷ lệ đỗ, +50% tốc độ học, +3 lần sai PV' },
];

export const TRANSPORT_LEVELS = [
  { name: 'Đi bộ', cost: 0, buffDesc: 'Mặc định (3 việc PT, 2 việc kỹ năng)' },
  { name: 'Xe buýt công cộng', cost: 20000, buffDesc: '+1 việc phổ thông' },
  { name: 'Xe ôm / Grab', cost: 80000, buffDesc: '+2 việc phổ thông' },
  { name: 'Xe đạp cá nhân', cost: 5000, buffDesc: '+3 việc PT, +1 kỹ năng (Cần mua xe. Xe thể thao: +4 việc PT)' },
  { name: 'Xe máy cá nhân', cost: 15000, buffDesc: '+4 việc PT, +2 kỹ năng (Cần mua xe & Bằng lái)' },
  { name: 'Taxi / Xe hơi riêng', cost: 200000, buffDesc: '+6 việc PT, +4 kỹ năng' },
];

export const KICK_OUT_TIME = 365 * 4; // Bị đuổi khỏi nhà sau 4 năm (1440 ngày)

export const TICK_INTERVAL = 1000; // 1 giây mỗi tick

export const ASSETS_MARKET: LifeAsset[] = [
  // Apparel (Trang phục)
  { id: 'basic_clothes', name: 'Quần áo phổ thông', price: 500000, dailyMaintenanceCost: 1000, type: 'Apparel_Basic' },
  { id: 'uniform_basic', name: 'Đồng phục bảo hộ / Công nhân', price: 1000000, dailyMaintenanceCost: 2000, type: 'Apparel_Worker' },
  { id: 'office_outfit', name: 'Trang phục công sở (Sơ mi & Quần tây)', price: 3000000, dailyMaintenanceCost: 5000, type: 'Apparel_Office' },
  { id: 'office_suit', name: 'Bộ Vest công sở lịch sự', price: 15000000, dailyMaintenanceCost: 20000, type: 'Apparel_Formal' },
  { id: 'luxury_suit', name: 'Âu phục Bespoke (Cao cấp)', price: 80000000, dailyMaintenanceCost: 100000, type: 'Apparel_Formal' },
  
  // Vehicles (Phương tiện)
  { id: 'old_bicycle', name: 'Xe đạp cũ', price: 1500000, dailyMaintenanceCost: 500, type: 'Vehicle_Bicycle' },
  { id: 'new_bicycle', name: 'Xe đạp thể thao', price: 8000000, dailyMaintenanceCost: 2000, type: 'Vehicle_Bicycle' },
  { id: 'electric_scooter', name: 'Xe đạp điện', price: 15000000, dailyMaintenanceCost: 5000, type: 'Vehicle_Motorbike' },
  { id: 'old_motorbike', name: 'Xe máy cũ (Số)', price: 12000000, dailyMaintenanceCost: 10000, type: 'Vehicle_Motorbike' },
  { id: 'modern_motorbike', name: 'Xe tay ga hiện đại', price: 45000000, dailyMaintenanceCost: 25000, type: 'Vehicle_Motorbike' },
  { id: 'delivery_truck', name: 'Xe tải nhẹ 1.5 tấn', price: 350000000, dailyMaintenanceCost: 150000, type: 'Vehicle_Truck' },
  { id: 'sedan_basic', name: 'Ô tô Sedan phổ thông', price: 600000000, dailyMaintenanceCost: 250000, type: 'Vehicle_Car' },
  { id: 'luxury_car', name: 'Xe sang (Mercedes/BMW)', price: 2500000000, dailyMaintenanceCost: 1000000, type: 'Vehicle_Car' },
  { id: 'super_car', name: 'Siêu xe (Ferrari/Lambo)', price: 15000000000, dailyMaintenanceCost: 5000000, type: 'Vehicle_Car' },
  
  // Real Estate (Bất động sản)
  // Real Estate (Bất động sản)
  { id: 'studio_apt', name: 'Căn hộ Studio mini', price: 800000000, dailyMaintenanceCost: 40000, type: 'House' },
  { id: 'basic_apt', name: 'Chung cư 2 phòng ngủ', price: 2500000000, dailyMaintenanceCost: 100000, type: 'House' },
  { id: 'garden_house', name: 'Nhà phố trung tâm', price: 8500000000, dailyMaintenanceCost: 350000, type: 'House' },
  { id: 'villa_resort', name: 'Biệt thự sân vườn', price: 35000000000, dailyMaintenanceCost: 2000000, type: 'House' },
  { id: 'luxury_mansion', name: 'Dinh thự siêu sang', price: 150000000000, dailyMaintenanceCost: 10000000, type: 'House' },
];

export const BOOK_POOL = [
  // --- Science & Logic (IQ) ---
  { name: 'Vũ trụ trong vỏ hạt dẻ', category: 'Science', price: 500000, type: 'Book_IQ', impact: 1 },
  { name: 'Lược sử thời gian', category: 'Science', price: 850000, type: 'Book_IQ', impact: 2 },
  { name: 'Tư duy nhanh và chậm', category: 'Science', price: 1200000, type: 'Book_IQ', impact: 3 },
  { name: 'Cấu trúc các cuộc cách mạng khoa học', category: 'Science', price: 2000000, type: 'Book_IQ', impact: 4 },
  { name: 'Bản thiết kế vĩ đại', category: 'Science', price: 3500000, type: 'Book_IQ', impact: 5 },
  { name: 'Lý thuyết trò chơi ứng dụng', category: 'Science', price: 5000000, type: 'Book_IQ', impact: 8 },
  { name: 'Thuật toán tối ưu hóa cuộc đời', category: 'Science', price: 8000000, type: 'Book_IQ', impact: 12 },
  { name: 'Trí tuệ nhân tạo & Tương lai nhân loại', category: 'Science', price: 15000000, type: 'Book_IQ', impact: 20 },

  // --- Arts & Psychology (EQ) ---
  { name: 'Đắc nhân tâm', category: 'Arts', price: 350000, type: 'Book_EQ', impact: 1 },
  { name: 'Hiểu về trái tim', category: 'Arts', price: 600000, type: 'Book_EQ', impact: 2 },
  { name: 'Tâm lý học đám đông', category: 'Arts', price: 1500000, type: 'Book_EQ', impact: 4 },
  { name: 'Điểm bùng phát', category: 'Arts', price: 2500000, type: 'Book_EQ', impact: 6 },
  { name: 'Nghệ thuật tinh tế của việc đếch quan tâm', category: 'Arts', price: 4000000, type: 'Book_EQ', impact: 10 },
  { name: 'Trí tuệ cảm ứng', category: 'Arts', price: 7500000, type: 'Book_EQ', impact: 15 },
  { name: 'Kỹ năng thương thuyết đỉnh cao', category: 'Arts', price: 12000000, type: 'Book_EQ', impact: 25 },

  // --- Business & Finance (Skill / Buff) ---
  { name: 'Cha giàu cha nghèo', category: 'Finance', price: 800000, type: 'Book_Skill', rewardSkillId: 'finance_mindset' },
  { name: 'Nhà đầu tư thông minh', category: 'Finance', price: 4500000, type: 'Book_Skill', rewardSkillId: 'stock_investment' },
  { name: 'Định giá doanh nghiệp kỳ lân', category: 'Finance', price: 25000000, type: 'Book_Skill', rewardSkillId: 'advanced_finance' },
  { name: 'Chiến lược đại dương xanh', category: 'Finance', price: 1500000, type: 'Book_IQ', impact: 3 },
  { name: 'Khởi nghiệp tinh gọn', category: 'Finance', price: 2000000, type: 'Book_Skill', rewardSkillId: 'office_pro' },

  // --- Fiction & Culture (Mixed small buffs) ---
  // --- Fiction & Culture (Mixed small buffs) ---
  { name: 'Suối nguồn', category: 'Fiction', price: 1200000, type: 'Book_IQ', impact: 2 },
  { name: 'Nhà giả kim', category: 'Fiction', price: 400000, type: 'Book_EQ', impact: 1 },
  { name: 'Rừng Na Uy', category: 'Fiction', price: 550000, type: 'Book_EQ', impact: 1 },
  { name: '1Q84', category: 'Fiction', price: 1800000, type: 'Book_EQ', impact: 3 },
  { name: 'Sự im lặng của bầy cừu', category: 'Fiction', price: 900000, type: 'Book_IQ', impact: 2 },
  { name: 'Bố già (The Godfather)', category: 'Fiction', price: 1500000, type: 'Book_EQ', impact: 4 },
  
  // --- Special "Surprise" Books ---
  { name: 'Nghệ thuật ảo thuật đường phố', category: 'Arts', price: 200000, type: 'Book_EQ', impact: 2, triggerEventId: 'event_book_magic' },
  { name: 'Cơ bản về tấn công mạng', category: 'Science', price: 1500000, type: 'Book_IQ', impact: 5, triggerEventId: 'event_book_hack' },
  { name: 'Bí kíp trúng số độc đắc', category: 'Finance', price: 50000, type: 'Book_EQ', impact: 1, triggerEventId: 'event_book_lottery' },
  { name: 'Cách trở nên vô hình trước đám đông', category: 'Arts', price: 300000, type: 'Book_IQ', impact: 1, triggerEventId: 'event_book_invisible' },
  { name: 'Làm giàu không khó (Phiên bản giới hạn)', category: 'Finance', price: 1000000, type: 'Book_EQ', impact: 1, triggerEventId: 'event_book_rich' },
];

// Thêm hàng trăm đầu sách ngẫu nhiên khác để tạo cảm giác khổng lồ và vui vẻ
const extraTitles = [
  // Hài hước & Thực tế công sở
  "Cách để không bị KPI đè bẹp", "Nghệ thuật 'thao túng tâm lý' sếp", "Làm thế nào để giàu mà không cần làm gì (Ảo tưởng)",
  "Code dạo ký sự: Từ Zero đến Hero", "Sống sót qua mùa layoff", "Nghệ thuật từ chối làm thêm giờ",
  "Cách giải thích bug mà vẫn giữ được sự tự tôn", "Giao tiếp bằng mắt với máy tính", "Ăn mì gói sang chảnh",
  "Bí kíp ngủ gật không bị phát hiện", "Excel cho người lười", "PowerPoint cứu rỗi cuộc đời",
  "Làm sao để không bị đồng nghiệp mượn tiền", "Nghệ thuật 'rep' mail vào lúc 11h đêm", "Hướng dẫn đi xin việc mà không có kinh nghiệm",

  // Bestsellers & Kinh điển
  "Elon Musk: Tesla, SpaceX và sứ mệnh tương lai", "Bill Gates: Con đường phía trước", "Steve Jobs: Thiết kế hay là chết",
  "Bốn thỏa ước", "Sức mạnh của thói quen", "Người giàu nhất thành Babylon", "Đừng bao giờ đi ăn một mình",
  "Quốc gia khởi nghiệp", "Lược sử loài người (Sapiens)", "Lược sử tương lai (Homo Deus)", "21 bài học cho thế kỷ 21",
  "Kinh tế học hài hước", "Chiến tranh tiền tệ", "Lời thú tội của một sát thủ kinh tế", "Phù thủy sàn chứng khoán",
  "Chết vì chứng khoán", "Cổ phiếu thường, lợi nhuận phi thường", "Nhà đầu tư thông minh",
  "Dạy con làm giàu (Toàn tập)", "Cha giàu cha nghèo", "Bí mật tư duy triệu phú", "Thịnh vượng tài chính tuổi 30",

  // Tâm lý & Kỹ năng sống
  "Khéo ăn nói sẽ có được thiên hạ", "Tâm lý học tội phạm", "Đọc vị bất kỳ ai", "Sức mạnh của ngôn từ",
  "Nghệ thuật quyến rũ", "7 thói quen để thành đạt", "Đánh thức con người phi thường trong bạn",
  "Dám bị ghét", "Lối sống tối giản của người Nhật", "Một nghệ thuật sống", "Suối nguồn tươi trẻ",
  "Cơ thể tự chữa lành", "Nhân tố Enzyme", "Thoát khỏi bẫy thu nhập trung bình", "Nghệ thuật giải quyết vấn đề",

  // Khoa học & Vũ trụ
  "Vũ trụ", "Thế giới phẳng", "Súng, vi trùng và thép", "Nguồn gốc các loài", "Bàn về tự do",
  "Khế ước xã hội", "Vật lý của các thiên thần", "Vũ trụ song song", "Tương lai của nhân loại",
  "Trí tuệ nhân tạo (AI): Kỷ nguyên mới", "Dữ liệu lớn (Big Data)", "BlockChain: Cách mạng tiền tệ",

  // Văn học & Cảm hứng
  "Cánh đồng bất tận", "Tuổi trẻ đáng giá bao nhiêu", "Nhắm mắt thấy mùa hè", "Hành trình về phương Đông",
  "Muôn kiếp nhân sinh", "Dấu chân trên cát", "Bên rặng Tuyết Sơn", "Trở về từ cõi sáng",
  "Tôi thấy hoa vàng trên cỏ xanh", "Cho tôi một vé đi tuổi thơ", "Kính vạn hoa", "Lá nằm trong lá",

  // Những cuốn "vui vẻ" khác
  "Cách tán tỉnh Crush bằng Code", "Hướng dẫn sử dụng người yêu", "Bí kíp nấu ăn cho người không biết gì",
  "Sống sót trong thế giới Zombie", "Cách trở thành tỷ phú trong mơ", "Nghệ thuật cãi lộn thắng 100%",
  "Làm sao để bớt đẹp trai/xinh gái", "Cách tiêu 1 tỷ trong 1 ngày", "Sổ tay thám tử lừng danh",
  "Thám tử Conan (Full bộ)", "Doraemon (Tuyển tập)", "Dragon Ball: Tìm kiếm ngọc rồng",
  "Naruto: Con đường Ninja", "One Piece: Kho báu vĩ đại"
];

extraTitles.forEach((title, i) => {
  const categories = ['Science', 'Arts', 'Finance', 'Fiction', 'SelfHelp'];
  const cat = categories[Math.floor(Math.random() * categories.length)];
  const type = ((cat === 'Science' || cat === 'SelfHelp') && Math.random() < 0.5) ? 'Book_IQ' : 'Book_EQ';
  
  BOOK_POOL.push({
    name: title,
    category: cat,
    price: Math.floor(Math.random() * 8000000) + 150000,
    type: type,
    impact: Math.floor(Math.random() * 5) + 1
  });
});


export const JOBS: Career[] = [
  // Entry Level
  { id: 'labor', name: 'Công nhân nhà máy', salary: 350000, requiredEducation: 'JuniorHigh', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 500000 },
  { id: 'security', name: 'Nhân viên bảo vệ', salary: 400000, requiredEducation: 'JuniorHigh', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 600000 },
  { id: 'salesman', name: 'Nhân viên bán hàng', salary: 500000, requiredEducation: 'Highschool', requiredAssetTypes: ['Apparel_Office'], applicationFee: 1000000, rewardSkill: 'office_basic', daysToReward: 30 },
  { id: 'shipper', name: 'Shipper chuyên nghiệp', salary: 650000, requiredEducation: 'Highschool', requiredAssetTypes: ['Vehicle_Motorbike', 'Apparel_Basic'], applicationFee: 1500000, rewardSkill: 'driving_b2', daysToReward: 60 },
  { id: 'delivery_van', name: 'Tài xế tải nhẹ', salary: 900000, requiredEducation: 'Highschool', requiredSkill: 'driving_b2', requiredAssetTypes: ['Vehicle_Truck', 'Apparel_Basic'], applicationFee: 2500000, rewardSkill: 'auto_mechanic', daysToReward: 90 },
  { id: 'customer_service', name: 'CSKH (Tổng đài viên)', salary: 600000, requiredEducation: 'Highschool', requiredSkill: 'office_basic', requiredAssetTypes: ['Apparel_Office'], applicationFee: 1200000, rewardSkill: 'english_comm', daysToReward: 45 },
  { id: 'barista', name: 'Barista (Pha chế)', salary: 550000, requiredEducation: 'Highschool', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 1000000, rewardSkill: 'professional_chef', daysToReward: 60 },
  
  // Vocational Jobs
  { id: 'telecom_tech', name: 'Kỹ thuật viên Viễn thông', salary: 1200000, requiredEducation: 'Vocational', requiredSkill: 'electric_repair', requiredAssetTypes: ['Apparel_Worker', 'Vehicle_Motorbike'], applicationFee: 3000000 },
  { id: 'mechanic', name: 'Kỹ thuật viên ô tô', salary: 1100000, requiredEducation: 'Vocational', requiredSkill: 'auto_mechanic', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 2500000 },
  { id: 'chef', name: 'Đầu bếp chính', salary: 1400000, requiredEducation: 'Vocational', requiredSkill: 'professional_chef', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 4000000 },
  { id: 'fashion_designer', name: 'Thợ may cao cấp', salary: 1050000, requiredEducation: 'Vocational', requiredSkill: 'tailoring', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 2000000 },
  { id: 'beauty_tech', name: 'Kỹ thuật viên Spa', salary: 950000, requiredEducation: 'Vocational', requiredSkill: 'beauty_spa', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 1500000 },
  
  // University Jobs
  { id: 'accountant', name: 'Kế toán viên', salary: 1350000, requiredEducation: 'University', requiredSkill: 'office_pro', requiredAssetTypes: ['Apparel_Office'], applicationFee: 5000000 },
  { id: 'banker', name: 'Chuyên viên Ngân hàng', salary: 1800000, requiredEducation: 'University', requiredSkill: 'finance_mgmt', requiredAssetTypes: ['Apparel_Formal'], applicationFee: 8000000 },
  { id: 'lawyer', name: 'Luật sư tập sự', salary: 2200000, requiredEducation: 'University', requiredSkill: 'legal_advice', requiredAssetTypes: ['Apparel_Formal'], applicationFee: 10000000 },
  { id: 'architect', name: 'Kiến trúc sư', salary: 2500000, requiredEducation: 'University', requiredSkill: 'arch_design', requiredAssetTypes: ['Apparel_Office'], applicationFee: 12000000 },
  { id: 'marketer', name: 'Chuyên viên Marketing', salary: 1600000, requiredEducation: 'University', requiredSkill: 'marketing_digital', requiredAssetTypes: ['Apparel_Office'], applicationFee: 6000000 },
  { id: 'dev', name: 'Lập trình viên Senior', salary: 3500000, requiredEducation: 'University', requiredSkill: 'coding_fullstack', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 15000000 },
  
  // Specialized / High Level
  { id: 'doctor', name: 'Bác sĩ bệnh viện QT', salary: 7500000, requiredEducation: 'PHD', requiredSkill: 'medical_license', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 50000000 },
  { id: 'manager', name: 'Giám đốc Marketing', salary: 6000000, requiredEducation: 'University', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 40000000 },
  { id: 'ceo', name: 'Giám đốc Điều hành', salary: 25000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car', 'House'], applicationFee: 150000000 },
];

export const EDUCATION_COSTS = {
  'JuniorHigh': 0,
  'Highschool': 0,
  'University': 100000000,
  'PHD': 300000000,
};

export const RANDOM_EVENTS = [
  { id: 'event_wedding', name: 'Bạn thân mời cưới', impact: -500000, description: 'Một người bạn thân từ cấp 3 gửi thiệp mời. Bạn phải đi phong bì 500k.', oneTime: true },
  { id: 'event_bike_flat', name: 'Xe thủng lốp', impact: -150000, description: 'Đang đi trên đường thì xe bị thủng lốp. Phải sửa mất 150k.' },
  { id: 'event_bonus', name: 'Thưởng nóng từ sếp', impact: 1000000, description: 'Làm việc chăm chỉ, sếp thưởng nóng cho bạn 1 triệu đồng!', requiresJob: true },
  { id: 'event_sick', name: 'Cảm cúm nhẹ', impact: -300000, description: 'Thời tiết thay đổi, bạn bị cảm. Tốn 300k tiền thuốc men.' },
  { id: 'event_lost_wallet', name: 'Rơi ví tiền', impact: -200000, description: 'Sơ suất làm rơi ví, may là chỉ mất một ít tiền lẻ: 200k.' },
  { id: 'event_found_money', name: 'Nhặt được tiền rơi', impact: 100000, description: 'Sáng sớm đi bộ, bạn nhặt được tờ 100k rơi trên vỉa hè. May mắn thật!' },
  { id: 'event_phone_crack', name: 'Rơi vỡ màn hình điện thoại', impact: -1200000, description: 'Vô tình làm rơi điện thoại khi đang đi đường. Chi phí thay màn hình là 1.2 triệu.' },
  { id: 'event_class_reunion', name: 'Họp lớp cũ', impact: -400000, description: 'Đi họp lớp cũ để giữ mối quan hệ. Chi phí ăn uống là 400k.', oneTime: true },
  { id: 'event_tax_refund', name: 'Hoàn thuế thu nhập', impact: 2500000, description: 'Nhận được khoản hoàn thuế từ cục thuế. Một khoản thu nhập bất ngờ!', requiresJob: true },
  { id: 'event_scam_call', name: 'Bị lừa đảo qua mạng', impact: -1000000, description: 'Lỡ bấm vào link lạ và bị trừ mất 1 triệu trong tài khoản. Một bài học đắt giá.' },
  { id: 'event_lottery_small', name: 'Trúng số kiến thiết', impact: 500000, description: 'Mua ủng hộ cụ già tờ vé số và trúng giải khuyến khích 500k.' },
  { id: 'event_laptop_fix', name: 'Bảo trì máy tính', impact: -800000, description: 'Máy tính bỗng nhiên chạy chậm, bạn phải mang đi vệ sinh và cài lại Win. Tốn 800k.', oneTime: true },
  { id: 'event_charity', name: 'Quyên góp từ thiện', impact: -200000, description: 'Bạn đóng góp một ít vào quỹ giúp đỡ trẻ em nghèo vùng cao.' },
  { id: 'event_dentist', name: 'Khám răng định kỳ', impact: -600000, description: 'Đến nha sĩ để lấy cao răng và kiểm tra tổng quát. Chi phí 600k.' },
  { id: 'event_family_gift', name: 'Quà biếu bố mẹ', impact: -1500000, description: 'Mua một món quà ý nghĩa biếu bố mẹ nhân dịp sinh nhật.', requiresJob: true },
  { id: 'event_gym_promo', name: 'Đăng ký tập Gym', impact: -1200000, description: 'Mua gói tập gym 3 tháng để cải thiện sức khỏe.' },
  { id: 'event_food_poisoning', name: 'Ngộ độc thực phẩm', impact: -450000, description: 'Ăn hàng quán không vệ sinh bị đau bụng, phải đi truyền dịch mất 450k.' },
  { id: 'event_bonus_kpi', name: 'Vượt chỉ tiêu KPI', impact: 2000000, description: 'Tháng này bạn làm việc cực kỳ năng suất, công ty thưởng thêm 2 triệu!', requiresJob: true },
  { id: 'event_pet_vet', name: 'Thú cưng đi bác sĩ', impact: -700000, description: 'Chú chó cưng bị ốm, chi phí khám và thuốc men là 700k.', oneTime: true },
  { id: 'event_neighbor_party', name: 'Tiệc tân gia hàng xóm', impact: -300000, description: 'Đi mừng tân gia nhà hàng xóm mới. Phong bì 300k.' },
  { id: 'event_parking_fine', name: 'Phạt vi phạm đỗ xe', impact: -250000, description: 'Sơ ý đỗ xe sai quy định và bị phạt 250k.' },
  { id: 'event_freelance_tip', name: 'Khách hàng Tip thêm', impact: 500000, description: 'Khách hàng Freelance rất hài lòng với sản phẩm và gửi thêm 500k tiền cafe.', requiresJob: false },
];

export const BOOK_EVENTS: Record<string, { name: string; impact: number; description: string }> = {
  'event_book_magic': { 
    name: 'Ảo thuật gia lỗi', 
    impact: -100000, 
    description: 'Bạn thử làm ảo thuật biến mất tờ tiền 100k và... nó biến mất thật, không tìm thấy lại được.' 
  },
  'event_book_hack': { 
    name: 'Triệu tập FBI', 
    impact: -5000000, 
    description: 'Vừa đọc xong sách Hack ngân hàng, bạn thử log-in vào web ngân hàng và bị khóa tài khoản, tốn 5tr chi phí gỡ rối.' 
  },
  'event_book_invisible': { 
    name: 'Vô hình quá đà', 
    impact: -200000, 
    description: 'Bạn tưởng mình vô hình nên đi nghênh ngang giữa đường, kết quả là bị xe đạp tông trúng. Tốn 200k bông băng.' 
  },
  'event_book_lottery': { 
    name: 'Vận may bất ngờ', 
    impact: 500000, 
    description: 'Đọc sách bí kíp trúng số, bạn thử mua một tờ vé số và trúng ngay giải khuyến khích 500k!' 
  },
  'event_book_rich': { 
    name: 'Ảo tưởng sức mạnh', 
    impact: -50000, 
    description: 'Đọc xong sách làm giàu, bạn đi mua ngay một bộ vest trả góp nhưng nhận ra mình... chưa có tiền trả đợt đầu.' 
  },
};
