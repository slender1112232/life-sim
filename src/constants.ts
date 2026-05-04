/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Career, LifeAsset, PartTimeJob, Skill, EducationLevel, RandomEvent } from './types';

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
  readBookNames: [],
  activeEvent: null,
  eventResult: null,
  lastIncomeSurplus: 0,
  isPaused: false,
  autoFreelance: false,
  isRetired: false,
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
    Public: { cost: 0, duration: 360 }, // Giảm xuống 6 phút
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
  { id: 'time_management', name: 'Quản lý thời gian & Tự động hóa', cost: 12000000, duration: 60, buffDesc: 'Mở khóa tính năng Tự động nhận việc Freelance (Auto Freelance)' },
  { id: 'driving_a1', name: 'Bằng lái xe máy (A1/A2)', cost: 1500000, duration: 30 },
  { id: 'driving_b2', name: 'Bằng lái ô tô (B1/B2)', cost: 15000000, duration: 90 },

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
  { name: 'Phục vụ quán cafe', salary: 180000, duration: 20, requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Phát tờ rơi', salary: 250000, duration: 5, requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Rửa bát thuê', salary: 200000, duration: 10, requiredAssetTypes: ['Apparel_Worker'] },
  { name: 'Bốc xếp kho bãi', salary: 450000, duration: 7, requiredAssetTypes: ['Apparel_Worker'] },
  { name: 'Phụ hồ công trình', salary: 480000, duration: 5, requiredAssetTypes: ['Apparel_Worker'] },
  { name: 'Dọn dẹp nhà cửa', salary: 350000, duration: 5, requiredAssetTypes: ['Apparel_Worker'] },
  { name: 'Sửa ống nước dạo', salary: 400000, duration: 3, requiredAssetTypes: ['Apparel_Worker'] },
  { name: 'Trông trẻ theo giờ', salary: 300000, duration: 7, requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Giao cơm hộp', salary: 220000, duration: 14, requiredAssetTypes: ['Apparel_Basic'] },
  
  // Skilled jobs
  { name: 'Dịch thuật tài liệu đơn giản', salary: 500000, duration: 7, requiredSkill: 'english_basic', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Trực fanpage bán hàng', salary: 320000, duration: 30, requiredSkill: 'office_basic', requiredAssetTypes: ['Apparel_Basic'], rewardSkill: 'marketing_digital', daysToReward: 30 },
  { name: 'Tài xế công nghệ (GrabCar)', salary: 650000, duration: 30, requiredSkill: 'driving_b2', requiredAssetTypes: ['Vehicle_Car', 'Apparel_Basic'] },
  { name: 'Gia sư Tiếng Anh (IELTS)', salary: 1200000, duration: 30, requiredSkill: 'english_ielts', requiredAssetTypes: ['Apparel_Office'] },
  { name: 'Gia sư Tiếng Anh cơ bản', salary: 550000, duration: 20, requiredSkill: 'english_comm', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Freelance Designer (UI/UX)', salary: 1800000, duration: 21, requiredSkill: 'design_graphic', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Content Creator (Tiếng Anh)', salary: 950000, duration: 30, requiredSkill: 'english_comm', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Cộng tác viên Code (Junior)', salary: 1550000, duration: 45, requiredSkill: 'coding_basic', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Quản trị trang Web (Hành chính)', salary: 750000, duration: 30, requiredSkill: 'office_pro', requiredAssetTypes: ['Apparel_Basic'], rewardSkill: 'coding_basic', daysToReward: 30 },
  { name: 'Hát phòng trà cuối tuần', salary: 1500000, duration: 5, requiredSkill: 'singing_skill', requiredAssetTypes: ['Apparel_Office'] },
  { name: 'Chơi chứng khoán lướt sóng', salary: 3000000, duration: 7, requiredSkill: 'stock_investment', requiredAssetTypes: ['Apparel_Basic'] },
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
  { name: 'Đi bộ', cost: 0, buffDesc: 'Mặc định (2 việc PT, 1 kỹ năng)' },
  { name: 'Xe buýt công cộng', cost: 2000, buffDesc: '+1 việc phổ thông' },
  { name: 'Xe ôm / Grab / Taxi', cost: 15000, buffDesc: '+2 việc phổ thông' },
  { name: 'Xe đạp cá nhân', cost: 1000, buffDesc: '+3 PT, +1 kỹ năng (Cộng dồn nếu sở hữu thêm xe)' },
  { name: 'Xe máy cá nhân', cost: 5000, buffDesc: '+4 PT, +2 kỹ năng (Cần bằng lái. Có thể cộng dồn)' },
  { name: 'Ô tô / Taxi cao cấp', cost: 50000, buffDesc: '+5 PT, +4 kỹ năng' },
];

export const KICK_OUT_TIME = 360 * 4; // Bị đuổi khỏi nhà sau 4 năm (1440 ngày)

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

export const RANDOM_EVENTS: RandomEvent[] = [
  {
    id: 'event_wedding',
    name: 'Bạn thân mời cưới',
    description: 'Thằng bạn thân chí cốt từ thời "cởi chuồng tắm mưa" vừa gửi thiệp mời cưới. Bạn sẽ làm gì?',
    options: [
      { text: 'Đi phong bì 500k', impact: -500000, eqImpact: 2, resultMessage: 'Bạn được ngồi mâm vip và ăn uống no nê. 🍗' },
      { text: 'Đi phong bì 2tr (Chơi lớn)', impact: -2000000, eqImpact: 10, resultMessage: 'Cả hội bạn nể phục, bạn là tâm điểm của buổi tiệc! 🥳' },
      { text: 'Lấy lý do bận, gửi lời chúc', impact: 0, eqImpact: -5, resultMessage: 'Bạn tiết kiệm được tiền nhưng quan hệ bạn bè sứt mẻ nhẹ. 💔' }
    ],
    oneTime: true,
    category: 'humor'
  },
  {
    id: 'event_boss_angry',
    name: 'Sếp Tổng Đang Cáu',
    description: 'Sếp vừa bị vợ mắng sáng nay nên đến công ty nhìn ai cũng thấy "ngứa mắt". Bạn vô tình làm đổ trà đá lên sấp tài liệu quan trọng!',
    requiresJob: true,
    options: [
      { text: 'Xin lỗi rối rít, hứa làm bù xuyên đêm', impact: 0, eqImpact: 5, iqImpact: 2, resultMessage: 'Sếp nguôi giận nhưng bạn thức trắng đêm, mắt thâm như gấu trúc. 🐼' },
      { text: 'Đổ tội cho con mèo hoang vào văn phòng', impact: 0, eqImpact: -15, resultMessage: 'Sếp không tin và tặng bạn một "vé" trừ lương vì tội nói dối. 😿' },
      { text: 'Rủ sếp đi làm cốc bia hơi giải sầu', impact: -200000, eqImpact: 20, resultMessage: 'Sếp tâm sự hết nỗi lòng, bạn bỗng thành "đệ cứng" của sếp! 😂' }
    ],
    category: 'humor'
  },
  {
    id: 'event_crypto_scam',
    name: 'Kèo Thơm "Lùa Gà"',
    description: 'Thằng bạn từ thời cởi chuồng tắm mưa bỗng nhắn tin: "Dạo này khỏe không?" kèm theo link app đầu tư coin rác x100 tài sản.',
    options: [
      { text: 'Thử vận may với 2 triệu', impact: -2000000, resultMessage: 'App sập sau 3 ngày, bạn chính thức trở thành "con gà" bị lùa. 💀' },
      { text: 'Block ngay và luôn', impact: 0, iqImpact: 10, resultMessage: 'Bạn quá tỉnh táo! "Đừng nghe nó kể chuyện, hãy nhìn nó làm". ✌️' },
      { text: 'Mắng cho một trận vì tội lừa bạn', impact: 0, eqImpact: 5, resultMessage: 'Bạn giải tỏa được cục tức nhưng cũng mất luôn thằng bạn. 😤' }
    ],
    category: 'humor'
  },
  {
    id: 'event_old_crush',
    name: 'Gặp Lại Người Yêu Cũ',
    description: 'Đang ngồi trà đá vỉa hè, răng còn dính lá lốt bún chả thì gặp ngay người yêu cũ đi cùng "phi công" trẻ đi ngang qua.',
    options: [
      { text: 'Tự tin vẫy tay chào: "Ê, khỏe không?"', eqImpact: 15, resultMessage: 'Bạn thể hiện bản lĩnh "chia tay vẫn là bạn", crush cũ nể phục. 😎' },
      { text: 'Lấy tờ báo che mặt, giả vờ không thấy', eqImpact: -5, resultMessage: 'Bạn bị sặc trà đá, trông thật thảm hại trong mắt bà bán trà. 🍵' },
      { text: 'Rút chìa khóa xe Mẹc (thuê) ra đặt lên bàn', impact: -1000000, eqImpact: -25, resultMessage: 'Người cũ cười khẩy: "Vẫn thói sống ảo thế à?". Đau hơn thiến! 😂' }
    ],
    category: 'humor'
  },
  {
    id: 'event_strange_box',
    name: 'Chiếc Phong Bì Bỏ Quên',
    description: 'Nhặt được một chiếc phong bì ghi "Mừng cưới em Lan" ở gốc cây đa đầu làng. Không biết bên trong có gì...',
    options: [
      { text: 'Mở ra xem thử (Tò mò chết người)', impact: 2000000, resultMessage: 'Úi giời! Bên trong có 2 triệu đồng thật. Bạn vừa giàu thêm một chút. 💸' },
      { text: 'Giao cho tổ dân phố', eqImpact: 15, resultMessage: 'Bác tổ trưởng khen bạn là "Cháu ngoan Bác Hồ". 🎖️' },
      { text: 'Kệ nó, chắc là phong bì... giả đấy', iqImpact: 5, resultMessage: 'An toàn là trên hết, ai biết bên trong có bùa ngải gì không. 🛡️' }
    ],
    category: 'normal'
  },
  {
    id: 'event_weather_hanoi',
    name: 'Trời Nồm Hà Nội',
    description: 'Trời nồm ẩm, tường nhà chảy nước, quần áo phơi 3 ngày không khô. Bạn thấy người mệt rũ rượi.',
    options: [
      { text: 'Mua máy hút ẩm (3.5 triệu)', impact: -3500000, iqImpact: 5, resultMessage: 'Nhà khô ráo, đầu óc minh mẫn hẳn ra. Đắt xắt ra miếng! ✨' },
      { text: 'Cố chịu đựng, bật quạt cho khô', impact: 0, eqImpact: -5, resultMessage: 'Nhà càng ẩm thêm, bạn trượt chân ngã một cú đau điếng. 🤕' },
      { text: 'Đi ăn bát phở bát đá cho ấm người', impact: -150000, eqImpact: 10, resultMessage: 'Cảm giác nồm ẩm tan biến sau làn khói phở thơm phức. 🍜' }
    ],
    category: 'critical'
  },
  {
    id: 'event_traffic_jam',
    name: 'Tắc Đường Ngã Tư Sở',
    description: 'Bạn đang đi phỏng vấn thì bị kẹt cứng ở Ngã Tư Sở lúc 8h sáng. Kim đồng hồ đã điểm giờ hẹn.',
    options: [
      { text: 'Phi xe lên vỉa hè để kịp giờ', impact: -500000, iqImpact: -5, resultMessage: 'Bị các anh áo vàng xích lại. Tiền phạt bay màu 500k. 💸' },
      { text: 'Gọi điện xin lỗi và dời lịch', eqImpact: 10, resultMessage: 'Nhà tuyển dụng đánh giá cao sự trung thực của bạn. 🤝' },
      { text: 'Bỏ xe đi bộ cho nhanh', impact: 0, eqImpact: 5, resultMessage: 'Bạn đến nơi mồ hôi nhễ nhại nhưng đúng giờ. 😂' }
    ],
    category: 'critical'
  },
  {
    id: 'event_lake_encounter',
    name: 'Cuộc Gặp Gỡ Ở Bờ Hồ',
    description: 'Bạn đang đi dạo quanh hồ thì bắt gặp một thanh niên trẻ tuổi (nhìn mặt non choẹt, chắc kém tầm 4 tuổi). Cậu ta cứ đứng nhìn bạn rồi cười mỉm một cách khó hiểu.',
    oneTime: true,
    options: [
      { text: 'Lại gần làm quen và xin số Zalo', eqImpact: 20, resultMessage: 'Cậu ta nháy mắt: "Em chờ chị ở đây từ kiếp trước rồi". Bạn thấy vừa buồn cười vừa có chút gì đó... định mệnh. 😂' },
      { text: 'Nhìn cái gì mà nhìn, đồ biến thái!', eqImpact: -5, resultMessage: 'Cậu ta cười một cách biến thái "Muahahahahha" rồi bỏ đi. 🙄' },
      { text: 'Lơ đi và đi đạp vịt', resultMessage: 'Con vịt kêu quạc quạc như đang trêu chọc bạn. Cậu thanh niên vẫn đứng đó nhìn theo mỉm cười. 🦆' }
    ],
    category: 'heartwarming'
  },
  {
    id: 'event_acceptance_mirror',
    name: 'Chiếc Gương Không Phán Xét',
    description: 'Bạn đang rơi vào vòng lặp tự trách và nghĩ mình "tệ hại" vì những vết xước trong quá khứ. Một người bạn bỗng nhìn thẳng vào mắt bạn, điềm tĩnh bảo: "Tôi không thấy sự điên rồ nào cả, tôi chỉ thấy một tâm hồn đã chiến đấu quá kiên cường để tồn tại. Đối với tôi, em hoàn toàn bình thường, thậm chí là rất đáng yêu"',
    oneTime: true,
    options: [
      { text: '"Sao anh lại kiên nhẫn với em thế?"', eqImpact: 30, resultMessage: '"Rảnh rỗi sinh nông nỗi, chỉ bận mỗi việc đợi em khoẻ mạnh lại thôi". Bỗng dưng bạn thấy nhẹ lòng lạ thường. 😂' },
      { text: '"Em thấy ổn hơn rồi, mình đi ăn nhé"', eqImpact: 20, resultMessage: '"Được chứ, sẵn sàng hộ tống người đẹp". Một bữa cơm ấm áp giúp bạn thấy mình được trân trọng. 🍲' },
      { text: '"Bố cái thằng điên"', eqImpact: 10, resultMessage: '😂' }
    ],
    category: 'heartwarming'
  },
  {
    id: 'event_kind_neighbor',
    name: 'Bát Canh Cua Nghĩa Tình',
    description: 'Tối muộn đi làm về đói mèm, bác hàng xóm bỗng gõ cửa mang sang bát canh cua cà pháo: "Thấy cháu cày cuốc khuya quá, ăn đi cho mát bụng".',
    oneTime: true,
    options: [
      { text: 'Cảm ơn và biếu bác túi hoa quả', impact: -100000, eqImpact: 20, resultMessage: 'Tình làng nghĩa xóm thêm bền chặt. Bát canh ngon nhất bạn từng ăn! 🍲' },
      { text: 'Nhận canh và gửi lời cảm ơn chân thành', eqImpact: 10, resultMessage: 'Lòng bạn thấy ấm áp lạ thường giữa thủ đô xô bồ. ❤️' }
    ],
    category: 'heartwarming'
  },
  {
    id: 'event_rainy_old_lady',
    name: 'Cụ Già Dưới Mưa Phùn',
    description: 'Hà Nội mưa phùn rét buốt, bạn thấy một cụ già ngồi bán nốt mớ rau muộn để kịp về ăn cơm tất niên.',
    options: [
      { text: 'Mua hết mớ rau và gửi thêm tiền', impact: -200000, eqImpact: 25, resultMessage: 'Ánh mắt hạnh phúc của cụ bà khiến bạn thấy mùa đông không còn lạnh. ❤️' },
      { text: 'Mua giúp cụ một ít rau', impact: -20000, eqImpact: 10, resultMessage: 'Góp một chút sức nhỏ để cụ được về sớm với gia đình. 🥬' }
    ],
    category: 'heartwarming'
  },
  {
    id: 'event_broken_bike_help',
    name: 'Người Lạ Tốt Bụng',
    description: 'Xe hỏng giữa đường vắng lúc 11h đêm. Đang dắt bộ mồ hôi nhễ nhại thì một anh Grab dừng lại giúp sửa xe giúp mà không lấy tiền.',
    options: [
      { text: 'Gửi anh tiền uống nước', eqImpact: 15, resultMessage: 'Anh từ chối cười bảo "Giúp nhau là chính em ơi". Bạn thấy tin vào tình người hơn. ❤️' },
      { text: 'Lấy số điện thoại anh để sau này cảm ơn', eqImpact: 10, resultMessage: 'Bạn có thêm một người anh xã hội tốt tính. ✨' }
    ],
    category: 'heartwarming'
  },
  {
    id: 'event_bus_kindness',
    name: 'Chuyến Xe Buýt Cuối Ngày',
    description: 'Bạn ngủ quên trên xe buýt và đánh rơi ví. Sáng hôm sau nhận được cuộc gọi từ bác tài bảo đến bến nhận lại, không thiếu một đồng.',
    options: [
      { text: 'Viết thư cảm ơn gửi lên xí nghiệp xe buýt', eqImpact: 20, iqImpact: 5, resultMessage: 'Hành động đẹp của bạn giúp bác tài được tuyên dương. 📜' },
      { text: 'Mua giỏ quà đến cảm ơn bác tài', impact: -300000, eqImpact: 15, resultMessage: 'Bác tài xoa đầu bảo: "Cẩn thận lần sau nhé cháu". ❤️' }
    ],
    category: 'heartwarming'
  }
];

export const BOOK_EVENTS: Record<string, RandomEvent> = {
  'event_book_magic': {
    id: 'event_book_magic',
    name: 'Ảo Thuật Vỉa Hè',
    description: 'Đọc xong sách ảo thuật, bạn thử biến tờ 500k thành 50k trước mặt đám bạn và... thành công rực rỡ, không biến lại được!',
    options: [
      { text: 'Cười trừ bảo là "diễn sâu"', impact: -450000, resultMessage: 'Mất 450k nhưng được tiếng là hài hước.' },
      { text: 'Cố vái lạy tờ tiền cho nó quay lại', iqImpact: -10, resultMessage: 'Bạn trông thật ngớ ngẩn, đám bạn cười vào mặt cho.' }
    ],
    category: 'humor'
  },
  'event_book_hack': {
    id: 'event_book_hack',
    name: 'Hacker Mũ Cối',
    description: 'Vừa học xong khóa "Hacker 3 phút", bạn thử bẻ khóa Wifi nhà hàng xóm và bị chủ nhà cầm chổi đuổi chạy mất dép.',
    options: [
      { text: 'Mua trà sữa sang xin lỗi', impact: -200000, eqImpact: 10, resultMessage: 'Hàng xóm nguôi giận và cho luôn mật khẩu.' },
      { text: 'Hack sập luôn modem nhà họ', iqImpact: 15, eqImpact: -30, resultMessage: 'Bạn rất giỏi nhưng giờ cả khu phố ghét bạn.' }
    ],
    category: 'humor'
  },
  'event_book_invisible': {
    id: 'event_book_invisible',
    name: 'Vô Hình Ở Ngã Tư',
    description: 'Bạn tưởng mình đã luyện được thuật vô hình nên thản nhiên vượt đèn đỏ. Và cái kết là gặp ngay "các anh áo vàng".',
    options: [
      { text: 'Nộp phạt 2 triệu cho kho bạc', impact: -2000000, resultMessage: 'Hết vô hình ngay lập tức! Bài học đắt giá.' },
      { text: 'Dùng "tình cảm" để xin xỏ', eqImpact: 10, resultMessage: 'Các anh tha cho nhưng bắt dắt xe bộ 1km. Mỏi nhừ chân!' }
    ],
    category: 'critical'
  },
  'event_book_lottery': {
    id: 'event_book_lottery',
    name: 'Luận Đề Đêm Khuya',
    description: 'Đọc xong sách bí kíp, tối ngủ mơ thấy cụ đồ dạy con số "69". Sáng ra thấy con chó hàng xóm cũng sủa 6 tiếng, 9 tiếng.',
    options: [
      { text: 'Làm con lô 100 điểm (2.3tr)', impact: -2300000, resultMessage: 'Tối về: "Về 96". Cay đắng nhìn đời!' },
      { text: 'Kệ, tiền trong túi mình là tiền thật', iqImpact: 10, resultMessage: 'Bạn đã thắng được cơn khát bạc. Đỉnh của chóp! 😂' }
    ],
    category: 'humor'
  },
  'event_book_rich': {
    id: 'event_book_rich',
    name: 'Sống Ảo Hồ Tây',
    description: 'Học xong sách làm giàu, bạn đi thuê bộ vest và con xe Mẹc ra Hồ Tây chụp ảnh check-in rồi lỡ tay làm xước sơn xe.',
    options: [
      { text: 'Đền bù thiệt hại 1 triệu', impact: -1000000, resultMessage: 'Bức ảnh check-in đắt nhất lịch sử của bạn.' },
      { text: 'Giả vờ là khách du lịch nói tiếng Lào', eqImpact: -20, resultMessage: 'Chủ xe là người Nghệ An, họ nghe phát ra ngay. Bạn bị mắng té tát!' }
    ],
    category: 'humor'
  }
};
