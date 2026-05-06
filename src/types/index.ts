/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type EducationLevel = 'JuniorHigh' | 'Highschool' | 'Vocational' | 'University' | 'PHD';
export type EducationType = 'Public' | 'Private';

export interface Career {
  id: string;
  name: string;
  salary: number;
  requiredEducation: EducationLevel;
  company?: string;
  requiredSkill?: string;
  requiredAssetTypes?: string[];
  applicationFee?: number;
  rewardSkill?: string;
  daysToReward?: number;
  requiredJobId?: string;
  requiredJobDays?: number;
  nextJobId?: string;
  requiredLifestyle?: {
    food?: number;
    rent?: number;
    transport?: number;
  };
}

export interface LifeAsset {
  id: string;
  name: string;
  price: number;
  dailyMaintenanceCost: number;
  type: string;
  rewardSkillId?: string;
  impact?: number;
  category?: string;
  triggerEventId?: string;
}

export interface ActiveEducation {
  level: EducationLevel;
  type: 'Public' | 'Private';
  startTime: number;
  duration: number; // in days
  majorId?: string;
  status?: 'studying' | 'ready_for_exam' | 'failed_exam' | 'awaiting_tuition' | 'awaiting_results';
  isPaused?: boolean;
  totalDaysStudied?: number;
  daysPaidFor?: number;
  isIntensive?: boolean;
  examFinishTime?: number;
  resultWaitDays?: number;
  dailyTuition?: number;
}

export interface PartTimeJob {
  id: string;
  name: string;
  salary: number;
  duration: number; // in days
  startTime?: number;
  requiredSkill?: string;
  requiredAssetTypes?: string[];
  rewardSkill?: string;
  daysToReward?: number;
}

export interface Skill {
  id: string;
  name: string;
  cost: number;
  duration: number; // in days
  prerequisiteSkillId?: string;
  buffDesc?: string;
}

export interface ActiveLearning {
  skillId: string;
  startTime: number;
  duration: number;
  status?: 'studying' | 'ready_for_exam' | 'failed_exam' | 'awaiting_results';
  progress?: number;
  examFinishTime?: number;
  resultWaitDays?: number;
}

export interface JobApplication {
  jobId: string;
  applyTime: number;
  waitDuration: number;
  status: 'pending' | 'interview_ready' | 'interview_failed' | 'accepted' | 'rejected';
  scheduledStartTime?: number;
}

export interface EventOption {
  text: string;
  impact?: number;
  iqImpact?: number;
  eqImpact?: number;
  resultMessage?: string;
}

export interface RandomEvent {
  id: string;
  name: string;
  description: string;
  impact?: number; // Default impact if no options
  options?: EventOption[];
  requiresJob?: boolean;
  oneTime?: boolean;
  category?: 'humor' | 'heartwarming' | 'critical' | 'normal';
}

export interface LifeState {
  playerName: string;
  time: number;
  money: number;
  education: EducationLevel;
  activeEducation: ActiveEducation | null;
  currentJob: Career | null;
  pendingJobApplication: JobApplication | null;
  currentPartTime: PartTimeJob | null;
  availablePartTimeJobs: PartTimeJob[];
  availableBooks: LifeAsset[];
  skills: string[]; // IDs of learned skills
  activeLearning: ActiveLearning | null;
  assets: LifeAsset[];
  history: string[];
  passedGrades: number[];
  educationHistory: { level: EducationLevel; type: 'Public' | 'Private'; finishTime: number; majorId?: string }[];
  jobRejections: Record<string, number>; // jobId -> time
  iq: number;
  eq: number;
  jobExperience: Record<string, number>; // jobId or partTimeJobName -> days worked
  lifestyle: {
    foodLevel: number;
    rentLevel: number;
    transportLevel: number;
    hasBeenKickedOut: boolean;
  };
  examState: {
    isExamining: boolean;
    currentExamQuestionIndex: number;
    strikes: number;
    semesterToRepeat: number | null; // If failed, marked here
    grade?: number;
  } | null;
  interviewState: {
    jobId: string;
    isInterviewing: boolean;
    currentQuestionIndex: number;
    strikes: number;
  } | null;
  transactions: {
    time: number;
    amount: number;
    description: string;
    type: 'income' | 'expense';
  }[];
  motivations: string[];
  oneTimeEventsTriggered: string[];
  isGameOver: boolean;
  readBookNames: string[];
  activeEvent: RandomEvent | null;
  eventResult: { message: string; event: RandomEvent; confirmText?: string } | null;
  lastTransaction: { amount: number, time: number, type: 'income' | 'expense' } | null;
  lastIncomeSurplus: number;
  isPaused: boolean;
  autoFreelance: boolean;
  isRetired: boolean;
  jobProgress: number;
}
export interface FoodLevel {
  name: string;
  cost: number;
  availability: 'always' | 'family_only' | 'independent_only';
  buffDesc: string;
}

export interface RentLevel {
  name: string;
  cost: number;
  availability: 'always' | 'family_only' | 'independent_only';
  buffDesc: string;
}

export interface TransportLevel {
  name: string;
  cost: number;
  buffDesc: string;
}
