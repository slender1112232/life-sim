/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  User,
  Briefcase,
  Home,
  GraduationCap,
  Wallet,
  Calendar,
  Sparkles,
  Clock,
  History,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  ShoppingBag,
  Building2,
  BookOpen,
  Check,
  AlertCircle,
  AlertTriangle,
  Smile,
  Pizza,
  Zap,
  Shirt,
  Car as CarIcon,
  Package,
  Globe,
  Code,
  Palette,
  Pause,
  Play,
  Heart,
  Coins,
  Quote,
  Truck,
  ArrowUpDown,
  RotateCcw,
  Award
} from 'lucide-react';
import {
  LifeState,
  Career,
  LifeAsset,
  EducationLevel,
  ActiveEducation,
  PartTimeJob,
  Skill,
  ActiveLearning,
  RandomEvent,
  EventOption
} from './types';
import {
  INITIAL_LIFE_STATE,
  JOBS,
  ASSETS_MARKET,
  EDUCATION_TYPES,
  TICK_INTERVAL,
  PART_TIME_JOBS_POOL,
  SKILLS,
  BROKER_FEE,
  DAILY_CONSUMPTION,
  FOOD_LEVELS,
  RENT_LEVELS,
  TRANSPORT_LEVELS,
  KICK_OUT_TIME,
  MAJORS,
  EXAM_QUESTIONS,
  EXAM_QUESTIONS_G10,
  EXAM_QUESTIONS_G11,
  EXAM_QUESTIONS_G12,
  INTERVIEW_QUESTIONS,
  EDUCATION_LABELS,
  BOOK_POOL,
  RANDOM_EVENTS,
  BOOK_EVENTS
} from './constants';

const RETAKE_FEE = 500000;

const getAssetTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    'Apparel_Basic': 'Quần áo phổ thông',
    'Apparel_Worker': 'Đồng phục bảo hộ',
    'Apparel_Office': 'Sơ mi & Quần tây',
    'Apparel_Formal': 'Âu phục cao cấp',
    'Vehicle_Bicycle': 'Xe đạp',
    'Vehicle_Motorbike': 'Xe máy',
    'Vehicle_Truck': 'Xe tải chuyên dụng',
    'Vehicle_Car': 'Xe hơi riêng',
    'House': 'Nhà đất',
    'Apparel': 'Trang phục',
    'Car': 'Phương tiện'
  };
  return labels[type] || type;
};

const generateRandomJobs = (transportLevel: number = 0, assets: LifeAsset[] = [], skills: string[] = []) => {
  const entryLevel = PART_TIME_JOBS_POOL.filter(j => !j.requiredSkill).sort(() => 0.5 - Math.random());
  const skilled = PART_TIME_JOBS_POOL.filter(j => j.requiredSkill).sort(() => 0.5 - Math.random());

  let entryBonus = 0;
  let skilledBonus = 0;

  // 1. Base bonus from Lifestyle Level (REBALANCED to account for stacking)
  if (transportLevel === 1) entryBonus = 1; // Bus: +1 PT (Total 3)
  if (transportLevel === 2) entryBonus = 2; // Grab: +2 PT (Total 4)
  if (transportLevel === 3) { entryBonus = 2; skilledBonus = 1; } // Bicycle: +2 Level + 1 Asset = +3 PT (Total 5)
  if (transportLevel === 4) { entryBonus = 3; skilledBonus = 1; } // Motorbike: +3 Level + 1 Asset = +4 PT (Total 6)
  if (transportLevel === 5) { entryBonus = 5; skilledBonus = 2; } // Private Car: +5 Level + 2 Asset = +4 Skill (Total 5)

  // 2. Extra bonus from owned Assets (Stacked) - Requires Licenses
  const ownedTypes = assets.map(a => a.type);
  const hasMotorLicense = skills.includes('driving_a1');
  const hasCarLicense = skills.includes('driving_b2');

  if (ownedTypes.includes('Vehicle_Bicycle')) entryBonus += 1;
  if (ownedTypes.includes('Vehicle_Motorbike') && hasMotorLicense) { entryBonus += 1; skilledBonus += 1; }
  if (ownedTypes.includes('Vehicle_Truck') && hasCarLicense) entryBonus += 2;
  if (ownedTypes.includes('Vehicle_Car') && hasCarLicense) skilledBonus += 2;

  const selected = [
    ...entryLevel.slice(0, 2 + entryBonus), // Base 2
    ...skilled.slice(0, 1 + skilledBonus)  // Base 1
  ];

  return selected.map((job, index) => ({
    ...job,
    id: `pt-${Date.now()}-${index}`
  }));
};

const generateLibraryBooks = (readBookNames: string[] = []) => {
  // Lấy ngẫu nhiên 20 cuốn từ pool khổng lồ, trừ những cuốn đã đọc
  return [...BOOK_POOL]
    .filter(book => !readBookNames.includes(book.name))
    .sort(() => 0.5 - Math.random())
    .slice(0, 20)
    .map((book, index) => ({
      ...book,
      id: `book-${Date.now()}-${index}`,
      dailyMaintenanceCost: 0
    })) as LifeAsset[];
};

export default function App() {
  const [life, setLife] = useState<LifeState>(() => {
    return {
      ...INITIAL_LIFE_STATE,
      availablePartTimeJobs: generateRandomJobs(INITIAL_LIFE_STATE.lifestyle.transportLevel, [], []),
      availableBooks: generateLibraryBooks([]),
      lifestyle: {
        ...INITIAL_LIFE_STATE.lifestyle
      }
    };
  });

  const [activeTab, setActiveTab] = useState<'overview' | 'career' | 'activities' | 'library' | 'assets' | 'wiki'>('overview');
  const [examStep, setExamStep] = useState<string | null>(null);
  const [bookCategoryFilter, setBookCategoryFilter] = useState<string>('All');
  const [gamePhase, setGamePhase] = useState<'menu' | 'playing'>('menu');
  const [menuStep, setMenuStep] = useState<number>(0); // 0: Name, 1: Quiz
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0);
  const [tempName, setTempName] = useState<string>('');
  const [jobSort, setJobSort] = useState<'salary' | 'fee' | 'education'>('salary');
  const [freelanceSort, setFreelanceSort] = useState<'default' | 'salary'>('default');
  const [marketTab, setMarketTab] = useState<'Apparel' | 'Vehicle' | 'House'>('Apparel');
  const [jobEduFilter, setJobEduFilter] = useState<EducationLevel | 'All'>('All');
  const [notification, setNotification] = useState<string | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{
    title: string;
    message: React.ReactNode;
    onConfirm: () => void;
  } | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [currentQuizText, setCurrentQuizText] = useState<string>('');
  const prevPartTimeRef = useRef(life.currentPartTime);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const quizInputRef = useRef<HTMLTextAreaElement>(null);
  const [expandedCareerSection, setExpandedCareerSection] = useState<'main' | 'freelance' | 'none'>('none');
  const [expandedLibrarySection, setExpandedLibrarySection] = useState<'skills' | 'books' | 'none'>('skills');
  const [expandedStudySection, setExpandedStudySection] = useState<'current' | 'enroll' | 'none'>('current');
  const [expandedAssetsSection, setExpandedAssetsSection] = useState<'lifestyle' | 'market' | 'inventory' | 'none'>('lifestyle');

  // Auto-focus quiz input when question changes
  useEffect(() => {
    if (menuStep === 1 && quizInputRef.current) {
      quizInputRef.current.focus();
    }
  }, [currentQuizIndex, menuStep]);

  const isHighSchool = life.activeEducation?.level === 'Highschool' || life.education === 'Highschool';

  const QUIZ_QUESTIONS = [
    { q: "Bạn khao khát điều gì nhất ở kiếp sống này?", placeholder: "Ví dụ: Tự do tài chính, sự công nhận..." },
    { q: "Đâu là nỗi đau lớn nhất khiến bạn muốn thay đổi?", placeholder: "Ví dụ: Sự khinh miệt của kẻ khác, cái nghèo..." },
    { q: "Lời hứa với bản thân khi thành công là gì?", placeholder: "Ví dụ: Trả ơn cha mẹ, xây dựng đế chế..." }
  ];

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activeTab]);



  const nextMenuStep = () => {
    if (menuStep === 0 && !tempName.trim()) return;
    setMenuStep(prev => prev + 1);
  };

  const handleQuizAnswer = () => {
    if (!currentQuizText.trim()) return;
    const newAnswers = [...quizAnswers, currentQuizText.trim()];
    setQuizAnswers(newAnswers);
    setCurrentQuizText('');

    if (currentQuizIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
    } else {
      finishQuiz(newAnswers);
    }
  };

  const finishQuiz = (finalAnswers: string[]) => {
    const randomIQ = Math.floor(Math.random() * (100 - 75 + 1)) + 75;
    const randomEQ = Math.floor(Math.random() * (100 - 80 + 1)) + 80;

    setLife(prev => ({
      ...prev,
      playerName: tempName,
      iq: randomIQ,
      eq: randomEQ,
      motivations: finalAnswers,
      history: [
        `[Ngày 1] Chào mừng ${tempName}! Bạn vừa chính thức bước vào lớp 10.`,
        `Hoàn cảnh: Đang ở cùng bố mẹ, mỗi ngày được cho 20,000đ tiền tiêu vặt.`,
        `Động lực của bạn: ${finalAnswers.join(' | ')}`,
        `Mục tiêu: Tốt nghiệp THPT và tìm kiếm cơ hội đổi đời.`
      ].slice(-50)
    }));
    setGamePhase('playing');
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const togglePause = () => {
    setLife(prev => ({ ...prev, isPaused: !prev.isPaused }));
  };

  // --- LIFESTYLE & STATS BUFFS ---
  const foodBuff = life.lifestyle.foodLevel >= 5 ? 0.15 : life.lifestyle.foodLevel === 4 ? 0.10 : life.lifestyle.foodLevel === 3 ? 0.05 : 0;

  const eqStrikeBonus = Math.floor(Math.max(0, life.eq - 100) / 10);
  const singingBuff = life.skills.includes('singing_skill') ? 1 : 0;
  const hasEliteNetwork = life.skills.includes('elite_network');
  const eliteBuff = hasEliteNetwork ? 2 : 0;
  const systemsThinkingBonus = life.skills.includes('systems_thinking') ? 1 : 0;
  const maxInterviewStrikes = 2 + (life.lifestyle.rentLevel >= 3 ? 2 : life.lifestyle.rentLevel >= 2 ? 1 : 0) + eqStrikeBonus + singingBuff + eliteBuff + systemsThinkingBonus;

  const transportWaitReduction = life.lifestyle.transportLevel >= 4 ? 2 : life.lifestyle.transportLevel >= 3 ? 1 : 0;
  // -------------------------------

  const formatSemester = (days: number) => {
    if (days <= 0) return "Lớp 10 - Kỳ 1";
    // 180 days per semester
    const grade = Math.floor(Math.max(0, days - 1) / 360) + 10;
    const semester = Math.floor((Math.max(0, days - 1) % 360) / 180) + 1;

    if (grade > 12) return "Đã tốt nghiệp THPT";
    return `Lớp ${grade} - Kỳ ${semester}`;
  };

  const getStudySpeed = () => {
    const hasHouse = life.assets.some(a => a.type === 'House');
    let rentStudySpeed = 1.0;
    if (hasHouse) {
      rentStudySpeed = 1.6;
    } else {
      const r = life.lifestyle.rentLevel;
      if (r === 1) rentStudySpeed = 0.8;
      else if (r === 2) rentStudySpeed = 1.05;
      else if (r === 3) rentStudySpeed = 1.10;
      else if (r === 4) rentStudySpeed = 1.20;
      else if (r === 5) rentStudySpeed = 1.35;
      else if (r === 6) rentStudySpeed = 1.50;
    }

    const iqBuff = 1 + Math.max(0, (life.iq - 100) * 0.001);
    
    // Skill buffs: instead of reducing duration, we show them as speed increases for better UX visibility
    const readingBuff = life.skills.includes('reading_books') ? 1.15 : 1;
    const systemsBuff = life.skills.includes('systems_thinking') ? 1.05 : 1;
    
    return rentStudySpeed * iqBuff * readingBuff * systemsBuff;
  };

  const triggerMoneyChange = (amount: number, type: 'income' | 'expense') => {
    setLife(prev => ({
      ...prev,
      lastTransaction: { amount, time: prev.time, type }
    }));
  };

  useEffect(() => {
    prevPartTimeRef.current = life.currentPartTime;
  }, [life.currentPartTime]);

  const dailyStats = useMemo(() => {
    const jobGross = life.currentJob ? life.currentJob.salary : 0;
    const iqMultiplier = 1 + Math.max(0, (life.iq - 100) * 0.001);
    const jobGrossAdjusted = Math.floor(jobGross * iqMultiplier);

    const ptIncome = life.currentPartTime ? life.currentPartTime.salary : 0;
    const allowance = (life.time < 360 && !life.lifestyle.hasBeenKickedOut) ? 20000 : 0;

    let jobTax = 0;
    const monthlyJobIncome = jobGrossAdjusted * 30;
    if (monthlyJobIncome > 30000000) jobTax = Math.floor(jobGrossAdjusted * 0.2);
    else if (monthlyJobIncome > 10000000) jobTax = Math.floor(jobGrossAdjusted * 0.1);

    const hasEliteBuff = life.skills.includes('elite_network');
    const jobNet = hasEliteBuff ? Math.floor((jobGrossAdjusted - jobTax) * 1.15) : (jobGrossAdjusted - jobTax);

    const income = jobNet + ptIncome + allowance;

    const assetMaintenance = life.assets.reduce((acc, a) => acc + a.dailyMaintenanceCost, 0);
    const hasHouse = life.assets.some(a => a.type === 'House');

    const foodCost = FOOD_LEVELS[life.lifestyle.foodLevel].cost;
    const rentLevel = life.lifestyle.rentLevel;
    const rentCost = hasHouse ? 0 : RENT_LEVELS[rentLevel].cost;
    const transportCost = TRANSPORT_LEVELS[life.lifestyle.transportLevel].cost;
    const clothesCost = life.time < 360 ? 0 : DAILY_CONSUMPTION.clothes_maint;
    const livingAloneCost = life.lifestyle.hasBeenKickedOut ? 50000 : 0;

    const intensiveStudyCost = (life.activeEducation && life.activeEducation.isIntensive && !life.activeEducation.isPaused) ? 50000 : 0;

    const consumption = foodCost + clothesCost + rentCost + transportCost;
    const hasFinanceBuff = life.skills.includes('finance_mindset');
    const hasSystemsThinking = life.skills.includes('systems_thinking');
    const agingCost = life.time > 5400 ? 166666 : 0;
    const finalConsumption = hasFinanceBuff ? (consumption + livingAloneCost) * 0.9 : (consumption + livingAloneCost);
    const finalAssetMaintenance = hasSystemsThinking ? assetMaintenance * 0.85 : assetMaintenance;
    const expenses = finalAssetMaintenance + finalConsumption + intensiveStudyCost + agingCost;
    return {
      income, expenses, balance: income - expenses, consumption: expenses,
      jobGross, jobTax, jobNet, ptIncome, allowance,
      foodCost, rentCost, transportCost, clothesCost, livingAloneCost,
      intensiveStudyCost, assetMaintenance, agingCost, hasFinanceBuff
    };
  }, [life.currentJob, life.currentPartTime, life.assets, life.time, life.lifestyle, life.skills, life.activeEducation, life.iq]);

  const netWorth = useMemo(() => {
    const assetsValue = life.assets.reduce((acc, a) => acc + a.price, 0);
    return life.money + assetsValue;
  }, [life.assets, life.money]);



  const sortedJobs = useMemo(() => {
    let result = [...JOBS];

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

  // Game Loop - Real Time


  useEffect(() => {
    if (gamePhase !== 'playing' || life.isGameOver || life.isRetired || life.activeEvent || life.eventResult || life.isPaused) return;
    const interval = setInterval(() => {
      setLife(prev => {
        if (prev.isGameOver || prev.isRetired || prev.activeEvent || prev.eventResult || prev.isPaused) return prev;
        // Nếu đang trong kỳ thi, dừng thời gian
        if (prev.examState?.isExamining) return prev;

        const newTime = prev.time + 1;
        const currentAge = 15 + Math.floor(newTime / 360);
        
        if (currentAge >= 60) {
          return {
            ...prev,
            time: newTime,
            isRetired: true,
            history: [...prev.history, `[Ngày ${newTime}] Chúc mừng! Bạn đã chính thức về hưu ở tuổi 60. Hãy tận hưởng thành quả lao động của mình.`].slice(-50)
          };
        }

        // --- LOGIC KỲ THI ---
        let newExamState = prev.examState;
        const isHighSchool = prev.activeEducation?.level === 'Highschool';
        const isPrivate = prev.activeEducation?.type === 'Private';
        let updatedActiveEducation = prev.activeEducation;
        let intensiveStudyCost = 0;
        let iqGain = 0;
        let eqGain = 0;

        if (updatedActiveEducation && !updatedActiveEducation.isPaused && (!updatedActiveEducation.status || updatedActiveEducation.status === 'studying') && !prev.examState) {
          const hasHouse = prev.assets.some(a => a.type === 'House');
          let rentStudySpeed = 1.0;
          if (hasHouse) {
            rentStudySpeed = 1.6;
          } else {
            const r = prev.lifestyle.rentLevel;
            if (r === 1) rentStudySpeed = 0.8;
            else if (r === 2) rentStudySpeed = 1.05;
            else if (r === 3) rentStudySpeed = 1.10;
            else if (r === 4) rentStudySpeed = 1.20;
            else if (r === 5) rentStudySpeed = 1.35;
            else if (r === 6) rentStudySpeed = 1.50;
          }

          const baseSpeed = updatedActiveEducation.isIntensive ? 2 : 1;

          // IQ & Skill Study Buffs
          const finalStudySpeed = baseSpeed * getStudySpeed();

          intensiveStudyCost = updatedActiveEducation.isIntensive ? 50000 : 0;

          updatedActiveEducation = {
            ...updatedActiveEducation,
            totalDaysStudied: (updatedActiveEducation.totalDaysStudied || 0) + finalStudySpeed
          };

          // Trường dân lập: tăng nhẹ IQ/EQ thụ động mỗi 20 ngày
          const isPrivateActual = updatedActiveEducation.type === 'Private';
          if (isPrivateActual && newTime % 20 === 0) {
            iqGain = Math.random() < 0.5 ? 1 : 0;
            eqGain = Math.random() < 0.5 ? 1 : 0;
          }
        }

        const hsElapsed = updatedActiveEducation?.level === 'Highschool' ? (updatedActiveEducation.totalDaysStudied || 0) : 0;

        // Trigger thi vào cuối lớp 10 (120n), lớp 11 (240n) và lớp 12 (360n)
        const targetGrade = hsElapsed >= 360 ? 12 : hsElapsed >= 240 ? 11 : hsElapsed >= 120 ? 10 : 0;

        const canTriggerHSExam = isHighSchool && targetGrade > 0 && !prev.passedGrades.includes(targetGrade) && !prev.examState && updatedActiveEducation?.status !== 'failed_exam' && !updatedActiveEducation?.isPaused;

        if (canTriggerHSExam) {
          newExamState = {
            isExamining: false,
            currentExamQuestionIndex: 0,
            strikes: 0,
            semesterToRepeat: null,
            grade: targetGrade
          };
          // showNotification(`Bạn có kỳ thi cuối năm Lớp ${targetGrade}! Hãy vào tab Học tập để dự thi.`);
        }
        // ---------------------

        // Thu nhập
        const baseJobGross = prev.currentJob ? prev.currentJob.salary : 0;

        // IQ Income Buff
        const iqMultiplierLoop = 1 + Math.max(0, (prev.iq - 100) * 0.001);
        const jobGross = Math.floor(baseJobGross * iqMultiplierLoop);

        const ptIncome = prev.currentPartTime ? prev.currentPartTime.salary : 0;
        const allowance = (prev.time < 360 && !prev.lifestyle.hasBeenKickedOut) ? 20000 : 0;

        // Thuế TNCN lũy tiến:
        let jobTax = 0;
        const monthlyJobIncome = jobGross * 30; // Giả định tính thuế theo tháng để logic hơn
        if (monthlyJobIncome > 30000000) {
          jobTax = Math.floor(jobGross * 0.2); // Lương cao: 20%
        } else if (monthlyJobIncome > 10000000) {
          jobTax = Math.floor(jobGross * 0.1); // Lương trung bình: 10%
        }

        const hasEliteBuff = prev.skills.includes('elite_network');
        const jobNet = hasEliteBuff ? Math.floor((jobGross - jobTax) * 1.15) : (jobGross - jobTax);

        const dailyIncome = jobNet + ptIncome + allowance;

        // Chi phí
        const assetMaintenance = prev.assets.reduce((acc, a) => acc + a.dailyMaintenanceCost, 0);
        const hasHouse = prev.assets.some(a => a.type === 'House');

        let hasBeenKickedOut = prev.lifestyle.hasBeenKickedOut;
        let foodLevel = prev.lifestyle.foodLevel;
        let rentLevel = prev.lifestyle.rentLevel;
        let transportLevel = prev.lifestyle.transportLevel;

        if (!hasBeenKickedOut && newTime >= KICK_OUT_TIME) {
          hasBeenKickedOut = true;
          if (foodLevel < 2) foodLevel = 2; // Buộc phải ăn cơm bụi nếu chưa nâng cấp cao hơn
          if (rentLevel === 0 && !hasHouse) rentLevel = 1; // Buộc phải thuê trọ nếu không có nhà
          // showNotification("Bố mẹ đã 'tiễn' bạn ra khỏi nhà! Bạn phải tự thuê phòng và ăn ngoài.");
        }

        const foodCost = FOOD_LEVELS[foodLevel].cost;
        const rentCost = hasHouse ? 0 : RENT_LEVELS[rentLevel].cost;
        const transportCost = TRANSPORT_LEVELS[transportLevel].cost;
        const clothesCost = newTime < 360 ? 0 : DAILY_CONSUMPTION.clothes_maint;

        const consumption = foodCost + clothesCost + rentCost + transportCost;

        // Chi phí ẩn khi sống tự lập (ra ở riêng)
        const livingAloneCost = hasBeenKickedOut ? 50000 : 0;

        const hasFinanceBuff = prev.skills.includes('finance_mindset');
        const finalConsumption = hasFinanceBuff ? (consumption + livingAloneCost) * 0.9 : (consumption + livingAloneCost);

        const dailyExpenses = assetMaintenance + finalConsumption + intensiveStudyCost + (newTime > 5400 ? 166666 : 0);
        let newMoney = prev.money + dailyIncome - dailyExpenses;

        let isGameOver = prev.isGameOver;
        if (newMoney <= -5000000) {
          isGameOver = true;
          showNotification("BẠN ĐÃ PHÁ SẢN! Trò chơi kết thúc do nợ vượt quá 5,000,000 VND.");
        }

        let newState = {
          ...prev,
          time: newTime,
          money: newMoney,
          isGameOver,
          iq: prev.iq + iqGain,
          eq: prev.eq + eqGain,
          examState: newExamState,
          activeEducation: updatedActiveEducation,
          lifestyle: {
            ...prev.lifestyle,
            hasBeenKickedOut,
            foodLevel,
            rentLevel,
            transportLevel
          },
          lastIncomeSurplus: dailyIncome > 0 ? (dailyIncome - dailyExpenses) : 0,
          // Clear last transaction if time passed
          lastTransaction: (prev.lastTransaction && newTime > prev.lastTransaction.time + 1) ? null : prev.lastTransaction
        };

        // 1. Refresh available jobs dynamically based on Food Level
        // Base: 90 days. Each food level adds 15 days (better focus/stamina)
        const freelancerInterval = 90 + (prev.lifestyle.foodLevel * 15);
        if (newTime % freelancerInterval === 0) {
          const hasBicycle = prev.assets.some(a => a.type === 'Vehicle_Bicycle');
          newState.availablePartTimeJobs = generateRandomJobs(prev.lifestyle.transportLevel, prev.assets, prev.skills);
        }

        // 1.2 Refresh Library every 180 days (6 months)
        if (newTime % 180 === 0) {
          newState.availableBooks = generateLibraryBooks(prev.readBookNames);
          // showNotification("Thư viện đã nhập thêm đầu sách mới!");
        }

        // 1.1 Random Events logic (mỗi 50 ngày có 30% xảy ra)
        if (newTime % 50 === 0 && Math.random() < 0.3) {
          const possibleEvents = RANDOM_EVENTS.filter(e => {
            const meetsJobReq = !e.requiresJob || prev.currentJob;
            // Mọi sự kiện đều chỉ xuất hiện 1 lần duy nhất trong đời
            const notTriggeredBefore = !prev.oneTimeEventsTriggered.includes(e.id);
            return meetsJobReq && notTriggeredBefore;
          });

          if (possibleEvents.length > 0) {
            // Tăng tỷ lệ xuất hiện cho các sự kiện Easter Egg (gấp 15 lần)
            const specialIds = ['event_lake_encounter', 'event_acceptance_mirror', 'event_kind_neighbor', 'event_broken_bike_help'];
            const weightedPool: RandomEvent[] = [];
            
            possibleEvents.forEach(e => {
              const weight = specialIds.includes(e.id) ? 15 : 1;
              for (let i = 0; i < weight; i++) {
                weightedPool.push(e);
              }
            });

            const event = weightedPool[Math.floor(Math.random() * weightedPool.length)];
            
            // New logic: Trigger Modal
            newState.activeEvent = event;
            
            // Lưu lại ID để không lặp lại nữa
            newState.oneTimeEventsTriggered = [...prev.oneTimeEventsTriggered, event.id];
          }
        }

        // 2. Check current part time expiration
        if (prev.currentPartTime) {
          const ptElapsed = newTime - (prev.currentPartTime.startTime || 0);
          if (ptElapsed >= prev.currentPartTime.duration) {
            newState.currentPartTime = null;
            newState.history = [...prev.history, `[Ngày ${newTime}] Công việc "${prev.currentPartTime.name}" đã kết thúc/hết hợp đồng.`].slice(-50);
          }
        }

        // Auto Freelance Logic
        if (newState.autoFreelance && newState.skills.includes('time_management') && !newState.currentPartTime && newState.availablePartTimeJobs.length > 0) {
          const hasTransport = newState.lifestyle.transportLevel > 0 || newState.assets.some(a => a.type.startsWith('Vehicle_'));
          if (hasTransport) {
            const qualifiedJobs = newState.availablePartTimeJobs.filter(job => {
              const hasSkill = !job.requiredSkill || newState.skills.includes(job.requiredSkill);
              const hasAssets = !job.requiredAssetTypes || job.requiredAssetTypes.every(type => newState.assets.some(a => a.type === type));
              return hasSkill && hasAssets;
            });

            if (qualifiedJobs.length > 0) {
              const bestJob = qualifiedJobs.sort((a, b) => b.salary - a.salary)[0];
              newState.currentPartTime = { ...bestJob, startTime: newTime };
              newState.availablePartTimeJobs = newState.availablePartTimeJobs.filter(j => j.id !== bestJob.id);
              newState.history = [...newState.history, `[Ngày ${newTime}] Tự động nhận việc: ${bestJob.name}.`].slice(-50);
            }
          }
        }

        // 3. Kiểm tra hoàn thành giáo dục
        if (newState.activeEducation && (!newState.activeEducation.status || newState.activeEducation.status === 'studying')) {
          const elapsed = newState.activeEducation.totalDaysStudied || 0;
          const daysPaidFor = newState.activeEducation.daysPaidFor || 0;
          
          // Kiểm tra hạn đóng học phí (mỗi 90 ngày)
          const totalCost = EDUCATION_TYPES[newState.activeEducation.level][newState.activeEducation.type].cost;
          if (totalCost > 0 && elapsed >= daysPaidFor && elapsed < newState.activeEducation.duration) {
            newState.activeEducation = { ...newState.activeEducation, status: 'awaiting_tuition' };
            newState.history = [...prev.history, `[Ngày ${newTime}] Đã đến hạn đóng học phí kỳ tiếp theo cho chương trình ${EDUCATION_LABELS[newState.activeEducation.level]}.`].slice(-50);
            showNotification("Đến hạn đóng học phí! Hãy vào tab Học tập để thanh toán.");
          } else if (totalCost === 0 && elapsed >= daysPaidFor) {
            // Tự động gia hạn cho các chương trình miễn phí
            newState.activeEducation = { ...newState.activeEducation, daysPaidFor: daysPaidFor + 90 };
          } else if (elapsed >= newState.activeEducation.duration) {
            newState.activeEducation = { ...newState.activeEducation, status: 'ready_for_exam' };
            newState.history = [...prev.history, `[Ngày ${newTime}] Bạn đã hoàn thành chương trình học ${EDUCATION_LABELS[newState.activeEducation.level]}. Hãy tham gia kỳ thi tốt nghiệp!`].slice(-50);
          }
        }

        // 4. Kiểm tra hoàn thành học kỹ năng
        if (prev.activeLearning && (!prev.activeLearning.status || prev.activeLearning.status === 'studying')) {
          const currentProgress = prev.activeLearning.progress || 0;
          const newProgress = currentProgress + getStudySpeed();

          newState.activeLearning = {
            ...prev.activeLearning,
            progress: newProgress
          };

          if (newProgress >= prev.activeLearning.duration) {
            newState.activeLearning = { ...newState.activeLearning, status: 'ready_for_exam' };
            newState.history = [...prev.history, `[Ngày ${newTime}] Đã hoàn thành khóa học kỹ năng. Hãy thực hiện bài kiểm tra cuối khóa!`].slice(-50);
            // showNotification("Bạn đã hoàn thành khóa học kỹ năng!");
          }
        }

        // 5. Kiểm tra đơn ứng tuyển việc làm
        if (prev.pendingJobApplication) {
          const app = prev.pendingJobApplication;
          const job = JOBS.find(j => j.id === app.jobId);

          if (job) {
            // Pending -> Interview Ready
            if (app.status === 'pending' && newTime >= app.applyTime + app.waitDuration) {
              newState.pendingJobApplication = { ...app, status: 'interview_ready' };
              // showNotification(`Hồ sơ tại ${job.name} đã được duyệt! Hãy tham gia phỏng vấn.`);
            }

            // Accepted -> Working
            if (app.status === 'accepted' && newTime >= (app.scheduledStartTime || 0)) {
              newState.currentJob = job;
              // Không xóa activeEducation nữa, vì đã bắt buộc bảo lưu trước khi xin việc

              // Đi làm = Tự lập: buộc ra ở riêng (nếu đang ở mức gia đình thì chuyển sang mức sinh tồn)
              newState.lifestyle = {
                ...newState.lifestyle,
                hasBeenKickedOut: true,
                foodLevel: newState.lifestyle.foodLevel === 0 ? 1 : newState.lifestyle.foodLevel,
                rentLevel: (!hasHouse && newState.lifestyle.rentLevel === 0) ? 2 : newState.lifestyle.rentLevel,
                // Transport không ép buộc
              };

              newState.history = [...prev.history, `[Ngày ${newTime}] Chính thức bắt đầu công việc: ${job.name}. Bạn đã chuyển ra ở riêng và tự lo sinh hoạt.`].slice(-50);
              // showNotification(`Ngày đầu tiên đi làm tại ${job.name}! Bạn đã chuyển ra ở riêng.`);
              newState.pendingJobApplication = null;
            }
          }
        }

        // 6. Job Experience & Skill Mastery
        if (prev.currentJob || prev.currentPartTime) {
          const currentJobObj = prev.currentJob || prev.currentPartTime;
          if (currentJobObj) {
            const currentJobKey = prev.currentJob ? currentJobObj.id : currentJobObj.name;
            const currentExp = (prev.jobExperience[currentJobKey] || 0) + 1;
            newState.jobExperience = {
              ...prev.jobExperience,
              [currentJobKey]: currentExp
            };

            // Check for skill reward
            if (currentJobObj.rewardSkill && currentExp === currentJobObj.daysToReward && !prev.skills.includes(currentJobObj.rewardSkill)) {
              const rewardedSkillObj = SKILLS.find(s => s.id === currentJobObj.rewardSkill);
              if (rewardedSkillObj) {
                newState.skills = [...prev.skills, currentJobObj.rewardSkill];
                newState.history = [...prev.history, `[Ngày ${newTime}] Chúc mừng! Bạn đã nắm vững công việc "${currentJobObj.name}" và học được kỹ năng: ${rewardedSkillObj.name}!`].slice(-50);
                // showNotification(`Bạn đã đạt được kỹ năng mới: ${rewardedSkillObj.name}!`);
              }
            }
          }
        }

        return newState;
      });
    }, TICK_INTERVAL);

    return () => clearInterval(interval);
  }, [gamePhase, life.isGameOver, life.isRetired, life.activeEvent, life.eventResult, life.isPaused]);

  const bribeExam = () => {
    if (life.money < 150000) {
      // showNotification("Không đủ tiền để hối lộ!");
      return;
    }

    const questions = getCurrentQuestions(life.examState?.grade);
    const question = questions[life.examState!.currentExamQuestionIndex];
    const correctOption = question.options[question.correct];

    triggerMoneyChange(150000, 'expense');
    setLife(prev => ({
      ...prev,
      money: prev.money - 150000,
      transactions: [
        ...prev.transactions,
        { time: prev.time, amount: -150000, description: 'Hối lộ bạn bè (Mách đáp án)', type: 'expense' }
      ].slice(-30)
    }));

    showNotification(`Bạn bè mách: Đáp án đúng là "${correctOption}"`);
  };

  const getCurrentQuestions = (grade?: number) => {
    if (grade === 10) return EXAM_QUESTIONS_G10;
    if (grade === 11) return EXAM_QUESTIONS_G11;
    if (grade === 12) return EXAM_QUESTIONS_G12;
    return EXAM_QUESTIONS;
  };

  const submitExamAnswer = (answerIdx: number) => {
    const questions = getCurrentQuestions(life.examState?.grade);
    const question = questions[life.examState!.currentExamQuestionIndex];
    const isCorrect = answerIdx === question.correct;

    if (isCorrect) {
      if (life.examState!.currentExamQuestionIndex >= 2) {
        // Đã hoàn thành 3 câu hỏi -> Qua môn
        const currentGrade = life.examState!.grade || 10;
        setLife(prev => {
          let newState = {
            ...prev,
            examState: null,
            passedGrades: [...prev.passedGrades, currentGrade],
            history: [...prev.history, `[Ngày ${prev.time}] Chúc mừng! Bạn đã vượt qua kỳ thi Lớp ${currentGrade}.`].slice(-50)
          };

          if (currentGrade === 12) {
            newState.education = 'Highschool';
            newState.activeEducation = null;
            if (!newState.lifestyle.hasBeenKickedOut) {
              newState.lifestyle.foodLevel = 0;
            }
            newState.history = [...newState.history, `[Ngày ${prev.time}] Chúc mừng! Bạn đã Tốt nghiệp THPT.`].slice(-50);
            // showNotification("Tuyệt vời! Bạn đã Tốt nghiệp THPT!");
          } else {
            // showNotification(`Chúc mừng! Bạn đã vượt qua kỳ thi Lớp ${currentGrade}!`);
          }

          return newState;
        });
      } else {
        setLife(prev => ({
          ...prev,
          examState: prev.examState ? {
            ...prev.examState,
            currentExamQuestionIndex: prev.examState.currentExamQuestionIndex + 1
          } : null
        }));
      }
    } else {
      const newStrikes = life.examState!.strikes + 1;
      if (newStrikes >= 3) {
        // Trượt
        setLife(prev => {
          if (!prev.activeEducation) return prev;

          return {
            ...prev,
            examState: null,
            activeEducation: {
              ...prev.activeEducation,
              status: 'failed_exam'
            },
            history: [...prev.history, `[Ngày ${prev.time}] Bạn đã TRƯỢT kỳ thi! Cần nộp ${RETAKE_FEE.toLocaleString()}đ để thi lại.`].slice(-50)
          };
        });
        // showNotification("Bạn đã TRƯỢT kỳ thi! Cần nộp tiền thi lại.");
      } else {
        setLife(prev => ({
          ...prev,
          examState: prev.examState ? {
            ...prev.examState,
            strikes: newStrikes
          } : null
        }));
        // showNotification("Sai rồi! Cẩn thận nhé.");
      }
    }
  };

  const startEducation = (level: EducationLevel, type: 'Public' | 'Private', majorId?: string) => {
    const totalCost = EDUCATION_TYPES[level][type].cost;
    const duration = EDUCATION_TYPES[level][type].duration;
    
    // Tính toán học phí kỳ đầu (mỗi quý 90 ngày)
    const totalTerms = Math.ceil(duration / 90);
    const termCost = totalTerms > 0 ? Math.floor(totalCost / totalTerms) : 0;

    if (life.money < termCost) {
      showNotification(`Bạn không đủ tiền để nộp học phí kỳ đầu (${termCost.toLocaleString()}đ)!`);
      return;
    }

    if (life.activeEducation) {
      showNotification("Bạn đang theo học một chương trình khác!");
      return;
    }

    // Strict Academic Progression
    const eduRanks: Record<EducationLevel, number> = { 'JuniorHigh': 0, 'Highschool': 1, 'Vocational': 2, 'University': 3, 'PHD': 4 };
    const currentEduRank = eduRanks[life.education];

    // Check prerequisites
    if (level === 'Highschool' && currentEduRank < 0) {
      showNotification("Cần tốt nghiệp Cấp 2 (THCS) trước!");
      return;
    }
    if ((level === 'University' || level === 'Vocational') && currentEduRank < 1) {
      showNotification("Cần tốt nghiệp Cấp 3 (THPT) trước!");
      return;
    }
    if (level === 'PHD' && currentEduRank < 3) {
      showNotification("Cần tốt nghiệp Đại học trước!");
      return;
    }

    triggerMoneyChange(termCost, 'expense');
    setLife(prev => ({
      ...prev,
      money: prev.money - termCost,
      activeEducation: {
        level,
        type,
        majorId,
        startTime: prev.time,
        duration,
        totalDaysStudied: 0,
        status: 'studying',
        isIntensive: false,
        isPaused: false,
        daysPaidFor: termCost > 0 ? 90 : duration
      },
      history: [...prev.history, `[Ngày ${prev.time}] Đã nhập học ${EDUCATION_LABELS[level]} (${type === 'Public' ? 'Công lập' : 'Dân lập'}). Đã đóng học phí kỳ 1: ${termCost.toLocaleString()} VND.`].slice(-50)
    }));
    showNotification(`Đã nhập học ${EDUCATION_LABELS[level]}!`);
  };

  const payTuition = () => {
    if (!life.activeEducation || life.activeEducation.status !== 'awaiting_tuition') return;
    
    const level = life.activeEducation.level;
    const type = life.activeEducation.type;
    const totalCost = EDUCATION_TYPES[level][type].cost;
    const duration = life.activeEducation.duration;
    
    const totalTerms = Math.ceil(duration / 90);
    const termCost = totalTerms > 0 ? Math.floor(totalCost / totalTerms) : 0;
    
    if (life.money < termCost) {
      showNotification(`Số dư không đủ để đóng học phí kỳ tiếp theo (${termCost.toLocaleString()}đ)!`);
      return;
    }
    
    triggerMoneyChange(termCost, 'expense');
    setLife(prev => ({
      ...prev,
      money: prev.money - termCost,
      activeEducation: {
        ...prev.activeEducation!,
        status: 'studying',
        daysPaidFor: (prev.activeEducation!.daysPaidFor || 0) + 90
      },
      history: [...prev.history, `[Ngày ${prev.time}] Đã đóng học phí kỳ tiếp theo cho chương trình ${EDUCATION_LABELS[level]}: ${termCost.toLocaleString()}đ.`].slice(-50)
    }));
    showNotification("Đóng học phí thành công! Bạn có thể tiếp tục học tập.");
  };

  const toggleEducationPause = () => {
    if (life.currentJob && life.activeEducation?.isPaused) {
      // showNotification("Bạn đang đi làm toàn thời gian. Vui lòng nghỉ việc trước khi đi học lại!");
      return;
    }
    setLife(prev => {
      if (!prev.activeEducation) return prev;
      const isPaused = !prev.activeEducation.isPaused;
      return {
        ...prev,
        activeEducation: {
          ...prev.activeEducation,
          isPaused
        },
        history: [...prev.history, `[Ngày ${prev.time}] ${isPaused ? 'Tạm dừng' : 'Tiếp tục'} chương trình học ${EDUCATION_LABELS[prev.activeEducation.level]}.`].slice(-50)
      };
    });
  };

  const toggleIntensiveStudy = () => {
    setLife(prev => {
      if (!prev.activeEducation) return prev;
      const newValue = !prev.activeEducation.isIntensive;
      return {
        ...prev,
        activeEducation: {
          ...prev.activeEducation,
          isIntensive: newValue
        },
        history: [...prev.history, `[Ngày ${prev.time}] Bạn đã ${newValue ? 'bật' : 'tắt'} chế độ học tăng cường (x2 tốc độ, phí 50k/ngày).`].slice(-50)
      };
    });
  };

  const acceptPartTimeJob = (job: PartTimeJob) => {
    if (life.currentPartTime) {
      showNotification("Bạn đang có một công việc Freelance chưa hoàn thành!");
      return;
    }
    // Check required skill
    if (job.requiredSkill && !life.skills.includes(job.requiredSkill)) return;

    // Global requirement: must have any transport
    const hasTransport = life.lifestyle.transportLevel > 0 || life.assets.some(a => a.type.startsWith('Vehicle_'));
    if (!hasTransport) {
      showNotification("Bạn cần phương tiện đi làm! Hãy mua xe trong tab 'Tài sản' hoặc chọn 'Xe buýt' trong mục 'Lối sống'.");
      return;
    }

    // Check required assets
    if (job.requiredAssetTypes) {
      for (const type of job.requiredAssetTypes) {
        if (!life.assets.some(a => a.type === type)) {
          const typeLabel = getAssetTypeLabel(type);
          showNotification(`Cần sở hữu ít nhất một loại ${typeLabel} phù hợp!`);
          return;
        }
      }
    }

    setLife(prev => ({
      ...prev,
      currentPartTime: { ...job, startTime: prev.time },
      availablePartTimeJobs: prev.availablePartTimeJobs.filter(j => j.id !== job.id),
      history: [...prev.history, `[Ngày ${prev.time}] Nhận việc làm thêm: ${job.name}. Hợp đồng trong ${job.duration} ngày.`].slice(-50)
    }));
  };

  const quitPartTimeJob = () => {
    setLife(prev => ({
      ...prev,
      currentPartTime: null,
      history: [...prev.history, `[Ngày ${prev.time}] Đã nghỉ việc Freelancer.`].slice(-50)
    }));
  };

  const refreshBrokerJobs = () => {
    if (life.money < BROKER_FEE) {
      showNotification('Số dư không đủ để thuê môi giới!');
      return;
    }
    setLife(prev => ({
      ...prev,
      money: prev.money - BROKER_FEE,
      availablePartTimeJobs: generateRandomJobs(prev.lifestyle.transportLevel, prev.assets, prev.skills),
      history: [...prev.history, `[Ngày ${prev.time}] Đã thuê môi giới tìm việc mới (-${BROKER_FEE.toLocaleString()} VND).`].slice(-50)
    }));
  };

  const applyJob = (job: Career) => {
    // Check if already applied or working
    if (life.currentJob?.id === job.id) {
      showNotification("Bạn đã đang làm công việc này rồi!");
      return;
    }

    if (life.pendingJobApplication) {
      showNotification("Bạn đang có một đơn ứng tuyển chưa hoàn tất!");
      return;
    }

    // Check cooldown
    const lastRejection = life.jobRejections[job.id];
    if (lastRejection && life.time < lastRejection + 30) {
      showNotification(`Bạn vừa bị từ chối tại đây. Hãy chờ thêm ${lastRejection + 30 - life.time} ngày để nộp lại.`);
      return;
    }

    // Check transport
    const hasTransport = life.lifestyle.transportLevel > 0 || life.assets.some(a => a.type.startsWith('Vehicle_'));
    if (!hasTransport) {
      showNotification("Bạn cần phương tiện đi làm! Hãy mua xe trong tab 'Tài sản' hoặc chọn 'Xe buýt' trong mục 'Lối sống'.");
      return;
    }

    // Check Assets
    if (job.requiredAssetTypes) {
      for (const type of job.requiredAssetTypes) {
        if (!life.assets.some(a => a.type === type)) {
          showNotification(`Bạn thiếu công cụ/trang phục yêu cầu: ${getAssetTypeLabel(type)}`);
          return;
        }
      }
    }

    // Check Skill
    if (job.requiredSkill && !life.skills.includes(job.requiredSkill)) {
      showNotification(`Bạn thiếu kỹ năng yêu cầu: ${SKILLS.find(s => s.id === job.requiredSkill)?.name}`);
      return;
    }

    const fee = job.applicationFee || 0;
    if (life.money < fee) {
      showNotification(`Không đủ tiền nộp lệ phí ứng tuyển (${fee.toLocaleString()}đ)!`);
      return;
    }

    // Kiểm tra cấp độ giáo dục
    const eduRanks: Record<EducationLevel, number> = { 'JuniorHigh': 0, 'Highschool': 1, 'Vocational': 2, 'University': 3, 'PHD': 4 };
    if (eduRanks[life.education] < eduRanks[job.requiredEducation]) {
      showNotification("Bằng cấp của bạn không đáp ứng yêu cầu của vị trí này!");
      return;
    }

    // Confirmation
    if (life.activeEducation && !life.activeEducation.isPaused) {
      showNotification("Bạn đang đi học. Vui lòng Tạm dừng / Bảo lưu chương trình học trước khi ứng tuyển!");
      return;
    }

    const hasEdu = !!life.activeEducation;
    const content = (
      <div className="space-y-4">
        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-3">
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-400">Vị trí:</span>
            <span className="text-white font-bold">{job.name}</span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-400">Lệ phí hồ sơ:</span>
            <span className="text-primary-400 font-black">{fee.toLocaleString()}đ</span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-400">Yêu cầu bằng cấp:</span>
            <span className="text-white font-bold">
              {job.requiredEducation === 'JuniorHigh' ? 'Cấp 2' :
                job.requiredEducation === 'Highschool' ? 'Cấp 3' :
                  job.requiredEducation === 'Vocational' ? 'Trung cấp' :
                    job.requiredEducation === 'University' ? 'Đại học' : 'Tiến sĩ'}
            </span>
          </div>
          {job.requiredSkill && (
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-400">Kỹ năng yêu cầu:</span>
              <span className="text-blue-400 font-bold">{SKILLS.find(s => s.id === job.requiredSkill)?.name}</span>
            </div>
          )}
        </div>
        {hasEdu && (
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-start gap-3">
            <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
            <p className="text-[10px] text-amber-200/80 font-medium leading-relaxed">
              LƯU Ý: Bạn đã bảo lưu chương trình học để ứng tuyển công việc này.
            </p>
          </div>
        )}
      </div>
    );

    setConfirmDialog({
      title: "Xác nhận ứng tuyển",
      message: content,
      onConfirm: () => {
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
        setConfirmDialog(null);
      }
    });
  };

  const startInterview = () => {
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
    if (!life.interviewState) return;
    const questions = INTERVIEW_QUESTIONS[life.interviewState.jobId] || INTERVIEW_QUESTIONS.default;
    const question = questions[life.interviewState.currentQuestionIndex];
    const isCorrect = answerIdx === question.correct;

    if (isCorrect) {
      if (life.interviewState.currentQuestionIndex >= questions.length - 1) {
        // Passed interview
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
        // Failed
        const jobId = life.interviewState.jobId;
        setLife(prev => ({
          ...prev,
          interviewState: null,
          jobRejections: { ...prev.jobRejections, [jobId]: prev.time },
          pendingJobApplication: {
            ...prev.pendingJobApplication!,
            status: 'rejected'
          },
          history: [...prev.history, `[Ngày ${prev.time}] Phỏng vấn thất bại tại ${JOBS.find(j => j.id === jobId)?.name}.`].slice(-50)
        }));
        showNotification("Bạn đã trượt buổi phỏng vấn.");
      } else {
        setLife(prev => ({
          ...prev,
          interviewState: prev.interviewState ? {
            ...prev.interviewState,
            strikes: newStrikes
          } : null
        }));
        showNotification("Câu trả lời chưa thuyết phục...");
      }
    }
  };

  const handleEventOption = (option: EventOption) => {
    if (!life.activeEvent) return;
    const event = life.activeEvent;

    const moneyImpact = option.impact || 0;
    const iqGain = option.iqImpact || 0;
    const eqGain = option.eqImpact || 0;

    setLife(prev => ({
      ...prev,
      money: prev.money + moneyImpact,
      iq: prev.iq + iqGain,
      eq: prev.eq + eqGain,
      transactions: moneyImpact !== 0 ? [
        ...prev.transactions,
        { time: prev.time, amount: moneyImpact, description: `Sự kiện: ${event.name}`, type: moneyImpact >= 0 ? 'income' : 'expense' }
      ].slice(-30) : prev.transactions,
      history: [...prev.history, `[SỰ KIỆN] ${event.name}: Bạn đã chọn "${option.text}".`].slice(-50),
      activeEvent: null,
      eventResult: { message: option.resultMessage || "Mọi chuyện đã xong.", event }
    }));

    if (moneyImpact !== 0) {
      triggerMoneyChange(Math.abs(moneyImpact), moneyImpact >= 0 ? 'income' : 'expense');
    }
  };

  const closeEventResult = () => {
    setLife(prev => ({ ...prev, eventResult: null }));
  };

  const dismissJobApplication = () => {
    setLife(prev => ({
      ...prev,
      pendingJobApplication: null
    }));
  };

  const startLearningSkill = (skill: Skill) => {
    if (life.activeLearning || life.skills.includes(skill.id)) return;

    // Check prerequisite
    if (skill.prerequisiteSkillId && !life.skills.includes(skill.prerequisiteSkillId)) {
      const prereq = SKILLS.find(s => s.id === skill.prerequisiteSkillId);
      showNotification(`Bạn cần hoàn thành ${prereq?.name || 'kỹ năng tiền đề'} trước!`);
      return;
    }

    if (life.money < skill.cost) {
      showNotification('Số dư không đủ để học kỹ năng này!');
      return;
    }

    const actualDuration = skill.duration;

    triggerMoneyChange(skill.cost, 'expense');
    setLife(prev => ({
      ...prev,
      money: prev.money - skill.cost,
      activeLearning: {
        skillId: skill.id,
        startTime: prev.time,
        duration: actualDuration,
        progress: 0
      },
      history: [...prev.history, `[Ngày ${prev.time}] Bắt đầu học kỹ năng: ${skill.name}. Dự kiến mất ${actualDuration} ngày.`].slice(-50)
    }));
  };

  const setLifestyleLevel = (type: 'food' | 'transport' | 'rent', level: number) => {
    setLife(prev => {
      const field = type === 'food' ? 'foodLevel' : type === 'transport' ? 'transportLevel' : 'rentLevel';
      return {
        ...prev,
        lifestyle: {
          ...prev.lifestyle,
          [field]: level
        },
        history: [...prev.history, `[Ngày ${prev.time}] Đã điều chỉnh mức sống ${type === 'food' ? 'Ăn uống' : type === 'transport' ? 'Di chuyển' : 'Nhà ở'} lên mức mới.`].slice(-50)
      };
    });
  };

  const buyAsset = (asset: LifeAsset) => {
    if (life.money < asset.price) {
      showNotification('Số dư không đủ để mua tài sản này!');
      return;
    }
    triggerMoneyChange(asset.price, 'expense');
    setLife(prev => ({
      ...prev,
      money: prev.money - asset.price,
      assets: [...prev.assets, asset],
      transactions: [
        ...prev.transactions,
        { time: prev.time, amount: -asset.price, description: `Mua ${asset.name}`, type: 'expense' }
      ].slice(-30),
      history: [...prev.history, `[Ngày ${prev.time}] Đã mua ${asset.name}.`].slice(-50)
    }));
  };

  const sellAsset = (assetId: string) => {
    const assetIdx = parseInt(assetId);
    const asset = life.assets[assetIdx];
    if (!asset) return;

    const refund = Math.floor(asset.price * 0.7);

    setLife(prev => {
      const newState = { ...prev };
      newState.money += refund;

      // Xử lý tự động hạ mức sống nếu bán tài sản cốt lõi
      if (asset.type === 'House') {
        newState.lifestyle.rentLevel = newState.lifestyle.hasBeenKickedOut ? 2 : 0;
      }
      if (asset.type.startsWith('Vehicle_')) {
        const remainingVehicles = prev.assets.filter((a, i) => i !== assetIdx && a.type.startsWith('Vehicle_'));
        if (remainingVehicles.length === 0) {
          newState.lifestyle.transportLevel = 0;
        }
      }

      newState.assets = prev.assets.filter((_, idx) => idx !== assetIdx);
      
      newState.transactions = [
        ...prev.transactions,
        { time: prev.time, amount: refund, description: `Bán ${asset.name} (70%)`, type: 'income' }
      ].slice(-30);
      
      newState.history = [...prev.history, `[Ngày ${prev.time}] Đã thanh lý ${asset.name} và thu về ${refund.toLocaleString()}đ.`].slice(-50);

      return newState;
    });

    triggerMoneyChange(refund, 'income');
    showNotification(`Đã bán ${asset.name} và nhận ${refund.toLocaleString()}đ`);
  };

  const readBook = (assetId: string) => {
    const assetIdx = parseInt(assetId);
    const asset = life.assets[assetIdx];
    if (!asset) return;

    let iqGain = asset.type === 'Book_IQ' ? (asset.impact || 2) : 0;
    let eqGain = asset.type === 'Book_EQ' ? (asset.impact || 2) : 0;
    let skillRewardId = asset.rewardSkillId;

    setLife(prev => {
      const newState = { ...prev };
      newState.iq += iqGain;
      newState.eq += eqGain;

      let historyMsg = `[Ngày ${prev.time}] Đã đọc xong cuốn "${asset.name}".`;
      if (iqGain > 0) historyMsg += ` IQ +${iqGain}`;
      if (eqGain > 0) historyMsg += ` EQ +${eqGain}`;

      if (skillRewardId && !prev.skills.includes(skillRewardId)) {
        newState.skills = [...prev.skills, skillRewardId];
        const skillName = SKILLS.find(s => s.id === skillRewardId)?.name || skillRewardId;
        historyMsg += ` Nhận kỹ năng mới: ${skillName}!`;
        showNotification(`Bạn đã học được: ${skillName}!`);
      }

      // Special triggered events from books
      if (asset.triggerEventId && BOOK_EVENTS[asset.triggerEventId]) {
        const event = BOOK_EVENTS[asset.triggerEventId];
        newState.activeEvent = event;
      }

      // Consuming the book
      newState.assets = prev.assets.filter((_, idx) => idx !== assetIdx);
      newState.readBookNames = [...prev.readBookNames, asset.name];
      newState.history = [...prev.history, historyMsg].slice(-50);

      return newState;
    });

    if (iqGain > 0 || eqGain > 0) {
      showNotification(`Đã đọc xong! ${iqGain > 0 ? `+${iqGain} IQ` : `+${eqGain} EQ`}`);
    }
  };

  const calculateExamSuccessChance = (level?: EducationLevel, isSkill = false) => {
    const currentFoodBuff = life.lifestyle.foodLevel >= 5 ? 0.15 : life.lifestyle.foodLevel === 4 ? 0.10 : life.lifestyle.foodLevel === 3 ? 0.05 : 0;
    const hasHouse = life.assets.some(a => a.type === 'House');
    let rentBuff = 0;
    if (!hasHouse) {
      if (life.lifestyle.rentLevel === 1) rentBuff = -0.10;
      else if (life.lifestyle.rentLevel === 2) rentBuff = 0.02;
      else if (life.lifestyle.rentLevel === 3) rentBuff = 0.05;
      else if (life.lifestyle.rentLevel === 4) rentBuff = 0.10;
      else if (life.lifestyle.rentLevel === 5) rentBuff = 0.15;
      else if (life.lifestyle.rentLevel === 6) rentBuff = 0.25;
    } else {
      rentBuff = 0.30;
    }
    const readingBuff = life.skills.includes('reading_books') ? 0.05 : 0;
    const privateEduBuff = (life.activeEducation?.type === 'Private' && !isSkill) ? 0.15 : 0;

    if (isSkill) {
      const eqBonus = (life.eq - 100) * 0.002;
      return Math.min(0.98, Math.max(0.01, 0.8 + currentFoodBuff + rentBuff + readingBuff + eqBonus));
    } else if (level) {
      const eduRanks: Record<EducationLevel, number> = { 'JuniorHigh': 0, 'Highschool': 1, 'Vocational': 2, 'University': 3, 'PHD': 4 };
      const difficulty = eduRanks[level] * 0.05;
      const iqBonus = (life.iq - 100) * 0.002;
      return Math.min(0.98, Math.max(0.01, 0.85 - difficulty + currentFoodBuff + rentBuff + readingBuff + privateEduBuff + iqBonus));
    }
    return 0;
  };

  const takeEducationExam = () => {
    if (!life.activeEducation || life.activeEducation.status !== 'ready_for_exam') return;

    // Success chance depends on IQ/EQ and buffs
    const successChance = calculateExamSuccessChance(life.activeEducation.level);

    const success = Math.random() < successChance;
    if (success) {
      setLife(prev => {
        const newState = { ...prev };
        newState.education = prev.activeEducation!.level;
        newState.activeEducation = null;

        if (prev.activeEducation!.level === 'Highschool' && !newState.lifestyle.hasBeenKickedOut) {
          newState.lifestyle.foodLevel = 0;
        }

        let bonusMsg = '';
        if (prev.activeEducation!.type === 'Private') {
          newState.iq += 5;
          newState.eq += 5;
          bonusMsg = ' (Thưởng hệ Dân lập: +5 IQ, +5 EQ)';
          if (['University', 'PHD'].includes(prev.activeEducation!.level)) {
            if (!newState.skills.includes('elite_network')) {
              newState.skills = [...newState.skills, 'elite_network'];
              bonusMsg += ' + Mạng lưới Elite!';
            }
          }
        }

        newState.history = [...prev.history, `[Ngày ${prev.time}] Chúc mừng! Bạn đã thi đỗ tốt nghiệp ${EDUCATION_LABELS[prev.activeEducation!.level]}.${bonusMsg}`].slice(-50);

        if (prev.activeEducation!.majorId) {
          const allMajors = [...MAJORS.Vocational, ...MAJORS.University, ...MAJORS.PHD];
          const major = allMajors.find(m => m.id === prev.activeEducation?.majorId);
          if (major && major.skillEarned && !newState.skills.includes(major.skillEarned)) {
            newState.skills = [...newState.skills, major.skillEarned];
          }
        }

        newState.activeEducation = null;
        return newState;
      });
      showNotification(`Chúc mừng! Bạn đã tốt nghiệp ${EDUCATION_LABELS[life.activeEducation.level]}!`);
    } else {
      setLife(prev => ({
        ...prev,
        activeEducation: { ...prev.activeEducation!, status: 'failed_exam' },
        history: [...prev.history, `[Ngày ${prev.time}] Bạn đã thi trượt kỳ thi ${EDUCATION_LABELS[prev.activeEducation!.level]}. Cần nộp ${RETAKE_FEE.toLocaleString()}đ để thi lại.`].slice(-50)
      }));
      showNotification(`Bạn đã thi trượt kỳ thi ${EDUCATION_LABELS[life.activeEducation.level]}!`);
    }
  };

  const bribeEducationExam = () => {
    if (!life.activeEducation || (life.activeEducation.status !== 'ready_for_exam' && life.activeEducation.status !== 'failed_exam')) return;
    const bribeCost = 200000;
    if (life.money < bribeCost) {
      showNotification("Không đủ tiền để hối lộ!");
      return;
    }

    setLife(prev => {
      const newState = { ...prev };
      newState.money -= bribeCost;
      newState.education = prev.activeEducation!.level;

      if (prev.activeEducation!.level === 'Highschool' && !newState.lifestyle.hasBeenKickedOut) {
        newState.lifestyle.foodLevel = 0;
      }

      let bonusMsg = ' (Nhờ "sự giúp đỡ" của bạn bè)';
      if (prev.activeEducation!.type === 'Private') {
        newState.iq += 5;
        newState.eq += 5;
        bonusMsg += ' (Thưởng hệ Dân lập: +5 IQ, +5 EQ)';
      }

      newState.history = [...prev.history, `[Ngày ${prev.time}] Bạn đã tốt nghiệp ${EDUCATION_LABELS[prev.activeEducation!.level]} sau khi hối lộ bạn bè.${bonusMsg}`].slice(-50);

      if (prev.activeEducation!.majorId) {
        const allMajors = [...MAJORS.Vocational, ...MAJORS.University];
        const major = allMajors.find(m => m.id === prev.activeEducation?.majorId);
        if (major && major.skillEarned && !newState.skills.includes(major.skillEarned)) {
          newState.skills = [...newState.skills, major.skillEarned];
        }
      }

      newState.activeEducation = null;
      return newState;
    });
    showNotification(`Bạn đã "vượt qua" kỳ thi tốt nghiệp!`);
  };

  const retakeEducationExam = () => {
    if (!life.activeEducation || life.activeEducation.status !== 'failed_exam') return;
    if (life.money < RETAKE_FEE) {
      showNotification(`Không đủ tiền để nộp lệ phí thi lại (${RETAKE_FEE.toLocaleString()}đ)!`);
      return;
    }

    triggerMoneyChange(RETAKE_FEE, 'expense');
    setLife(prev => ({
      ...prev,
      money: prev.money - RETAKE_FEE,
      activeEducation: {
        ...prev.activeEducation!,
        status: prev.activeEducation!.level === 'Highschool' ? 'studying' : 'ready_for_exam'
      },
      history: [...prev.history, `[Ngày ${prev.time}] Đã nộp ${RETAKE_FEE.toLocaleString()}đ lệ phí thi lại tốt nghiệp.`].slice(-50)
    }));
  };

  const takeSkillExam = async () => {
    if (!life.activeLearning || life.activeLearning.status !== 'ready_for_exam') return;

    setExamStep('Đang làm bài kiểm tra...');
    await new Promise(r => setTimeout(r, 1200));
    setExamStep('Đang chấm điểm...');
    await new Promise(r => setTimeout(r, 1000));
    setExamStep('Đang nộp kết quả...');
    await new Promise(r => setTimeout(r, 800));

    const successChance = calculateExamSuccessChance(undefined, true);
    const success = Math.random() < successChance;

    setLife(prev => {
      if (!prev.activeLearning) return prev;
      if (success) {
        const skill = SKILLS.find(s => s.id === prev.activeLearning!.skillId);
        return {
          ...prev,
          skills: [...prev.skills, skill!.id],
          activeLearning: null,
          history: [...prev.history, `[Ngày ${prev.time}] Chúc mừng! Bạn đã vượt qua bài kiểm tra kỹ năng: ${skill!.name}.`].slice(-50)
        };
      } else {
        return {
          ...prev,
          activeLearning: { ...prev.activeLearning!, status: 'failed_exam' },
          history: [...prev.history, `[Ngày ${prev.time}] Bạn đã trượt bài kiểm tra kỹ năng. Cần nộp ${RETAKE_FEE.toLocaleString()}đ để thi lại.`].slice(-50)
        };
      }
    });

    if (success) {
      showNotification("Chúc mừng! Bạn đã thi đỗ chứng chỉ!");
    } else {
      showNotification("Rất tiếc, bạn đã thi trượt.");
    }
    setExamStep(null);
  };

  const retakeSkillExam = () => {
    if (!life.activeLearning || life.activeLearning.status !== 'failed_exam') return;
    if (life.money < RETAKE_FEE) {
      showNotification(`Không đủ tiền để nộp lệ phí thi lại (${RETAKE_FEE.toLocaleString()}đ)!`);
      return;
    }
    setLife(prev => ({
      ...prev,
      money: prev.money - RETAKE_FEE,
      activeLearning: { ...prev.activeLearning!, status: 'ready_for_exam' },
      history: [...prev.history, `[Ngày ${prev.time}] Đã nộp ${RETAKE_FEE.toLocaleString()}đ lệ phí thi lại kỹ năng.`].slice(-50)
    }));
  };

  const retakeJobInterview = () => {
    if (!life.pendingJobApplication || life.pendingJobApplication.status !== 'rejected') return;

    const job = JOBS.find(j => j.id === life.pendingJobApplication?.jobId);
    const retakeFee = job?.applicationFee || RETAKE_FEE;

    if (life.money < retakeFee) {
      showNotification(`Không đủ tiền để nộp lệ phí thi lại (${retakeFee.toLocaleString()}đ)!`);
      return;
    }

    setLife(prev => ({
      ...prev,
      money: prev.money - retakeFee,
      pendingJobApplication: {
        ...prev.pendingJobApplication!,
        status: 'pending',
        applyTime: prev.time,
        waitDuration: Math.max(1, (Math.floor(Math.random() * 3) + 2) - transportWaitReduction)
      },
      history: [...prev.history, `[Ngày ${prev.time}] Đã nộp ${retakeFee.toLocaleString()}đ để thi lại phỏng vấn.`].slice(-50)
    }));
  };

  const formatFullDate = (totalDays: number) => {
    const startDate = new Date(2026, 4, 1); // Start T5/2026
    const currentDate = new Date(startDate.getTime() + totalDays * 24 * 60 * 60 * 1000);

    return currentDate.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-primary-500 selection:text-white">
      {/* Retirement Overlay */}
      <AnimatePresence>
        {life.isRetired && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6 overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-zinc-900 border border-white/10 p-8 sm:p-12 rounded-[48px] max-w-2xl w-full text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-emerald-500/10 blur-[100px] pointer-events-none" />
              
              <div className="text-emerald-500 mb-8 flex justify-center">
                <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <Award className="w-12 h-12" />
                </div>
              </div>
              
              <h1 className="text-4xl sm:text-6xl font-black text-white mb-2 tracking-tighter uppercase">Hạnh phúc viên mãn</h1>
              <p className="text-emerald-400 font-bold uppercase tracking-[0.2em] mb-10">Chúc mừng bạn đã về hưu!</p>
              
              <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                  <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Tài sản tích lũy</div>
                  <div className="text-2xl font-black text-white font-mono">{life.money.toLocaleString()}đ</div>
                </div>
                <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                  <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Tuổi thọ</div>
                  <div className="text-2xl font-black text-white font-mono">60 Tuổi</div>
                </div>
                <div className="bg-white/5 p-6 rounded-3xl border border-white/5 col-span-2">
                  <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Sự nghiệp cao nhất</div>
                  <div className="text-xl font-black text-emerald-400">{life.currentJob?.name || 'Thất nghiệp'}</div>
                </div>
              </div>
              
              <div className="space-y-3 mb-10">
                <p className="text-slate-400 text-sm leading-relaxed italic">
                  "{life.money > 10000000000 ? 'Bạn là một huyền thoại! Một cuộc đời giàu sang và quyền lực.' : 
                    life.money > 1000000000 ? 'Bạn đã có một cuộc đời sung túc và đáng ngưỡng mộ.' : 
                    life.money > 100000000 ? 'Một cuộc đời ổn định và bình yên.' : 'Dù còn nhiều khó khăn, bạn đã sống trọn vẹn cuộc đời mình.'}"
                </p>
              </div>

              <button
                onClick={() => window.location.reload()}
                className="w-full py-5 bg-emerald-500 hover:bg-emerald-400 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-emerald-500/20 transition-all active:scale-95"
              >
                Sống một cuộc đời khác (Restart)
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Over Overlay */}
      <AnimatePresence>
        {life.isGameOver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-6"
          >
            <div className="text-red-500 mb-6">
              <TrendingUp className="w-24 h-24 rotate-180" />
            </div>
            <h1 className="text-5xl font-black text-white mb-4 tracking-tighter">PHÁ SẢN</h1>
            <p className="text-slate-400 text-center max-w-md mb-8">
              Bạn đã nợ quá 5,000,000 VND. Xã hội đen đã xiết nợ và bạn không còn cơ hội làm lại trong cuộc đời này nữa.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-8 py-4 bg-red-500 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-red-400 transition-all"
            >
              Đầu thai lại (Restart)
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Event Modal - BitLife Style */}
      <AnimatePresence>
        {life.activeEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30, rotateX: 10 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.95, y: 30, rotateX: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[#0a0a0a] border border-white/10 w-full max-w-lg rounded-[32px] sm:rounded-[48px] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] relative max-h-[90dvh] overflow-y-auto no-scrollbar"
            >
              {/* Category-based Decorative Glow */}
              <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 blur-[100px] opacity-20 pointer-events-none ${
                life.activeEvent.category === 'heartwarming' ? 'bg-rose-500' :
                life.activeEvent.category === 'humor' ? 'bg-indigo-500' :
                life.activeEvent.category === 'critical' ? 'bg-amber-500' :
                'bg-emerald-500'
              }`} />

              <div className={`p-6 sm:p-10 text-center relative overflow-hidden ${
                life.activeEvent.category === 'heartwarming' ? 'bg-gradient-to-br from-rose-600 to-orange-600' :
                life.activeEvent.category === 'humor' ? 'bg-gradient-to-br from-indigo-600 to-purple-600' :
                life.activeEvent.category === 'critical' ? 'bg-gradient-to-br from-amber-600 to-red-600' :
                'bg-gradient-to-br from-emerald-600 to-teal-600'
              }`}>
                {/* Floating "EVENT" text */}
                <div className="absolute top-4 right-6 text-white/10 font-display font-black italic text-3xl sm:text-5xl select-none uppercase tracking-tighter">
                  {life.activeEvent.category || 'EVENT'}
                </div>

                <div className="w-16 h-16 sm:w-24 sm:h-24 bg-white/20 rounded-2xl sm:rounded-[32px] flex items-center justify-center mx-auto mb-4 sm:mb-8 backdrop-blur-2xl border border-white/30 shadow-inner group">
                  {life.activeEvent.category === 'heartwarming' ? (
                    <Heart className="w-8 h-8 sm:w-12 sm:h-12 text-white fill-white animate-pulse" />
                  ) : life.activeEvent.category === 'humor' ? (
                    <Smile className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
                  ) : life.activeEvent.category === 'critical' ? (
                    <AlertTriangle className="w-8 h-8 sm:w-12 sm:h-12 text-white animate-bounce" />
                  ) : (
                    <Zap className="w-8 h-8 sm:w-12 sm:h-12 text-white fill-current" />
                  )}
                </div>
                
                <h2 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-[1.1] mb-2 drop-shadow-lg px-4">
                  {life.activeEvent.name}
                </h2>
                <div className="h-1 w-12 sm:h-1.5 sm:w-16 bg-white/30 rounded-full mx-auto mt-2 sm:mt-4" />
              </div>
              
              <div className="p-6 sm:p-10 relative z-10">
                <p className="text-sm sm:text-xl text-slate-200 font-medium leading-relaxed text-center mb-6 sm:mb-10 tracking-tight">
                  {life.activeEvent.description}
                </p>
                
                <div className="grid gap-3 sm:gap-4">
                  {life.activeEvent.options?.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleEventOption(option)}
                      className={`w-full p-4 sm:p-6 rounded-2xl sm:rounded-[28px] bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] hover:border-white/20 transition-all text-left group flex items-center justify-between gap-4 active:scale-[0.98] ${
                        life.activeEvent?.category === 'heartwarming' ? 'hover:shadow-[0_0_20px_rgba(244,63,94,0.1)]' :
                        life.activeEvent?.category === 'humor' ? 'hover:shadow-[0_0_20px_rgba(99,102,241,0.1)]' :
                        'hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]'
                      }`}
                    >
                      <span className="text-xs sm:text-base font-bold text-slate-100 group-hover:text-white transition-colors flex-1">
                        {option.text}
                      </span>
                      <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all shadow-lg ${
                        life.activeEvent?.category === 'heartwarming' ? 'bg-rose-500/20 text-rose-400 group-hover:bg-rose-500 group-hover:text-white' :
                        life.activeEvent?.category === 'humor' ? 'bg-indigo-500/20 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white' :
                        'bg-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white'
                      }`}>
                        <Play className="w-3 h-3 sm:w-4 sm:h-4 fill-current translate-x-0.5" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {life.eventResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-sm rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 text-center shadow-2xl max-h-[90dvh] overflow-y-auto no-scrollbar"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 text-emerald-400">
                <Check className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-black text-white mb-2 sm:mb-4">{life.eventResult.event.name}</h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-6 sm:mb-8 leading-relaxed font-medium">
                {life.eventResult.message}
              </p>
              <button
                onClick={closeEventResult}
                className="w-full py-3 sm:py-4 bg-emerald-500 text-black rounded-2xl text-[9px] sm:text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
              >
                Xác nhận
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exam Overlay */}
      <AnimatePresence>
        {life.examState?.isExamining && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            key="exam-overlay"
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="max-w-md w-full bg-zinc-900 border border-white/10 p-8 rounded-3xl shadow-2xl relative"
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-500/10 border border-red-500/20 rounded-full text-red-400 text-[10px] font-black uppercase tracking-widest mb-4">
                  <Sparkles className="w-3 h-3" />
                  Kỳ thi quan trọng
                </div>
                <h2 className="text-2xl font-display font-black text-white">Câu hỏi {life.examState.currentExamQuestionIndex + 1}/3</h2>
                <div className="flex justify-center gap-2 mt-4">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-10 h-1.5 rounded-full transition-colors duration-500 ${life.examState && i < (3 - life.examState.strikes) ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]' : 'bg-red-500/20'}`}
                    />
                  ))}
                </div>
                <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-tight">Số lần sai cho phép còn lại: {3 - life.examState.strikes}</p>
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/5 text-lg font-bold text-center text-white italic leading-relaxed">
                  "{getCurrentQuestions(life.examState.grade)[life.examState.currentExamQuestionIndex].question}"
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {getCurrentQuestions(life.examState.grade)[life.examState.currentExamQuestionIndex].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => submitExamAnswer(idx)}
                      className="w-full p-4 bg-white/5 border border-white/10 hover:bg-white/20 hover:border-primary-500/50 rounded-xl text-left text-sm font-bold transition-all group flex items-center justify-between text-slate-200"
                    >
                      {option}
                      <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-primary-400 transition-colors" />
                    </button>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/5">
                  <button
                    onClick={bribeExam}
                    className="w-full p-4 bg-zinc-800/50 border border-amber-500/20 hover:bg-amber-500/10 hover:border-amber-500/50 rounded-xl text-center text-[10px] font-black uppercase tracking-widest text-amber-500/80 transition-all flex items-center justify-center gap-2"
                  >
                    <Coins className="w-4 h-4" />
                    Hối lộ bạn bè (150,000 VND)
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {life.interviewState?.isInterviewing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            key="interview-overlay"
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="max-w-md w-full bg-zinc-900 border border-white/10 p-8 rounded-3xl shadow-2xl relative"
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-widest mb-4">
                  <Briefcase className="w-3 h-3" />
                  Phỏng vấn xin việc
                </div>
                <h2 className="text-2xl font-display font-black text-white">Câu hỏi {life.interviewState.currentQuestionIndex + 1}/{INTERVIEW_QUESTIONS[life.interviewState.jobId]?.length || 2}</h2>
                <div className="flex justify-center gap-2 mt-4">
                  {[...Array(maxInterviewStrikes)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-10 h-1.5 rounded-full transition-colors duration-500 ${i < (maxInterviewStrikes - life.interviewState!.strikes) ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.4)]' : 'bg-red-500/20'}`}
                    />
                  ))}
                </div>
                <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-tight">Số lần sai cho phép còn lại: {maxInterviewStrikes - life.interviewState.strikes}</p>
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-white/10 rounded-2xl border border-white/10 text-lg font-bold text-center text-white italic leading-relaxed">
                  "{(INTERVIEW_QUESTIONS[life.interviewState.jobId] || INTERVIEW_QUESTIONS.default)[life.interviewState.currentQuestionIndex].question}"
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {(INTERVIEW_QUESTIONS[life.interviewState.jobId] || INTERVIEW_QUESTIONS.default)[life.interviewState.currentQuestionIndex].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => submitInterviewAnswer(idx)}
                      className="w-full p-4 bg-white/5 border border-white/10 hover:bg-white/20 hover:border-blue-500/50 rounded-xl text-left text-sm font-bold transition-all group flex items-center justify-between text-slate-200"
                    >
                      {option}
                      <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Confirm Dialog */}
      <AnimatePresence>
        {confirmDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-sm w-full bg-zinc-900 border border-white/10 rounded-[32px] overflow-hidden shadow-2xl"
            >
              <div className="p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-primary-500/10 flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-primary-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">{confirmDialog.title}</h3>
                </div>

                <div className="text-slate-300">
                  {confirmDialog.message}
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => setConfirmDialog(null)}
                    className="py-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl text-[11px] font-black uppercase tracking-widest text-slate-400 transition-all"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    onClick={confirmDialog.onConfirm}
                    className="py-4 bg-primary-500 hover:bg-primary-400 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-lg shadow-primary-500/20 transition-all"
                  >
                    Xác nhận
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-red-500 text-white w-[90%] max-w-sm px-6 py-4 rounded-2xl shadow-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 border border-red-400 text-center"
          >
            <div className="w-2 h-2 rounded-full bg-white animate-ping" />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        {gamePhase === 'menu' && (
          <motion.div
            key="start-menu-phase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black"
          >
            {/* Background Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
              <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
              <div className="absolute top-1/4 right-1/4 w-px h-64 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
              <div className="absolute bottom-1/4 left-1/4 w-px h-64 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
            </div>

            <div className="relative w-full max-w-lg px-6">
              <div className="text-center mb-16">
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[9px] font-black text-blue-400 uppercase tracking-[0.4em] mb-8"
                >
                  <Sparkles className="w-3 h-3" /> Đang khởi tạo hệ thống...
                </motion.div>

                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', damping: 12, delay: 0.3 }}
                  className="relative inline-block"
                >
                  <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white tracking-tighter leading-none select-none">
                    RENAI<span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10">SSANCE</span>
                  </h1>
                  <div className="absolute -bottom-2 right-0 text-[10px] font-black text-blue-500 uppercase tracking-[0.8em] bg-black px-2">
                    REBORN
                  </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-zinc-900/40 backdrop-blur-3xl border border-white/5 p-4 sm:p-6 pt-12 rounded-[32px] sm:rounded-[48px] shadow-[0_40px_100px_rgba(0,0,0,0.8)] relative"
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-zinc-900 border border-white/10 rounded-2xl flex items-center justify-center shadow-xl">
                  {menuStep === 0 ? <User className="w-6 h-6 text-white" /> : <Sparkles className="w-6 h-6 text-blue-400" />}
                </div>

                <div className="px-2 sm:px-8 pb-4 sm:pb-10">
                  {menuStep === 0 ? (
                    <div className="space-y-8">
                      <div className="text-center space-y-2 mb-8">
                        <h2 className="text-xl font-bold text-white tracking-tight">Xác nhận danh tính</h2>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Vui lòng nhập tên để bắt đầu cuộc đời mới</p>
                      </div>

                      <div className="relative overflow-hidden rounded-2xl group-focus-within:animate-bio transition-all">
                        <div className="scanline z-20" />
                        <label className="absolute top-2 left-4 px-2 text-[9px] font-black text-blue-500/50 uppercase tracking-[0.3em] z-10 group-focus-within:text-blue-400 transition-colors">Họ và tên của bạn</label>
                        <input
                          type="text"
                          value={tempName}
                          onChange={(e) => setTempName(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && tempName.trim() && nextMenuStep()}
                          autoFocus
                          placeholder="NHẬP TÊN TẠI ĐÂY..."
                          className="w-full bg-black/60 border-b-2 border-white/5 p-6 sm:p-8 pt-8 sm:pt-10 text-center text-xl sm:text-2xl font-black text-white focus:border-blue-500 transition-all outline-none placeholder:text-white/5 uppercase tracking-tighter"
                        />
                      </div>

                      <button
                        onClick={nextMenuStep}
                        disabled={!tempName.trim()}
                        className="group relative w-full overflow-hidden py-6 bg-white rounded-2xl transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-10 disabled:grayscale"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="relative z-10 text-black group-hover:text-white font-black uppercase tracking-[0.4em] text-xs transition-colors">Bắt đầu ngay</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-8">
                      <div className="text-center space-y-2 mb-8">
                        <div className="flex justify-center gap-1 mb-4">
                          {QUIZ_QUESTIONS.map((_, i) => (
                            <div key={i} className={`w-8 h-1 rounded-full transition-all ${i <= currentQuizIndex ? 'bg-blue-500' : 'bg-white/5'}`} />
                          ))}
                        </div>
                        <h2 className="text-xl font-bold text-white tracking-tight">Thiết lập nhân vật</h2>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Câu hỏi {currentQuizIndex + 1} / {QUIZ_QUESTIONS.length}</p>
                      </div>

                      <div className="p-6 sm:p-8 bg-white/[0.03] border border-white/5 rounded-3xl text-center text-sm sm:text-base font-bold text-white italic leading-relaxed shadow-inner">
                        "{QUIZ_QUESTIONS[currentQuizIndex].q}"
                      </div>

                <div className="space-y-6">
                        <div className="relative">
                          <textarea
                            ref={quizInputRef}
                            value={currentQuizText}
                            onChange={(e) => setCurrentQuizText(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                currentQuizText.trim() && handleQuizAnswer();
                              }
                            }}
                            placeholder={QUIZ_QUESTIONS[currentQuizIndex].placeholder}
                            className="w-full bg-white/[0.02] border border-white/10 p-6 rounded-3xl text-sm font-medium text-white focus:border-blue-500/50 outline-none min-h-[120px] resize-none transition-all placeholder:text-slate-600"
                            autoFocus
                          />
                        </div>
                        <button
                          onClick={handleQuizAnswer}
                          disabled={!currentQuizText.trim()}
                          className="w-full py-5 bg-blue-500 hover:bg-blue-400 disabled:opacity-30 disabled:grayscale text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-2xl shadow-xl shadow-blue-500/20 transition-all active:scale-95"
                        >
                          {currentQuizIndex < QUIZ_QUESTIONS.length - 1 ? 'Câu tiếp theo' : 'Hoàn tất thiết lập'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>

              <div className="mt-12 text-center">
                <p className="text-[8px] text-slate-700 font-black uppercase tracking-[0.8em]">Mô phỏng thực tại • Neural Link v2.0</p>
              </div>
            </div>
          </motion.div>
        )}
        
        {gamePhase === 'playing' && (
          <motion.div 
            key="game-playing-phase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="game-shell max-w-4xl mx-auto flex flex-col h-dvh overflow-hidden"
            style={{ height: '100dvh' }}
          >
            {/* Sticky Header & Nav Section - Mobile Optimized */}
            <div className="flex-shrink-0 z-40 bg-[#050505]/95 backdrop-blur-md px-2 py-2 sm:px-6 sm:py-3 border-b border-white/5 transition-all">
              <header className="bg-zinc-900 border border-white/10 rounded-2xl p-2 sm:p-4 shadow-2xl relative overflow-hidden flex flex-col gap-3">
                {/* Row 1: Player Info & Date/Controls */}
                <div className="flex items-center justify-between w-full gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-white bg-primary-500 px-2 py-0.5 rounded-lg uppercase tracking-wider truncate max-w-[120px] mb-1 w-fit">{life.playerName}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold text-slate-500 flex items-center gap-0.5">IQ:<span className="text-blue-400">{life.iq}</span></span>
                        <span className="text-[9px] font-bold text-slate-500 flex items-center gap-0.5">EQ:<span className="text-pink-400">{life.eq}</span></span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black text-white/90 tracking-tighter uppercase">Tuổi: {15 + Math.floor(life.time / 360)}</span>
                        <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                          <motion.div 
                            className="h-full bg-blue-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${((15 + Math.floor(life.time / 360) - 15) / 45) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">{formatFullDate(life.time)}</div>
                    </div>
                      <div className="flex items-center gap-1">
                        <div className={`w-1 h-1 rounded-full ${life.isPaused ? 'bg-amber-500' : 'bg-emerald-500 animate-pulse'}`} />
                        <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{life.isPaused ? 'Tạm dừng' : 'Đang chạy'}</span>
                      </div>
                    </div>
                    <button 
                      onClick={togglePause}
                      className={`flex items-center justify-center w-9 h-9 rounded-xl border transition-all ${
                        life.isPaused 
                        ? 'bg-primary-500 text-white border-primary-500 shadow-[0_0_15px_rgba(59,130,246,0.4)]' 
                        : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      {life.isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
                    </button>
                  </div>

                <div className="flex items-center gap-2 mt-1">
                  <div className="relative inline-flex items-baseline gap-1">
                    <h1 className="text-xl sm:text-2xl font-display font-black text-white tracking-tight">
                      {life.money.toLocaleString()}
                    </h1>
                    <span className="text-primary-500/60 font-black uppercase text-[8px] tracking-wider">VND</span>
                  </div>
                  <div className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${dailyStats.balance >= 0 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                    {dailyStats.balance >= 0 ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                    {Math.abs(dailyStats.balance).toLocaleString()}/ngày
                  </div>
                </div>
              </header>
            </div>

            {/* Desktop horizontal tabs (hidden on mobile) */}
            <div className="hidden sm:flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide px-6 py-2 flex-shrink-0">
              {[
                { id: 'overview', label: 'Tổng quan', icon: User },
                { 
                  id: 'activities', 
                  label: 'Học tập', 
                  icon: GraduationCap, 
                  notify: life.activeEducation?.status === 'ready_for_exam' || 
                          life.activeEducation?.status === 'failed_exam' || 
                          life.activeEducation?.status === 'awaiting_tuition' || 
                          (life.examState && !life.examState.isExamining),
                  notifyType: 'critical' 
                },
                { 
                  id: 'career', 
                  label: 'Sự nghiệp', 
                  icon: Briefcase, 
                  notify: (life.pendingJobApplication?.status === 'interview_ready') || (!life.currentPartTime),
                  notifyType: life.pendingJobApplication?.status === 'interview_ready' ? 'critical' : (!life.currentJob && !life.currentPartTime) ? 'warning' : 'info'
                },
                { 
                  id: 'library', 
                  label: 'Thư viện', 
                  icon: Sparkles, 
                  notify: life.activeLearning?.status === 'ready_for_exam' || life.activeLearning?.status === 'failed_exam',
                  notifyType: 'critical'
                },
                { id: 'assets', label: 'Tài sản', icon: ShoppingBag },
                { id: 'wiki', label: 'Wiki', icon: BookOpen },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${activeTab === tab.id
                      ? 'bg-white text-black border-white shadow-xl shadow-white/5 scale-105 z-10'
                      : tab.notify
                        ? tab.notifyType === 'critical'
                          ? 'bg-red-500/10 text-red-400 border-red-500/30 animate-pulse'
                          : tab.notifyType === 'warning'
                            ? 'bg-amber-500/10 text-amber-500 border-amber-500/30 animate-pulse'
                            : 'bg-blue-500/10 text-blue-400 border-blue-500/30 animate-pulse'
                        : 'bg-zinc-900/50 text-slate-400 border-white/5 hover:bg-white/5 hover:text-slate-200'
                    }`}
                >
                  <tab.icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content - scrollable area */}
            <div
              ref={scrollContainerRef}
              className="game-content flex-1 overflow-y-auto px-3 py-3 md:px-6 md:py-4 pb-20 sm:pb-4"
            >
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="space-y-3 sm:space-y-6"
                  >
                    {/* Motivations Section - Top for Mobile, Horizontal for PC */}
                    {life.motivations && life.motivations.length > 0 && (
                      <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/5 p-3 sm:p-6 rounded-2xl sm:rounded-[32px] relative overflow-hidden group shadow-xl shadow-indigo-500/5">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                          <Quote className="w-12 h-12 text-indigo-400" />
                        </div>
                        <div className="flex items-center gap-2 mb-2 sm:mb-4">
                          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                          <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em]">Kim chỉ nam</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4">
                          {life.motivations.map((m, i) => (
                            <div key={i} className="relative pl-3 border-l-2 border-indigo-500/30">
                              <p className="text-[11px] text-slate-300 font-medium leading-relaxed italic group-hover:text-white transition-colors">
                                "{m}"
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Top Stats Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                      {/* Education Card */}
                      <div className="bg-zinc-900 border border-white/10 p-3 sm:p-6 rounded-xl sm:rounded-3xl relative overflow-hidden group hover:border-blue-500/30 transition-all">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                          <GraduationCap className="w-16 h-16 text-blue-400" />
                        </div>
                        <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-4">Trình độ học vấn</h3>

                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 shadow-inner">
                              <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
                            </div>
                            <div>
                              <div className="font-bold text-white text-sm sm:text-base font-display leading-tight">
                                {life.activeEducation?.level === 'Highschool' ? formatSemester(life.activeEducation.totalDaysStudied) :
                                  (life.education === 'JuniorHigh' ? 'Cấp 2 (THCS)' :
                                    life.education === 'Highschool' ? 'Cấp 3 (THPT)' :
                                      life.education === 'Vocational' ? 'Bằng Nghề' :
                                        life.education === 'University' ? 'Bằng Đại học' :
                                          life.education === 'PHD' ? 'Học vị Tiến sĩ' : 'Đang học tập')}
                              </div>
                              <div className="text-[10px] text-primary-400/80 font-black uppercase tracking-widest mt-0.5 flex items-center gap-2">
                                {life.activeEducation ? (
                                  <>
                                    <span>Đang học {EDUCATION_LABELS[life.activeEducation.level]}</span>
                                    {life.activeEducation.isPaused && <span className="px-1.5 py-0.5 bg-white/5 text-[8px] rounded border border-white/10">Tạm dừng</span>}
                                  </>
                                ) : 'Bằng cấp hiện tại'}
                              </div>
                            </div>
                          </div>

                          {/* Education Progress Bar */}
                          {life.activeEducation && (
                            <div className="space-y-1.5">
                              <div className="flex justify-between items-end">
                                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Tiến độ khóa học</span>
                                <span className="text-[10px] font-black text-white font-mono">{Math.round(((life.activeEducation.totalDaysStudied || 0) / life.activeEducation.duration) * 100)}%</span>
                              </div>
                              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${Math.min(100, ((life.activeEducation.totalDaysStudied || 0) / life.activeEducation.duration) * 100)}%` }}
                                  className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                                />
                              </div>
                            </div>
                          )}

                          {/* Stats IQ / EQ */}
                          <div className="grid grid-cols-2 gap-1.5 sm:gap-2 pt-1 sm:pt-2">
                            <div className="p-3 bg-white/5 border border-white/5 rounded-2xl">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">IQ</span>
                                <Zap className="w-3 h-3 text-blue-400" />
                              </div>
                              <div className="text-base sm:text-xl font-black text-white tabular-nums">{life.iq}</div>
                            </div>
                            <div className="p-3 bg-white/5 border border-white/5 rounded-2xl">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">EQ</span>
                                <Heart className="w-3 h-3 text-red-400" />
                              </div>
                              <div className="text-base sm:text-xl font-black text-white tabular-nums">{life.eq}</div>
                            </div>
                          </div>

                          {/* Actions if exam ready */}
                          {(life.activeEducation?.status === 'ready_for_exam' || life.activeEducation?.status === 'failed_exam') && (
                            <div className="flex gap-2 pt-2">
                              <button
                                onClick={life.activeEducation.status === 'ready_for_exam' ? takeEducationExam : retakeEducationExam}
                                className="flex-1 py-2 bg-blue-500 hover:bg-blue-400 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg transition-all active:scale-95"
                              >
                                {life.activeEducation.status === 'ready_for_exam' ? 'Dự thi' : `Thi lại (${RETAKE_FEE.toLocaleString()}đ)`}
                              </button>
                              <button
                                onClick={bribeEducationExam}
                                className="px-3 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-500 text-[10px] font-black uppercase tracking-widest rounded-xl border border-amber-500/30 transition-all active:scale-95"
                                title="Hối lộ bạn bè (200k)"
                              >
                                Hối lộ
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Job Card */}
                      <div className="bg-zinc-900 border border-white/10 p-3 sm:p-6 rounded-xl sm:rounded-3xl relative overflow-hidden group hover:border-emerald-500/30 transition-all">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                          <Briefcase className="w-16 h-16 text-emerald-400" />
                        </div>
                        <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-4">Việc làm hiện tại</h3>
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-inner ${life.currentJob ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/5 text-slate-600'}`}>
                              <Briefcase className="w-5 h-5 sm:w-6 sm:h-6" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-bold text-white text-sm sm:text-base font-display leading-tight truncate">{life.currentJob?.name || 'Chưa có việc làm'}</div>
                              <div className="text-[10px] text-emerald-400/80 font-black uppercase tracking-widest mt-0.5">
                                Chính thức
                              </div>
                            </div>
                          </div>
                          {life.currentJob && (
                            <div className="flex justify-between items-center bg-white/5 p-2 rounded-xl border border-white/5">
                              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Lương</span>
                              <span className="text-[10px] text-emerald-400 font-black font-mono">
                                +{life.currentJob.salary.toLocaleString()}đ
                              </span>
                            </div>
                          )}

                          {/* Freelance Sub-section inside Job Card */}
                          {life.currentPartTime && (
                            <div className="mt-4 pt-4 border-t border-white/5 space-y-3">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                                  <Zap className="w-4 h-4" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="text-[11px] font-bold text-white truncate">{life.currentPartTime.name}</div>
                                  <div className="text-[8px] text-indigo-400 font-black uppercase tracking-widest">Hợp đồng Freelance</div>
                                </div>
                                <div className="text-right">
                                  <div className="text-[10px] font-black text-white font-mono">
                                    {Math.max(0, life.currentPartTime.duration - (life.time - (life.currentPartTime.startTime || 0)))} ngày
                                  </div>
                                  <div className="text-[7px] text-slate-500 font-bold uppercase">Còn lại</div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Cashflow Card - Chi tiết */}
                      <div className="bg-zinc-900 border border-white/10 p-3 sm:p-6 rounded-xl sm:rounded-3xl relative overflow-hidden group hover:border-primary-500/30 transition-all">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                          <TrendingUp className="w-16 h-16 text-primary-400" />
                        </div>
                        <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-4">Tài chính (/ ngày)</h3>
                        <div className="space-y-1.5">
                          <div className="text-[9px] font-black text-emerald-500/60 uppercase tracking-widest pt-1">▲ Thu nhập</div>
                          {dailyStats.jobGross > 0 && (
                            <div className="flex justify-between items-center pl-2">
                              <span className="text-[9px] text-slate-500">Lương chính (Gross)</span>
                              <span className="text-[9px] font-bold text-emerald-400/70 tabular-nums font-mono">+{dailyStats.jobGross.toLocaleString()}</span>
                            </div>
                          )}
                          {dailyStats.jobTax > 0 && (
                            <div className="flex justify-between items-center pl-2">
                              <span className="text-[9px] text-red-500/60">Thuế TNCN</span>
                              <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.jobTax.toLocaleString()}</span>
                            </div>
                          )}
                          {dailyStats.ptIncome > 0 && (
                            <div className="flex justify-between items-center pl-2">
                              <span className="text-[9px] text-slate-500">Freelance</span>
                              <span className="text-[9px] font-bold text-emerald-400/70 tabular-nums font-mono">+{dailyStats.ptIncome.toLocaleString()}</span>
                            </div>
                          )}
                          {dailyStats.allowance > 0 && (
                            <div className="flex justify-between items-center pl-2">
                              <span className="text-[9px] text-slate-500">Trợ cấp GĐ</span>
                              <span className="text-[9px] font-bold text-emerald-400/70 tabular-nums font-mono">+{dailyStats.allowance.toLocaleString()}</span>
                            </div>
                          )}
                          <div className="flex justify-between items-center bg-emerald-500/5 px-2 py-1 rounded-lg">
                            <span className="text-[9px] font-black text-emerald-400 uppercase">Tổng thu</span>
                            <span className="text-xs font-bold text-emerald-400 tabular-nums font-mono">+{dailyStats.income.toLocaleString()}</span>
                          </div>

                          <div className="text-[9px] font-black text-red-500/60 uppercase tracking-widest pt-2">▼ Chi phí</div>
                          {dailyStats.foodCost > 0 && (
                            <div className="flex justify-between items-center pl-2">
                              <span className="text-[9px] text-slate-500">Ăn uống</span>
                              <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.foodCost.toLocaleString()}</span>
                            </div>
                          )}
                          {dailyStats.rentCost > 0 && (
                            <div className="flex justify-between items-center pl-2">
                              <span className="text-[9px] text-slate-500">Thuê nhà</span>
                              <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.rentCost.toLocaleString()}</span>
                            </div>
                          )}
                          {dailyStats.transportCost > 0 && (
                            <div className="flex justify-between items-center pl-2">
                              <span className="text-[9px] text-slate-500">Di chuyển</span>
                              <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.transportCost.toLocaleString()}</span>
                            </div>
                          )}
                          {dailyStats.livingAloneCost > 0 && (
                            <div className="flex justify-between items-center pl-2">
                              <span className="text-[9px] text-slate-500">Sống tự lập</span>
                              <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.livingAloneCost.toLocaleString()}</span>
                            </div>
                          )}
                          {dailyStats.intensiveStudyCost > 0 && (
                            <div className="flex justify-between items-center pl-2">
                              <span className="text-[9px] text-slate-500">Học tăng cường</span>
                              <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.intensiveStudyCost.toLocaleString()}</span>
                            </div>
                          )}
                          {dailyStats.assetMaintenance > 0 && (
                            <div className="flex justify-between items-center pl-2">
                              <span className="text-[9px] text-slate-500">Bảo trì tài sản</span>
                              <span className="text-[9px] font-bold text-red-400/70 tabular-nums font-mono">-{dailyStats.assetMaintenance.toLocaleString()}</span>
                            </div>
                          )}
                          {dailyStats.agingCost > 0 && (
                            <div className="flex justify-between items-center pl-2">
                              <span className="text-[9px] text-red-400 font-bold">Lão hóa / Y tế</span>
                              <span className="text-[9px] font-bold text-red-500 tabular-nums font-mono">-{dailyStats.agingCost.toLocaleString()}</span>
                            </div>
                          )}
                          {dailyStats.hasFinanceBuff && (
                            <div className="flex justify-between items-center pl-2">
                              <span className="text-[8px] text-emerald-500 font-bold italic">Buff: Tư duy tài chính (-10%)</span>
                              <span className="text-[8px] text-emerald-500/60 font-bold">Áp dụng</span>
                            </div>
                          )}
                          <div className="flex justify-between items-center bg-red-500/5 px-2 py-1 rounded-lg">
                            <span className="text-[9px] font-black text-red-400 uppercase">Tổng chi</span>
                            <span className="text-xs font-bold text-red-400 tabular-nums font-mono">-{dailyStats.expenses.toLocaleString()}</span>
                          </div>
                          <div className="pt-3 mt-1 border-t border-white/10 flex justify-between items-center">
                            <span className="text-[9px] font-black text-white uppercase tracking-widest">Thặng dư</span>
                            <span className={`text-xs font-black tabular-nums font-mono ${dailyStats.balance >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                              {dailyStats.balance >= 0 ? '+' : ''}{dailyStats.balance.toLocaleString()}đ
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-6">
                      {/* Journal - Primary Content */}
                      <div className="lg:col-span-2 bg-zinc-900 border border-white/5 p-4 sm:p-8 rounded-xl sm:rounded-3xl relative overflow-hidden flex flex-col h-[450px] sm:h-[650px]">
                        <div className="flex justify-between items-center mb-4 sm:mb-8">
                          <h3 className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Nhật ký hành trình</h3>
                          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Đang cập nhật</span>
                          </div>
                        </div>
                        <div className="flex-1 space-y-4 overflow-y-auto pr-2 sm:pr-4">
                          {life.history.slice().reverse().map((log, i) => {
                            const isSpecial = log.includes('[SỰ KIỆN ĐẶC BIỆT]');
                            return (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className={`group relative pl-4 sm:pl-6 pb-2 border-l-2 ${isSpecial ? 'border-amber-500/50' : (i === 0 ? 'border-emerald-500/50' : 'border-white/5')}`}
                              >
                                <div className={`absolute left-[-4px] sm:left-[-5px] top-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${isSpecial ? 'bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.6)]' : (i === 0 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-zinc-700')}`}></div>
                                <div className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl transition-all ${isSpecial
                                    ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/10 text-amber-50 border border-amber-500/30 shadow-lg shadow-amber-500/5'
                                    : log.includes('[SỰ KIỆN]')
                                      ? 'bg-blue-500/10 text-blue-100 border border-blue-500/20'
                                      : (i === 0 ? 'bg-white/10 text-white shadow-xl shadow-black/20 ring-1 ring-white/10' : 'bg-white/5 text-slate-400 group-hover:bg-white/8')
                                  }`}>
                                  <div className="text-[10px] sm:text-[11px] font-bold leading-relaxed italic">
                                    {log}
                                  </div>
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-6">
                        {/* Transaction History - Bank Statement Style */}
                        <div className="bg-zinc-900 border border-white/5 p-4 sm:p-6 rounded-xl sm:rounded-3xl flex flex-col h-[300px]">
                          <div className="flex justify-between items-center mb-6">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-500/10 rounded-xl flex items-center justify-center">
                                <History className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400" />
                              </div>
                              <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em]">Sao kê</h3>
                            </div>
                          </div>

                          <div className="flex-1 overflow-y-auto space-y-2 pr-2">
                            {life.transactions.length === 0 ? (
                              <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
                                <History className="w-8 h-8 mb-2" />
                                <p className="text-[9px] font-bold uppercase tracking-widest">Trống</p>
                              </div>
                            ) : (
                              life.transactions.slice().reverse().map((t, i) => (
                                <motion.div
                                  key={i}
                                  initial={{ opacity: 0, y: 5 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="flex items-center justify-between p-2 sm:p-3 bg-white/[0.02] border border-white/5 rounded-xl sm:rounded-2xl"
                                >
                                  <div className="flex flex-col gap-0.5">
                                    <span className="text-[10px] text-white font-bold tracking-tight">{t.description}</span>
                                    <span className="text-[8px] text-slate-500 font-mono">Ngày {t.time}</span>
                                  </div>
                                  <div className={`text-[10px] font-black tabular-nums font-mono ${t.type === 'income' ? 'text-emerald-500' : 'text-red-500'}`}>
                                    {t.type === 'income' ? '+' : '-'}{Math.abs(t.amount).toLocaleString()}
                                  </div>
                                </motion.div>
                              ))
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'activities' && (
                  <motion.div
                    key="activities"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6 sm:space-y-8 pb-10"
                  >
                    {/* Section 1: Current Education (Visible if enrolled) */}
                    {life.activeEducation && (
                      <div className="space-y-4">
                        <button
                          onClick={() => setExpandedStudySection(expandedStudySection === 'current' ? 'none' : 'current')}
                          className={`w-full p-6 rounded-[32px] border transition-all flex items-center justify-between group ${expandedStudySection === 'current' ? 'bg-blue-500/10 border-blue-500/30' : 'bg-zinc-900 border-white/5 hover:border-white/20'}`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${expandedStudySection === 'current' ? 'bg-blue-500 text-white' : 'bg-white/5 text-slate-500'}`}>
                              <GraduationCap className="w-6 h-6" />
                            </div>
                            <div className="text-left">
                              <h3 className="text-xl font-black text-white tracking-tight">Học vấn hiện tại</h3>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{EDUCATION_LABELS[life.activeEducation.level]}</span>
                                <span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-400 text-[9px] font-black rounded-lg">
                                  {Math.round(((life.activeEducation.totalDaysStudied || 0) / life.activeEducation.duration) * 100)}%
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedStudySection === 'current' ? 'bg-blue-500/20 text-blue-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
                            <ArrowUpDown className="w-4 h-4" />
                          </div>
                        </button>

                        <AnimatePresence>
                          {expandedStudySection === 'current' && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="bg-zinc-900/50 border border-white/5 rounded-[32px] p-6 sm:p-8 space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                  {/* Progress & Stats */}
                                  <div className="space-y-6">
                                    <div className="space-y-2">
                                      <div className="flex justify-between items-end px-1">
                                        <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Tiến độ kỳ học</span>
                                        <span className="text-sm font-black text-white font-mono">
                                          {life.activeEducation.totalDaysStudied} / {life.activeEducation.duration} ngày
                                        </span>
                                      </div>
                                      <div className="bg-white/5 h-3 rounded-full overflow-hidden p-0.5 border border-white/5">
                                        <motion.div
                                          className="h-full bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                                          initial={{ width: 0 }}
                                          animate={{ width: `${Math.min(100, ((life.activeEducation.totalDaysStudied || 0) / life.activeEducation.duration) * 100)}%` }}
                                        />
                                      </div>
                                    </div>

                                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                                      <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                                          <Zap className="w-5 h-5" />
                                        </div>
                                        <div>
                                          <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Tốc độ tiếp thu</div>
                                          <div className="text-sm font-black text-white">x{(getStudySpeed() * (life.activeEducation.isIntensive ? 2 : 1)).toFixed(2)}</div>
                                        </div>
                                      </div>
                                      <div className="text-right">
                                        <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Dự kiến hoàn thành</div>
                                        <div className="text-sm font-black text-blue-400">~{Math.ceil((life.activeEducation.duration - (life.activeEducation.totalDaysStudied || 0)) / (getStudySpeed() * (life.activeEducation.isIntensive ? 2 : 1)))} ngày</div>
                                      </div>
                                    </div>

                                    {/* Buffs */}
                                    <div className="flex flex-wrap gap-2">
                                      {life.skills.includes('reading_books') && (
                                        <div className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-2">
                                          <Sparkles className="w-3 h-3 text-emerald-400" />
                                          <span className="text-[9px] font-black text-emerald-400 uppercase">Kỹ năng đọc (+15%)</span>
                                        </div>
                                      )}
                                      {life.skills.includes('systems_thinking') && (
                                        <div className="px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center gap-2">
                                          <Zap className="w-3 h-3 text-indigo-400" />
                                          <span className="text-[9px] font-black text-indigo-400 uppercase">Tư duy hệ thống (+5%)</span>
                                        </div>
                                      )}
                                    </div>
                                  </div>

                                  {/* Settings */}
                                  <div className="space-y-4">
                                    <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest px-1">Tùy chỉnh học tập</div>
                                    <div className="grid gap-3">
                                      <button
                                        onClick={toggleIntensiveStudy}
                                        className={`p-4 rounded-2xl border transition-all flex items-center justify-between group ${life.activeEducation.isIntensive ? 'bg-blue-500 border-blue-500 text-white shadow-lg' : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'}`}
                                      >
                                        <div className="flex items-center gap-3">
                                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${life.activeEducation.isIntensive ? 'bg-white/20' : 'bg-white/5'}`}>
                                            <Zap className="w-5 h-5" />
                                          </div>
                                          <div className="text-left">
                                            <div className="text-[11px] font-black uppercase tracking-wider">Học tăng cường (x2)</div>
                                            <div className={`text-[9px] font-bold ${life.activeEducation.isIntensive ? 'text-blue-100' : 'text-slate-500'}`}>Chi phí: 50.000đ / ngày</div>
                                          </div>
                                        </div>
                                        <div className={`w-10 h-5 rounded-full relative transition-colors ${life.activeEducation.isIntensive ? 'bg-white/30' : 'bg-white/10'}`}>
                                          <motion.div 
                                            animate={{ x: life.activeEducation.isIntensive ? 20 : 4 }}
                                            className="absolute top-1 w-3 h-3 rounded-full bg-white shadow-sm"
                                          />
                                        </div>
                                      </button>

                                      <button
                                        onClick={toggleEducationPause}
                                        className={`p-4 rounded-2xl border transition-all flex items-center justify-between group ${life.activeEducation.isPaused ? 'bg-orange-500 border-orange-500 text-white shadow-lg' : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'}`}
                                      >
                                        <div className="flex items-center gap-3">
                                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${life.activeEducation.isPaused ? 'bg-white/20' : 'bg-white/5'}`}>
                                            {life.activeEducation.isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
                                          </div>
                                          <div className="text-left">
                                            <div className="text-[11px] font-black uppercase tracking-wider">{life.activeEducation.isPaused ? 'Tiếp tục học' : 'Tạm nghỉ / Bảo lưu'}</div>
                                            <div className={`text-[9px] font-bold ${life.activeEducation.isPaused ? 'text-orange-100' : 'text-slate-500'}`}>Dừng tích lũy ngày học</div>
                                          </div>
                                        </div>
                                        <div className={`w-10 h-5 rounded-full relative transition-colors ${life.activeEducation.isPaused ? 'bg-white/30' : 'bg-white/10'}`}>
                                          <motion.div 
                                            animate={{ x: life.activeEducation.isPaused ? 20 : 4 }}
                                            className="absolute top-1 w-3 h-3 rounded-full bg-white shadow-sm"
                                          />
                                        </div>
                                      </button>
                                    </div>
                                  </div>
                                </div>

                                {/* Alerts & Exams within the current education section */}
                                <AnimatePresence>
                                  {(life.activeEducation.status === 'ready_for_exam' || life.activeEducation.status === 'failed_exam') && (
                                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`p-6 rounded-[32px] border ${life.activeEducation.status === 'failed_exam' ? 'bg-red-500/10 border-red-500/20' : 'bg-blue-500/10 border-blue-500/20'}`}>
                                      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                        <div className="flex items-center gap-4">
                                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${life.activeEducation.status === 'failed_exam' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400 animate-pulse'}`}>
                                            <GraduationCap className="w-7 h-7" />
                                          </div>
                                          <div className="text-left">
                                            <h4 className={`text-lg font-black uppercase tracking-tight ${life.activeEducation.status === 'failed_exam' ? 'text-red-400' : 'text-blue-400'}`}>
                                              {life.activeEducation.status === 'failed_exam' ? 'Kết quả không đạt' : 'Kỳ thi tốt nghiệp'}
                                            </h4>
                                            <p className="text-[10px] text-slate-500 font-bold max-w-md">
                                              {life.activeEducation.status === 'failed_exam' ? 'Bạn cần nộp lệ phí để thi lại hoặc cải thiện chỉ số để tăng tỷ lệ đỗ.' : 'Đã đến lúc kiểm tra những gì bạn đã học. Hãy chuẩn bị tâm lý thật tốt!'}
                                            </p>
                                          </div>
                                        </div>
                                        <div className="flex gap-3 w-full md:w-auto">
                                          <button
                                            onClick={life.activeEducation.status === 'ready_for_exam' ? takeEducationExam : retakeEducationExam}
                                            className={`flex-1 md:flex-none px-8 py-4 text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl transition-all active:scale-95 ${life.activeEducation.status === 'failed_exam' ? 'bg-red-500 text-white' : 'bg-blue-600 text-white'}`}
                                          >
                                            {life.activeEducation.status === 'ready_for_exam' ? 'Bắt đầu dự thi' : `Thi lại (${RETAKE_FEE.toLocaleString()}đ)`}
                                          </button>
                                          <button
                                            onClick={bribeEducationExam}
                                            className="px-6 py-4 bg-amber-500/20 hover:bg-amber-500/30 text-amber-500 text-[10px] font-black uppercase tracking-widest rounded-2xl border border-amber-500/30 transition-all active:scale-95"
                                          >
                                            Hối lộ (200k)
                                          </button>
                                        </div>
                                      </div>
                                    </motion.div>
                                  )}

                                  {life.activeEducation.status === 'awaiting_tuition' && (
                                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-[32px] border bg-red-500/10 border-red-500/20 shadow-xl shadow-red-500/5">
                                      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                        <div className="flex items-center gap-4">
                                          <div className="w-14 h-14 rounded-2xl bg-red-500/20 text-red-400 flex items-center justify-center">
                                            <Wallet className="w-7 h-7" />
                                          </div>
                                          <div className="text-left">
                                            <h4 className="text-lg font-black uppercase tracking-tight text-red-400">Hết hạn học phí</h4>
                                            <p className="text-[10px] text-slate-500 font-bold">Vui lòng nộp học phí kỳ tiếp theo để tiếp tục chương trình học.</p>
                                          </div>
                                        </div>
                                        <button
                                          onClick={payTuition}
                                          className="w-full md:w-auto px-10 py-4 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-red-500/20 transition-all hover:bg-red-500 active:scale-95 animate-pulse"
                                        >
                                          Đóng học phí ({Math.floor(EDUCATION_TYPES[life.activeEducation.level][life.activeEducation.type].cost / Math.ceil(life.activeEducation.duration / 90)).toLocaleString()}đ)
                                        </button>
                                      </div>
                                    </motion.div>
                                  )}

                                  {life.examState && !life.examState.isExamining && (
                                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-[32px] border bg-red-500/10 border-red-500/20 shadow-xl shadow-red-500/5">
                                      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                        <div className="flex items-center gap-4">
                                          <div className="w-14 h-14 rounded-2xl bg-red-500/20 text-red-400 flex items-center justify-center">
                                            <AlertTriangle className="w-7 h-7" />
                                          </div>
                                          <div className="text-left">
                                            <h4 className="text-lg font-black uppercase tracking-tight text-red-400">Kỳ thi định kỳ Lớp {life.examState.grade}</h4>
                                            <p className="text-[10px] text-slate-500 font-bold">Hoàn thành bài thi để có thể tiếp tục lên lớp.</p>
                                          </div>
                                        </div>
                                        <button
                                          onClick={() => setLife(prev => ({ ...prev, examState: prev.examState ? { ...prev.examState, isExamining: true } : null }))}
                                          className="w-full md:w-auto px-10 py-4 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-red-500/20 transition-all hover:bg-red-500 active:scale-95 animate-pulse"
                                        >
                                          Bắt đầu làm bài
                                        </button>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}

                    {/* Section 2: Enrollment Portal (Visible if NOT enrolled or if can upgrade) */}
                    <div className="space-y-4">
                      <button
                        onClick={() => setExpandedStudySection(expandedStudySection === 'enroll' ? 'none' : 'enroll')}
                        className={`w-full p-6 rounded-[32px] border transition-all flex items-center justify-between group ${expandedStudySection === 'enroll' ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-zinc-900 border-white/5 hover:border-white/20'}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${expandedStudySection === 'enroll' ? 'bg-emerald-500 text-white' : 'bg-white/5 text-slate-500'}`}>
                            <Sparkles className="w-6 h-6" />
                          </div>
                          <div className="text-left">
                            <h3 className="text-xl font-black text-white tracking-tight">Cổng Tuyển sinh</h3>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Lựa chọn con đường học vấn</span>
                              {!life.activeEducation && (
                                <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 text-[9px] font-black rounded-lg animate-pulse">Sẵn sàng</span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedStudySection === 'enroll' ? 'bg-emerald-500/20 text-emerald-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
                          <ArrowUpDown className="w-4 h-4" />
                        </div>
                      </button>

                      <AnimatePresence>
                        {expandedStudySection === 'enroll' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-2 pb-6">
                              {life.activeEducation ? (
                                <div className="p-8 bg-black/20 border border-dashed border-white/10 rounded-[32px] text-center">
                                  <p className="text-slate-500 font-bold italic text-sm">Bạn đang theo học một chương trình chính quy. Hãy hoàn thành nó trước khi đăng ký học vấn mới.</p>
                                </div>
                              ) : (
                                <div className="space-y-10">
                                  {/* 1. THPT */}
                                  {life.education === 'JuniorHigh' && (
                                    <div className="space-y-6">
                                      <div className="flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full w-fit">
                                        <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Tuyển sinh Trung học Phổ thông</span>
                                      </div>
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="bg-white/[0.03] border border-white/5 p-8 rounded-[32px] hover:border-blue-500/30 transition-all flex flex-col justify-between group">
                                          <div>
                                            <h3 className="text-2xl font-black text-white mb-2 group-hover:text-blue-400 transition-colors">THPT Công lập</h3>
                                            <p className="text-sm text-slate-400 mb-6">Chương trình chuẩn quốc gia, miễn phí học phí.</p>
                                          </div>
                                          <button onClick={() => startEducation('Highschool', 'Public')} className="w-full py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all">Nhập học ngay</button>
                                        </div>
                                        <div className="bg-white/[0.03] border border-white/5 p-8 rounded-[32px] hover:border-indigo-500/30 transition-all flex flex-col justify-between group">
                                          <div>
                                            <h3 className="text-2xl font-black text-white mb-2 group-hover:text-indigo-400 transition-colors">THPT Dân lập</h3>
                                            <p className="text-sm text-slate-400 mb-6">Học phí cao nhưng tăng nhẹ IQ/EQ mỗi tuần thông qua các hoạt động ngoại khóa.</p>
                                          </div>
                                          <button onClick={() => startEducation('Highschool', 'Private')} className="w-full py-4 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all">Nhập học (200tr)</button>
                                        </div>
                                      </div>
                                    </div>
                                  )}

                                  {/* 2. Đại học & Nghề */}
                                  {life.education === 'Highschool' && (
                                    <div className="space-y-6">
                                      <div className="flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full w-fit">
                                        <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Đại học & Đào tạo Nghề</span>
                                      </div>
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="bg-white/[0.03] border border-white/5 p-8 rounded-[32px] hover:border-blue-500/30 transition-all flex flex-col justify-between group">
                                          <div>
                                            <div className="flex justify-between items-start mb-6">
                                              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400">
                                                <GraduationCap className="w-7 h-7" />
                                              </div>
                                              <div className="text-right">
                                                <div className="text-[10px] text-slate-500 font-black uppercase mb-1">Thời gian</div>
                                                <div className="text-lg font-black text-white">600 ngày</div>
                                              </div>
                                            </div>
                                            <h3 className="text-2xl font-black text-white mb-2 group-hover:text-blue-400 transition-colors">Đại học Chính quy</h3>
                                            <p className="text-sm text-slate-400 leading-relaxed mb-6">Mở khóa các vị trí quản lý và chuyên gia cao cấp với mức lương hấp dẫn.</p>
                                            <div className="space-y-2 mb-8 text-[11px] font-bold">
                                              <div className="flex justify-between"><span className="text-slate-500">Công lập:</span><span className="text-emerald-400">100tr</span></div>
                                              <div className="flex justify-between"><span className="text-slate-500">Dân lập:</span><span className="text-indigo-400">400tr</span></div>
                                            </div>
                                          </div>
                                          <div className="grid grid-cols-2 gap-3">
                                            <button onClick={() => startEducation('University', 'Public')} className="py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all">Công lập</button>
                                            <button onClick={() => startEducation('University', 'Private')} className="py-4 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all">Dân lập</button>
                                          </div>
                                        </div>

                                        <div className="bg-white/[0.03] border border-white/5 p-8 rounded-[32px] hover:border-orange-500/30 transition-all flex flex-col justify-between group">
                                          <div>
                                            <div className="flex justify-between items-start mb-6">
                                              <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-400">
                                                <Briefcase className="w-7 h-7" />
                                              </div>
                                              <div className="text-right">
                                                <div className="text-[10px] text-slate-500 font-black uppercase mb-1">Thời gian</div>
                                                <div className="text-lg font-black text-white">300 ngày</div>
                                              </div>
                                            </div>
                                            <h3 className="text-2xl font-black text-white mb-2 group-hover:text-orange-400 transition-colors">Trung cấp / Nghề</h3>
                                            <p className="text-sm text-slate-400 leading-relaxed mb-6">Tập trung kỹ năng tay nghề, thời gian đào tạo ngắn, nhanh chóng tham gia thị trường lao động.</p>
                                            <div className="space-y-2 mb-8 text-[11px] font-bold">
                                              <div className="flex justify-between"><span className="text-slate-500">Công lập:</span><span className="text-emerald-400">40tr</span></div>
                                              <div className="flex justify-between"><span className="text-slate-500">Dân lập:</span><span className="text-orange-400">120tr</span></div>
                                            </div>
                                          </div>
                                          <div className="grid grid-cols-2 gap-3">
                                            <button onClick={() => startEducation('Vocational', 'Public')} className="py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all">Công lập</button>
                                            <button onClick={() => startEducation('Vocational', 'Private')} className="py-4 bg-orange-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all">Dân lập</button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  )}

                                  {/* 3. Tiến sĩ */}
                                  {life.education === 'University' && (
                                    <div className="space-y-6">
                                      <div className="flex items-center gap-2 px-4 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-full w-fit">
                                        <span className="text-[9px] font-black text-purple-400 uppercase tracking-widest">Nghiên cứu sinh Tiến sĩ</span>
                                      </div>
                                      <div className="bg-gradient-to-br from-purple-900/20 to-zinc-900 border border-purple-500/30 p-8 rounded-[40px] flex flex-col md:flex-row justify-between items-center gap-8 group">
                                        <div className="flex-1">
                                          <h3 className="text-3xl font-black text-white mb-2 group-hover:text-purple-400 transition-colors">Tiến sĩ / PHD</h3>
                                          <p className="text-sm text-slate-400 mb-6 max-w-lg">Đỉnh cao tri thức. Yêu cầu nỗ lực và IQ cực cao nhưng mở ra cơ hội trở thành chuyên gia đầu ngành hoặc CEO.</p>
                                          <div className="flex gap-8">
                                            <div><span className="text-[10px] text-slate-500 uppercase block mb-1">Thời gian</span><span className="text-xl font-black text-white">450 ngày</span></div>
                                            <div><span className="text-[10px] text-slate-500 uppercase block mb-1">Lệ phí tuyển sinh</span><span className="text-xl font-black text-purple-400">150tr - 600tr</span></div>
                                          </div>
                                        </div>
                                        <div className="flex flex-col gap-3 w-full md:w-auto">
                                          <button onClick={() => startEducation('PHD', 'Public')} className="px-10 py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl">Hệ Công lập</button>
                                          <button onClick={() => startEducation('PHD', 'Private')} className="px-10 py-4 bg-purple-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl">Hệ Dân lập</button>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>

                )}

                {activeTab === 'library' && (
                  <motion.div
                    key="library"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6 sm:space-y-8 pb-10"
                  >
                    {/* Active Learning Progress Tracker */}
                    {life.activeLearning && (
                      <div className="bg-gradient-to-br from-blue-600/20 to-zinc-900 border border-blue-500/30 p-6 sm:p-8 rounded-[32px] shadow-xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-[50px] rounded-full -mr-16 -mt-16 group-hover:bg-blue-500/10 transition-all" />
                        <div className="relative z-10">
                          <div className="flex justify-between items-start mb-6">
                            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400">
                              <BookOpen className="w-6 h-6" />
                            </div>
                            <div className="text-right">
                              <div className="text-[10px] text-slate-500 font-black uppercase mb-1">Tiến độ học</div>
                              <div className="text-lg font-black text-white font-mono">
                                {Math.round(((life.activeLearning.progress || 0) / life.activeLearning.duration) * 100)}%
                              </div>
                            </div>
                          </div>
                          
                          <h3 className="text-2xl font-black text-white mb-1 tracking-tight">
                            {SKILLS.find(s => s.id === life.activeLearning?.skillId)?.name}
                          </h3>
                          <p className="text-[10px] text-blue-500/80 font-bold uppercase tracking-[0.2em] mb-6">Đang nghiên cứu chuyên sâu</p>
                          
                          <div className="space-y-4">
                            <div className="bg-white/5 h-2.5 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                                initial={{ width: 0 }}
                                animate={{ width: `${Math.min(100, ((life.activeLearning.progress || 0) / life.activeLearning.duration) * 100)}%` }}
                              />
                            </div>
                            
                            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                              <div className="flex flex-col">
                                <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Thời gian còn lại</span>
                                <span className="text-sm font-black text-white">~{Math.ceil((life.activeLearning.duration - (life.activeLearning.progress || 0)) / getStudySpeed())} ngày</span>
                              </div>
                              {life.activeLearning.status === 'ready_for_exam' ? (
                                <button
                                  onClick={takeSkillExam}
                                  className="px-6 py-2.5 bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all animate-pulse"
                                >
                                  Thi lấy chứng chỉ
                                </button>
                              ) : life.activeLearning.status === 'failed_exam' ? (
                                <button
                                  onClick={retakeSkillExam}
                                  className="px-6 py-2.5 bg-red-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-red-500/20 hover:scale-105 active:scale-95 transition-all"
                                >
                                  Thi lại ({RETAKE_FEE.toLocaleString()}đ)
                                </button>
                              ) : (
                                <div className="text-[9px] text-blue-400 font-black uppercase tracking-widest bg-blue-500/10 px-3 py-1.5 rounded-lg border border-blue-500/20">
                                  Đang học tập...
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Section 1: Skills & Certifications */}
                    <div className="space-y-4">
                      <button
                        onClick={() => setExpandedLibrarySection(expandedLibrarySection === 'skills' ? 'none' : 'skills')}
                        className={`w-full p-6 rounded-[32px] border transition-all flex items-center justify-between group ${expandedLibrarySection === 'skills' ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-zinc-900 border-white/5 hover:border-white/20'}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${expandedLibrarySection === 'skills' ? 'bg-emerald-500 text-white' : 'bg-white/5 text-slate-500'}`}>
                            <GraduationCap className="w-6 h-6" />
                          </div>
                          <div className="text-left">
                            <h3 className="text-xl font-black text-white tracking-tight">Kỹ năng & Chứng chỉ</h3>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Khóa học mở rộng</span>
                              <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 text-[9px] font-black rounded-lg">
                                {SKILLS.filter(s => {
                                  const freelanceSkillIds = [
                                    'reading_books', 'systems_thinking', 'time_management', 'singing_skill', 'driving_a1', 'driving_b2',
                                    'english_basic', 'english_comm', 'english_ielts',
                                    'office_basic', 'office_pro', 'design_basic', 'design_graphic',
                                    'marketing_digital', 'coding_logic', 'coding_basic', 'coding_fullstack'
                                  ];
                                  return s.cost > 0 && freelanceSkillIds.includes(s.id) && !life.skills.includes(s.id);
                                }).length} mới
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedLibrarySection === 'skills' ? 'bg-emerald-500/20 text-emerald-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
                          <ArrowUpDown className="w-4 h-4" />
                        </div>
                      </button>

                      <AnimatePresence>
                        {expandedLibrarySection === 'skills' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 pb-6">
                              {SKILLS.filter(s => {
                                const freelanceSkillIds = [
                                  'reading_books', 'systems_thinking', 'time_management', 'singing_skill', 'driving_a1', 'driving_b2',
                                  'english_basic', 'english_comm', 'english_ielts',
                                  'office_basic', 'office_pro', 'design_basic', 'design_graphic',
                                  'marketing_digital', 'coding_logic', 'coding_basic', 'coding_fullstack'
                                ];
                                return s.cost > 0 && freelanceSkillIds.includes(s.id);
                              }).sort((a, b) => a.cost - b.cost).map(skill => {
                                const isLearned = life.skills.includes(skill.id);
                                const isLearning = life.activeLearning?.skillId === skill.id;
                                const prereqMet = !skill.prerequisiteSkillId || life.skills.includes(skill.prerequisiteSkillId);
                                const canAfford = life.money >= skill.cost;
                                const prereqSkill = skill.prerequisiteSkillId ? SKILLS.find(s => s.id === skill.prerequisiteSkillId) : null;

                                return (
                                  <div key={skill.id} className={`group p-6 rounded-[28px] border transition-all ${isLearned ? 'bg-emerald-500/5 border-emerald-500/20' : isLearning ? 'bg-blue-500/5 border-blue-500/20' : !prereqMet ? 'bg-black/20 border-white/[0.01] opacity-50' : 'bg-white/[0.03] border-white/5 hover:border-emerald-500/40'}`}>
                                    <div className="flex justify-between items-start mb-6">
                                      <div>
                                        <h4 className="text-lg font-black text-white group-hover:text-emerald-400 transition-colors">{skill.name}</h4>
                                        {skill.buffDesc && (
                                          <p className="text-[10px] text-orange-400/80 font-bold italic mt-1">✦ {skill.buffDesc}</p>
                                        )}
                                      </div>
                                      {!isLearned && (
                                        <div className="text-sm font-black text-emerald-400 font-mono">{(skill.cost / 1000).toLocaleString()}k</div>
                                      )}
                                    </div>

                                    <div className="flex flex-wrap gap-3 mb-6">
                                      <div className="flex items-center gap-1.5">
                                        <Clock className="w-3 h-3 text-slate-500" />
                                        <span className="text-[10px] text-slate-400 font-bold uppercase">{skill.duration} ngày</span>
                                      </div>
                                      {prereqSkill && (
                                        <div className="flex items-center gap-1.5">
                                          <div className={`w-1.5 h-1.5 rounded-full ${prereqMet ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                          <span className={`text-[10px] font-bold ${prereqMet ? 'text-slate-400' : 'text-red-400'}`}>Cần: {prereqSkill.name}</span>
                                        </div>
                                      )}
                                    </div>

                                    {isLearned ? (
                                      <div className="w-full py-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center gap-2">
                                        <Check className="w-4 h-4 text-emerald-500" />
                                        <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Đã sở hữu</span>
                                      </div>
                                    ) : (
                                      <button
                                        onClick={() => startLearningSkill(skill)}
                                        disabled={!prereqMet || !canAfford || !!life.activeLearning}
                                        className={`w-full py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${prereqMet && canAfford && !life.activeLearning
                                          ? 'bg-white text-black hover:scale-[1.02] active:scale-95 shadow-lg'
                                          : 'bg-white/5 text-slate-600 cursor-not-allowed'
                                          }`}
                                      >
                                        {life.activeLearning ? 'Đang bận' : !prereqMet ? 'Chưa đủ điều kiện' : 'Đăng ký ngay'}
                                      </button>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Section 2: Bookstore */}
                    <div className="space-y-4">
                      <button
                        onClick={() => setExpandedLibrarySection(expandedLibrarySection === 'books' ? 'none' : 'books')}
                        className={`w-full p-6 rounded-[32px] border transition-all flex items-center justify-between group ${expandedLibrarySection === 'books' ? 'bg-orange-500/10 border-orange-500/30' : 'bg-zinc-900 border-white/5 hover:border-white/20'}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${expandedLibrarySection === 'books' ? 'bg-orange-500 text-white' : 'bg-white/5 text-slate-500'}`}>
                            <Sparkles className="w-6 h-6" />
                          </div>
                          <div className="text-left">
                            <h3 className="text-xl font-black text-white tracking-tight">Nhà sách Tri thức</h3>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Sách & Vật phẩm đặc biệt</span>
                              <span className="px-1.5 py-0.5 bg-orange-500/20 text-orange-400 text-[9px] font-black rounded-lg">
                                {life.availableBooks.filter(book => !life.assets.some(a => a.name === book.name)).length} cuốn
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedLibrarySection === 'books' ? 'bg-orange-500/20 text-orange-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
                          <ArrowUpDown className="w-4 h-4" />
                        </div>
                      </button>

                      <AnimatePresence>
                        {expandedLibrarySection === 'books' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-6 pt-2 pb-6">
                              {/* Bookstore Filters */}
                              <div className="flex flex-wrap items-center gap-3 px-2">
                                <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/5">
                                  {['All', 'Science', 'Arts', 'Finance', 'Literature'].map(cat => (
                                    <button
                                      key={cat}
                                      onClick={() => setBookCategoryFilter(cat)}
                                      className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${bookCategoryFilter === cat ? 'bg-orange-500 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                                    >
                                      {cat === 'All' ? 'Tất cả' : cat === 'Science' ? 'Khoa học' : cat === 'Arts' ? 'Tâm lý' : cat === 'Finance' ? 'Tài chính' : 'Văn học'}
                                    </button>
                                  ))}
                                </div>
                                <span className="text-[10px] text-slate-600 font-bold uppercase tracking-tighter ml-auto italic pr-2">Sách sẽ biến mất vĩnh viễn sau khi mua/đọc xong</span>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {life.availableBooks
                                  .filter(book => bookCategoryFilter === 'All' || book.category === bookCategoryFilter)
                                  .filter(book => !life.assets.some(a => a.name === book.name))
                                  .filter(book => !life.readBookNames.includes(book.name))
                                  .map(book => {
                                    const canAfford = life.money >= book.price;
                                    const isOwned = life.assets.some(a => a.name === book.name);
                                    const hasPrereq = book.rewardSkillId ? (() => {
                                      const skill = SKILLS.find(s => s.id === book.rewardSkillId);
                                      return !skill?.prerequisiteSkillId || life.skills.includes(skill.prerequisiteSkillId);
                                    })() : true;
                                    const prereqName = book.rewardSkillId ? (() => {
                                      const skill = SKILLS.find(s => s.id === book.rewardSkillId);
                                      if (!skill?.prerequisiteSkillId) return null;
                                      return SKILLS.find(s => s.id === skill.prerequisiteSkillId)?.name;
                                    })() : null;

                                    return (
                                      <div key={book.id} className={`group p-6 rounded-[32px] border transition-all flex flex-col justify-between ${isOwned ? 'bg-black/20 border-white/[0.01] opacity-50' : 'bg-white/[0.03] border-white/5 hover:border-orange-500/40'}`}>
                                        <div className="mb-6">
                                          <div className="flex justify-between items-start mb-4">
                                            <div className="flex gap-4">
                                              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${book.type === 'Book_IQ' ? 'bg-blue-500/10 text-blue-400' : book.type === 'Book_EQ' ? 'bg-pink-500/10 text-pink-400' : 'bg-orange-500/10 text-orange-400'}`}>
                                                <Sparkles className="w-7 h-7" />
                                              </div>
                                              <div>
                                                <h4 className="text-lg font-black text-white leading-tight group-hover:text-orange-400 transition-colors">{book.name}</h4>
                                                <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">
                                                  {book.category === 'Science' ? 'Khoa học' : book.category === 'Arts' ? 'Tâm lý' : book.category === 'Finance' ? 'Tài chính' : 'Văn học'}
                                                </div>
                                              </div>
                                            </div>
                                            <div className="text-emerald-400 font-mono font-black text-base">{(book.price / 1000).toLocaleString()}k</div>
                                          </div>

                                          <div className="space-y-2">
                                            {book.impact && (
                                              <div className={`text-[10px] font-black uppercase flex items-center gap-2 ${book.type === 'Book_IQ' ? 'text-blue-400' : 'text-pink-400'}`}>
                                                <div className={`w-1.5 h-1.5 rounded-full ${book.type === 'Book_IQ' ? 'bg-blue-400' : 'bg-pink-400'}`} />
                                                Chỉ số: +{book.impact} {book.type === 'Book_IQ' ? 'IQ' : 'EQ'}
                                              </div>
                                            )}
                                            {book.rewardSkillId && (
                                              <div className="text-[10px] text-orange-400 font-black uppercase flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                                                Mở khóa: {SKILLS.find(s => s.id === book.rewardSkillId)?.name}
                                              </div>
                                            )}
                                            {!hasPrereq && prereqName && (
                                              <div className="text-red-400/80 text-[9px] font-black uppercase italic flex items-center gap-2">
                                                <AlertTriangle className="w-3 h-3" /> Yêu cầu: {prereqName}
                                              </div>
                                            )}
                                          </div>
                                        </div>

                                        {isOwned ? (
                                          <div className="w-full py-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center gap-2">
                                            <Check className="w-4 h-4 text-slate-500" />
                                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Đã mua</span>
                                          </div>
                                        ) : (
                                          <button
                                            onClick={() => buyAsset(book)}
                                            disabled={!canAfford || !hasPrereq}
                                            className={`w-full py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${canAfford && hasPrereq
                                              ? 'bg-white text-black hover:scale-[1.02] active:scale-95 shadow-lg'
                                              : 'bg-white/5 text-slate-600 cursor-not-allowed'
                                              }`}
                                          >
                                            {!hasPrereq ? 'Chưa đủ trình độ' : canAfford ? 'Mua sách ngay' : 'Không đủ tiền'}
                                          </button>
                                        )}
                                      </div>
                                    );
                                  })}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'career' && (
                  <motion.div
                    key="career"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6 sm:space-y-8 pb-10"
                  >
                    {/* Current Employment Status */}
                    {(life.currentJob || life.currentPartTime) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        {life.currentJob && (
                          <div className="bg-gradient-to-br from-primary-900/20 to-zinc-900 border border-primary-500/30 p-6 sm:p-8 rounded-[32px] shadow-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 blur-[50px] rounded-full -mr-16 -mt-16 group-hover:bg-primary-500/10 transition-all" />
                            <div className="relative z-10">
                              <div className="flex justify-between items-start mb-6">
                                <div className="w-12 h-12 bg-primary-500/10 rounded-2xl flex items-center justify-center text-primary-400">
                                  <Briefcase className="w-6 h-6" />
                                </div>
                                <div className="text-right">
                                  <div className="text-[10px] text-slate-500 font-black uppercase mb-1">Thâm niên</div>
                                  <div className="text-lg font-black text-white font-mono">{life.jobExperience[life.currentJob.id] || 0} ngày</div>
                                </div>
                              </div>
                              <h3 className="text-2xl font-black text-white mb-1 tracking-tight">{life.currentJob.name}</h3>
                              <p className="text-[10px] text-primary-500/80 font-bold uppercase tracking-[0.2em] mb-6">Nhân viên chính thức</p>
                              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                                <div className="flex flex-col">
                                  <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Thu nhập ngày</span>
                                  <span className="text-xl font-black text-emerald-400 font-mono">{(life.currentJob.salary * (1 + Math.max(0, (life.iq - 100) * 0.001))).toLocaleString()}đ</span>
                                </div>
                                <button
                                  onClick={() => {
                                    setConfirmDialog({
                                      title: "Nghỉ việc",
                                      message: "Bạn có chắc chắn muốn thôi việc? Các quyền lợi và thâm niên sẽ bị mất.",
                                      onConfirm: () => {
                                        setLife(prev => ({
                                          ...prev,
                                          currentJob: null,
                                          history: [...prev.history, `[Ngày ${prev.time}] Đã thôi việc tại ${prev.currentJob?.name}.`].slice(-50)
                                        }));
                                        setConfirmDialog(null);
                                      }
                                    });
                                  }}
                                  className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-all"
                                >
                                  <RotateCcw className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                        {life.currentPartTime && (
                          <div className="bg-zinc-900 border border-emerald-500/20 p-6 sm:p-8 rounded-[32px] shadow-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[50px] rounded-full -mr-16 -mt-16 group-hover:bg-emerald-500/10 transition-all" />
                            <div className="relative z-10">
                              <div className="flex justify-between items-start mb-6">
                                <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400">
                                  <Zap className="w-6 h-6" />
                                </div>
                                <div className="text-right">
                                  <div className="text-[10px] text-slate-500 font-black uppercase mb-1">Thời hạn còn</div>
                                  <div className="text-lg font-black text-white font-mono">{Math.max(0, life.currentPartTime.duration - (life.time - (life.currentPartTime.startTime || 0)))} ngày</div>
                                </div>
                              </div>
                              <h3 className="text-2xl font-black text-white mb-1 tracking-tight">{life.currentPartTime.name}</h3>
                              <p className="text-[10px] text-emerald-500/80 font-bold uppercase tracking-[0.2em] mb-6">Công việc Freelance</p>
                              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                                <div className="flex flex-col">
                                  <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Thu nhập ngày</span>
                                  <span className="text-xl font-black text-emerald-400 font-mono">{life.currentPartTime.salary.toLocaleString()}đ</span>
                                </div>
                                <button
                                  onClick={quitPartTimeJob}
                                  className="p-3 bg-white/5 hover:bg-white/10 text-slate-400 rounded-xl transition-all"
                                >
                                  <RotateCcw className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Pending Application Progress */}
                    {life.pendingJobApplication && (
                      <div className="bg-zinc-900 border border-white/5 p-6 sm:p-8 rounded-[32px] shadow-xl">
                        <div className="flex items-center gap-4 mb-6">
                          <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 relative">
                            <Clock className="w-6 h-6" />
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-ping" />
                          </div>
                          <div>
                            <h3 className="text-xl font-black text-white tracking-tight">Hồ sơ đang xử lý</h3>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Ứng tuyển tại {JOBS.find(j => j.id === life.pendingJobApplication?.jobId)?.name}</p>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <div className="flex justify-between items-end">
                            <div className="text-[10px] text-blue-400 font-black uppercase tracking-widest">Trạng thái hiện tại</div>
                            <div className="text-sm font-black text-white uppercase">
                              {life.pendingJobApplication.status === 'pending' ? 'Đang xét duyệt hồ sơ' :
                                life.pendingJobApplication.status === 'interview_ready' ? 'Đã có lịch phỏng vấn' :
                                  life.pendingJobApplication.status === 'accepted' ? 'Đã được nhận việc' : 'Bị từ chối'}
                            </div>
                          </div>
                          <div className="bg-white/5 h-2 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                              initial={{ width: 0 }}
                              animate={{
                                width: life.pendingJobApplication.status === 'pending' ? '40%' :
                                  life.pendingJobApplication.status === 'interview_ready' ? '70%' : '100%'
                              }}
                            />
                          </div>

                          <div className="flex gap-3">
                            {life.pendingJobApplication.status === 'interview_ready' && (
                              <button onClick={startInterview} className="flex-1 py-4 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-blue-500/20 transition-all active:scale-95">Tham gia phỏng vấn</button>
                            )}
                            {life.pendingJobApplication.status === 'rejected' && (
                              <button onClick={retakeJobInterview} className="flex-1 py-4 bg-zinc-800 hover:bg-zinc-700 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all active:scale-95">Thi lại phỏng vấn ({RETAKE_FEE.toLocaleString()}đ)</button>
                            )}
                            <button onClick={dismissJobApplication} className="px-6 py-4 bg-white/5 hover:bg-white/10 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all">Hủy đơn</button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Collapsible Labor Market Section */}
                    <div className="space-y-4">
                      <button
                        onClick={() => setExpandedCareerSection(expandedCareerSection === 'main' ? 'none' : 'main')}
                        className={`w-full p-6 rounded-[32px] border transition-all flex items-center justify-between group ${expandedCareerSection === 'main' ? 'bg-primary-500/10 border-primary-500/30' : 'bg-zinc-900 border-white/5 hover:border-white/20'}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${expandedCareerSection === 'main' ? 'bg-primary-500 text-white' : 'bg-white/5 text-slate-500'}`}>
                            <Building2 className="w-6 h-6" />
                          </div>
                          <div className="text-left">
                            <h3 className="text-xl font-black text-white tracking-tight">Thị trường Lao động</h3>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Việc làm chính quy</span>
                              <span className="px-1.5 py-0.5 bg-primary-500/20 text-primary-400 text-[9px] font-black rounded-lg">{sortedJobs.length}</span>
                            </div>
                          </div>
                        </div>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedCareerSection === 'main' ? 'bg-primary-500/20 text-primary-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
                          <ArrowUpDown className="w-4 h-4" />
                        </div>
                      </button>

                      <AnimatePresence>
                        {expandedCareerSection === 'main' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-6 pt-2 pb-6">
                              {/* Market Filters */}
                              <div className="flex flex-wrap items-center justify-between gap-4">
                                <div className="flex flex-wrap gap-2">
                                  {(['All', 'JuniorHigh', 'Highschool', 'Vocational', 'University', 'PHD'] as (EducationLevel | 'All')[]).map(edu => (
                                    <button
                                      key={edu}
                                      onClick={() => setJobEduFilter(edu)}
                                      className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${jobEduFilter === edu ? 'bg-primary-500 text-white' : 'bg-white/5 text-slate-500 hover:bg-white/10'}`}
                                    >
                                      {edu === 'All' ? 'Tất cả' :
                                        edu === 'JuniorHigh' ? 'Cấp 2' :
                                          edu === 'Highschool' ? 'Cấp 3' :
                                            edu === 'Vocational' ? 'Trung cấp' :
                                              edu === 'University' ? 'Đại học' : 'Tiến sĩ'}
                                    </button>
                                  ))}
                                </div>

                                <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/5">
                                  {(['salary', 'education', 'fee'] as const).map(sort => (
                                    <button
                                      key={sort}
                                      onClick={() => setJobSort(sort)}
                                      className={`px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-tighter transition-all ${jobSort === sort ? 'bg-zinc-800 text-primary-400 shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                                    >
                                      {sort === 'salary' ? 'Lương cao' : sort === 'education' ? 'Học vấn' : 'Lệ phí'}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {sortedJobs.map((job) => {
                                  const eduRanks: Record<EducationLevel, number> = { 'JuniorHigh': 0, 'Highschool': 1, 'Vocational': 2, 'University': 3, 'PHD': 4 };
                                  const isEduQualified = eduRanks[life.education] >= eduRanks[job.requiredEducation];
                                  const hasSkill = !job.requiredSkill || life.skills.includes(job.requiredSkill);
                                  const isFullyQualified = isEduQualified && hasSkill;

                                  return (
                                    <div
                                      key={job.id}
                                      className={`group p-6 rounded-[28px] border transition-all ${isFullyQualified ? 'bg-white/[0.03] border-white/5 hover:border-primary-500/40' : 'bg-black/20 border-white/[0.02] opacity-60'}`}
                                    >
                                      <div className="flex justify-between items-start mb-6">
                                        <div>
                                          <h4 className="text-lg font-black text-white group-hover:text-primary-400 transition-colors">{job.name}</h4>
                                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">{job.company}</p>
                                        </div>
                                        <div className="text-right">
                                          <div className="text-sm font-black text-emerald-400 font-mono">{job.salary.toLocaleString()}đ</div>
                                          <div className="text-[8px] text-slate-600 font-bold uppercase tracking-tighter">Lương/ngày</div>
                                        </div>
                                      </div>

                                      <div className="space-y-2.5 mb-6">
                                        <div className="flex items-center gap-2">
                                          <GraduationCap className={`w-3.5 h-3.5 ${isEduQualified ? 'text-emerald-400' : 'text-red-400'}`} />
                                          <span className={`text-[10px] font-bold ${isEduQualified ? 'text-slate-400' : 'text-red-400'}`}>
                                            Yêu cầu: {job.requiredEducation === 'JuniorHigh' ? 'Cấp 2' : job.requiredEducation === 'Highschool' ? 'Cấp 3' : job.requiredEducation === 'Vocational' ? 'Trung cấp' : job.requiredEducation === 'University' ? 'Đại học' : 'Tiến sĩ'}
                                          </span>
                                        </div>
                                        {job.requiredSkill && (
                                          <div className="flex items-center gap-2">
                                            <Award className={`w-3.5 h-3.5 ${hasSkill ? 'text-emerald-400' : 'text-red-400'}`} />
                                            <span className={`text-[10px] font-bold ${hasSkill ? 'text-slate-400' : 'text-red-400'}`}>
                                              Kỹ năng: {SKILLS.find(s => s.id === job.requiredSkill)?.name}
                                            </span>
                                          </div>
                                        )}
                                        {job.requiredAssetTypes && job.requiredAssetTypes.map(type => {
                                          const hasAsset = life.assets.some(a => a.type === type);
                                          const label = type.startsWith('Apparel_Worker') ? 'Đồ bảo hộ' :
                                                        type.startsWith('Apparel_Office') ? 'Trang phục công sở' :
                                                        type.startsWith('Apparel_Formal') ? 'Âu phục cao cấp' :
                                                        type.startsWith('Apparel_Basic') ? 'Trang phục tự do' :
                                                        type.startsWith('Vehicle_Motorbike') ? 'Xe máy' :
                                                        type.startsWith('Vehicle_Car') ? 'Xe ô tô' :
                                                        type.startsWith('Vehicle_Truck') ? 'Xe tải' :
                                                        type === 'House' ? 'Sở hữu nhà' : type;
                                          return (
                                            <div key={type} className="flex items-center gap-2">
                                              {type.startsWith('Apparel') ? <Shirt className={`w-3.5 h-3.5 ${hasAsset ? 'text-emerald-400' : 'text-red-400'}`} /> : 
                                               type.startsWith('Vehicle') ? <CarIcon className={`w-3.5 h-3.5 ${hasAsset ? 'text-emerald-400' : 'text-red-400'}`} /> :
                                               <Home className={`w-3.5 h-3.5 ${hasAsset ? 'text-emerald-400' : 'text-red-400'}`} />}
                                              <span className={`text-[10px] font-bold ${hasAsset ? 'text-slate-400' : 'text-red-400'}`}>
                                                Yêu cầu: {label}
                                              </span>
                                            </div>
                                          );
                                        })}
                                        {job.applicationFee && (
                                          <div className="flex items-center gap-2">
                                            <Wallet className="w-3.5 h-3.5 text-slate-500" />
                                            <span className="text-[10px] font-bold text-slate-400">
                                              Lệ phí: {job.applicationFee.toLocaleString()}đ
                                            </span>
                                          </div>
                                        )}
                                      </div>

                                      <button
                                        disabled={!isFullyQualified || life.pendingJobApplication !== null || life.currentJob?.id === job.id}
                                        onClick={() => applyJob(job)}
                                        className={`w-full py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${isFullyQualified
                                          ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/10 hover:scale-[1.02] active:scale-95'
                                          : 'bg-white/5 text-slate-600 cursor-not-allowed'
                                          }`}
                                      >
                                        {life.currentJob?.id === job.id ? 'Đang làm việc' : 'Nộp hồ sơ'}
                                      </button>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Collapsible Freelance Section */}
                    <div className="space-y-4">
                      <button
                        onClick={() => setExpandedCareerSection(expandedCareerSection === 'freelance' ? 'none' : 'freelance')}
                        className={`w-full p-6 rounded-[32px] border transition-all flex items-center justify-between group ${expandedCareerSection === 'freelance' ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-zinc-900 border-white/5 hover:border-white/20'}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${expandedCareerSection === 'freelance' ? 'bg-emerald-500 text-white' : 'bg-white/5 text-slate-500'}`}>
                            <Zap className="w-6 h-6" />
                          </div>
                          <div className="text-left">
                            <h3 className="text-xl font-black text-white tracking-tight">Việc làm Freelance</h3>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Việc làm tự do ngắn hạn</span>
                              <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 text-[9px] font-black rounded-lg">{life.availablePartTimeJobs.length}</span>
                            </div>
                          </div>
                        </div>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedCareerSection === 'freelance' ? 'bg-emerald-500/20 text-emerald-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
                          <ArrowUpDown className="w-4 h-4" />
                        </div>
                      </button>

                      <AnimatePresence>
                        {expandedCareerSection === 'freelance' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-6 pt-2 pb-6">
                              {/* Freelance Header Actions */}
                              <div className="flex items-center justify-between px-2">
                                <div className="flex items-center gap-4">
                                    <button
                                      onClick={() => {
                                        if (!life.skills.includes('time_management')) {
                                          showNotification("Bạn cần hoàn thành khóa học 'Quản lý thời gian & Tự động hóa' trong Thư viện để mở khóa tính năng này!");
                                          return;
                                        }
                                        setLife(prev => ({ ...prev, autoFreelance: !prev.autoFreelance }));
                                      }}
                                      className={`flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all ${life.autoFreelance ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20' : life.skills.includes('time_management') ? 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10' : 'bg-zinc-800/50 border-white/5 text-slate-600 cursor-not-allowed'}`}
                                    >
                                      <div className={`w-2 h-2 rounded-full ${life.autoFreelance ? 'bg-white animate-pulse' : 'bg-slate-600'}`} />
                                      <span className="text-[10px] font-black uppercase tracking-widest">Auto Freelance</span>
                                      {!life.skills.includes('time_management') && <Sparkles className="w-3 h-3 text-blue-400 ml-1" />}
                                    </button>
                                  {life.skills.includes('time_management') && (
                                    <div className="text-[9px] text-emerald-500 font-bold uppercase tracking-tight">Cài đặt: Cao nhất</div>
                                  )}
                                </div>
                                <button
                                  onClick={refreshBrokerJobs}
                                  className="flex items-center gap-2 text-[10px] font-black text-slate-500 hover:text-white transition-colors group"
                                >
                                  <RotateCcw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
                                  THUÊ MÔI GIỚI ({BROKER_FEE.toLocaleString()}đ)
                                </button>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {life.availablePartTimeJobs.map((job) => {
                                  const hasSkill = !job.requiredSkill || life.skills.includes(job.requiredSkill);
                                  const hasAssets = !job.requiredAssetTypes || job.requiredAssetTypes.every(type => life.assets.some(a => a.type === type));
                                  const isQualified = hasSkill && hasAssets;

                                  return (
                                    <div
                                      key={job.id}
                                      className={`group p-6 rounded-[28px] border transition-all ${isQualified ? 'bg-white/[0.03] border-white/5 hover:border-emerald-500/40' : 'bg-black/20 border-white/[0.01] opacity-60'}`}
                                    >
                                      <div className="flex justify-between items-start mb-6">
                                        <h4 className="text-lg font-black text-white group-hover:text-emerald-400 transition-colors">{job.name}</h4>
                                        <div className="text-right">
                                          <div className="text-sm font-black text-emerald-400 font-mono">{job.salary.toLocaleString()}đ</div>
                                          <div className="text-[8px] text-slate-600 font-bold uppercase tracking-tighter">Tổng thù lao</div>
                                        </div>
                                      </div>

                                      <div className="space-y-2.5 mb-6">
                                        <div className="flex items-center gap-2">
                                          <Clock className="w-3.5 h-3.5 text-slate-500" />
                                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Thời hạn: {job.duration} ngày</span>
                                        </div>
                                        {job.requiredSkill && (
                                          <div className="flex items-center gap-2">
                                            <Award className={`w-3.5 h-3.5 ${hasSkill ? 'text-emerald-400' : 'text-red-400'}`} />
                                            <span className={`text-[10px] font-bold ${hasSkill ? 'text-slate-400' : 'text-red-400'}`}>
                                              Kỹ năng: {SKILLS.find(s => s.id === job.requiredSkill)?.name}
                                            </span>
                                          </div>
                                        )}
                                        {job.requiredAssetTypes && job.requiredAssetTypes.map(type => {
                                          const hasAsset = life.assets.some(a => a.type === type);
                                          const label = type.startsWith('Apparel_Worker') ? 'Đồ bảo hộ' :
                                                        type.startsWith('Apparel_Office') ? 'Trang phục công sở' :
                                                        type.startsWith('Apparel_Formal') ? 'Âu phục cao cấp' :
                                                        type.startsWith('Apparel_Basic') ? 'Trang phục tự do' :
                                                        type.startsWith('Vehicle_Motorbike') ? 'Xe máy' :
                                                        type.startsWith('Vehicle_Car') ? 'Xe ô tô' :
                                                        type.startsWith('Vehicle_Truck') ? 'Xe tải' :
                                                        type === 'House' ? 'Sở hữu nhà' : type;
                                          return (
                                            <div key={type} className="flex items-center gap-2">
                                              {type.startsWith('Apparel') ? <Shirt className={`w-3.5 h-3.5 ${hasAsset ? 'text-emerald-400' : 'text-red-400'}`} /> : 
                                               type.startsWith('Vehicle') ? <CarIcon className={`w-3.5 h-3.5 ${hasAsset ? 'text-emerald-400' : 'text-red-400'}`} /> :
                                               <Home className={`w-3.5 h-3.5 ${hasAsset ? 'text-emerald-400' : 'text-red-400'}`} />}
                                              <span className={`text-[10px] font-bold ${hasAsset ? 'text-slate-400' : 'text-red-400'}`}>
                                                Yêu cầu: {label}
                                              </span>
                                            </div>
                                          );
                                        })}
                                      </div>

                                      <button
                                        disabled={!isQualified || life.currentPartTime !== null}
                                        onClick={() => acceptPartTimeJob(job)}
                                        className={`w-full py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${isQualified
                                          ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/10 hover:scale-[1.02] active:scale-95'
                                          : 'bg-white/5 text-slate-600 cursor-not-allowed'
                                          }`}
                                      >
                                        Nhận việc ngay
                                      </button>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'assets' && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6 pb-10"
                  >
                    {/* Summary Stats Card */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                      <div className="bg-zinc-900 border border-white/5 p-6 rounded-3xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5">
                          <Wallet className="w-16 h-16 text-emerald-400" />
                        </div>
                        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4">Tổng tài sản</h3>
                        <div className="text-2xl font-black text-white font-mono tracking-tighter truncate">
                          {netWorth.toLocaleString()} <span className="text-[10px] text-slate-500">VND</span>
                        </div>
                        <div className="text-[9px] text-emerald-400 font-bold uppercase mt-1 tracking-widest">Net Worth</div>
                      </div>

                      <div className="bg-zinc-900 border border-white/5 p-6 rounded-3xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5">
                          <Package className="w-16 h-16 text-blue-400" />
                        </div>
                        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4">Vật dụng sở hữu</h3>
                        <div className="text-2xl font-black text-white font-mono tracking-tighter truncate">{life.assets.length}</div>
                        <div className="text-[9px] text-blue-400 font-bold uppercase mt-1 tracking-widest">Items</div>
                          </div>

                          <div className="bg-zinc-900 border border-white/5 p-6 rounded-3xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-5">
                              <Coins className="w-16 h-16 text-orange-400" />
                            </div>
                            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4">Giá trị ước tính</h3>
                            <div className="text-2xl font-black text-white font-mono tracking-tighter truncate">
                              {life.assets.reduce((acc, a) => acc + a.price, 0).toLocaleString()}
                            </div>
                            <div className="text-[9px] text-orange-400 font-bold uppercase mt-1 tracking-widest">Market Value</div>
                          </div>
                        </div>

                        {/* Section 1: Lifestyle Configuration */}
                        <div className="space-y-4">
                          <button
                            onClick={() => setExpandedAssetsSection(expandedAssetsSection === 'lifestyle' ? 'none' : 'lifestyle')}
                            className={`w-full p-6 rounded-[32px] border transition-all flex items-center justify-between group ${expandedAssetsSection === 'lifestyle' ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-zinc-900 border-white/5 hover:border-white/20'}`}
                          >
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${expandedAssetsSection === 'lifestyle' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-white/5 text-slate-500'}`}>
                                <Zap className="w-6 h-6" />
                              </div>
                              <div className="text-left">
                                <h3 className="text-xl font-black text-white tracking-tight">Phong cách sống</h3>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Cấu hình chi tiêu & Hưởng thụ</p>
                              </div>
                            </div>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedAssetsSection === 'lifestyle' ? 'bg-emerald-500/20 text-emerald-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
                              <ArrowUpDown className="w-4 h-4" />
                            </div>
                          </button>

                          <AnimatePresence>
                            {expandedAssetsSection === 'lifestyle' && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2 pb-6">
                                  {/* Transport Lifestyle */}
                                  <div className="bg-white/5 border border-white/5 p-6 rounded-3xl">
                                    <div className="flex items-center gap-3 mb-6">
                                      <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                                        <CarIcon className="w-4 h-4" />
                                      </div>
                                      <span className="text-xs font-black text-white uppercase tracking-wider">Di chuyển</span>
                                    </div>
                                    <div className="space-y-2">
                                      {TRANSPORT_LEVELS.map((lvl, idx) => (
                                        <button
                                          key={lvl.name}
                                          onClick={() => {
                                            if (idx === 4) {
                                              if (!life.assets.some(a => a.type === 'Vehicle_Motorbike')) {
                                                showNotification('Bạn cần mua Xe máy trong cửa hàng trước!');
                                                return;
                                              }
                                              if (!life.skills.includes('driving_a1')) {
                                                showNotification('Bạn chưa có Bằng lái xe máy! Hãy học trong Thư viện.');
                                                return;
                                              }
                                            }
                                            if (idx === 5) {
                                              if (!life.assets.some(a => a.type === 'Vehicle_Car')) {
                                                showNotification('Bạn cần sở hữu Ô tô trước!');
                                                return;
                                              }
                                              if (!life.skills.includes('driving_b2')) {
                                                showNotification('Bạn chưa có Bằng lái ô tô! Hãy học khóa B1/B2 trong Thư viện.');
                                                return;
                                              }
                                            }
                                            setLifestyleLevel('transport', idx);
                                          }}
                                          className={`w-full p-3 rounded-xl text-left text-[10px] font-bold transition-all flex flex-col justify-between items-start gap-1 ${life.lifestyle.transportLevel === idx
                                              ? 'bg-emerald-500 text-black shadow-lg scale-[1.02]'
                                              : 'bg-white/5 text-slate-400 hover:bg-white/10'
                                            }`}
                                        >
                                          <div className="flex w-full justify-between items-center">
                                            <div className="flex flex-col gap-0.5">
                                              <span className="text-[11px] font-black">{lvl.name}</span>
                                            </div>
                                            <span className={`${life.lifestyle.transportLevel === idx ? 'text-black/60' : 'text-slate-600'} font-mono`}>
                                              {lvl.cost.toLocaleString()}đ/n
                                            </span>
                                          </div>
                                          {lvl.buffDesc && (
                                            <span className={`text-[9px] ${life.lifestyle.transportLevel === idx ? 'text-black/80 font-black' : 'text-emerald-500'}`}>
                                              {lvl.buffDesc}
                                            </span>
                                          )}
                                        </button>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Food Lifestyle */}
                                  <div className="bg-white/5 border border-white/5 p-6 rounded-3xl">
                                    <div className="flex items-center gap-3 mb-6">
                                      <div className="w-8 h-8 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
                                        <Pizza className="w-4 h-4" />
                                      </div>
                                      <span className="text-xs font-black text-white uppercase tracking-wider">Ăn uống</span>
                                    </div>
                                    <div className="space-y-2">
                                      {FOOD_LEVELS.map((lvl: any, idx) => {
                                        const canChoice = lvl.availability === 'always' ||
                                          (lvl.availability === 'family_only' && !life.lifestyle.hasBeenKickedOut) ||
                                          (lvl.availability === 'independent_only' && life.lifestyle.hasBeenKickedOut);
                                        return (
                                          <button
                                            key={lvl.name}
                                            onClick={() => canChoice && setLifestyleLevel('food', idx)}
                                            disabled={!canChoice}
                                            className={`w-full p-3 rounded-xl text-left text-[10px] font-bold transition-all flex flex-col justify-between items-start gap-1 ${life.lifestyle.foodLevel === idx
                                                ? 'bg-orange-500 text-black shadow-lg scale-[1.02]'
                                                : canChoice ? 'bg-white/5 text-slate-400 hover:bg-white/10' : 'bg-white/2 text-slate-800 cursor-not-allowed opacity-30'
                                              }`}
                                          >
                                            <div className="flex w-full justify-between items-center">
                                              <div className="flex flex-col gap-0.5">
                                                <span className="text-[11px] font-black">{lvl.name}</span>
                                              </div>
                                              <span className={`${life.lifestyle.foodLevel === idx ? 'text-black/60' : 'text-slate-600'} font-mono`}>
                                                {lvl.cost.toLocaleString()}đ/n
                                              </span>
                                            </div>
                                            {lvl.buffDesc && (
                                              <span className={`text-[9px] ${life.lifestyle.foodLevel === idx ? 'text-black/80 font-black' : 'text-orange-500'}`}>
                                                {lvl.buffDesc}
                                              </span>
                                            )}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>

                                  {/* Rent Lifestyle */}
                                  <div className="bg-white/5 border border-white/5 p-6 rounded-3xl">
                                    <div className="flex items-center gap-3 mb-6">
                                      <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                                        <Home className="w-4 h-4" />
                                      </div>
                                      <span className="text-xs font-black text-white uppercase tracking-wider">Cư trú</span>
                                    </div>
                                    <div className="space-y-2">
                                      {RENT_LEVELS.map((lvl: any, idx) => {
                                        const hasHouse = life.assets.some(a => a.type === 'House');
                                        const canChoice = lvl.availability === 'always' ||
                                          (lvl.availability === 'family_only' && !life.lifestyle.hasBeenKickedOut) ||
                                          (lvl.availability === 'independent_only' && life.lifestyle.hasBeenKickedOut);
                                        return (
                                          <button
                                            key={lvl.name}
                                            onClick={() => !hasHouse && canChoice && setLifestyleLevel('rent', idx)}
                                            disabled={hasHouse || !canChoice}
                                            className={`w-full p-3 rounded-xl text-left text-[10px] font-bold transition-all flex flex-col justify-between items-start gap-1 ${(life.lifestyle.rentLevel === idx && !hasHouse)
                                                ? 'bg-blue-500 text-white shadow-lg scale-[1.02]'
                                                : (hasHouse || !canChoice) ? 'bg-white/2 text-slate-800 cursor-not-allowed opacity-30' : 'bg-white/5 text-slate-400 hover:bg-white/10'
                                              }`}
                                          >
                                            <div className="flex w-full justify-between items-center">
                                              <div className="flex flex-col gap-0.5">
                                                <span className={`text-[11px] font-black ${hasHouse && idx === 0 ? 'text-emerald-400' : ''}`}>
                                                  {hasHouse && idx === 0 ? '🏠 DINH THỰ CÁ NHÂN' : lvl.name}
                                                </span>
                                              </div>
                                              <span className={`${(life.lifestyle.rentLevel === idx || (hasHouse && idx === 0)) ? 'text-white' : 'text-slate-600'} font-mono`}>
                                                {hasHouse && idx === 0 ? 'MIỄN PHÍ' : `${lvl.cost.toLocaleString()}đ/n`}
                                              </span>
                                            </div>
                                            {lvl.buffDesc && !hasHouse && (
                                              <span className={`text-[9px] ${(life.lifestyle.rentLevel === idx && !hasHouse) ? 'text-blue-100 font-black' : 'text-blue-500'}`}>
                                                {lvl.buffDesc}
                                              </span>
                                            )}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Section 1.5: Inventory */}
                        <div className="space-y-4">
                          <button
                            onClick={() => setExpandedAssetsSection(expandedAssetsSection === 'inventory' ? 'none' : 'inventory')}
                            className={`w-full p-6 rounded-[32px] border transition-all flex items-center justify-between group ${expandedAssetsSection === 'inventory' ? 'bg-orange-500/10 border-orange-500/30' : 'bg-zinc-900 border-white/5 hover:border-white/20'}`}
                          >
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${expandedAssetsSection === 'inventory' ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-white/5 text-slate-500'}`}>
                                <Package className="w-6 h-6" />
                              </div>
                              <div className="text-left">
                                <h3 className="text-xl font-black text-white tracking-tight">Kho đồ cá nhân</h3>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Quản lý và thanh lý tài sản</p>
                              </div>
                            </div>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedAssetsSection === 'inventory' ? 'bg-orange-500/20 text-orange-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
                              <ArrowUpDown className="w-4 h-4" />
                            </div>
                          </button>

                          <AnimatePresence>
                            {expandedAssetsSection === 'inventory' && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="space-y-6 pt-2 pb-6">
                                  {life.assets.length === 0 ? (
                                    <div className="text-center py-10 bg-white/5 border border-white/5 rounded-3xl">
                                      <Package className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                                      <h4 className="text-slate-400 font-bold">Kho đồ trống</h4>
                                      <p className="text-[10px] text-slate-500 mt-1">Hãy mua sắm tại Thị trường Tài sản hoặc Tiệm sách</p>
                                    </div>
                                  ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                      {life.assets.map((asset, idx) => (
                                        <div key={idx} className="p-5 bg-white/5 border border-white/5 rounded-3xl flex flex-col gap-4">
                                          <div className="flex items-start gap-4">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                              asset.type.startsWith('Book') ? 'bg-indigo-500/10 text-indigo-400' :
                                              asset.type.startsWith('Apparel') ? 'bg-purple-500/10 text-purple-400' :
                                              asset.type.startsWith('Vehicle') ? 'bg-emerald-500/10 text-emerald-400' :
                                              asset.type === 'House' ? 'bg-blue-500/10 text-blue-400' : 'bg-orange-500/10 text-orange-400'
                                            }`}>
                                              {asset.type.startsWith('Book') && <BookOpen className="w-6 h-6" />}
                                              {asset.type.startsWith('Apparel') && <Shirt className="w-6 h-6" />}
                                              {asset.type.startsWith('Vehicle') && <CarIcon className="w-6 h-6" />}
                                              {asset.type === 'House' && <Home className="w-6 h-6" />}
                                              {!asset.type.startsWith('Book') && !asset.type.startsWith('Apparel') && !asset.type.startsWith('Vehicle') && asset.type !== 'House' && <Package className="w-6 h-6" />}
                                            </div>
                                            <div>
                                              <h4 className="text-sm font-black text-white">{asset.name}</h4>
                                              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                                                {asset.type.startsWith('Book') ? 'Sách' : asset.type.startsWith('Apparel') ? 'Trang phục' : asset.type.startsWith('Vehicle') ? 'Phương tiện' : asset.type === 'House' ? 'Bất động sản' : 'Vật phẩm'}
                                              </div>
                                            </div>
                                          </div>
                                          
                                          <div className="flex items-center gap-2 mt-auto pt-2 border-t border-white/5">
                                            {asset.type.startsWith('Book') && (
                                              <button
                                                onClick={() => readBook(idx.toString())}
                                                className="flex-1 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors"
                                              >
                                                Đọc sách
                                              </button>
                                            )}
                                            <button
                                              onClick={() => sellAsset(idx.toString())}
                                              className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 text-orange-400 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5"
                                            >
                                              <Wallet className="w-3.5 h-3.5" />
                                              Bán ({(asset.price * 0.7).toLocaleString()}đ)
                                            </button>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Section 2: Market */}
                        <div className="space-y-4">
                          <button
                            onClick={() => setExpandedAssetsSection(expandedAssetsSection === 'market' ? 'none' : 'market')}
                            className={`w-full p-6 rounded-[32px] border transition-all flex items-center justify-between group ${expandedAssetsSection === 'market' ? 'bg-blue-500/10 border-blue-500/30' : 'bg-zinc-900 border-white/5 hover:border-white/20'}`}
                          >
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${expandedAssetsSection === 'market' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'bg-white/5 text-slate-500'}`}>
                                <ShoppingBag className="w-6 h-6" />
                              </div>
                              <div className="text-left">
                                <h3 className="text-xl font-black text-white tracking-tight">Thị trường Tài sản</h3>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Nâng cấp Trang phục, Xe & Nhà</p>
                              </div>
                            </div>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedAssetsSection === 'market' ? 'bg-blue-500/20 text-blue-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
                              <ArrowUpDown className="w-4 h-4" />
                            </div>
                          </button>

                          <AnimatePresence>
                            {expandedAssetsSection === 'market' && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="space-y-8 pt-2 pb-6">
                                  <div className="flex gap-2 p-1.5 bg-white/[0.03] border border-white/5 rounded-3xl w-full sm:w-fit">
                                    {[
                                      { id: 'Apparel', label: 'Trang phục', icon: Shirt },
                                      { id: 'Vehicle', label: 'Phương tiện', icon: CarIcon },
                                      { id: 'House', label: 'Nhà đất', icon: Building2 },
                                    ].map((tab) => (
                                      <button
                                        key={tab.id}
                                        onClick={() => setMarketTab(tab.id as any)}
                                        className={`flex-1 sm:flex-none flex items-center justify-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 rounded-2xl text-[10px] sm:text-[11px] font-black uppercase tracking-widest transition-all ${
                                          marketTab === tab.id
                                            ? 'bg-white text-black shadow-lg shadow-white/10'
                                            : 'text-slate-500 hover:text-white hover:bg-white/5'
                                        }`}
                                      >
                                        <tab.icon className={`w-4 h-4 ${marketTab === tab.id ? 'text-black' : 'text-slate-500'}`} />
                                        {tab.label}
                                      </button>
                                    ))}
                                  </div>

                                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {ASSETS_MARKET.filter(asset => {
                                      if (marketTab === 'Apparel') return asset.type.startsWith('Apparel_');
                                      if (marketTab === 'Vehicle') return asset.type.startsWith('Vehicle_');
                                      return asset.type === 'House';
                                    }).map((asset, i) => {
                                      const isOwned = life.assets.some(a => a.id === asset.id);
                                      const canAfford = life.money >= asset.price;
                                      
                                      return (
                                        <motion.div
                                          key={asset.id}
                                          initial={{ opacity: 0, y: 20 }}
                                          animate={{ opacity: 1, y: 0 }}
                                          transition={{ delay: i * 0.05 }}
                                          className={`group relative flex flex-col p-6 rounded-[32px] border transition-all duration-500 ${
                                            isOwned 
                                              ? 'bg-emerald-500/[0.02] border-emerald-500/20' 
                                              : 'bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.04]'
                                          }`}
                                        >
                                          {isOwned && (
                                            <div className="absolute top-4 right-4 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center gap-2">
                                              <Check className="w-3 h-3 text-emerald-500" />
                                              <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Đã sở hữu</span>
                                            </div>
                                          )}

                                          <div className="flex items-start gap-5 mb-8">
                                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-500 ${
                                              asset.type.startsWith('Apparel_') ? 'bg-purple-500/10 text-purple-400' :
                                              asset.type.startsWith('Vehicle_') ? 'bg-emerald-500/10 text-emerald-400' :
                                              'bg-blue-500/10 text-blue-400'
                                            }`}>
                                              {asset.type.startsWith('Apparel_') && <Shirt className="w-8 h-8" />}
                                              {asset.type === 'Vehicle_Bicycle' && <CarIcon className="w-8 h-8" />}
                                              {asset.type === 'Vehicle_Motorbike' && <CarIcon className="w-8 h-8" />}
                                              {asset.type === 'Vehicle_Truck' && <Truck className="w-8 h-8" />}
                                              {asset.type === 'Vehicle_Car' && <CarIcon className="w-8 h-8" />}
                                              {asset.type === 'House' && <Home className="w-8 h-8" />}
                                            </div>
                                            <div className="flex-1">
                                              <h4 className="text-lg font-black text-white tracking-tight leading-tight group-hover:text-blue-400 transition-colors">{asset.name}</h4>
                                              <div className="text-emerald-400 font-mono font-bold text-sm mt-1">
                                                {(asset.price / 1000000) >= 1 ? `${(asset.price / 1000000).toLocaleString()}M` : `${(asset.price / 1000).toLocaleString()}K`}
                                              </div>
                                            </div>
                                          </div>

                                          <div className="space-y-4 mb-8 flex-1">
                                            <div className="p-4 bg-black/20 rounded-2xl border border-white/5">
                                              <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">Ưu điểm & Lợi ích</div>
                                              <div className="text-[11px] text-slate-400 leading-relaxed font-medium">
                                                {asset.type === 'Apparel_Basic' && "Trang phục hàng ngày."}
                                                {asset.type === 'Apparel_Worker' && "Phù hợp lao động chân tay."}
                                                {asset.type === 'Apparel_Office' && "Chuyên dụng cho văn phòng."}
                                                {asset.type === 'Apparel_Formal' && "Yêu cầu cho Quản lý cao cấp."}
                                                {asset.type === 'Vehicle_Bicycle' && "Cải thiện sức khỏe, +1 việc."}
                                                {asset.type === 'Vehicle_Motorbike' && "Tăng độ cơ động, +2 việc."}
                                                {asset.type === 'Vehicle_Truck' && "Mở khóa việc Vận tải, +3 việc."}
                                                {asset.type === 'Vehicle_Car' && "Khẳng định đẳng cấp, +4 việc."}
                                                {asset.type === 'House' && "Không còn lo tiền thuê nhà."}
                                              </div>
                                            </div>
                                          </div>

                                          <button
                                            onClick={() => buyAsset(asset)}
                                            disabled={isOwned || !canAfford}
                                            className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${
                                              isOwned 
                                                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                                                : canAfford
                                                  ? 'bg-white text-black hover:bg-blue-500 hover:text-white shadow-xl active:scale-95'
                                                  : 'bg-white/5 text-slate-700 cursor-not-allowed border border-white/5'
                                            }`}
                                          >
                                            {isOwned ? 'ĐANG SỞ HỮU' : canAfford ? 'MUA NGAY' : `THIẾU ${(asset.price - life.money).toLocaleString()}đ`}
                                          </button>
                                        </motion.div>
                                      );
                                    })}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    )}


                {activeTab === 'wiki' && (
                  <motion.div
                    key="wiki"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-8 pb-10"
                  >
                    <div className="bg-zinc-900 border border-white/5 rounded-2xl sm:rounded-3xl p-4 sm:p-8">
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
                          <div className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-3">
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
                            </ul>
                            <p className="text-[10px] text-slate-500 italic">
                              * Khi bán tài sản, phí bảo trì sẽ dừng ngay lập tức.
                            </p>
                          </div>

                          <h3 className="flex items-center gap-2 text-sm font-black text-indigo-400 uppercase tracking-widest pt-4">
                            <Truck className="w-4 h-4" /> Giao thông & Cơ hội
                          </h3>
                          <div className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-3">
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
                                <li className="text-[10px] text-slate-300 flex items-center gap-2">
                                  <Check className="w-3 h-3 text-emerald-500" /> Yêu cầu tốt nghiệp Đại học để thi lên Tiến sĩ (PHD)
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
                              <div className="text-[10px] font-black text-red-500 uppercase mb-1">Cơ chế Sinh tồn</div>
                              <p className="text-[9px] text-slate-400 leading-relaxed">Sau tuổi 19 (1440 ngày), bố mẹ sẽ "tiễn" bạn ra khỏi nhà. Bạn buộc phải thuê nhà và ăn ngoài. Ngoài ra, sau tuổi 30 (5400 ngày), chi phí Y tế/Lão hóa sẽ bắt đầu xuất hiện mỗi ngày.</p>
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
                )}
              </AnimatePresence>

              {/* Footer info */}
              <footer className="text-center py-6 sm:py-12">
                <p className="text-[8px] sm:text-[10px] text-slate-700 uppercase font-black tracking-[0.3em] mb-2">Hành Trình Cuộc Đời v2.0</p>
              </footer>
            </div>

            {/* Bottom Navigation Bar - Mobile Game Style */}
            <div className="game-bottom-nav flex-shrink-0 bg-[#0a0a0a]/95 backdrop-blur-md border-t border-white/10 px-1 pt-1.5 pb-1.5 sm:hidden z-50">
              <div className="flex justify-around items-center">
                {[
                  { id: 'overview', label: 'Tổng quan', icon: User },
                  { 
                    id: 'activities', 
                    label: 'Học', 
                    icon: GraduationCap, 
                    notify: life.activeEducation?.status === 'ready_for_exam' || 
                            life.activeEducation?.status === 'failed_exam' || 
                            life.activeEducation?.status === 'awaiting_tuition' || 
                            (life.examState && !life.examState.isExamining),
                    notifyType: 'critical' 
                  },
                  { 
                    id: 'career', 
                    label: 'Nghề', 
                    icon: Briefcase, 
                    notify: (life.pendingJobApplication?.status === 'interview_ready') || (!life.currentPartTime),
                    notifyType: life.pendingJobApplication?.status === 'interview_ready' ? 'critical' : (!life.currentJob && !life.currentPartTime) ? 'warning' : 'info'
                  },
                  { 
                    id: 'library', 
                    label: 'Sách', 
                    icon: Sparkles, 
                    notify: life.activeLearning?.status === 'ready_for_exam' || life.activeLearning?.status === 'failed_exam',
                    notifyType: 'critical' 
                  },
                  { id: 'assets', label: 'Tài sản', icon: ShoppingBag },
                  { id: 'wiki', label: 'Wiki', icon: BookOpen },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex flex-col items-center gap-0.5 px-1 py-1 rounded-lg transition-all min-w-[40px] relative ${activeTab === tab.id
                        ? 'text-white'
                        : tab.notify
                          ? tab.notifyType === 'critical' 
                            ? 'text-red-500 animate-pulse' 
                            : tab.notifyType === 'warning'
                              ? 'text-amber-500 animate-pulse'
                              : 'text-blue-500 animate-pulse'
                          : 'text-slate-600'
                      }`}
                  >
                    <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-primary-400' : tab.notify ? (tab.notifyType === 'critical' ? 'text-red-500' : tab.notifyType === 'warning' ? 'text-amber-500' : 'text-blue-500') : ''}`} />
                    <span className={`text-[8px] font-bold leading-none ${activeTab === tab.id ? 'text-primary-400' : tab.notify ? (tab.notifyType === 'critical' ? 'text-red-500' : tab.notifyType === 'warning' ? 'text-amber-500' : 'text-blue-500') : ''}`}>{tab.label}</span>
                    {activeTab === tab.id && <div className="w-1 h-1 rounded-full bg-primary-400 mt-0.5" />}
                    {tab.notify && activeTab !== tab.id && (
                      <div className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full shadow-[0_0_5px_rgba(0,0,0,0.5)] ${
                        tab.notifyType === 'critical' ? 'bg-red-500' : tab.notifyType === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
                      }`} />
                    )}
                  </button>
                ))}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
