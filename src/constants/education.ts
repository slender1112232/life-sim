import { EducationLevel } from '../types';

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

export const EDUCATION_LABELS: Record<EducationLevel, string> = {
  'JuniorHigh': 'THCS (Cấp 2)',
  'Highschool': 'THPT (Cấp 3)',
  'Vocational': 'Trung cấp/Nghề',
  'University': 'Đại học',
  'PHD': 'Tiến sĩ/PHD'
};

export const EDUCATION_TYPES: Record<EducationLevel, Record<'Public' | 'Private', { cost: number, duration: number }>> = {
  'JuniorHigh': {
    Public: { cost: 0, duration: 180 },
    Private: { cost: 50000000, duration: 120 }
  },
  'Highschool': {
    Public: { cost: 0, duration: 360 },
    Private: { cost: 200000000, duration: 300 }
  },
  'Vocational': {
    Public: { cost: 40000000, duration: 300 },
    Private: { cost: 120000000, duration: 240 }
  },
  'University': {
    Public: { cost: 100000000, duration: 600 },
    Private: { cost: 400000000, duration: 480 }
  },
  'PHD': {
    Public: { cost: 150000000, duration: 450 },
    Private: { cost: 600000000, duration: 360 }
  },
};

export const MAJORS = {
  Vocational: [
    { id: 'voc_electric', name: 'Kỹ thuật điện', skillEarned: 'electric_repair' },
    { id: 'voc_auto', name: 'Cơ khí ô tô', skillEarned: 'auto_mechanic' },
    { id: 'voc_chef', name: 'Kỹ thuật chế biến món ăn', skillEarned: 'professional_chef' },
    { id: 'voc_tailor', name: 'May mặc & Thời trang', skillEarned: 'tailoring' },
    { id: 'voc_beauty', name: 'Chăm sóc sắc đẹp', skillEarned: 'beauty_spa' },
  ],
  University: [
    { id: 'uni_cs', name: 'Khoa học máy tính', skillEarned: 'coding_logic' },
    { id: 'uni_finance', name: 'Tài chính ngân hàng', skillEarned: 'office_pro' },
    { id: 'uni_accounting', name: 'Kế toán kiểm toán', skillEarned: 'office_pro' },
    { id: 'uni_marketing', name: 'Marketing & Truyền thông', skillEarned: 'office_pro' },
    { id: 'uni_law', name: 'Luật học', skillEarned: 'office_pro' },
    { id: 'uni_med', name: 'Y đa khoa', skillEarned: 'medical_basic' },
    { id: 'uni_arch', name: 'Kiến trúc', skillEarned: 'office_pro' },
    { id: 'uni_management', name: 'Quản trị kinh doanh', skillEarned: 'office_basic' },
  ],
  PHD: [
    { id: 'phd_data', name: 'Tiến sĩ Khoa học dữ liệu', skillEarned: 'coding_fullstack' },
    { id: 'phd_econ', name: 'Tiến sĩ Kinh tế học', skillEarned: 'advanced_finance' },
    { id: 'phd_medicine', name: 'Tiến sĩ Y khoa chuyên sâu', skillEarned: 'medical_license' },
    { id: 'phd_mba', name: 'Tiến sĩ Quản trị cấp cao', skillEarned: 'management_mba' },
    { id: 'phd_law', name: 'Tiến sĩ Luật học', skillEarned: 'legal_advice' },
    { id: 'phd_arch', name: 'Tiến sĩ Kiến trúc sư', skillEarned: 'arch_design' },
    { id: 'phd_art', name: 'Tiến sĩ Nghệ thuật & Thiết kế', skillEarned: 'design_graphic' },
  ]
};

export const EDUCATION_COSTS = {
  'JuniorHigh': 0,
  'Highschool': 0,
  'University': 100000000,
  'PHD': 300000000,
};
