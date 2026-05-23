import { LifeState, RealEstateTemplate } from '../types';

export const INITIAL_LIFE_STATE: LifeState = {
  playerName: '',
  time: 1,
  money: 50000,
  parentSatisfaction: 100,
  energy: 100,
  health: 100,
  stress: 10,
  hospitalizedUntil: null,
  education: 'JuniorHigh',
  activeEducation: {
    level: 'Highschool',
    type: 'Public',
    startTime: 1,
    duration: 30 * 12 * 3
  },
  currentJob: null,
  pendingJobApplication: null,
  currentPartTime: null,
  availablePartTimeJobs: [],
  availableBooks: [],
  availableRealEstateListings: [],
  lastRealEstateRefreshTime: 1,
  skills: [],
  activeLearning: null,
  assets: [],
  history: ['[Ngày 1] Chào mừng bạn đến với Lớp 10! Hành trình Cấp 3 chính thức bắt đầu. Hãy cố gắng học tập và vượt qua các kỳ thi nhé.'],
  passedGrades: [],
  educationHistory: [],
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
  lastTransaction: null,
  oneTimeEventsTriggered: [],
  readBookNames: [],
  activeEvent: null,
  eventResult: null,
  lastIncomeSurplus: 0,
  isPaused: false,
  autoFreelance: false,
  isRetired: false,
  jobProgress: 0,
  tuitionDebt: 0,
  savingsBalance: 0,
  savingsDuration: 0,
  stocksOwned: { TECH: 0, AGRI: 0, PROP: 0 },
  stockPrices: { TECH: 10000, AGRI: 15000, PROP: 25000 },
  stockPrevPrices: { TECH: 10000, AGRI: 15000, PROP: 25000 },
  stockNewsImpact: null,
  recentNews: [],
  gameSpeed: 1,
};

export const TICK_INTERVAL = 1000; // 1 giây mỗi tick
export const KICK_OUT_TIME = 360 * 4; // Bị đuổi khỏi nhà sau 4 năm (1440 ngày)
export const RETAKE_FEE = 500000;
export const MAX_ENERGY = 100;
export const DAILY_ENERGY_RECOVERY = 10;
export const READ_BOOK_ENERGY_COST = 30;
export const FREELANCE_ENERGY_COST = 40;
export const INTENSIVE_STUDY_DAILY_ENERGY_COST = 3;
export const REAL_ESTATE_MARKET_REFRESH_DAYS = 30;
export const REAL_ESTATE_LISTING_COUNT = 6;
export const REAL_ESTATE_MONTHLY_GROWTH = 0.01;
export const REAL_ESTATE_DOWN_PAYMENT_RATE = 0.3;
export const RENTAL_OFFER_INTERVAL_DAYS = 15;
export const REAL_ESTATE_RENOVATION_VALUE_BOOST = 0.03;

export const MORTGAGE_OPTIONS: Record<60 | 120 | 240, { months: 60 | 120 | 240; interestRate: number }> = {
  60: { months: 60, interestRate: 0.08 },
  120: { months: 120, interestRate: 0.11 },
  240: { months: 240, interestRate: 0.14 },
};

export const REAL_ESTATE_TEMPLATES: RealEstateTemplate[] = [
  { id: 'boarding_room', name: 'Phòng trọ gần khu công nghiệp', propertyKind: 'Phòng trọ', basePrice: 450000000, dailyMaintenanceCost: 25000, monthlyYield: 0.0065 },
  { id: 'mini_studio', name: 'Căn hộ studio mini', propertyKind: 'Studio', basePrice: 850000000, dailyMaintenanceCost: 45000, monthlyYield: 0.0058 },
  { id: 'service_apartment', name: 'Căn hộ dịch vụ trung tâm', propertyKind: 'Căn hộ dịch vụ', basePrice: 1800000000, dailyMaintenanceCost: 90000, monthlyYield: 0.0062 },
  { id: 'two_bedroom_condo', name: 'Chung cư 2 phòng ngủ', propertyKind: 'Chung cư', basePrice: 2800000000, dailyMaintenanceCost: 130000, monthlyYield: 0.0048 },
  { id: 'suburban_townhouse', name: 'Nhà phố vùng ven', propertyKind: 'Nhà phố', basePrice: 5200000000, dailyMaintenanceCost: 220000, monthlyYield: 0.0042 },
  { id: 'central_townhouse', name: 'Nhà phố mặt tiền trung tâm', propertyKind: 'Nhà phố', basePrice: 11500000000, dailyMaintenanceCost: 480000, monthlyYield: 0.0038 },
  { id: 'small_shophouse', name: 'Shophouse khu dân cư', propertyKind: 'Shophouse', basePrice: 7600000000, dailyMaintenanceCost: 350000, monthlyYield: 0.0054 },
  { id: 'land_plot', name: 'Đất nền ven đô', propertyKind: 'Đất nền', basePrice: 3200000000, dailyMaintenanceCost: 60000, monthlyYield: 0.0015 },
  { id: 'garden_villa', name: 'Villa sân vườn ngoại ô', propertyKind: 'Villa', basePrice: 24000000000, dailyMaintenanceCost: 1200000, monthlyYield: 0.0032 },
  { id: 'resort_villa', name: 'Biệt thự nghỉ dưỡng', propertyKind: 'Villa nghỉ dưỡng', basePrice: 42000000000, dailyMaintenanceCost: 2600000, monthlyYield: 0.0045 },
];
