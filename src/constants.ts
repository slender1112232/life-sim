/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Career, LifeAsset, PartTimeJob, Skill } from './types';

export const INITIAL_LIFE_STATE = {
  time: 0,
  money: 0, 
  education: 'JuniorHigh' as const,
  activeEducation: null,
  currentJob: null,
  currentPartTime: null,
  availablePartTimeJobs: [],
  skills: [],
  activeLearning: null,
  assets: [],
  history: ['Chào mừng bạn đến với mô phỏng cuộc sống! Bạn đang là học sinh Trung học cơ sở (Lớp 9). Hãy tận dụng 1 năm này để chuẩn bị hành trang cho tương lai.'],
};

export const EDUCATION_TYPES = {
  'JuniorHigh': { 
    Public: { cost: 0, duration: 360 }, 
    Private: { cost: 50000000, duration: 360 } 
  },
  'Highschool': { 
    Public: { cost: 10000000, duration: 30 * 12 * 3 }, // 3 năm cấp 3
    Private: { cost: 200000000, duration: 30 * 12 * 3 } 
  },
  'University': { 
    Public: { cost: 100000000, duration: 30 * 12 * 4 }, 
    Private: { cost: 400000000, duration: 30 * 12 * 4 } 
  },
  'PHD': { 
    Public: { cost: 150000000, duration: 30 * 12 * 3 }, 
    Private: { cost: 600000000, duration: 30 * 12 * 3 } 
  },
};

export const SKILLS: Skill[] = [
  { id: 'reading_books', name: 'Đọc sách & Tư duy', cost: 500000, duration: 30 },
  { id: 'singing_skill', name: 'Ca hát & Nghệ thuật', cost: 2000000, duration: 60 },
  { id: 'office_pro', name: 'Tin học văn phòng (MOS)', cost: 3000000, duration: 30 },
  { id: 'english_comm', name: 'Tiếng Anh giao tiếp', cost: 10000000, duration: 120 },
  { id: 'english_ielts', name: 'Tiếng Anh IELTS 7.0+', cost: 45000000, duration: 240 },
  { id: 'design_graphic', name: 'Thiết kế đồ họa chuyên nghiệp', cost: 25000000, duration: 180 },
  { id: 'marketing_digital', name: 'Digital Marketing & AI', cost: 15000000, duration: 90 },
  { id: 'coding_basic', name: 'Lập trình cơ bản (Logic)', cost: 12000000, duration: 90 },
  { id: 'coding_fullstack', name: 'Lập trình Fullstack (React/Node)', cost: 40000000, duration: 240 },
  { id: 'driving_b2', name: 'Bằng lái ô tô B2', cost: 20000000, duration: 120 }, 
  { id: 'management_mba', name: 'Thạc sĩ Quản trị (MBA)', cost: 250000000, duration: 730 }, 
  { id: 'medical_license', name: 'Chứng chỉ hành nghề Y', cost: 150000000, duration: 540 }, 
];

export const PART_TIME_JOBS_POOL: Omit<PartTimeJob, 'id'>[] = [
  // Entry level (No skills required)
  { name: 'Phục vụ quán cafe', salary: 180000, duration: 30 },
  { name: 'Phát tờ rơi', salary: 150000, duration: 15 },
  { name: 'Rửa bát thuê', salary: 200000, duration: 30 },
  { name: 'Bốc xếp kho bãi', salary: 300000, duration: 60 },
  { name: 'Trông trẻ theo giờ', salary: 250000, duration: 45 },
  { name: 'Dịch thuật tài liệu đơn giản', salary: 350000, duration: 60 },
  
  // Skilled jobs (Requires specific skills)
  { name: 'Tài xế công nghệ', salary: 450000, duration: 90, requiredSkill: 'driving_b2' },
  { name: 'Gia sư luyện thi IELTS', salary: 850000, duration: 120, requiredSkill: 'english_ielts' },
  { name: 'Freelance Design', salary: 1000000, duration: 60, requiredSkill: 'design_graphic' }, 
  { name: 'Content Creator', salary: 650000, duration: 90, requiredSkill: 'marketing_digital' },
  { name: 'Cộng tác viên Code', salary: 950000, duration: 60, requiredSkill: 'coding_basic' },
];

export const BROKER_FEE = 1500000;

export const JOBS: Career[] = [
  { id: 'labor', name: 'Công nhân nhà máy', salary: 300000, requiredEducation: 'JuniorHigh', requiredAssetTypes: ['Apparel'] },
  { id: 'shipper', name: 'Shipper chuyên nghiệp', salary: 500000, requiredEducation: 'Highschool', requiredSkill: 'driving_b2', requiredAssetTypes: ['Car', 'Apparel'] },
  { id: 'office', name: 'Nhân viên hành chính', salary: 550000, requiredEducation: 'University', requiredSkill: 'office_pro', requiredAssetTypes: ['Apparel'] },
  { id: 'intern', name: 'Thực tập sinh Công nghệ', salary: 350000, requiredEducation: 'University', requiredSkill: 'coding_basic', requiredAssetTypes: ['Apparel'] },
  { id: 'marketer', name: 'Chuyên viên Marketing', salary: 900000, requiredEducation: 'University', requiredSkill: 'marketing_digital', requiredAssetTypes: ['Apparel'] },
  { id: 'dev', name: 'Lập trình viên Senior', salary: 2200000, requiredEducation: 'University', requiredSkill: 'coding_fullstack', requiredAssetTypes: ['Apparel'] },
  { id: 'designer', name: 'Nhà thiết kế UI/UX', salary: 1200000, requiredEducation: 'University', requiredSkill: 'design_graphic', requiredAssetTypes: ['Apparel'] },
  { id: 'data_analyst', name: 'Chuyên gia Phân tích Dữ liệu', salary: 1800000, requiredEducation: 'University', requiredSkill: 'coding_basic', requiredAssetTypes: ['Apparel'] },
  { id: 'doctor', name: 'Bác sĩ bệnh viện QT', salary: 4500000, requiredEducation: 'PHD', requiredSkill: 'medical_license', requiredAssetTypes: ['Apparel'] },
  { id: 'manager', name: 'Quản lý cấp cao', salary: 3500000, requiredEducation: 'University', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel', 'Car'] },
  { id: 'ceo', name: 'Giám đốc Điều hành', salary: 15000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel', 'Car', 'House'] },
];

export const DAILY_CONSUMPTION = {
  clothes_maint: 10000,
  rent: 150000,
  transport: 40000,
};

export const FOOD_LEVELS = [
  { name: 'Ăn sáng + Cơm gia đình', cost: 10000, requiredKickedOut: false },
  { name: 'Ăn sáng (THCS)', cost: 10000, requiredKickedOut: false },
  { name: 'Cơm bụi / Mì gói', cost: 60000, requiredKickedOut: true },
  { name: 'Cơm văn phòng', cost: 120000, requiredKickedOut: true },
  { name: 'Nhà hàng sang trọng', cost: 500000, requiredKickedOut: true },
  { name: 'Đầu bếp riêng', cost: 2000000, requiredKickedOut: true },
];

export const KICK_OUT_TIME = 365 * 4; // Bị đuổi khỏi nhà sau 4 năm (1440 ngày)

export const TICK_INTERVAL = 1000; // 1 giây mỗi tick

export const ASSETS_MARKET: LifeAsset[] = [
  // Apparel
  { id: 'basic_clothes', name: 'Quần áo phổ thông', price: 1000000, monthlyCost: 0, type: 'Apparel' },
  { id: 'office_suit', name: 'Bộ Vest công sở', price: 5000000, monthlyCost: 0, type: 'Apparel' },
  
  // Vehicles
  { id: 'bike', name: 'Xe đạp cũ', price: 2000000, monthlyCost: 0, type: 'Car' },
  { id: 'moto', name: 'Xe máy tay ga', price: 40000000, monthlyCost: 15000, type: 'Car' },
  { id: 'car', name: 'Ô tô Sedan', price: 600000000, monthlyCost: 150000, type: 'Car' },
  
  // Housing
  { id: 'apartment', name: 'Chung cư mini', price: 1500000000, monthlyCost: 30000, type: 'House' },
  { id: 'villa', name: 'Biệt thự sân vườn', price: 10000000000, monthlyCost: 300000, type: 'House' },
];

export const EDUCATION_COSTS = {
  'JuniorHigh': 0,
  'Highschool': 0,
  'University': 100000000,
  'PHD': 300000000,
};
