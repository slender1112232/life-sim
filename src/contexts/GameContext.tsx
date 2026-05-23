import React, { createContext, useContext, useState, useMemo, useEffect, useRef } from 'react';
import { 
  LifeState, EducationLevel, EducationType, Skill, LifeAsset, 
  PartTimeJob, Career, RandomEvent, EventOption 
} from '../types';
import {
  INITIAL_LIFE_STATE, JOBS, TICK_INTERVAL, EDUCATION_TYPES,
  EDUCATION_LABELS, FOOD_LEVELS, RENT_LEVELS, TRANSPORT_LEVELS,
  DAILY_CONSUMPTION, KICK_OUT_TIME, RANDOM_EVENTS, SKILLS,
  EXAM_QUESTIONS_G10, EXAM_QUESTIONS_G11, EXAM_QUESTIONS_G12,
  EXAM_QUESTIONS, INTERVIEW_QUESTIONS, BROKER_FEE, BOOK_EVENTS, MAJORS,
  RETAKE_FEE, MAX_ENERGY, DAILY_ENERGY_RECOVERY, READ_BOOK_ENERGY_COST,
  FREELANCE_ENERGY_COST, INTENSIVE_STUDY_DAILY_ENERGY_COST,
  REAL_ESTATE_MARKET_REFRESH_DAYS, REAL_ESTATE_LISTING_COUNT,
  REAL_ESTATE_MONTHLY_GROWTH, REAL_ESTATE_DOWN_PAYMENT_RATE,
  RENTAL_OFFER_INTERVAL_DAYS, REAL_ESTATE_RENOVATION_VALUE_BOOST,
  MORTGAGE_OPTIONS, REAL_ESTATE_TEMPLATES
} from '../constants';
import { 
  generateRandomJobs, generateLibraryBooks, getStudySpeed, getAssetTypeLabel 
} from '../utils/gameHelpers';

interface GameContextType {
  life: LifeState;
  setLife: React.Dispatch<React.SetStateAction<LifeState>>;
  activeTab: 'overview' | 'career' | 'activities' | 'library' | 'assets' | 'realEstate' | 'wiki';
  setActiveTab: (tab: 'overview' | 'career' | 'activities' | 'library' | 'assets' | 'realEstate' | 'wiki') => void;
  bookCategoryFilter: string;
  setBookCategoryFilter: (filter: string) => void;
  gamePhase: 'menu' | 'playing';
  setGamePhase: (phase: 'menu' | 'playing') => void;
  menuStep: number;
  setMenuStep: (step: number) => void;
  currentQuizIndex: number;
  setCurrentQuizIndex: (index: number) => void;
  tempName: string;
  setTempName: (name: string) => void;
  jobSort: 'salary' | 'fee' | 'education';
  setJobSort: (sort: 'salary' | 'fee' | 'education') => void;
  freelanceSort: 'default' | 'salary';
  setFreelanceSort: (sort: 'default' | 'salary') => void;
  showOnlyQualified: boolean;
  setShowOnlyQualified: (val: boolean) => void;
  sortedFreelanceJobs: PartTimeJob[];
  marketTab: 'Apparel' | 'Vehicle';
  setMarketTab: (tab: 'Apparel' | 'Vehicle') => void;
  jobEduFilter: EducationLevel | 'All';
  setJobEduFilter: (filter: EducationLevel | 'All') => void;
  notification: string | null;
  setNotification: (msg: string | null) => void;
  quizAnswers: string[];
  setQuizAnswers: (answers: string[]) => void;
  currentQuizText: string;
  setCurrentQuizText: (text: string) => void;
  expandedCareerSection: 'main' | 'freelance' | 'none';
  setExpandedCareerSection: (section: 'main' | 'freelance' | 'none') => void;
  expandedLibrarySection: 'skills' | 'books' | 'none';
  setExpandedLibrarySection: (section: 'skills' | 'books' | 'none') => void;
  expandedStudySection: 'current' | 'enroll' | 'none';
  setExpandedStudySection: (section: 'current' | 'enroll' | 'none') => void;
  expandedAssetsSection: 'lifestyle' | 'market' | 'inventory' | 'investment' | 'none';
  setExpandedAssetsSection: (section: 'lifestyle' | 'market' | 'inventory' | 'investment' | 'none') => void;
  expandedRealEstateSection: 'market' | 'owned' | 'none';
  setExpandedRealEstateSection: (section: 'market' | 'owned' | 'none') => void;
  depositSavings: (amount: number) => void;
  withdrawSavings: (amount: number) => void;
  buyStock: (ticker: string, quantity: number) => void;
  sellStock: (ticker: string, quantity: number) => void;
  scrollContainerRef: React.RefObject<HTMLDivElement>;
  quizInputRef: React.RefObject<HTMLTextAreaElement>;
  showNotification: (msg: string) => void;
  triggerMoneyChange: (amount: number, type: 'income' | 'expense') => void;
  togglePause: () => void;
  setSpeedAndPause: (speed: number, paused: boolean) => void;
  dailyStats: any;
  netWorth: number;
  sortedJobs: Career[];
  validateApplyJob: (job: Career) => boolean;
  applyJob: (job: Career) => void;
  confirmApplyJob: (job: Career) => void;
  startInterview: () => void;
  submitInterviewAnswer: (answerIdx: number) => void;
  resignJob: () => void;
  applyFreelance: (job: PartTimeJob) => void;
  refreshFreelanceMarket: () => void;
  quitFreelance: () => void;
  buyRealEstate: (listingId: string, mortgageMonths?: 60 | 120 | 240) => void;
  listPropertyForRent: (id: string) => void;
  cancelPropertyListing: (id: string) => void;
  acceptRentalOffer: (id: string) => void;
  rejectRentalOffer: (id: string) => void;
  repairProperty: (id: string) => void;
  startEducation: (level: EducationLevel, type: EducationType, majorId?: string) => void;
  payTuitionDebt: () => void;
  toggleIntensiveStudy: () => void;
  toggleEducationPause: () => void;
  startLearningSkill: (skill: Skill) => void;
  buyAsset: (asset: LifeAsset) => void;
  sellAsset: (id: string) => void;
  readBook: (id: string) => void;
  setLifestyleLevel: (type: 'food' | 'transport' | 'rent', level: number) => void;
  handleEventOption: (option: EventOption) => void;
  closeEventResult: () => void;
  takeEducationExam: () => void;
  retakeEducationExam: () => void;
  bribeEducationExam: () => void;
  takeSkillExam: (onStepChange?: (step: string | null) => void) => Promise<void>;
  retakeSkillExam: () => void;
  bribeSkillExam: () => void;
  bribeHSExam: () => void;
  submitHSExamAnswer: (answerIdx: number) => void;
  resetGame: () => void;
  finishQuiz: (finalAnswers: string[]) => void;
  confirmDialog: { title: string; message: string; onConfirm: () => void } | null;
  setConfirmDialog: (dialog: { title: string; message: string; onConfirm: () => void } | null) => void;
  RETAKE_FEE: number;
  retakeJobInterview: () => void;
  dismissJobApplication: () => void;
  withdrawEducation: () => void;
  requestPromotion: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const LOW_ENERGY_MESSAGE = "Bạn đã quá mệt mỏi, hãy đợi tích lũy thêm năng lượng";
const roundMoney = (amount: number, step = 1000000) => Math.round(amount / step) * step;

const clampStat = (value: number) => Math.min(100, Math.max(0, value));
const HOSPITAL_DAYS = 15;
const isHospitalizedState = (life: LifeState) => !!life.hospitalizedUntil && life.time < life.hospitalizedUntil;

const getRealEstateMarketIndex = (time: number) => {
  const monthsElapsed = Math.max(0, Math.floor((time - 1) / 30));
  return Math.pow(1 + REAL_ESTATE_MONTHLY_GROWTH, monthsElapsed);
};

const getPropertyConditionFactor = (condition = 100) => 0.65 + (Math.max(0, Math.min(100, condition)) / 100) * 0.35;

const calculatePropertyMarketValue = (asset: LifeAsset, time: number) => {
  const baseValue = asset.marketBaseValue || asset.purchasePrice || asset.price;
  const monthsElapsed = Math.max(0, Math.floor((time - (asset.purchaseTime || 1)) / 30));
  const growthFactor = Math.pow(1 + REAL_ESTATE_MONTHLY_GROWTH, monthsElapsed);
  return roundMoney(baseValue * growthFactor * getPropertyConditionFactor(asset.condition) * (1 + (asset.renovationBoost || 0)));
};

const calculateMonthlyMarketRent = (asset: LifeAsset, time: number) => {
  const marketValue = asset.marketValue || calculatePropertyMarketValue(asset, time);
  return roundMoney(marketValue * (asset.monthlyYield || 0.004), 100000);
};

const getMarketTagConfig = () => {
  const roll = Math.random();
  if (roll < 0.25) return { tag: 'good' as const, multiplier: 0.85 + Math.random() * 0.10 };
  if (roll > 0.78) return { tag: 'overpriced' as const, multiplier: 1.15 + Math.random() * 0.20 };
  return { tag: 'fair' as const, multiplier: 0.96 + Math.random() * 0.12 };
};

const generateRealEstateListings = (time: number) => {
  const pool = [...REAL_ESTATE_TEMPLATES].sort(() => Math.random() - 0.5);
  return pool.slice(0, REAL_ESTATE_LISTING_COUNT).map((template, index) => {
    const { tag, multiplier } = getMarketTagConfig();
    const marketBase = roundMoney(template.basePrice * getRealEstateMarketIndex(time));
    const price = roundMoney(marketBase * multiplier);
    return {
      id: `${template.id}_${time}_${index}_${Math.floor(Math.random() * 10000)}`,
      name: template.name,
      price,
      dailyMaintenanceCost: template.dailyMaintenanceCost,
      type: 'House',
      propertyKind: template.propertyKind,
      marketTag: tag,
      purchasePrice: price,
      marketBaseValue: price,
      marketValue: price,
      condition: Math.floor(88 + Math.random() * 13),
      renovationBoost: 0,
      monthlyYield: template.monthlyYield,
      isListedForRent: false,
      lastRentalOfferTime: time,
    } satisfies LifeAsset;
  });
};

const createRentalOffer = (asset: LifeAsset, time: number) => {
  const months = [3, 6, 12, 24][Math.floor(Math.random() * 4)];
  return {
    rentPerMonth: roundMoney(calculateMonthlyMarketRent(asset, time) * (0.9 + Math.random() * 0.25), 100000),
    months,
    createdTime: time,
  };
};

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [life, setLife] = useState<LifeState>(() => {
    return {
      ...INITIAL_LIFE_STATE,
      availablePartTimeJobs: generateRandomJobs(INITIAL_LIFE_STATE.lifestyle.transportLevel, [], []),
      availableBooks: generateLibraryBooks([]),
      availableRealEstateListings: generateRealEstateListings(INITIAL_LIFE_STATE.time),
      lastRealEstateRefreshTime: INITIAL_LIFE_STATE.time,
      lifestyle: {
        ...INITIAL_LIFE_STATE.lifestyle
      }
    };
  });

  const [activeTab, setActiveTab] = useState<'overview' | 'career' | 'activities' | 'library' | 'assets' | 'realEstate' | 'wiki'>('overview');
  const [bookCategoryFilter, setBookCategoryFilter] = useState<string>('All');
  const [gamePhase, setGamePhase] = useState<'menu' | 'playing'>('menu');
  const [menuStep, setMenuStep] = useState<number>(0); 
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0);
  const [tempName, setTempName] = useState<string>('');
  const [jobSort, setJobSort] = useState<'salary' | 'fee' | 'education'>('salary');
  const [freelanceSort, setFreelanceSort] = useState<'default' | 'salary'>('default');
  const [showOnlyQualified, setShowOnlyQualified] = useState<boolean>(false);
  const [marketTab, setMarketTab] = useState<'Apparel' | 'Vehicle'>('Apparel');
  const [jobEduFilter, setJobEduFilter] = useState<EducationLevel | 'All'>('All');
  const [notification, setNotification] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [currentQuizText, setCurrentQuizText] = useState<string>('');
  const [expandedCareerSection, setExpandedCareerSection] = useState<'main' | 'freelance' | 'none'>('none');
  const [expandedLibrarySection, setExpandedLibrarySection] = useState<'skills' | 'books' | 'none'>('skills');
  const [expandedStudySection, setExpandedStudySection] = useState<'current' | 'enroll' | 'none'>('current');
  const [expandedAssetsSection, setExpandedAssetsSection] = useState<'lifestyle' | 'market' | 'inventory' | 'investment' | 'none'>('none');
  const [expandedRealEstateSection, setExpandedRealEstateSection] = useState<'market' | 'owned' | 'none'>('none');

  const [confirmDialog, setConfirmDialog] = useState<{ title: string; message: string; onConfirm: () => void } | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const quizInputRef = useRef<HTMLTextAreaElement>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const isHospitalized = isHospitalizedState(life);

  const blockIfHospitalized = () => {
    if (!isHospitalized) return false;
    const daysLeft = Math.max(1, (life.hospitalizedUntil || life.time) - life.time);
    showNotification(`Bạn đang nhập viện điều trị. Còn ${daysLeft} ngày nữa mới có thể hoạt động lại.`);
    return true;
  };

  const triggerMoneyChange = (amount: number, type: 'income' | 'expense') => {
    setLife(prev => ({
      ...prev,
      lastTransaction: { amount, time: prev.time, type }
    }));
  };

  const togglePause = () => {
    setLife(prev => ({ ...prev, isPaused: !prev.isPaused }));
  };

  const setSpeedAndPause = (speed: number, paused: boolean) => {
    setLife(prev => ({ ...prev, gameSpeed: speed, isPaused: paused }));
  };

  const dailyStats = useMemo(() => {
    const baseJobGross = life.currentJob ? life.currentJob.salary : 0;
    const iqMultiplier = 1 + Math.max(0, (life.iq - 100) * 0.001);
    const eqMultiplier = 1 + Math.max(0, (life.eq - 100) * 0.001);
    const jobGross = Math.floor(baseJobGross * iqMultiplier * eqMultiplier);

    const ptIncome = life.currentPartTime ? life.currentPartTime.salary : 0;
    const allowance = (life.time < 360 && !life.lifestyle.hasBeenKickedOut) ? 20000 : 0;

    let jobTax = 0;
    const monthlyJobIncome = jobGross * 30;
    if (monthlyJobIncome > 30000000) jobTax = Math.floor(jobGross * 0.2);
    else if (monthlyJobIncome > 10000000) jobTax = Math.floor(jobGross * 0.1);

    const hasEliteBuff = life.skills.includes('elite_network');
    const jobNet = hasEliteBuff ? Math.floor((jobGross - jobTax) * 1.15) : (jobGross - jobTax);

    const realEstateRentalIncome = life.assets.reduce((acc, asset) => {
      if (asset.type !== 'House' || !asset.rentalContract) return acc;
      return acc + Math.floor(asset.rentalContract.rentPerMonth / 30);
    }, 0);
    const realEstateMortgageExpense = life.assets.reduce((acc, asset) => {
      if (asset.type !== 'House' || !asset.mortgage || asset.mortgage.remainingDays <= 0) return acc;
      return acc + asset.mortgage.dailyPayment;
    }, 0);

    const income = jobNet + ptIncome + allowance + realEstateRentalIncome;

    const assetMaintenance = life.assets.reduce((acc, a) => acc + a.dailyMaintenanceCost, 0);
    const hasHouse = life.assets.some(a => a.type === 'House');

    const foodCost = FOOD_LEVELS[life.lifestyle.foodLevel].cost;
    const rentLevel = life.lifestyle.rentLevel;
    const rentCost = hasHouse ? 0 : RENT_LEVELS[rentLevel].cost;
    const transportCost = TRANSPORT_LEVELS[life.lifestyle.transportLevel].cost;
    const clothesCost = life.time < 360 ? 0 : DAILY_CONSUMPTION.clothes_maint;
    const livingAloneCost = life.lifestyle.hasBeenKickedOut ? 50000 : 0;

    const intensiveStudyCost = (
      life.activeEducation && 
      life.activeEducation.isIntensive && 
      !life.activeEducation.isPaused && 
      (!life.activeEducation.status || life.activeEducation.status === 'studying') &&
      !life.examState
    ) ? 50000 : 0;

    const speedMultiplier = getStudySpeed(life) * (life.activeEducation?.isIntensive ? 2 : 1);
    const isPartTime = !!life.activeEducation?.isPartTime;
    const dailyTuition = (
      life.activeEducation && 
      !life.activeEducation.isPaused && 
      life.activeEducation.status === 'studying' &&
      life.activeEducation.dailyTuition &&
      !isPartTime
    ) ? Math.floor(life.activeEducation.dailyTuition * speedMultiplier) : 0;

    const consumption = foodCost + clothesCost + rentCost + transportCost;
    const hasFinanceBuff = life.skills.includes('finance_mindset');
    const hasSystemsThinking = life.skills.includes('systems_thinking');
    const agingCost = life.time > 5400 ? 166666 : 0;
    const finalConsumption = hasFinanceBuff ? (consumption + livingAloneCost) * 0.9 : (consumption + livingAloneCost);
    const finalAssetMaintenance = hasSystemsThinking ? assetMaintenance * 0.85 : assetMaintenance;
    const expenses = finalAssetMaintenance + finalConsumption + intensiveStudyCost + agingCost + dailyTuition + realEstateMortgageExpense;
    
    return {
      income, expenses, balance: income - expenses, consumption: expenses,
      baseJobGross, iqMultiplier, jobGross, jobTax, jobNet, ptIncome, allowance,
      foodCost, rentCost, transportCost, clothesCost, livingAloneCost,
      intensiveStudyCost, dailyTuition, assetMaintenance, agingCost, hasFinanceBuff,
      realEstateRentalIncome, realEstateMortgageExpense,
      realEstateNetProfit: realEstateRentalIncome - realEstateMortgageExpense
    };
  }, [life.currentJob, life.currentPartTime, life.assets, life.time, life.lifestyle, life.skills, life.activeEducation, life.iq, life.eq]);

  const netWorth = useMemo(() => {
    const assetsValue = life.assets.reduce((acc, a) => acc + (a.type === 'House' ? (a.marketValue || a.price) : a.price), 0);
    const stocksValue = Object.entries(life.stocksOwned || {}).reduce(
      (acc, [ticker, quantity]) => acc + (quantity as number) * (life.stockPrices[ticker] || 0),
      0
    );
    return life.money + assetsValue + (life.savingsBalance || 0) + stocksValue;
  }, [life.assets, life.money, life.savingsBalance, life.stocksOwned, life.stockPrices]);

  const sortedFreelanceJobs = useMemo(() => {
    let jobs = [...life.availablePartTimeJobs];

    if (showOnlyQualified) {
      jobs = jobs.filter(job => {
        const hasSkill = !job.requiredSkill || life.skills.includes(job.requiredSkill);
        const hasAssets = !job.requiredAssetTypes || job.requiredAssetTypes.every(type => life.assets.some(a => a.type === type));
        return hasSkill && hasAssets;
      });
    }

    if (freelanceSort === 'salary') {
      jobs.sort((a, b) => b.salary - a.salary);
    }

    return jobs;
  }, [life.availablePartTimeJobs, life.skills, life.assets, freelanceSort, showOnlyQualified]);

  const sortedJobs = useMemo(() => {
    let result = JOBS.filter(j => !j.requiredJobId);
    if (jobEduFilter !== 'All') {
      result = result.filter(j => j.requiredEducation === jobEduFilter);
    }
    const eduRanks: Record<EducationLevel, number> = { 'JuniorHigh': 0, 'Highschool': 1, 'Vocational': 2, 'University': 3, 'PHD': 4 };

    const isFullyQualified = (job: any) => {
      const isEduQualified = eduRanks[life.education] >= eduRanks[job.requiredEducation as EducationLevel];
      const hasSkill = !job.requiredSkill || life.skills.includes(job.requiredSkill);
      const hasAssets = !job.requiredAssetTypes || job.requiredAssetTypes.every((type: string) => life.assets.some(a => a.type === type));
      return isEduQualified && hasSkill && hasAssets;
    };

    result.sort((a, b) => {
      const qA = isFullyQualified(a);
      const qB = isFullyQualified(b);
      if (qA && !qB) return -1;
      if (!qA && qB) return 1;

      if (jobSort === 'salary') return b.salary - a.salary;
      if (jobSort === 'fee') return (a.applicationFee || 0) - (b.applicationFee || 0);
      if (jobSort === 'education') return eduRanks[b.requiredEducation] - eduRanks[a.requiredEducation];
      return 0;
    });

    return result;
  }, [jobEduFilter, jobSort, life.education, life.skills, life.assets]);

  useEffect(() => {
    if (gamePhase !== 'playing' || life.isGameOver || life.isRetired || life.activeEvent || life.eventResult || life.isPaused) return;
    const intervalTime = life.gameSpeed === 2 ? 500 : 1000;
    const interval = setInterval(() => {
      setLife(prev => {
        if (prev.isGameOver || prev.isRetired || prev.activeEvent || prev.eventResult || prev.isPaused) return prev;
        if (prev.examState?.isExamining) return prev;

        const newTime = prev.time + 1;
        let newState = {
          ...prev,
          time: newTime,
          energy: Math.min(MAX_ENERGY, (prev.energy ?? MAX_ENERGY) + DAILY_ENERGY_RECOVERY),
          health: clampStat(prev.health ?? 100),
          stress: clampStat(prev.stress ?? 10),
          hospitalizedUntil: prev.hospitalizedUntil ?? null,
          availableRealEstateListings: prev.availableRealEstateListings?.length ? prev.availableRealEstateListings : generateRealEstateListings(prev.time),
          lastRealEstateRefreshTime: prev.lastRealEstateRefreshTime || prev.time,
        };

        let hospitalizedNow = !!newState.hospitalizedUntil && newTime < newState.hospitalizedUntil;
        if (newState.hospitalizedUntil && newTime >= newState.hospitalizedUntil) {
          newState.hospitalizedUntil = null;
          newState.health = 80;
          newState.stress = 20;
          hospitalizedNow = false;
          newState.history = [...newState.history, `[Ngày ${newTime}] Bạn đã hoàn tất 15 ngày điều trị. Sức khỏe hồi phục về 80 và căng thẳng giảm về 20.`].slice(-50);
          showNotification("Bạn đã xuất viện và có thể hoạt động lại bình thường.");
        }
        
        // --- Skill Exam Results Resolution ---
        if (!hospitalizedNow && prev.activeLearning?.status === 'awaiting_results') {
          const elapsed = newTime - (prev.activeLearning.examFinishTime || 0);
          if (elapsed >= (prev.activeLearning.resultWaitDays || 3)) {
            const success = Math.random() < calculateExamSuccessChance(undefined, true);
            const skill = SKILLS.find(s => s.id === prev.activeLearning!.skillId);
            
            if (success) {
              newState.skills = [...newState.skills, skill!.id];
              newState.activeLearning = null;
              newState.history = [...prev.history, `[Ngày ${newTime}] Kết quả thi đã có: Bạn đã đỗ chứng chỉ ${skill!.name}.`].slice(-50);
              showNotification(`Chúc mừng! Bạn đã đỗ chứng chỉ ${skill!.name}!`);
            } else {
              newState.activeLearning = { ...prev.activeLearning!, status: 'failed_exam' };
              newState.history = [...prev.history, `[Ngày ${newTime}] Kết quả thi đã có: Bạn đã trượt bài thi kỹ năng.`].slice(-50);
              showNotification(`Rất tiếc, bạn đã trượt bài thi kỹ năng.`);
            }
          }
        }

        // --- Education Exam Results Resolution ---
        if (!hospitalizedNow && prev.activeEducation?.status === 'awaiting_results') {
          const elapsed = newTime - (prev.activeEducation.examFinishTime || 0);
          if (elapsed >= (prev.activeEducation.resultWaitDays || 3)) {
            const success = Math.random() < calculateExamSuccessChance(prev.activeEducation.level);
            const gradRewards = {
              'Vocational': { amount: 3000000, desc: "Tiền cọc của chủ xưởng", history: `Cầm bằng nghề về, ông chủ xưởng đầu ngõ nhận vào làm luôn và tặng 3 củ 'tiền cọc'!`, notify: "Có nghề trong tay! Nhận 3 triệu tiền mừng!" },
              'University': { amount: 8000000, desc: "Họ hàng mừng Tân Cử nhân", history: `Bố mẹ tự hào khoe khắp xóm con mình làm Cử nhân, tiền mừng của họ hàng lên tới 8 triệu!`, notify: "Cử nhân rồi! Nhận 8 triệu tiền mừng từ họ hàng!" },
              'PHD': { amount: 20000000, desc: "Cả họ góp tiền mừng Tiến sĩ", history: `Cả dòng họ góp tiền làm lễ vinh danh Tân Tiến sĩ, trao tặng hẳn 20 triệu vào 'quỹ đen'!`, notify: "Tiến sĩ vinh quy bái tổ! Nhận 20 triệu tiền thưởng!" }
            };
            const reward = gradRewards[prev.activeEducation.level as keyof typeof gradRewards] || { amount: 1000000, desc: "Tiền mừng tốt nghiệp", history: `Tốt nghiệp thành công, nhận thưởng nóng 1 triệu!`, notify: "Tốt nghiệp thành công! Nhận 1 triệu!" };

            newState.isPaused = true;
            if (success) {
              newState.education = prev.activeEducation!.level;
              if (prev.activeEducation!.level === 'Highschool' && !newState.lifestyle.hasBeenKickedOut) newState.lifestyle.foodLevel = 0;
              let bonusMsg = '';
              if (prev.activeEducation!.type === 'Private') {
                newState.iq += 5; newState.eq += 5; bonusMsg = ' (Thưởng hệ Dân lập: +5 IQ, +5 EQ)';
                if (['University', 'PHD'].includes(prev.activeEducation!.level) && !newState.skills.includes('elite_network')) { newState.skills = [...newState.skills, 'elite_network']; bonusMsg += ' + Mạng lưới Elite!'; }
              }

              newState.money += reward.amount;
              newState.transactions = [...prev.transactions, { time: newTime, amount: reward.amount, description: reward.desc, type: 'income' }].slice(-30);
              newState.educationHistory = [...(prev.educationHistory || []), { 
                level: prev.activeEducation!.level, 
                type: prev.activeEducation!.type, 
                finishTime: newTime,
                majorId: prev.activeEducation!.majorId
              }];
              
              if (prev.activeEducation!.majorId) {
                const allMajors = [...MAJORS.Vocational, ...MAJORS.University, ...MAJORS.PHD];
                const major = allMajors.find(m => m.id === prev.activeEducation?.majorId);
                if (major?.skillEarned && !newState.skills.includes(major.skillEarned)) {
                  newState.skills = [...newState.skills, major.skillEarned];
                  const skillName = SKILLS.find(s => s.id === major.skillEarned)?.name || major.skillEarned;
                  bonusMsg += ` + Kỹ năng: ${skillName}`;
                }
              }

              newState.history = [...prev.history, `[Ngày ${newTime}] ${reward.history}${bonusMsg}`].slice(-50);
              newState.activeEducation = null;

              newState.eventResult = {
                message: `${reward.history}${bonusMsg} [+${reward.amount.toLocaleString()}đ]`,
                confirmText: prev.activeEducation!.level === 'PHD' ? "Vinh quy bái tổ!" : prev.activeEducation!.level === 'University' ? "Cầm bằng đi làm thôi!" : "Tuyệt vời quá!",
                event: {
                  id: `grad_milestone_${prev.activeEducation!.level}`,
                  name: `Tốt nghiệp ${EDUCATION_LABELS[prev.activeEducation!.level]}`,
                  description: '',
                  options: [],
                  category: 'milestone'
                }
              };
            } else {
              newState.activeEducation = { ...prev.activeEducation!, status: 'failed_exam' };
              newState.history = [...prev.history, `[Ngày ${newTime}] Kết quả thi đã có: Bạn đã trượt kỳ thi ${EDUCATION_LABELS[prev.activeEducation!.level]}.`].slice(-50);
              newState.eventResult = {
                message: `Rất tiếc, bạn đã trượt kỳ thi ${EDUCATION_LABELS[prev.activeEducation!.level]}. Cần nộp ${RETAKE_FEE.toLocaleString()}đ để thi lại.`,
                confirmText: "Học tài thi phận...",
                event: { id: 'edu_fail', name: 'Kết quả thi học vấn', description: '', category: 'normal' }
              };
            }
          }
        }

        const currentAge = 15 + Math.floor(newTime / 360);
        
        if (currentAge >= 60) {
          newState.isRetired = true;
          newState.history = [...newState.history, `[Ngày ${newTime}] Chúc mừng! Bạn đã chính thức về hưu ở tuổi 60. Hãy tận hưởng thành quả lao động của mình.`].slice(-50);
          return newState;
        }

        let newExamState = newState.examState;
        const isHighSchool = newState.activeEducation?.level === 'Highschool';
        let updatedActiveEducation = newState.activeEducation;
        let intensiveStudyCost = 0;
        let iqGain = 0;
        let eqGain = 0;

        // Voluntary Pause Limit Check (Max 120 days)
        if (!hospitalizedNow && updatedActiveEducation) {
          if (updatedActiveEducation.isPaused) {
            const currentPausedDays = (updatedActiveEducation.pausedDays || 0) + 1;
            if (currentPausedDays > 120) {
              newState.history = [...newState.history, `[Ngày ${newTime}] Hồ sơ học tập chương trình ${EDUCATION_LABELS[updatedActiveEducation.level]} đã tự động bị hủy do bảo lưu quá 120 ngày liên tục.`].slice(-50);
              updatedActiveEducation = null;
              showNotification("Thời gian bảo lưu đã vượt quá 120 ngày. Hồ sơ học tập đã bị hủy!");
            } else {
              updatedActiveEducation = {
                ...updatedActiveEducation,
                pausedDays: currentPausedDays
              };
            }
          } else {
            if (updatedActiveEducation.pausedDays) {
              updatedActiveEducation = {
                ...updatedActiveEducation,
                pausedDays: 0
              };
            }
          }
        }

        // Daily Study / Tuition Check
        if (!hospitalizedNow && updatedActiveEducation && !updatedActiveEducation.isPaused && (!updatedActiveEducation.status || updatedActiveEducation.status === 'studying') && !newState.examState) {
          const baseSpeed = updatedActiveEducation.isIntensive ? 2 : 1;
          const normalStudySpeed = baseSpeed * getStudySpeed(newState);
          const isPartTime = !!updatedActiveEducation.isPartTime;
          const finalStudySpeed = isPartTime ? normalStudySpeed * 0.3 : normalStudySpeed;
          intensiveStudyCost = updatedActiveEducation.isIntensive ? 50000 : 0;

          const baseDailyTuition = updatedActiveEducation.dailyTuition || 0;
          const tuitionCharge = Math.floor(baseDailyTuition * finalStudySpeed);

          if (!isPartTime && newState.money < (tuitionCharge + intensiveStudyCost)) {
            // Trigger auto switch to part-time study
            updatedActiveEducation = {
              ...updatedActiveEducation,
              isPartTime: true,
              isIntensive: false // Force turn off intensive study as part-time
            };
            intensiveStudyCost = 0;
            showNotification("Số dư không đủ đóng học phí hằng ngày. Tự động chuyển sang chế độ Vừa học vừa làm (Học bán thời gian).");
            
            // Recompute study speed and tuition charge under part-time study
            const ptStudySpeed = normalStudySpeed * 0.3;
            const ptTuitionCharge = Math.floor(baseDailyTuition * ptStudySpeed);
            
            newState.tuitionDebt = (newState.tuitionDebt || 0) + ptTuitionCharge;
            updatedActiveEducation = {
              ...updatedActiveEducation,
              totalDaysStudied: (updatedActiveEducation.totalDaysStudied || 0) + ptStudySpeed
            };
            
            newState.history = [...prev.history, `[Ngày ${newTime}] Ví không đủ tiền đóng học phí hằng ngày. Tự động chuyển sang chế độ Vừa học vừa làm. Nợ học phí tích lũy tăng thêm +&nbsp;${ptTuitionCharge.toLocaleString()}đ.`.replace('&nbsp;', '')].slice(-50);
          } else if (isPartTime) {
            // In part-time study mode: daily tuition = 0 (paid from money), but added to tuitionDebt
            newState.tuitionDebt = (newState.tuitionDebt || 0) + tuitionCharge;
            updatedActiveEducation = {
              ...updatedActiveEducation,
              totalDaysStudied: (updatedActiveEducation.totalDaysStudied || 0) + finalStudySpeed
            };
          } else {
            // Normal study mode
            newState.money -= tuitionCharge;
            updatedActiveEducation = {
              ...updatedActiveEducation,
              totalDaysStudied: (updatedActiveEducation.totalDaysStudied || 0) + finalStudySpeed
            };

            const isPrivateActual = updatedActiveEducation.type === 'Private';
            if (isPrivateActual && newTime % 20 === 0) {
              iqGain = Math.random() < 0.5 ? 1 : 0;
              eqGain = Math.random() < 0.5 ? 1 : 0;
            }
          }
        }

        const hsElapsed = updatedActiveEducation?.level === 'Highschool' ? (updatedActiveEducation.totalDaysStudied || 0) : 0;
        const targetGrade = hsElapsed >= 360 ? 12 : hsElapsed >= 240 ? 11 : hsElapsed >= 120 ? 10 : 0;
        const canTriggerHSExam = isHighSchool && targetGrade > 0 && !newState.passedGrades.includes(targetGrade) && !newState.examState && updatedActiveEducation?.status !== 'failed_exam' && !updatedActiveEducation?.isPaused;

        if (canTriggerHSExam) {
          newExamState = {
            isExamining: false,
            currentExamQuestionIndex: 0,
            strikes: 0,
            semesterToRepeat: null,
            grade: targetGrade
          };
        }

        const baseJobGrossLoop = !hospitalizedNow && newState.currentJob ? newState.currentJob.salary : 0;
        const iqMultiplierLoop = 1 + Math.max(0, (newState.iq - 100) * 0.001);
        const eqMultiplierLoop = 1 + Math.max(0, (newState.eq - 100) * 0.001);
        const jobGrossLoop = Math.floor(baseJobGrossLoop * iqMultiplierLoop * eqMultiplierLoop);
        const ptIncome = !hospitalizedNow && newState.currentPartTime ? newState.currentPartTime.salary : 0;
        const allowance = (newState.time < 360 && !newState.lifestyle.hasBeenKickedOut) ? 20000 : 0;

        let jobTax = 0;
        const monthlyJobIncome = jobGrossLoop * 30;
        if (monthlyJobIncome > 30000000) jobTax = Math.floor(jobGrossLoop * 0.2);
        else if (monthlyJobIncome > 10000000) jobTax = Math.floor(jobGrossLoop * 0.1);

        const hasEliteBuff = newState.skills.includes('elite_network');
        const jobNet = hasEliteBuff ? Math.floor((jobGrossLoop - jobTax) * 1.15) : (jobGrossLoop - jobTax);
        const dailyIncome = jobNet + ptIncome + allowance;

        const assetMaintenance = newState.assets.reduce((acc, a) => acc + a.dailyMaintenanceCost, 0);
        const hasHouse = newState.assets.some(a => a.type === 'House');

        let hasBeenKickedOut = newState.lifestyle.hasBeenKickedOut;
        let foodLevel = newState.lifestyle.foodLevel;
        let rentLevel = newState.lifestyle.rentLevel;
        let transportLevel = newState.lifestyle.transportLevel;

        if (!hasBeenKickedOut && newTime >= KICK_OUT_TIME) {
          hasBeenKickedOut = true;
          if (foodLevel < 2) foodLevel = 2;
          if (rentLevel === 0 && !hasHouse) rentLevel = 1;
        }

        // Check food level requirement constraints daily
        if (foodLevel === 4 && !newState.assets.some(a => a.type === 'Apparel_Formal')) {
          foodLevel = 3;
          newState.history.push(`[Ngày ${newTime}] Do không còn sở hữu Âu phục, bạn không thể ăn tại Nhà hàng sang trọng và đã chuyển sang Cơm văn phòng.`);
        } else if (foodLevel === 5 && !newState.assets.some(a => a.type === 'House')) {
          foodLevel = 3;
          newState.history.push(`[Ngày ${newTime}] Do không còn sở hữu Nhà riêng, bạn không thể thuê Đầu bếp riêng và đã chuyển sang Cơm văn phòng.`);
        }

        if (!hospitalizedNow) {
          const effectiveRentLevel = hasHouse ? Math.max(rentLevel, 6) : rentLevel;
          let stressDelta = 0;
          if (updatedActiveEducation?.isIntensive && !updatedActiveEducation.isPaused) stressDelta += 1.5;
          if (newState.currentJob) stressDelta += 0.5;
          if ((newState.tuitionDebt || 0) > 0) stressDelta += 1;
          if (foodLevel >= 3) stressDelta -= 0.5;
          if (effectiveRentLevel >= 4) stressDelta -= 1;

          const nextStress = clampStat((newState.stress ?? 10) + stressDelta);
          let healthDelta = 0;
          if (foodLevel === 1) healthDelta -= 0.5;
          if (effectiveRentLevel === 1) healthDelta -= 1;
          if (nextStress > 80) healthDelta -= 1.5;
          if (foodLevel >= 3 && effectiveRentLevel >= 3) healthDelta += 1;

          newState.stress = nextStress;
          newState.health = clampStat((newState.health ?? 100) + healthDelta);

          if (newState.health <= 15 || newState.stress >= 95) {
            const hospitalFee = Math.max(5000000, Math.floor(Math.max(0, newState.money) * 0.15));
            newState.money -= hospitalFee;
            newState.hospitalizedUntil = newTime + HOSPITAL_DAYS;
            hospitalizedNow = true;
            if (updatedActiveEducation) {
              updatedActiveEducation = {
                ...updatedActiveEducation,
                isPaused: true,
                isIntensive: false
              };
            }
            newState.transactions = [...newState.transactions, { time: newTime, amount: -hospitalFee, description: 'Nhập viện điều trị khẩn cấp', type: 'expense' }].slice(-30);
            newState.lastTransaction = { amount: hospitalFee, time: newTime, type: 'expense' };
            newState.history = [...newState.history, `[Ngày ${newTime}] Bạn phải nhập viện điều trị khẩn cấp trong ${HOSPITAL_DAYS} ngày. Viện phí: ${hospitalFee.toLocaleString()}đ.`].slice(-50);
            showNotification(`Nhập viện khẩn cấp! Viện phí ${hospitalFee.toLocaleString()}đ.`);
          }
        }

        const foodCost = FOOD_LEVELS[foodLevel].cost;
        const rentCost = hasHouse ? 0 : RENT_LEVELS[rentLevel].cost;
        const transportCost = TRANSPORT_LEVELS[transportLevel].cost;
        const clothesCost = newTime < 360 ? 0 : DAILY_CONSUMPTION.clothes_maint;
        const consumption = foodCost + clothesCost + rentCost + transportCost;
        const livingAloneCost = hasBeenKickedOut ? 50000 : 0;

        const hasFinanceBuff = newState.skills.includes('finance_mindset');
        const finalConsumption = hasFinanceBuff ? (consumption + livingAloneCost) * 0.9 : (consumption + livingAloneCost);
        const effectiveDailyIncome = hospitalizedNow ? 0 : dailyIncome;
        const dailyExpenses = assetMaintenance + finalConsumption + (hospitalizedNow ? 0 : intensiveStudyCost) + (newTime > 5400 ? 166666 : 0);
        newState.money += effectiveDailyIncome - dailyExpenses;

        if (newTime - (newState.lastRealEstateRefreshTime || 0) >= REAL_ESTATE_MARKET_REFRESH_DAYS) {
          newState.availableRealEstateListings = generateRealEstateListings(newTime);
          newState.lastRealEstateRefreshTime = newTime;
        }

        const realEstateHistory: string[] = [];
        newState.assets = newState.assets.flatMap(asset => {
          if (asset.type !== 'House' || !asset.propertyKind) return [asset];

          let updatedAsset: LifeAsset = {
            ...asset,
            marketValue: calculatePropertyMarketValue(asset, newTime)
          };

          if (updatedAsset.rentalContract) {
            const dailyRent = Math.floor(updatedAsset.rentalContract.rentPerMonth / 30);
            newState.money += dailyRent;
            updatedAsset.condition = Math.max(25, (updatedAsset.condition ?? 100) - 0.04);
            updatedAsset.rentalContract = {
              ...updatedAsset.rentalContract,
              remainingDays: updatedAsset.rentalContract.remainingDays - 1
            };
            if (updatedAsset.rentalContract.remainingDays <= 0) {
              realEstateHistory.push(`[Ngày ${newTime}] Hợp đồng thuê ${updatedAsset.name} đã kết thúc.`);
              updatedAsset.rentalContract = undefined;
              updatedAsset.isListedForRent = false;
              updatedAsset.lastRentalOfferTime = newTime;
            }
          }

          if (updatedAsset.mortgage && updatedAsset.mortgage.remainingDays > 0) {
            if (newState.money < updatedAsset.mortgage.dailyPayment) {
              realEstateHistory.push(`[Ngày ${newTime}] Ngân hàng thu hồi ${updatedAsset.name} vì bạn không đủ tiền trả góp hằng ngày.`);
              showNotification(`Ngân hàng đã thu hồi ${updatedAsset.name} vì không đủ tiền trả góp.`);
              return [];
            }

            newState.money -= updatedAsset.mortgage.dailyPayment;
            const remainingDays = updatedAsset.mortgage.remainingDays - 1;
            updatedAsset.mortgage = remainingDays <= 0 ? undefined : {
              ...updatedAsset.mortgage,
              remainingDays
            };
            if (remainingDays <= 0) {
              realEstateHistory.push(`[Ngày ${newTime}] Bạn đã trả xong khoản vay mua ${updatedAsset.name}.`);
            }
          }

          if (
            updatedAsset.isListedForRent &&
            !updatedAsset.rentalContract &&
            !updatedAsset.rentalOffer &&
            newTime - (updatedAsset.lastRentalOfferTime || 0) >= RENTAL_OFFER_INTERVAL_DAYS
          ) {
            updatedAsset.rentalOffer = createRentalOffer(updatedAsset, newTime);
            updatedAsset.lastRentalOfferTime = newTime;
            realEstateHistory.push(`[Ngày ${newTime}] Có khách đề xuất thuê ${updatedAsset.name}.`);
            showNotification(`Có khách đề xuất thuê ${updatedAsset.name}!`);
          }

          updatedAsset.marketValue = calculatePropertyMarketValue(updatedAsset, newTime);
          return [updatedAsset];
        });

        if (realEstateHistory.length > 0) {
          newState.history = [...newState.history, ...realEstateHistory].slice(-50);
        }

        if (newState.money <= -5000000) {
          newState.isGameOver = true;
          showNotification("BẠN ĐÃ PHÁ SẢN! Trò chơi kết thúc do nợ vượt quá 5,000,000 VND.");
        }

        newState.iq += iqGain;
        newState.eq += eqGain;
        newState.examState = newExamState;
        newState.activeEducation = updatedActiveEducation;
        newState.lifestyle = {
          ...newState.lifestyle,
          hasBeenKickedOut,
          foodLevel,
          rentLevel,
          transportLevel
        };
        newState.lastIncomeSurplus = effectiveDailyIncome > 0 ? (effectiveDailyIncome - dailyExpenses) : 0;
        newState.lastTransaction = (newState.lastTransaction && newTime > newState.lastTransaction.time + 1) ? null : newState.lastTransaction;

        const freelancerInterval = 90 + (newState.lifestyle.foodLevel * 15);
        if (newTime % freelancerInterval === 0) {
          newState.availablePartTimeJobs = generateRandomJobs(newState.lifestyle.transportLevel, newState.assets, newState.skills);
        }

        if (newTime % 180 === 0) {
          newState.availableBooks = generateLibraryBooks(newState.readBookNames);
        }

        if (newTime % 50 === 0 && Math.random() < 0.3) {
          const possibleEvents = RANDOM_EVENTS.filter(e => {
            const meetsJobReq = !e.requiresJob || newState.currentJob;
            const notTriggeredBefore = !prev.oneTimeEventsTriggered.includes(e.id);
            return meetsJobReq && notTriggeredBefore;
          });

          if (possibleEvents.length > 0) {
            const specialIds = ['event_lake_encounter', 'event_acceptance_mirror', 'event_kind_neighbor', 'event_broken_bike_help'];
            const weightedPool: RandomEvent[] = [];
            possibleEvents.forEach(e => {
              const weight = specialIds.includes(e.id) ? 15 : 1;
              for (let i = 0; i < weight; i++) weightedPool.push(e);
            });
            const event = weightedPool[Math.floor(Math.random() * weightedPool.length)];
            newState.activeEvent = event;
            newState.oneTimeEventsTriggered = [...prev.oneTimeEventsTriggered, event.id];
          }
        }

        if (hospitalizedNow && newState.currentPartTime) {
          newState.currentPartTime = {
            ...newState.currentPartTime,
            pausedDays: (newState.currentPartTime.pausedDays || 0) + 1
          };
        } else if (newState.currentPartTime) {
          const ptElapsed = newTime - (newState.currentPartTime.startTime || 0) - (newState.currentPartTime.pausedDays || 0);
          if (ptElapsed >= newState.currentPartTime.duration) {
            const finishedJobName = newState.currentPartTime.name;
            newState.currentPartTime = null;
            newState.history = [...newState.history, `[Ngày ${newTime}] Công việc "${finishedJobName}" đã kết thúc/hết hợp đồng.`].slice(-50);
          }
        }

        if (!hospitalizedNow && newState.autoFreelance && newState.skills.includes('time_management') && !newState.currentPartTime && newState.availablePartTimeJobs.length > 0) {
          const hasTransport = newState.lifestyle.transportLevel > 0 || newState.assets.some(a => a.type.startsWith('Vehicle_'));
          if (hasTransport) {
            const eduRanks: Record<EducationLevel, number> = { 'JuniorHigh': 0, 'Highschool': 1, 'Vocational': 2, 'University': 3, 'PHD': 4 };
            const qualifiedJobs = newState.availablePartTimeJobs.filter(job => {
              const hasSkill = !job.requiredSkill || newState.skills.includes(job.requiredSkill);
              const hasEdu = !job.requiredEducation || eduRanks[newState.education] >= eduRanks[job.requiredEducation];
              const hasAssets = !job.requiredAssetTypes || job.requiredAssetTypes.every(type => newState.assets.some(a => a.type === type));
              return hasSkill && hasEdu && hasAssets;
            });
            if (qualifiedJobs.length > 0) {
              const bestJob = qualifiedJobs.sort((a, b) => b.salary - a.salary)[0];
              newState.currentPartTime = { ...bestJob, startTime: newTime };
              newState.availablePartTimeJobs = newState.availablePartTimeJobs.filter(j => j.id !== bestJob.id);
              newState.history = [...newState.history, `[Ngày ${newTime}] Tự động nhận việc: ${bestJob.name}.`].slice(-50);
            }
          }
        }

        if (!hospitalizedNow && newState.activeEducation && (!newState.activeEducation.status || newState.activeEducation.status === 'studying')) {
          const elapsed = newState.activeEducation.totalDaysStudied || 0;
          if (elapsed >= newState.activeEducation.duration) {
            newState.activeEducation = { ...newState.activeEducation, status: 'ready_for_exam' };
            newState.history = [...prev.history, `[Ngày ${newTime}] Bạn đã hoàn thành chương trình học ${EDUCATION_LABELS[newState.activeEducation.level]}. Hãy tham gia kỳ thi tốt nghiệp!`].slice(-50);
          }
        }

        if (!hospitalizedNow && prev.activeLearning && (!prev.activeLearning.status || prev.activeLearning.status === 'studying')) {
          const currentProgress = prev.activeLearning.progress || 0;
          const newProgress = currentProgress + getStudySpeed(prev);
          newState.activeLearning = { ...prev.activeLearning, progress: newProgress };
          if (newProgress >= prev.activeLearning.duration) {
            newState.activeLearning = { ...newState.activeLearning, status: 'ready_for_exam' };
            newState.history = [...prev.history, `[Ngày ${newTime}] Đã hoàn thành khóa học kỹ năng. Hãy thực hiện bài kiểm tra cuối khóa!`].slice(-50);
          }
        }

        // --- Book Reading Progress ---
        if (!hospitalizedNow) {
          const readingBookIdx = prev.assets.findIndex(a => a.isReading);
          if (readingBookIdx !== -1) {
            const readingBook = prev.assets[readingBookIdx];
            const currentProgress = readingBook.readingProgress || 0;
            const studySpeed = getStudySpeed(prev);
            const newProgress = currentProgress + studySpeed;
            const duration = readingBook.duration || 7;

            if (newProgress >= duration) {
              // Book finished!
              let iqGain = readingBook.type === 'Book_IQ' ? (readingBook.impact || 2) : 0;
              let eqGain = readingBook.type === 'Book_EQ' ? (readingBook.impact || 2) : 0;
              let skillRewardId = readingBook.rewardSkillId;

              newState.iq += iqGain;
              newState.eq += eqGain;
              let historyMsg = `[Ngày ${newTime}] Đã đọc xong cuốn "${readingBook.name}".`;
              if (iqGain > 0) historyMsg += ` IQ +${iqGain}`;
              if (eqGain > 0) historyMsg += ` EQ +${eqGain}`;
              if (skillRewardId && !prev.skills.includes(skillRewardId)) {
                newState.skills = [...prev.skills, skillRewardId];
                const skillName = SKILLS.find(s => s.id === skillRewardId)?.name || skillRewardId;
                historyMsg += ` Nhận kỹ năng mới: ${skillName}!`;
              }
              if (readingBook.triggerEventId && BOOK_EVENTS[readingBook.triggerEventId]) {
                newState.activeEvent = BOOK_EVENTS[readingBook.triggerEventId];
              }
              newState.assets = prev.assets.filter((_, idx) => idx !== readingBookIdx);
              newState.readBookNames = [...prev.readBookNames, readingBook.name];
              newState.history = [...prev.history, historyMsg].slice(-50);
              showNotification(`Đã đọc xong: ${readingBook.name}`);
            } else {
              // Update progress
              const updatedAssets = [...prev.assets];
              updatedAssets[readingBookIdx] = {
                ...readingBook,
                readingProgress: newProgress
              };
              newState.assets = updatedAssets;
            }
          }
        }

        if (!hospitalizedNow && newState.pendingJobApplication) {
          const app = newState.pendingJobApplication;
          const job = JOBS.find(j => j.id === app.jobId);
          if (job) {
            if (app.status === 'pending' && newTime >= app.applyTime + app.waitDuration) {
              newState.pendingJobApplication = { ...app, status: 'interview_ready' };
            }
            if (app.status === 'accepted' && newTime >= (app.scheduledStartTime || 0)) {
              newState.currentJob = job;
              newState.jobProgress = 0; // Reset progress for the new job
              newState.lifestyle = {
                ...newState.lifestyle,
                hasBeenKickedOut: true,
                foodLevel: newState.lifestyle.foodLevel === 0 ? 1 : newState.lifestyle.foodLevel,
                rentLevel: (!hasHouse && newState.lifestyle.rentLevel === 0) ? 2 : newState.lifestyle.rentLevel,
              };
              newState.history = [...newState.history, `[Ngày ${newTime}] Chính thức bắt đầu công việc: ${job.name}. Bạn đã chuyển ra ở riêng và tự lo sinh hoạt.`].slice(-50);
              newState.pendingJobApplication = null;
            }
          }
        }

        // Update experience and progress for full-time job
        if (!hospitalizedNow && newState.currentJob) {
          const currentExp = (newState.jobExperience[newState.currentJob.id] || 0) + 1;
          newState.jobExperience = { ...newState.jobExperience, [newState.currentJob.id]: currentExp };
          
          // Calculate job progress gain influenced by EQ and Target Job Tenure
          if (newState.currentJob.nextJobId) {
            const nextJob = JOBS.find(j => j.id === newState.currentJob.nextJobId);
            if (nextJob) {
              const reqDays = nextJob.requiredJobDays || 100;
              const eqFactor = Math.max(0.1, newState.eq / 100);
              const progressGain = (100 / reqDays) * eqFactor;
              newState.jobProgress = Math.min(100, (newState.jobProgress || 0) + progressGain);
            }
          }

          if (newState.currentJob.rewardSkill && currentExp === newState.currentJob.daysToReward && !newState.skills.includes(newState.currentJob.rewardSkill)) {
            const rewardedSkillObj = SKILLS.find(s => s.id === newState.currentJob!.rewardSkill);
            if (rewardedSkillObj) {
              newState.skills = [...newState.skills, newState.currentJob.rewardSkill];
              newState.history = [...newState.history, `[Ngày ${newTime}] Chúc mừng! Bạn đã nắm vững công việc "${newState.currentJob.name}" và học được kỹ năng: ${rewardedSkillObj.name}!`].slice(-50);
            }
          }
        }

        // Update experience for part-time job
        if (!hospitalizedNow && newState.currentPartTime) {
          const currentExp = (newState.jobExperience[newState.currentPartTime.name] || 0) + 1;
          newState.jobExperience = { ...newState.jobExperience, [newState.currentPartTime.name]: currentExp };
          
          if (newState.currentPartTime.rewardSkill && currentExp === newState.currentPartTime.daysToReward && !newState.skills.includes(newState.currentPartTime.rewardSkill)) {
            const rewardedSkillObj = SKILLS.find(s => s.id === newState.currentPartTime!.rewardSkill);
            if (rewardedSkillObj) {
              newState.skills = [...newState.skills, newState.currentPartTime.rewardSkill];
              newState.history = [...newState.history, `[Ngày ${newTime}] Chúc mừng! Bạn đã nắm vững công việc "${newState.currentPartTime.name}" và học được kỹ năng: ${rewardedSkillObj.name}!`].slice(-50);
            }
          }
        }

        // --- Bank Savings Tick Logic ---
        if (newState.savingsBalance > 0) {
          newState.savingsDuration = (newState.savingsDuration || 0) + 1;
          if (newState.savingsDuration % 30 === 0) {
            const interest = Math.floor(newState.savingsBalance * 0.005);
            newState.savingsBalance += interest;
            newState.transactions = [...newState.transactions, {
              time: newTime,
              amount: interest,
              description: `Lãi tiết kiệm ngân hàng (30 ngày)`,
              type: 'income'
            }].slice(-30);
            newState.history = [...newState.history, `[Ngày ${newTime}] Bạn nhận được ${interest.toLocaleString()}đ tiền lãi tiết kiệm (0.5% số dư).`].slice(-50);
            showNotification(`Lãi tiết kiệm +${interest.toLocaleString()}đ tự động cộng vào tài khoản!`);
          }
        }

        // --- Stock Price Fluctuations (Every 15 days) ---
        if (newTime % 15 === 0) {
          const updatedPrices = { ...newState.stockPrices };
          const currentPrices = { ...newState.stockPrices };
          
          const tickers = ['TECH', 'AGRI', 'PROP'] as const;
          tickers.forEach(ticker => {
            if (newState.stockNewsImpact && newState.stockNewsImpact.ticker === ticker) {
              const mult = newState.stockNewsImpact.multiplier;
              updatedPrices[ticker] = Math.max(1000, Math.round(currentPrices[ticker] * (1 + mult)));
            } else {
              let change = 0;
              if (ticker === 'TECH') {
                change = Math.random() * 0.35 - 0.15; // -15% to +20%
              } else if (ticker === 'AGRI') {
                change = Math.random() * 0.08 - 0.03; // -3% to +5%
              } else if (ticker === 'PROP') {
                change = Math.random() * 0.20 - 0.08; // -8% to +12%
              }
              updatedPrices[ticker] = Math.max(1000, Math.round(currentPrices[ticker] * (1 + change)));
            }
          });
          
          newState.stockPrevPrices = currentPrices;
          newState.stockPrices = updatedPrices;
          newState.stockNewsImpact = null; // Clear active news impact
        }

        // --- Economic News Generator (Every 45 days, 30% chance) ---
        if (newTime % 45 === 0) {
          if (Math.random() < 0.30) {
            const tickers = ['TECH', 'AGRI', 'PROP'] as const;
            const ticker = tickers[Math.floor(Math.random() * tickers.length)];
            const isPositive = Math.random() < 0.5;
            const multiplier = isPositive ? 0.30 : -0.25;
            
            const headlines = {
              TECH: isPositive
                ? [
                    "Một tập đoàn công nghệ vừa công bố giải pháp AI đột phá, cổ phiếu công nghệ đón đầu làn sóng mới.",
                    "Hợp đồng xuất khẩu phần mềm giá trị cực lớn vừa được ký kết bởi ông lớn công nghệ nội địa."
                  ]
                : [
                    "Sự cố rò rỉ dữ liệu người dùng nghiêm trọng xảy ra tại doanh nghiệp công nghệ lớn.",
                    "Các quy định kiểm soát an ninh mạng nghiêm ngặt mới làm giảm biên lợi nhuận của doanh nghiệp công nghệ."
                  ],
              AGRI: isPositive
                ? [
                    "Xuất khẩu lúa gạo đạt kỷ lục lịch sử nhờ thời tiết thuận lợi và nhu cầu toàn cầu tăng cao.",
                    "Các mặt hàng nông sản chính vụ được mùa trúng giá, đem lại nguồn lợi lớn cho doanh nghiệp nông nghiệp."
                  ]
                : [
                    "Thiên tai kéo dài ảnh hưởng nặng nề đến vùng chuyên canh cây công nghiệp trọng điểm.",
                    "Chi phí nguyên liệu phân bón tăng phi mã đè nặng lên kết quả tài chính ngành nông nghiệp."
                  ],
              PROP: isPositive
                ? [
                    "Ngân hàng trung ương nới lỏng hạn mức tín dụng mua nhà, giao dịch địa ốc có dấu hiệu phục hồi ấm lên.",
                    "Nghị định mới tháo gỡ hàng loạt vướng mắc pháp lý cho các đại dự án bất động sản lớn."
                  ]
                : [
                    "Thanh khoản sụt giảm mạnh, nhiều sàn giao dịch bất động sản rơi vào tình trạng đóng băng.",
                    "Áp lực nợ trái phiếu đáo hạn đè nặng lên các doanh nghiệp bất động sản lớn."
                  ]
            };
            
            const list = headlines[ticker];
            const headline = list[Math.floor(Math.random() * list.length)];
            const msg = `[Tin tức] ${headline} (Dự kiến ảnh hưởng đến giá cổ phiếu ${ticker} ở chu kỳ tiếp theo)`;
            
            newState.stockNewsImpact = {
              ticker,
              multiplier,
              message: msg
            };
            newState.recentNews = [{ time: newTime, message: msg }, ...(newState.recentNews || [])].slice(0, 5);
            newState.history = [...newState.history, msg].slice(-50);
            showNotification(msg);
          }
        }

        return newState;
      });
    }, intervalTime);
    return () => clearInterval(interval);
  }, [gamePhase, life.isGameOver, life.isRetired, life.activeEvent, life.eventResult, life.isPaused, life.gameSpeed]);

  useEffect(() => {
    if (life.examState && !life.examState.isExamining) {
      showNotification(`Kỳ thi Lớp ${life.examState.grade} đã sẵn sàng! Hãy vào tab Học tập để dự thi.`);
    }
  }, [life.examState?.grade]);

  const validateApplyJob = (job: Career) => {
    if (blockIfHospitalized()) return false;
    if (life.currentJob?.id === job.id) { showNotification("Bạn đã đang làm công việc này rồi!"); return false; }
    if (life.pendingJobApplication) { showNotification("Bạn đang có một đơn ứng tuyển chưa hoàn tất!"); return false; }
    const lastRejection = life.jobRejections[job.id];
    if (lastRejection && life.time < lastRejection + 30) { showNotification(`Bạn vừa bị từ chối tại đây. Hãy chờ thêm ${lastRejection + 30 - life.time} ngày để nộp lại.`); return false; }
    const hasTransport = life.lifestyle.transportLevel > 0 || life.assets.some(a => a.type.startsWith('Vehicle_'));
    if (!hasTransport) { showNotification("Bạn cần phương tiện đi làm! Hãy mua xe trong tab 'Tài sản' hoặc chọn 'Xe buýt' trong mục 'Lối sống'."); return false; }
    if (job.requiredAssetTypes) {
      for (const type of job.requiredAssetTypes) {
        if (!life.assets.some(a => a.type === type)) { showNotification(`Bạn thiếu công cụ/trang phục yêu cầu: ${getAssetTypeLabel(type)}`); return false; }
      }
    }
    if (job.requiredSkill && !life.skills.includes(job.requiredSkill)) { showNotification(`Bạn thiếu kỹ năng yêu cầu: ${SKILLS.find(s => s.id === job.requiredSkill)?.name}`); return false; }
    const fee = job.applicationFee || 0;
    if (life.money < fee) { showNotification(`Không đủ tiền nộp lệ phí ứng tuyển (${fee.toLocaleString()}đ)!`); return false; }
    const eduRanks: Record<EducationLevel, number> = { 'JuniorHigh': 0, 'Highschool': 1, 'Vocational': 2, 'University': 3, 'PHD': 4 };
    if (eduRanks[life.education] < eduRanks[job.requiredEducation]) { showNotification("Bằng cấp của bạn không đáp ứng yêu cầu của vị trí này!"); return false; }
    
    if (job.requiredJobId) {
      const exp = life.jobExperience[job.requiredJobId] || 0;
      if (exp < (job.requiredJobDays || 0)) {
        const reqJobName = JOBS.find(j => j.id === job.requiredJobId)?.name || job.requiredJobId;
        showNotification(`Vị trí này yêu cầu ít nhất ${job.requiredJobDays} ngày kinh nghiệm tại vị trí: ${reqJobName}`);
        return false;
      }
    }

    if (life.activeEducation && !life.activeEducation.isPaused) { showNotification("Bạn đang đi học. Vui lòng Tạm dừng / Bảo lưu chương trình học trước khi ứng tuyển!"); return false; }

    // Lifestyle check
    if (job.requiredLifestyle) {
      if (job.requiredLifestyle.food && life.lifestyle.foodLevel < job.requiredLifestyle.food) {
        showNotification(`Vị trí này yêu cầu mức ăn uống tối thiểu: ${FOOD_LEVELS[job.requiredLifestyle.food].name}!`);
        return false;
      }
      if (job.requiredLifestyle.rent && life.lifestyle.rentLevel < job.requiredLifestyle.rent) {
        showNotification(`Vị trí này yêu cầu mức chỗ ở tối thiểu: ${RENT_LEVELS[job.requiredLifestyle.rent].name}!`);
        return false;
      }
      if (job.requiredLifestyle.transport && life.lifestyle.transportLevel < job.requiredLifestyle.transport) {
        showNotification(`Vị trí này yêu cầu phương tiện di chuyển tối thiểu: ${TRANSPORT_LEVELS[job.requiredLifestyle.transport].name}!`);
        return false;
      }
    }

    return true; 
  };

  const applyJob = (job: Career) => {
    const canApply = validateApplyJob(job);
    if (canApply) {
      setConfirmDialog({
        title: "Xác nhận ứng tuyển",
        message: `Bạn muốn nộp đơn vào vị trí ${job.name} tại ${job.company}? Lệ phí hồ sơ là ${job.applicationFee?.toLocaleString() || 0}đ.`,
        onConfirm: () => {
          confirmApplyJob(job);
        }
      });
    }
  };

  const confirmApplyJob = (job: Career) => {
    if (blockIfHospitalized()) return;
    const fee = job.applicationFee || 0;
    const transportWaitReduction = life.lifestyle.transportLevel >= 4 ? 2 : life.lifestyle.transportLevel >= 3 ? 1 : 0;
    setLife(prev => ({
      ...prev,
      money: prev.money - fee,
      pendingJobApplication: {
        jobId: job.id,
        applyTime: prev.time,
        waitDuration: Math.max(1, (Math.floor(Math.random() * 4) + 3) - transportWaitReduction),
        status: 'pending'
      },
      history: [...prev.history, `[Ngày ${prev.time}] Đã nộp đơn ứng tuyển: ${job.name}. Lệ phí hồ sơ: ${fee.toLocaleString()}đ.`].slice(-50)
    }));
    triggerMoneyChange(fee, 'expense');
  };

  const startInterview = () => {
    if (blockIfHospitalized()) return;
    if (!life.pendingJobApplication || life.pendingJobApplication.status !== 'interview_ready') return;
    setLife(prev => ({
      ...prev,
      interviewState: {
        jobId: prev.pendingJobApplication!.jobId,
        isInterviewing: true,
        currentQuestionIndex: 0,
        strikes: 0
      }
    }));
  };

  const submitInterviewAnswer = (answerIdx: number) => {
    if (blockIfHospitalized()) return;
    if (!life.interviewState) return;
    const questions = INTERVIEW_QUESTIONS[life.interviewState.jobId] || INTERVIEW_QUESTIONS.default;
    const question = questions[life.interviewState.currentQuestionIndex];
    const isCorrect = answerIdx === question.correct;

    const eqStrikeBonus = Math.floor(Math.max(0, life.eq - 100) / 10);
    const singingBuff = life.skills.includes('singing_skill') ? 1 : 0;
    const eliteBuff = life.skills.includes('elite_network') ? 2 : 0;
    const systemsThinkingBonus = life.skills.includes('systems_thinking') ? 1 : 0;
    const maxInterviewStrikes = 2 + (life.lifestyle.rentLevel >= 3 ? 2 : life.lifestyle.rentLevel >= 2 ? 1 : 0) + eqStrikeBonus + singingBuff + eliteBuff + systemsThinkingBonus;

    if (isCorrect) {
      if (life.interviewState.currentQuestionIndex >= questions.length - 1) {
        setLife(prev => ({
          ...prev,
          interviewState: null,
          pendingJobApplication: prev.pendingJobApplication ? {
            ...prev.pendingJobApplication,
            status: 'accepted',
            scheduledStartTime: prev.time + Math.floor(Math.random() * 3) + 2
          } : null,
          history: [...prev.history, `[Ngày ${prev.time}] Phỏng vấn thành công cho vị trí ${JOBS.find(j => j.id === prev.interviewState?.jobId)?.name}. Chờ ngày đi làm.`].slice(-50)
        }));
        showNotification("Phỏng vấn thành công! Bạn sẽ bắt đầu đi làm sau vài ngày.");
      } else {
        setLife(prev => ({
          ...prev,
          interviewState: prev.interviewState ? {
            ...prev.interviewState,
            currentQuestionIndex: prev.interviewState.currentQuestionIndex + 1
          } : null
        }));
      }
    } else {
      const newStrikes = life.interviewState.strikes + 1;
      if (newStrikes >= maxInterviewStrikes) {
        const jobId = life.interviewState.jobId;
        setLife(prev => ({
          ...prev,
          interviewState: null,
          jobRejections: { ...prev.jobRejections, [jobId]: prev.time },
          pendingJobApplication: { ...prev.pendingJobApplication!, status: 'rejected' },
          history: [...prev.history, `[Ngày ${prev.time}] Phỏng vấn thất bại tại ${JOBS.find(j => j.id === jobId)?.name}.`].slice(-50)
        }));
        showNotification("Bạn đã trượt buổi phỏng vấn.");
      } else {
        setLife(prev => ({
          ...prev,
          interviewState: prev.interviewState ? { ...prev.interviewState, strikes: newStrikes } : null
        }));
        showNotification("Câu trả lời chưa thuyết phục...");
      }
    }
  };

  const resignJob = () => {
    if (!life.currentJob) return;
    const jobName = life.currentJob.name;
    setLife(prev => ({
      ...prev,
      currentJob: null,
      jobProgress: 0,
      history: [...prev.history, `[Ngày ${prev.time}] Bạn đã nghỉ việc tại ${jobName}.`].slice(-50)
    }));
    showNotification("Đã nghỉ việc.");
  };

  const dismissJobApplication = () => {
    setLife(prev => ({ ...prev, pendingJobApplication: null }));
    showNotification("Đã hủy đơn ứng tuyển.");
  };

  const retakeJobInterview = () => {
    if (blockIfHospitalized()) return;
    if (life.money < RETAKE_FEE) {
      showNotification("Không đủ tiền để thi lại!");
      return;
    }
    setLife(prev => ({
      ...prev,
      money: prev.money - RETAKE_FEE,
      pendingJobApplication: prev.pendingJobApplication ? { ...prev.pendingJobApplication, status: 'interview_ready' } : null,
      history: [...prev.history, `[Ngày ${prev.time}] Đã chi ${RETAKE_FEE.toLocaleString()}đ để thi lại phỏng vấn.`].slice(-50)
    }));
    triggerMoneyChange(RETAKE_FEE, 'expense');
    showNotification("Hồ sơ đã được khôi phục, bạn có thể phỏng vấn lại.");
  };

  const applyFreelance = (job: PartTimeJob) => {
    if (blockIfHospitalized()) return;
    if (life.currentPartTime) { showNotification("Bạn đang có một công việc Freelance chưa hoàn thành!"); return; }
    const hasTransport = life.lifestyle.transportLevel > 0 || life.assets.some(a => a.type.startsWith('Vehicle_'));
    if (!hasTransport) { showNotification("Bạn cần phương tiện đi làm! Hãy mua xe trong tab 'Tài sản' hoặc chọn 'Xe buýt' trong mục 'Lối sống'."); return; }
    if (job.requiredAssetTypes) {
      for (const type of job.requiredAssetTypes) {
        if (!life.assets.some(a => a.type === type)) { showNotification(`Cần sở hữu ít nhất một loại ${getAssetTypeLabel(type)} phù hợp!`); return; }
      }
    }
    setLife(prev => ({
      ...prev,
      currentPartTime: { ...job, startTime: prev.time },
      availablePartTimeJobs: prev.availablePartTimeJobs.filter(j => j.id !== job.id),
      history: [...prev.history, `[Ngày ${prev.time}] Nhận việc Freelance: ${job.name}.`].slice(-50)
    }));
    showNotification(`Đã nhận việc: ${job.name}`);
  };

  const refreshFreelanceMarket = () => {
    if (blockIfHospitalized()) return;
    if (life.money < BROKER_FEE) { showNotification("Không đủ tiền thuê môi giới!"); return; }
    setLife(prev => ({
      ...prev,
      money: prev.money - BROKER_FEE,
      availablePartTimeJobs: generateRandomJobs(prev.lifestyle.transportLevel, prev.assets, prev.skills),
      transactions: [...prev.transactions, { time: prev.time, amount: -BROKER_FEE, description: 'Thuê môi giới việc làm', type: 'expense' }].slice(-30),
      history: [...prev.history, `[Ngày ${prev.time}] Đã thuê môi giới tìm việc mới (-${BROKER_FEE.toLocaleString()} VND).`].slice(-50)
    }));
    triggerMoneyChange(BROKER_FEE, 'expense');
    showNotification("Đã làm mới danh sách việc làm!");
  };

  const quitFreelance = () => {
    if (blockIfHospitalized()) return;
    if (!life.currentPartTime) return;
    setLife(prev => ({
      ...prev,
      currentPartTime: null,
      history: [...prev.history, `[Ngày ${prev.time}] Bạn đã bỏ dở việc Freelance giữa chừng.`].slice(-50)
    }));
    showNotification("Đã nghỉ việc Freelance.");
  };

  const buyRealEstate = (listingId: string, mortgageMonths?: 60 | 120 | 240) => {
    const listing = life.availableRealEstateListings.find(item => item.id === listingId);
    if (!listing) return;

    const purchasePrice = listing.price;
    let mortgage = undefined;
    let upfrontCost = purchasePrice;

    if (mortgageMonths) {
      const option = MORTGAGE_OPTIONS[mortgageMonths];
      upfrontCost = Math.floor(purchasePrice * REAL_ESTATE_DOWN_PAYMENT_RATE);
      const principal = purchasePrice - upfrontCost;
      const totalDebt = principal * (1 + option.interestRate * (mortgageMonths / 12));
      mortgage = {
        principal,
        months: mortgageMonths,
        remainingDays: mortgageMonths * 30,
        dailyPayment: Math.ceil(totalDebt / (mortgageMonths * 30)),
        interestRate: option.interestRate,
        downPayment: upfrontCost,
      };
    }

    if (life.money < upfrontCost) {
      showNotification(`Không đủ tiền mua bất động sản! Cần ${upfrontCost.toLocaleString()}đ.`);
      return;
    }

    setLife(prev => {
      const target = prev.availableRealEstateListings.find(item => item.id === listingId);
      if (!target) return prev;
      const ownedAsset: LifeAsset = {
        ...target,
        purchasePrice,
        purchaseTime: prev.time,
        marketBaseValue: purchasePrice,
        marketValue: calculatePropertyMarketValue({ ...target, purchaseTime: prev.time, marketBaseValue: purchasePrice }, prev.time),
        condition: target.condition ?? 100,
        renovationBoost: target.renovationBoost || 0,
        isListedForRent: false,
        rentalOffer: undefined,
        rentalContract: undefined,
        mortgage,
      };
      return {
        ...prev,
        money: prev.money - upfrontCost,
        assets: [...prev.assets, ownedAsset],
        availableRealEstateListings: prev.availableRealEstateListings.filter(item => item.id !== listingId),
        transactions: [...prev.transactions, { time: prev.time, amount: -upfrontCost, description: mortgage ? `Trả trước BĐS: ${target.name}` : `Mua BĐS: ${target.name}`, type: 'expense' }].slice(-30),
        history: [...prev.history, `[Ngày ${prev.time}] Đã ${mortgage ? `mua trả góp` : `mua đứt`} bất động sản: ${target.name}.`].slice(-50)
      };
    });
    triggerMoneyChange(upfrontCost, 'expense');
    showNotification(mortgage ? `Đã mua trả góp ${listing.name}.` : `Đã mua đứt ${listing.name}.`);
  };

  const listPropertyForRent = (id: string) => {
    const assetIdx = parseInt(id);
    const asset = life.assets[assetIdx];
    if (!asset || asset.type !== 'House') return;
    if (asset.rentalContract) { showNotification("Bất động sản đang có hợp đồng thuê."); return; }
    setLife(prev => ({
      ...prev,
      assets: prev.assets.map((item, idx) => idx === assetIdx ? {
        ...item,
        isListedForRent: true,
        lastRentalOfferTime: prev.time,
        rentalOffer: undefined,
      } : item),
      history: [...prev.history, `[Ngày ${prev.time}] Đã đăng tin cho thuê ${asset.name}.`].slice(-50)
    }));
    showNotification(`Đã đăng tin cho thuê ${asset.name}.`);
  };

  const cancelPropertyListing = (id: string) => {
    const assetIdx = parseInt(id);
    setLife(prev => ({
      ...prev,
      assets: prev.assets.map((item, idx) => idx === assetIdx ? {
        ...item,
        isListedForRent: false,
        rentalOffer: undefined,
      } : item)
    }));
    showNotification("Đã hủy đăng tin cho thuê.");
  };

  const acceptRentalOffer = (id: string) => {
    const assetIdx = parseInt(id);
    const asset = life.assets[assetIdx];
    if (!asset?.rentalOffer) return;
    setLife(prev => ({
      ...prev,
      assets: prev.assets.map((item, idx) => idx === assetIdx && item.rentalOffer ? {
        ...item,
        rentalContract: {
          rentPerMonth: item.rentalOffer.rentPerMonth,
          months: item.rentalOffer.months,
          remainingDays: item.rentalOffer.months * 30,
          startTime: prev.time,
        },
        rentalOffer: undefined,
        isListedForRent: false,
      } : item),
      history: [...prev.history, `[Ngày ${prev.time}] Đã ký hợp đồng cho thuê ${asset.name} trong ${asset.rentalOffer.months} tháng.`].slice(-50)
    }));
    showNotification(`Đã ký hợp đồng thuê ${asset.name}.`);
  };

  const rejectRentalOffer = (id: string) => {
    const assetIdx = parseInt(id);
    setLife(prev => ({
      ...prev,
      assets: prev.assets.map((item, idx) => idx === assetIdx ? {
        ...item,
        rentalOffer: undefined,
        lastRentalOfferTime: prev.time,
      } : item)
    }));
    showNotification("Đã từ chối đề xuất thuê.");
  };

  const repairProperty = (id: string) => {
    const assetIdx = parseInt(id);
    const asset = life.assets[assetIdx];
    if (!asset || asset.type !== 'House') return;
    const condition = asset.condition ?? 100;
    if (condition >= 100) { showNotification("Bất động sản chưa cần sửa chữa."); return; }
    const marketValue = asset.marketValue || calculatePropertyMarketValue(asset, life.time);
    const repairCost = Math.max(1000000, roundMoney(marketValue * ((100 - condition) / 100) * 0.08, 1000000));
    if (life.money < repairCost) {
      showNotification(`Không đủ tiền sửa chữa! Cần ${repairCost.toLocaleString()}đ.`);
      return;
    }
    setLife(prev => ({
      ...prev,
      money: prev.money - repairCost,
      assets: prev.assets.map((item, idx) => {
        if (idx !== assetIdx) return item;
        const renovationBoost = Math.min(0.5, (item.renovationBoost || 0) + REAL_ESTATE_RENOVATION_VALUE_BOOST);
        return {
          ...item,
          condition: 100,
          renovationBoost,
          marketValue: calculatePropertyMarketValue({ ...item, condition: 100, renovationBoost }, prev.time),
        };
      }),
      transactions: [...prev.transactions, { time: prev.time, amount: -repairCost, description: `Sửa chữa BĐS: ${asset.name}`, type: 'expense' }].slice(-30),
      history: [...prev.history, `[Ngày ${prev.time}] Đã sửa chữa ${asset.name}, chất lượng phục hồi và giá trị tăng lên.`].slice(-50)
    }));
    triggerMoneyChange(repairCost, 'expense');
    showNotification(`Đã sửa chữa ${asset.name}.`);
  };

  const startEducation = (level: EducationLevel, type: EducationType, majorId?: string) => {
    if (blockIfHospitalized()) return;
    if (life.activeEducation) { showNotification("Bạn đang theo học một chương trình khác!"); return; }
    if (life.currentJob) { showNotification("Bạn đang có công việc toàn thời gian. Vui lòng nghỉ việc trước khi bắt đầu chương trình học mới!"); return; }
    const edu = EDUCATION_TYPES[level][type];
    const enrollmentFee = Math.floor(edu.cost * 0.05);
    const dailyTuition = edu.duration > 0 ? Math.floor((edu.cost - enrollmentFee) / edu.duration) : 0;

    if (life.money < enrollmentFee) { showNotification(`Bạn không đủ tiền để nộp phí nhập học (${enrollmentFee.toLocaleString()}đ)!`); return; }
    const eduRanks: Record<EducationLevel, number> = { 'JuniorHigh': 0, 'Highschool': 1, 'Vocational': 2, 'University': 3, 'PHD': 4 };
    const currentEduRank = eduRanks[life.education];
    if (level === 'Highschool' && currentEduRank < 0) { showNotification("Cần tốt nghiệp Cấp 2 (THCS) trước!"); return; }
    if ((level === 'University' || level === 'Vocational') && currentEduRank < 1) { showNotification("Cần tốt nghiệp Cấp 3 (THPT) trước!"); return; }
    if (level === 'PHD' && currentEduRank < 3) { showNotification("Cần tốt nghiệp Đại học trước!"); return; }

    setLife(prev => ({
      ...prev,
      money: prev.money - enrollmentFee,
      activeEducation: {
        level, type, majorId, startTime: prev.time, duration: edu.duration,
        totalDaysStudied: 0, status: 'studying', isIntensive: false, isPaused: false,
        dailyTuition
      },
      history: [...prev.history, `[Ngày ${prev.time}] Đã nhập học ${EDUCATION_LABELS[level]} (${type === 'Public' ? 'Công lập' : 'Dân lập'}). Phí nhập học (5%): ${enrollmentFee.toLocaleString()} VND. Học phí còn lại sẽ được trừ hằng ngày.`].slice(-50)
    }));
    triggerMoneyChange(enrollmentFee, 'expense');
    showNotification(`Đã nhập học ${EDUCATION_LABELS[level]}!`);
  };


  const toggleIntensiveStudy = () => {
    if (blockIfHospitalized()) return;
    if (!life.activeEducation) return;
    setLife(prev => {
      const newValue = !prev.activeEducation!.isIntensive;
      return {
        ...prev,
        activeEducation: { ...prev.activeEducation!, isIntensive: newValue },
        history: [...prev.history, `[Ngày ${prev.time}] Bạn đã ${newValue ? 'bật' : 'tắt'} chế độ học tăng cường (x2 tốc độ, phí 50k/ngày).`].slice(-50)
      };
    });
  };

  const toggleEducationPause = () => {
    if (blockIfHospitalized()) return;
    if (!life.activeEducation) return;
    if (life.currentJob && life.activeEducation.isPaused) { showNotification("Bạn đang đi làm toàn thời gian. Vui lòng nghỉ việc trước khi đi học lại!"); return; }
    setLife(prev => {
      const isPaused = !prev.activeEducation!.isPaused;
      return {
        ...prev,
        activeEducation: { ...prev.activeEducation!, isPaused, pausedDays: isPaused ? 0 : 0 },
        history: [...prev.history, `[Ngày ${prev.time}] ${isPaused ? 'Tạm dừng' : 'Tiếp tục'} chương trình học ${EDUCATION_LABELS[prev.activeEducation!.level]}.`].slice(-50)
      };
    });
  };

  const startLearningSkill = (skill: Skill) => {
    if (blockIfHospitalized()) return;
    if (life.activeLearning || life.skills.includes(skill.id)) return;
    if (skill.prerequisiteSkillId && !life.skills.includes(skill.prerequisiteSkillId)) {
      const prereq = SKILLS.find(s => s.id === skill.prerequisiteSkillId);
      showNotification(`Bạn cần hoàn thành ${prereq?.name || 'kỹ năng tiền đề'} trước!`); return;
    }
    if (life.money < skill.cost) { showNotification('Số dư không đủ để học kỹ năng này!'); return; }
    setLife(prev => ({
      ...prev,
      money: prev.money - skill.cost,
      activeLearning: { skillId: skill.id, startTime: prev.time, duration: skill.duration, progress: 0, status: 'studying' },
      history: [...prev.history, `[Ngày ${prev.time}] Bắt đầu học kỹ năng: ${skill.name}. Dự kiến mất ${skill.duration} ngày.`].slice(-50)
    }));
    triggerMoneyChange(skill.cost, 'expense');
    showNotification(`Đã bắt đầu học: ${skill.name}`);
  };

  const buyAsset = (asset: LifeAsset) => {
    if (life.money < asset.price) { showNotification("Không đủ tiền mua tài sản!"); return; }
    setLife(prev => ({
      ...prev,
      money: prev.money - asset.price,
      assets: [...prev.assets, asset],
      transactions: [...prev.transactions, { time: prev.time, amount: -asset.price, description: `Mua tài sản: ${asset.name}`, type: 'expense' }].slice(-30),
      history: [...prev.history, `[Ngày ${prev.time}] Đã mua ${asset.name}.`].slice(-50)
    }));
    triggerMoneyChange(asset.price, 'expense');
    showNotification(`Đã mua: ${asset.name}`);
  };

  const sellAsset = (id: string) => {
    const assetIdx = parseInt(id);
    const asset = life.assets[assetIdx];
    if (!asset) return;
    if (asset.isReading) {
      showNotification("Không thể bán cuốn sách đang đọc dở!");
      return;
    }
    if (asset.type === 'House' && asset.mortgage?.remainingDays) {
      showNotification("Không thể bán bất động sản khi còn khoản trả góp.");
      return;
    }
    if (asset.type === 'House' && asset.rentalContract) {
      showNotification("Không thể bán bất động sản đang có hợp đồng thuê.");
      return;
    }

    // Check if selling this asset causes a lifestyle violation for current job
    if (life.currentJob) {
      let potentialRentLevel = life.lifestyle.rentLevel;
      let potentialTransportLevel = life.lifestyle.transportLevel;

      if (asset.type === 'House') {
        potentialRentLevel = life.lifestyle.hasBeenKickedOut ? 2 : 0;
      }
      if (asset.type.startsWith('Vehicle_')) {
        const remainingVehicles = life.assets.filter((a, i) => i !== assetIdx && a.type.startsWith('Vehicle_'));
        if (remainingVehicles.length === 0) potentialTransportLevel = 0;
      }

      const reqRent = life.currentJob.requiredLifestyle?.rent || 0;
      const reqTrans = life.currentJob.requiredLifestyle?.transport || 0;
      const isRequiredAsset = life.currentJob.requiredAssetTypes?.includes(asset.type);

      if (potentialRentLevel < reqRent || potentialTransportLevel < reqTrans || isRequiredAsset) {
        setConfirmDialog({
          title: "Cảnh báo Tài sản & Sự nghiệp",
          message: `Việc bán ${asset.name} sẽ khiến mức sống của bạn tụt xuống thấp hơn yêu cầu của vị trí ${life.currentJob.name}. Sếp và đồng nghiệp sẽ coi thường và bạn chắc chắn sẽ bị sa thải. Bạn vẫn muốn bán chứ?`,
          onConfirm: () => {
            const refund = Math.floor((asset.type === 'House' ? (asset.marketValue || asset.price) : asset.price) * 0.7);
            setLife(prev => {
              const newState = { ...prev };
              newState.money += refund;
              if (asset.type === 'House') newState.lifestyle.rentLevel = potentialRentLevel;
              if (asset.type.startsWith('Vehicle_')) newState.lifestyle.transportLevel = potentialTransportLevel;
              newState.assets = prev.assets.filter((_, idx) => idx !== assetIdx);

              // Validate foodLevel requirements after removing asset
              if (newState.lifestyle.foodLevel === 4 && !newState.assets.some(a => a.type === 'Apparel_Formal')) {
                newState.lifestyle.foodLevel = 3;
                newState.history.push(`[Ngày ${prev.time}] Đã chuyển sang Cơm văn phòng do không còn sở hữu Âu phục.`);
              } else if (newState.lifestyle.foodLevel === 5 && !newState.assets.some(a => a.type === 'House')) {
                newState.lifestyle.foodLevel = 3;
                newState.history.push(`[Ngày ${prev.time}] Đã chuyển sang Cơm văn phòng do không còn sở hữu Nhà riêng.`);
              }

              newState.currentJob = null;
              newState.jobProgress = 0;
              newState.transactions = [...prev.transactions, { time: prev.time, amount: refund, description: `Bán tháo ${asset.name} (Chấp nhận mất việc)`, type: 'income' }].slice(-30);
              newState.history = [...prev.history, `[Ngày ${prev.time}] BỊ SA THẢI! Bạn đã bán đi tài sản/nhà cửa cần thiết cho vị trí công việc, dẫn đến việc mất uy tín và bị đuổi việc.`].slice(-50);
              return newState;
            });
            showNotification(`Đã bán ${asset.name} và bạn cũng đã mất việc!`);
            setConfirmDialog(null);
          }
        });
        return;
      }
    }

    const refund = Math.floor((asset.type === 'House' ? (asset.marketValue || asset.price) : asset.price) * 0.7);
    setLife(prev => {
      const newState = { ...prev };
      newState.money += refund;
      if (asset.type === 'House') newState.lifestyle.rentLevel = newState.lifestyle.hasBeenKickedOut ? 2 : 0;
      if (asset.type.startsWith('Vehicle_')) {
        const remainingVehicles = prev.assets.filter((a, i) => i !== assetIdx && a.type.startsWith('Vehicle_'));
        if (remainingVehicles.length === 0) newState.lifestyle.transportLevel = 0;
      }
      newState.assets = prev.assets.filter((_, idx) => idx !== assetIdx);

      // Validate foodLevel requirements after removing asset
      if (newState.lifestyle.foodLevel === 4 && !newState.assets.some(a => a.type === 'Apparel_Formal')) {
        newState.lifestyle.foodLevel = 3;
        newState.history.push(`[Ngày ${prev.time}] Đã chuyển sang Cơm văn phòng do không còn sở hữu Âu phục.`);
      } else if (newState.lifestyle.foodLevel === 5 && !newState.assets.some(a => a.type === 'House')) {
        newState.lifestyle.foodLevel = 3;
        newState.history.push(`[Ngày ${prev.time}] Đã chuyển sang Cơm văn phòng do không còn sở hữu Nhà riêng.`);
      }

      newState.transactions = [...prev.transactions, { time: prev.time, amount: refund, description: `Bán ${asset.name} (70%)`, type: 'income' }].slice(-30);
      newState.history = [...prev.history, `[Ngày ${prev.time}] Đã thanh lý ${asset.name} và thu về ${refund.toLocaleString()}đ.`].slice(-50);
      return newState;
    });
    triggerMoneyChange(refund, 'income');
    showNotification(`Đã bán ${asset.name} và nhận ${refund.toLocaleString()}đ`);
  };

  const readBook = (id: string) => {
    if (blockIfHospitalized()) return;
    const assetIdx = parseInt(id);
    const asset = life.assets[assetIdx];
    if (!asset) return;

    // Check if already reading another book
    const hasActiveReading = life.assets.some(a => a.isReading);
    if (hasActiveReading) {
      showNotification("Bạn đang đọc một cuốn sách khác. Hãy hoàn thành nó trước!");
      return;
    }

    // Check energy
    if ((life.energy ?? 0) < READ_BOOK_ENERGY_COST) {
      showNotification("Bạn quá mệt để bắt đầu đọc sách!");
      return;
    }

    const bookDuration = (asset as any).duration || 7;

    setLife(prev => {
      const newState = { ...prev };
      newState.energy = Math.max(0, prev.energy - READ_BOOK_ENERGY_COST);
      newState.assets = prev.assets.map((a, idx) =>
        idx === assetIdx
          ? { ...a, isReading: true, readingProgress: 0, duration: bookDuration }
          : a
      );
      newState.history = [...prev.history, `[Ngày ${prev.time}] Bắt đầu đọc cuốn "${asset.name}" (${bookDuration} ngày).`].slice(-50);
      return newState;
    });
    showNotification(`Bắt đầu đọc: ${asset.name} (${bookDuration} ngày)`);
  };

  const setLifestyleLevel = (type: 'food' | 'transport' | 'rent', level: number) => {
    const field = type === 'food' ? 'foodLevel' : type === 'transport' ? 'transportLevel' : 'rentLevel';
    const currentLevel = life.lifestyle[field];

    if (type === 'food') {
      if (level === 4 && !life.assets.some(a => a.type === 'Apparel_Formal')) {
        showNotification("Bạn cần sở hữu Âu phục để ăn tại Nhà hàng sang trọng!");
        return;
      }
      if (level === 5 && !life.assets.some(a => a.type === 'House')) {
        showNotification("Bạn cần sở hữu Nhà riêng để thuê Đầu bếp riêng!");
        return;
      }
    }

    // Downgrade detection
    if (life.currentJob && life.currentJob.requiredLifestyle) {
      const requirement = life.currentJob.requiredLifestyle[type] || 0;
      if (level < requirement && level < currentLevel) {
        // Humorous messages
        const messages = {
          food: "Sếp vô tình thấy bạn ăn mì gói: 'Lương tôi trả cậu hẻo thế sao? Hay là cậu không còn tâm huyết với hình ảnh chuyên nghiệp của công ty nữa?'. Nếu tiếp tục sống kham khổ, bạn sẽ bị đuổi việc ngay lập tức!",
          transport: "Đồng nghiệp thấy bạn đi xe đạp: 'Này, cậu đang làm gương xấu cho cả team đấy à? Một lãnh đạo mà đi xe này thì khách hàng nhìn vào họ nghĩ gì?'. Giữ lối sống này đồng nghĩa với việc chấp nhận thôi việc.",
          rent: "Chủ tịch nghe tin bạn chuyển về khu ổ chuột: 'Uy tín của tập đoàn đang bị cậu bôi nhọ đấy. Một quản lý cao cấp không thể sống ở nơi như vậy được!'. Bạn có chắc muốn đánh đổi sự nghiệp lấy sự tiết kiệm này không?"
        };

        setConfirmDialog({
          title: "Cảnh báo Lối sống",
          message: messages[type],
          onConfirm: () => {
            setLife(prev => ({
              ...prev,
              lifestyle: { ...prev.lifestyle, [field]: level },
              currentJob: null,
              jobProgress: 0,
              history: [...prev.history, `[Ngày ${prev.time}] BỊ ĐUỔI VIỆC! Bạn đã bị sa thải vì duy trì mức sống thấp hơn yêu cầu của vị trí ${prev.currentJob?.name}.`].slice(-50)
            }));
            showNotification("Bạn đã bị sa thải vì lối sống không phù hợp!");
            setConfirmDialog(null);
          }
        });
        return;
      }
    }

    setLife(prev => ({
      ...prev,
      lifestyle: { ...prev.lifestyle, [field]: level },
      history: [...prev.history, `[Ngày ${prev.time}] Đã điều chỉnh mức sống ${type === 'food' ? 'Ăn uống' : type === 'transport' ? 'Di chuyển' : 'Nhà ở'} lên mức mới.`].slice(-50)
    }));
  };

  const depositSavings = (amount: number) => {
    if (blockIfHospitalized()) return;
    if (amount <= 0) return;
    if (life.money < amount) {
      showNotification("Số dư tiền mặt không đủ để gửi tiết kiệm!");
      return;
    }
    setLife(prev => ({
      ...prev,
      money: prev.money - amount,
      savingsBalance: (prev.savingsBalance || 0) + amount,
      transactions: [...prev.transactions, {
        time: prev.time,
        amount: -amount,
        description: `Gửi tiết kiệm ngân hàng`,
        type: 'expense'
      }].slice(-30),
      history: [...prev.history, `[Ngày ${prev.time}] Đã gửi ${amount.toLocaleString()}đ vào tiết kiệm ngân hàng.`].slice(-50)
    }));
    triggerMoneyChange(amount, 'expense');
    showNotification(`Đã gửi tiết kiệm: +${amount.toLocaleString()}đ`);
  };

  const withdrawSavings = (amount: number) => {
    if (blockIfHospitalized()) return;
    if (amount <= 0) return;
    if (life.savingsBalance < amount) {
      showNotification("Số dư tiết kiệm không đủ để rút!");
      return;
    }
    setLife(prev => ({
      ...prev,
      money: prev.money + amount,
      savingsBalance: (prev.savingsBalance || 0) - amount,
      savingsDuration: 0,
      transactions: [...prev.transactions, {
        time: prev.time,
        amount: amount,
        description: `Rút tiền tiết kiệm ngân hàng`,
        type: 'income'
      }].slice(-30),
      history: [...prev.history, `[Ngày ${prev.time}] Đã rút ${amount.toLocaleString()}đ từ tiết kiệm ngân hàng. Chu kỳ tính lãi đã đặt lại.`].slice(-50)
    }));
    triggerMoneyChange(amount, 'income');
    showNotification(`Đã rút từ tiết kiệm: +${amount.toLocaleString()}đ`);
  };

  const buyStock = (ticker: string, quantity: number) => {
    if (blockIfHospitalized()) return;
    if (quantity <= 0) return;
    const price = life.stockPrices[ticker];
    if (!price) return;
    const cost = price * quantity;
    if (life.money < cost) {
      showNotification("Số dư tiền mặt không đủ để mua số lượng cổ phiếu này!");
      return;
    }
    setLife(prev => {
      const owned = prev.stocksOwned || {};
      const newOwned = { ...owned, [ticker]: (owned[ticker] || 0) + quantity };
      return {
        ...prev,
        money: prev.money - cost,
        stocksOwned: newOwned,
        transactions: [...prev.transactions, {
          time: prev.time,
          amount: -cost,
          description: `Mua ${quantity} CP ${ticker}`,
          type: 'expense'
        }].slice(-30),
        history: [...prev.history, `[Ngày ${prev.time}] Đã mua ${quantity} cổ phiếu ${ticker} với giá ${price.toLocaleString()}đ/CP.`].slice(-50)
      };
    });
    triggerMoneyChange(cost, 'expense');
    showNotification(`Mua thành công ${quantity} CP ${ticker}!`);
  };

  const sellStock = (ticker: string, quantity: number) => {
    if (blockIfHospitalized()) return;
    if (quantity <= 0) return;
    const price = life.stockPrices[ticker];
    if (!price) return;
    const owned = life.stocksOwned[ticker] || 0;
    if (owned < quantity) {
      showNotification("Bạn không sở hữu đủ số lượng cổ phiếu này để bán!");
      return;
    }
    const proceeds = price * quantity;
    setLife(prev => {
      const currentOwned = prev.stocksOwned || {};
      const newOwned = { ...currentOwned, [ticker]: Math.max(0, (currentOwned[ticker] || 0) - quantity) };
      return {
        ...prev,
        money: prev.money + proceeds,
        stocksOwned: newOwned,
        transactions: [...prev.transactions, {
          time: prev.time,
          amount: proceeds,
          description: `Bán ${quantity} CP ${ticker}`,
          type: 'income'
        }].slice(-30),
        history: [...prev.history, `[Ngày ${prev.time}] Đã bán ${quantity} cổ phiếu ${ticker} với giá ${price.toLocaleString()}đ/CP.`].slice(-50)
      };
    });
    triggerMoneyChange(proceeds, 'income');
    showNotification(`Bán thành công ${quantity} CP ${ticker}!`);
  };

  const handleEventOption = (option: EventOption) => {
    if (!life.activeEvent) return;
    const event = life.activeEvent;
    const moneyImpact = option.impact || 0;
    const iqGain = option.iqImpact || 0;
    const eqGain = option.eqImpact || 0;

    let impactText = '';
    if (moneyImpact !== 0) impactText += ` [${moneyImpact > 0 ? '+' : ''}${moneyImpact.toLocaleString()}đ]`;
    if (iqGain !== 0) impactText += ` [${iqGain > 0 ? '+' : ''}${iqGain} IQ]`;
    if (eqGain !== 0) impactText += ` [${eqGain > 0 ? '+' : ''}${eqGain} EQ]`;

    setLife(prev => ({
      ...prev,
      money: prev.money + moneyImpact,
      iq: prev.iq + iqGain,
      eq: prev.eq + eqGain,
      transactions: moneyImpact !== 0 ? [...prev.transactions, { time: prev.time, amount: moneyImpact, description: `Sự kiện: ${event.name}`, type: moneyImpact >= 0 ? 'income' : 'expense' }].slice(-30) : prev.transactions,
      history: [...prev.history, `[SỰ KIỆN] ${event.name}: Bạn đã chọn "${option.text}".`].slice(-50),
      activeEvent: null,
      eventResult: { message: (option.resultMessage || "Mọi chuyện đã xong.") + impactText, event }
    }));
    if (moneyImpact !== 0) triggerMoneyChange(Math.abs(moneyImpact), moneyImpact >= 0 ? 'income' : 'expense');
  };

  const closeEventResult = () => setLife(prev => ({ ...prev, eventResult: null }));

  const calculateExamSuccessChance = (level?: EducationLevel, isSkill = false) => {
    const currentFoodBuff = life.lifestyle.foodLevel >= 5 ? 0.15 : life.lifestyle.foodLevel === 4 ? 0.10 : life.lifestyle.foodLevel === 3 ? 0.05 : 0;
    const hasHouse = life.assets.some(a => a.type === 'House');
    let rentBuff = hasHouse ? 0.30 : (life.lifestyle.rentLevel === 1 ? -0.10 : life.lifestyle.rentLevel === 2 ? 0.02 : life.lifestyle.rentLevel === 3 ? 0.05 : life.lifestyle.rentLevel === 4 ? 0.10 : life.lifestyle.rentLevel === 5 ? 0.15 : life.lifestyle.rentLevel === 6 ? 0.25 : 0);
    const readingBuff = life.skills.includes('reading_books') ? 0.05 : 0;
    const privateEduBuff = (life.activeEducation?.type === 'Private' && !isSkill) ? 0.15 : 0;

    if (isSkill) return Math.min(0.98, Math.max(0.01, 0.8 + currentFoodBuff + rentBuff + readingBuff + (life.eq - 100) * 0.002));
    if (level) {
      const eduRanks: Record<EducationLevel, number> = { 'JuniorHigh': 0, 'Highschool': 1, 'Vocational': 2, 'University': 3, 'PHD': 4 };
      return Math.min(0.98, Math.max(0.01, 0.85 - eduRanks[level] * 0.05 + currentFoodBuff + rentBuff + readingBuff + privateEduBuff + (life.iq - 100) * 0.002));
    }
    return 0;
  };

  const takeEducationExam = () => {
    if (blockIfHospitalized()) return;
    if (!life.activeEducation || life.activeEducation.status !== 'ready_for_exam') return;
    if (life.tuitionDebt > 0) {
      showNotification("Bạn không được phép đăng ký thi tốt nghiệp khi còn nợ học phí!");
      return;
    }
    
    const waitDays = Math.floor(Math.random() * 3) + 3; // 3-5 days
    setLife(prev => ({
      ...prev,
      activeEducation: prev.activeEducation ? {
        ...prev.activeEducation,
        status: 'awaiting_results',
        examFinishTime: prev.time,
        resultWaitDays: waitDays
      } : null,
      history: [...prev.history, `[Ngày ${prev.time}] Bạn đã hoàn thành kỳ thi ${EDUCATION_LABELS[prev.activeEducation!.level]}. Kết quả sẽ có sau ${waitDays} ngày.`].slice(-50)
    }));
    showNotification("Đã nộp bài thi! Vui lòng chờ kết quả.");
  };

  const bribeEducationExam = () => {
    if (blockIfHospitalized()) return;
    if (!life.activeEducation || (life.activeEducation.status !== 'ready_for_exam' && life.activeEducation.status !== 'failed_exam')) return;
    if (life.tuitionDebt > 0) {
      showNotification("Bạn cần thanh toán nợ học phí trước khi tốt nghiệp!");
      return;
    }
    const bribeCost = 200000;
    if (life.money < bribeCost) { showNotification("Không đủ tiền để hối lộ!"); return; }

    const isCaught = Math.random() < 0.3; // 30% chance of being caught

    if (isCaught) {
      const fine = 1000000;
      const funnyFailures = [
        `Bạn bị giám thị bắt quả tang khi đang dúi phong bì! Tiền mất, tật mang, lại còn phải nộp phạt 1 triệu.`,
        `Thằng bạn nhận tiền xong... quay xe tố cáo bạn với hội đồng thi để lấy thành tích. Bạn bị phạt 1 triệu!`,
        `Bạn đưa nhầm phong bì cho... Hiệu trưởng đang đi vi hành. Kết quả là nhận ngay vé phạt 1 triệu đồng.`
      ];
      const failureMsg = funnyFailures[Math.floor(Math.random() * funnyFailures.length)];

      setLife(prev => ({
        ...prev,
        money: prev.money - bribeCost - fine,
        eq: Math.max(0, prev.eq - 10),
        activeEducation: { ...prev.activeEducation!, status: 'failed_exam' },
        transactions: [...prev.transactions, { time: prev.time, amount: -(bribeCost + fine), description: 'Phạt hối lộ bất thành', type: 'expense' }].slice(-30),
        history: [...prev.history, `[Ngày ${prev.time}] ${failureMsg} (-10 EQ)`].slice(-50)
      }));
      triggerMoneyChange(bribeCost + fine, 'expense');
      showNotification(`Toang rồi! ${failureMsg} (-${(bribeCost + fine).toLocaleString()}đ)`);
      return;
    }

    setLife(prev => {
      const newState = { ...prev };
      newState.money -= bribeCost;
      newState.education = prev.activeEducation!.level;
      if (prev.activeEducation!.level === 'Highschool' && !newState.lifestyle.hasBeenKickedOut) newState.lifestyle.foodLevel = 0;
      let bonusMsg = ' (Nhờ "sự giúp đỡ" của bạn bè)';
      if (prev.activeEducation!.type === 'Private') { newState.iq += 5; newState.eq += 5; bonusMsg += ' (Thưởng hệ Dân lập: +5 IQ, +5 EQ)'; }
      newState.educationHistory = [...(prev.educationHistory || []), { level: prev.activeEducation!.level, type: prev.activeEducation!.type, finishTime: prev.time }];
      newState.transactions = [...prev.transactions, { time: prev.time, amount: -bribeCost, description: `Hối lộ tốt nghiệp (Chi phí)`, type: 'expense' }].slice(-30);
      newState.history = [...prev.history, `[Ngày ${prev.time}] Bạn đã tốt nghiệp ${EDUCATION_LABELS[prev.activeEducation!.level]} sau khi hối lộ bạn bè.${bonusMsg}. Tuy nhiên, phụ huynh thấy bảng điểm "ảo" quá nên không thưởng đồng nào!`].slice(-50);
      if (prev.activeEducation!.majorId) {
        const allMajors = [...MAJORS.Vocational, ...MAJORS.University, ...MAJORS.PHD];
        const major = allMajors.find(m => m.id === prev.activeEducation?.majorId);
        if (major?.skillEarned && !newState.skills.includes(major.skillEarned)) newState.skills = [...newState.skills, major.skillEarned];
      }
      newState.activeEducation = null;
      return newState;
    });
    triggerMoneyChange(bribeCost, 'expense');
    showNotification(`Tốt nghiệp thành công (bằng cách hối lộ)! Phụ huynh nghi ngờ nên không có thưởng đâu nhé.`);
  };

  const retakeEducationExam = () => {
    if (blockIfHospitalized()) return;
    if (!life.activeEducation || life.activeEducation.status !== 'failed_exam') return;
    if (life.money < RETAKE_FEE) { showNotification(`Không đủ tiền để nộp lệ phí thi lại (${RETAKE_FEE.toLocaleString()}đ)!`); return; }
    setLife(prev => ({
      ...prev,
      money: prev.money - RETAKE_FEE,
      activeEducation: { ...prev.activeEducation!, status: prev.activeEducation!.level === 'Highschool' ? 'studying' : 'ready_for_exam' },
      history: [...prev.history, `[Ngày ${prev.time}] Đã nộp ${RETAKE_FEE.toLocaleString()}đ lệ phí thi lại tốt nghiệp.`].slice(-50)
    }));
    triggerMoneyChange(RETAKE_FEE, 'expense');
  };

  const takeSkillExam = async (onStepChange?: (step: string | null) => void) => {
    if (blockIfHospitalized()) return;
    if (!life.activeLearning || life.activeLearning.status !== 'ready_for_exam') return;
    
    const waitDays = Math.floor(Math.random() * 3) + 3; // 3-5 days
    setLife(prev => ({
      ...prev,
      activeLearning: prev.activeLearning ? {
        ...prev.activeLearning,
        status: 'awaiting_results',
        examFinishTime: prev.time,
        resultWaitDays: waitDays
      } : null,
      history: [...prev.history, `[Ngày ${prev.time}] Bạn đã hoàn thành bài thi kỹ năng. Kết quả sẽ có sau ${waitDays} ngày.`].slice(-50)
    }));
    showNotification("Đã nộp bài! Kết quả sẽ có sau vài ngày.");
    onStepChange?.(null);
  };

  const retakeSkillExam = () => {
    if (blockIfHospitalized()) return;
    if (!life.activeLearning || life.activeLearning.status !== 'failed_exam') return;
    if (life.money < RETAKE_FEE) { showNotification(`Không đủ tiền để nộp lệ phí thi lại (${RETAKE_FEE.toLocaleString()}đ)!`); return; }
    setLife(prev => ({
      ...prev,
      money: prev.money - RETAKE_FEE,
      activeLearning: { ...prev.activeLearning!, status: 'ready_for_exam' },
      history: [...prev.history, `[Ngày ${prev.time}] Đã nộp ${RETAKE_FEE.toLocaleString()}đ lệ phí thi lại kỹ năng.`].slice(-50)
    }));
    triggerMoneyChange(RETAKE_FEE, 'expense');
  };

  const bribeSkillExam = () => {
    if (blockIfHospitalized()) return;
    if (life.money < 150000) { showNotification("Không đủ tiền để hối lộ!"); return; }
    const questions = EXAM_QUESTIONS;
    const question = questions[0]; 
    const correctOption = question.options[question.correct];
    setLife(prev => ({
      ...prev,
      money: prev.money - 150000,
      transactions: [...prev.transactions, { time: prev.time, amount: -150000, description: 'Hối lộ bạn bè (Mách đáp án)', type: 'expense' }].slice(-30)
    }));
    triggerMoneyChange(150000, 'expense');
    showNotification(`Bạn bè mách: Đáp án đúng là "${correctOption}"`);
  };

  const bribeHSExam = () => {
    if (blockIfHospitalized()) return;
    if (life.money < 150000) { showNotification("Không đủ tiền để hối lộ!"); return; }
    const questions = life.examState?.grade === 10 ? EXAM_QUESTIONS_G10 : life.examState?.grade === 11 ? EXAM_QUESTIONS_G11 : EXAM_QUESTIONS_G12;
    const question = questions[life.examState!.currentExamQuestionIndex];
    const correctOption = question.options[question.correct];
    setLife(prev => ({
      ...prev,
      money: prev.money - 150000,
      transactions: [...prev.transactions, { time: prev.time, amount: -150000, description: 'Hối lộ bạn bè (Mách đáp án)', type: 'expense' }].slice(-30)
    }));
    triggerMoneyChange(150000, 'expense');
    showNotification(`Bạn bè mách: Đáp án đúng là "${correctOption}"`);
  };

  const submitHSExamAnswer = (answerIdx: number) => {
    if (blockIfHospitalized()) return;
    const questions = life.examState?.grade === 10 ? EXAM_QUESTIONS_G10 : life.examState?.grade === 11 ? EXAM_QUESTIONS_G11 : EXAM_QUESTIONS_G12;
    const question = questions[life.examState!.currentExamQuestionIndex];
    const isCorrect = answerIdx === question.correct;

    if (isCorrect) {
      if (life.examState!.currentExamQuestionIndex >= 2) {
        const currentGrade = life.examState!.grade || 10;
        const rewards = {
          10: { amount: 300000, desc: "Bà nội mừng cháu vào Lớp 10", history: `Bà nội thấy cháu lên Lớp 10 liền rút tiền 'dưỡng già' cho 300k mua sách vở!`, notify: "Bà nội mừng cháu lên lớp 10, tặng 300k!" },
          11: { amount: 500000, desc: "Ông hàng xóm trúng lô mừng cháu", history: `Ông hàng xóm trúng lô nên 'lì xì' cho cháu 500k vì thấy cháu đeo kính cận trông trí thức!`, notify: "Ông hàng xóm trúng số, cho 500k vì trông cháu 'có học'!" },
          12: { amount: 2000000, desc: "Họ hàng mừng tốt nghiệp Cấp 3", history: `Cả họ mở tiệc linh đình mừng cháu tốt nghiệp Cấp 3, gom được hẳn 2 củ tiền mừng!`, notify: "Tốt nghiệp Cấp 3! Họ hàng mừng hẳn 2 triệu!" }
        };
        const reward = rewards[currentGrade as keyof typeof rewards] || { amount: 500000, desc: "Phần thưởng thi đỗ", history: `Bạn đã khoe phụ huynh và được thưởng 500k!`, notify: "Thi đỗ rồi! Nhận thưởng 500k!" };

        setLife(prev => {
          let newState = { 
            ...prev, 
            money: prev.money + reward.amount,
            examState: null, 
            passedGrades: [...prev.passedGrades, currentGrade], 
            transactions: [...prev.transactions, { time: prev.time, amount: reward.amount, description: reward.desc, type: 'income' }].slice(-30),
            history: [...prev.history, `[Ngày ${prev.time}] ${reward.history}`].slice(-50),
            eventResult: {
              message: `${reward.history} [+${reward.amount.toLocaleString()}đ]`,
              confirmText: currentGrade === 10 ? "Con cảm ơn bà ạ!" : currentGrade === 11 ? "Ôi con cảm ơn bác ạ!" : "Con cảm ơn cả nhà ạ!",
              event: {
                id: `reward_grade_${currentGrade}`,
                name: 'Phần thưởng khuyến học',
                description: '',
                options: [],
                category: 'heartwarming'
              }
            }
          };
          if (currentGrade === 12) {
            newState.education = 'Highschool'; 
            newState.activeEducation = null;
            newState.educationHistory = [...(prev.educationHistory || []), { level: 'Highschool', type: prev.activeEducation!.type, finishTime: prev.time }];
            if (!newState.lifestyle.hasBeenKickedOut) newState.lifestyle.foodLevel = 0;
            newState.history = [...newState.history, `[Ngày ${prev.time}] Chúc mừng! Bạn đã chính thức hóa rồng với tấm bằng Tốt nghiệp THPT.`].slice(-50);
          }
          return newState;
        });
        showNotification(reward.notify);
        triggerMoneyChange(reward.amount, 'income');
      } else {
        setLife(prev => ({ ...prev, examState: prev.examState ? { ...prev.examState, currentExamQuestionIndex: prev.examState.currentExamQuestionIndex + 1 } : null }));
      }
    } else {
      const newStrikes = life.examState!.strikes + 1;
      if (newStrikes >= 3) {
        setLife(prev => ({ ...prev, examState: null, activeEducation: prev.activeEducation ? { ...prev.activeEducation, status: 'failed_exam' } : null, history: [...prev.history, `[Ngày ${prev.time}] Bạn đã TRƯỢT kỳ thi! Cần nộp ${RETAKE_FEE.toLocaleString()}đ để thi lại.`].slice(-50) }));
      } else {
        setLife(prev => ({ ...prev, examState: prev.examState ? { ...prev.examState, strikes: newStrikes } : null }));
      }
    }
  };

  const requestPromotion = () => {
    if (blockIfHospitalized()) return;
    if (!life.currentJob || !life.currentJob.nextJobId) return;
    if (life.jobProgress < 100) {
      showNotification(`Cần đạt 100% thâm niên để thăng chức! (Hiện tại: ${Math.floor(life.jobProgress)}%)`);
      return;
    }
    
    const nextJob = JOBS.find(j => j.id === life.currentJob!.nextJobId);
    if (!nextJob) return;

    // Check tenure (as safety)
    const currentExp = life.jobExperience[life.currentJob.id] || 0;
    if (currentExp < (nextJob.requiredJobDays || 0)) {
      showNotification(`Cần thêm ${ (nextJob.requiredJobDays || 0) - currentExp } ngày kinh nghiệm để thăng chức!`);
      return;
    }

    // Check skills
    if (nextJob.requiredSkill && !life.skills.includes(nextJob.requiredSkill)) {
      showNotification(`Không thể thăng chức! Bạn thiếu kỹ năng: ${SKILLS.find(s => s.id === nextJob.requiredSkill)?.name}`);
      return;
    }
    
    // Check assets
    if (nextJob.requiredAssetTypes && nextJob.requiredAssetTypes.length > 0) {
      const missingAssets = nextJob.requiredAssetTypes.filter(
        type => !life.assets.some(a => a.type === type)
      );
      if (missingAssets.length > 0) {
        showNotification(`Vị trí này yêu cầu các tài sản sau: ${missingAssets.join(', ')}`);
        return;
      }
    }

    // Check education
    if (nextJob.requiredEducation) {
      const eduRanks: Record<EducationLevel, number> = { 'JuniorHigh': 0, 'Highschool': 1, 'Vocational': 2, 'University': 3, 'PHD': 4 };
      if (eduRanks[life.education] < eduRanks[nextJob.requiredEducation]) {
        showNotification(`Cần bằng cấp ${EDUCATION_LABELS[nextJob.requiredEducation]} để lên vị trí này!`);
        return;
      }
    }

    // Check lifestyle
    if (nextJob.requiredLifestyle) {
      if (nextJob.requiredLifestyle.food && life.lifestyle.foodLevel < nextJob.requiredLifestyle.food) {
        showNotification(`Vị trí mới yêu cầu mức ăn uống tối thiểu: ${FOOD_LEVELS[nextJob.requiredLifestyle.food].name}!`);
        return;
      }
      if (nextJob.requiredLifestyle.rent && life.lifestyle.rentLevel < nextJob.requiredLifestyle.rent) {
        showNotification(`Vị trí mới yêu cầu mức chỗ ở tối thiểu: ${RENT_LEVELS[nextJob.requiredLifestyle.rent].name}!`);
        return;
      }
      if (nextJob.requiredLifestyle.transport && life.lifestyle.transportLevel < nextJob.requiredLifestyle.transport) {
        showNotification(`Vị trí mới yêu cầu mức di chuyển tối thiểu: ${TRANSPORT_LEVELS[nextJob.requiredLifestyle.transport].name}!`);
        return;
      }
    }

    setLife(prev => ({
      ...prev,
      currentJob: nextJob,
      jobProgress: 0,
      history: [...prev.history, `[Ngày ${prev.time}] CHÚC MỪNG! Bạn đã được thăng chức lên vị trí: ${nextJob.name} tại ${nextJob.company}.`].slice(-50)
    }));
    showNotification(`Chúc mừng! Bạn đã được thăng chức thành ${nextJob.name}!`);
  };

  const withdrawEducation = () => {
    if (blockIfHospitalized()) return;
    if (!life.activeEducation) return;
    setConfirmDialog({
      title: "Thôi học",
      message: `Bạn có chắc chắn muốn thôi học ${EDUCATION_LABELS[life.activeEducation.level]}? Mọi tiến độ và học phí đã đóng sẽ mất sạch.`,
      onConfirm: () => {
        setLife(prev => ({
          ...prev,
          activeEducation: null,
          history: [...prev.history, `[Ngày ${prev.time}] Bạn đã thôi học chương trình ${EDUCATION_LABELS[life.activeEducation!.level]}.`].slice(-50)
        }));
        setConfirmDialog(null);
      }
    });
  };

  const payTuitionDebt = () => {
    if (life.tuitionDebt <= 0) {
      showNotification("Bạn không có nợ học phí cần thanh toán.");
      return;
    }
    if (life.money < life.tuitionDebt) {
      showNotification(`Không đủ tiền để thanh toán nợ học phí (${life.tuitionDebt.toLocaleString()}đ)!`);
      return;
    }

    const debt = life.tuitionDebt;
    setLife(prev => ({
      ...prev,
      money: prev.money - debt,
      tuitionDebt: 0,
      activeEducation: prev.activeEducation ? {
        ...prev.activeEducation,
        isPartTime: false
      } : null,
      transactions: [...prev.transactions, {
        time: prev.time,
        amount: -debt,
        description: 'Thanh toán nợ học phí tích lũy',
        type: 'expense'
      }].slice(-30),
      history: [...prev.history, `[Ngày ${prev.time}] Đã thanh lý toàn bộ nợ học phí tích lũy: ${debt.toLocaleString()}đ và quay lại học bình thường.`].slice(-50)
    }));
    triggerMoneyChange(debt, 'expense');
    showNotification("Đã thanh toán nợ học phí thành công!");
  };

  const resetGame = () => {
    setLife({
      ...INITIAL_LIFE_STATE,
      availablePartTimeJobs: generateRandomJobs(INITIAL_LIFE_STATE.lifestyle.transportLevel, [], []),
      availableBooks: generateLibraryBooks([]),
      availableRealEstateListings: generateRealEstateListings(INITIAL_LIFE_STATE.time),
      lastRealEstateRefreshTime: INITIAL_LIFE_STATE.time,
    });
    setGamePhase('menu'); setMenuStep(0); setActiveTab('overview'); setQuizAnswers([]); setCurrentQuizIndex(0); setTempName('');
  };

  const finishQuiz = (finalAnswers: string[]) => {
    const randomIQ = Math.floor(Math.random() * (100 - 75 + 1)) + 75;
    const randomEQ = Math.floor(Math.random() * (100 - 80 + 1)) + 80;
    
    // finalAnswers[0] is the name, motivations start from index 1
    const motivations = finalAnswers.slice(1);

    setLife(prev => ({
      ...prev, playerName: tempName, iq: randomIQ, eq: randomEQ, motivations: motivations,
      history: [
        `[Ngày 1] Chào mừng ${tempName}! Bạn vừa chính thức bước vào lớp 10.`, 
        `Hoàn cảnh: Đang ở cùng bố mẹ, mỗi ngày được cho 20,000đ tiền tiêu vặt.`, 
        `Kim chỉ nam của bạn: ${motivations.join(' | ')}`, 
        `Mục tiêu: Tốt nghiệp THPT và tìm kiếm cơ hội đổi đời.`
      ].slice(-50)
    }));
    setActiveTab('overview');
    setGamePhase('playing');
  };

  return (
    <GameContext.Provider value={{
      life, setLife, activeTab, setActiveTab, bookCategoryFilter, setBookCategoryFilter,
      gamePhase, setGamePhase, menuStep, setMenuStep, currentQuizIndex, setCurrentQuizIndex,
      tempName, setTempName, jobSort, setJobSort, freelanceSort, setFreelanceSort, showOnlyQualified, setShowOnlyQualified, sortedFreelanceJobs,
      marketTab, setMarketTab, jobEduFilter, setJobEduFilter, notification, setNotification,
      quizAnswers, setQuizAnswers, currentQuizText, setCurrentQuizText,
      expandedCareerSection, setExpandedCareerSection, expandedLibrarySection, setExpandedLibrarySection,
      expandedStudySection, setExpandedStudySection, expandedAssetsSection, setExpandedAssetsSection,
      expandedRealEstateSection, setExpandedRealEstateSection,
      scrollContainerRef, quizInputRef,
      showNotification, triggerMoneyChange, togglePause, setSpeedAndPause, dailyStats, netWorth, sortedJobs,
      validateApplyJob, applyJob, confirmApplyJob, startInterview, submitInterviewAnswer, resignJob, applyFreelance,
      refreshFreelanceMarket, quitFreelance, buyRealEstate, listPropertyForRent, cancelPropertyListing,
      acceptRentalOffer, rejectRentalOffer, repairProperty, startEducation, toggleIntensiveStudy,
      toggleEducationPause, startLearningSkill, buyAsset, sellAsset, readBook,
      setLifestyleLevel, handleEventOption, closeEventResult, takeEducationExam, retakeEducationExam, payTuitionDebt,
      depositSavings, withdrawSavings, buyStock, sellStock,
      bribeEducationExam, takeSkillExam, retakeSkillExam, bribeSkillExam, bribeHSExam, submitHSExamAnswer,
      resetGame, finishQuiz, confirmDialog, setConfirmDialog, RETAKE_FEE,
      retakeJobInterview, dismissJobApplication, withdrawEducation,
      requestPromotion
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
