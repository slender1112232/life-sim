import { LifeState } from '../types';

export const INITIAL_LIFE_STATE: LifeState = {
  playerName: '',
  time: 1,
  money: 50000,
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
};

export const TICK_INTERVAL = 1000; // 1 giây mỗi tick
export const KICK_OUT_TIME = 360 * 4; // Bị đuổi khỏi nhà sau 4 năm (1440 ngày)
export const RETAKE_FEE = 500000;
