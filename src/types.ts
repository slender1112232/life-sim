/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type EducationLevel = 'JuniorHigh' | 'Highschool' | 'Vocational' | 'University' | 'PHD';

export interface Career {
  id: string;
  name: string;
  salary: number;
  requiredEducation: EducationLevel;
  requiredSkill?: string;
  requiredAssetTypes?: ('House' | 'Car' | 'Apparel')[];
  applicationFee?: number;
}

export interface LifeAsset {
  id: string;
  name: string;
  price: number;
  monthlyCost: number;
  type: 'House' | 'Car' | 'Apparel' | 'Tool' | 'Other';
}

export interface ActiveEducation {
  level: EducationLevel;
  type: 'Public' | 'Private';
  startTime: number;
  duration: number; // in days
  majorId?: string;
  status?: 'studying' | 'ready_for_exam' | 'failed_exam';
}

export interface PartTimeJob {
  id: string;
  name: string;
  salary: number;
  duration: number; // in days
  startTime?: number;
  requiredSkill?: string;
  requiredAssetTypes?: ('House' | 'Car' | 'Apparel')[];
}

export interface Skill {
  id: string;
  name: string;
  cost: number;
  duration: number; // in days
  prerequisiteSkillId?: string;
}

export interface ActiveLearning {
  skillId: string;
  startTime: number;
  duration: number;
  status?: 'studying' | 'ready_for_exam' | 'failed_exam';
}

export interface JobApplication {
  jobId: string;
  applyTime: number;
  waitDuration: number;
  status?: 'pending' | 'rejected';
}

export interface LifeState {
  time: number;
  money: number;
  education: EducationLevel;
  activeEducation: ActiveEducation | null;
  currentJob: Career | null;
  pendingJobApplication: JobApplication | null;
  currentPartTime: PartTimeJob | null;
  availablePartTimeJobs: PartTimeJob[];
  skills: string[]; // IDs of learned skills
  activeLearning: ActiveLearning | null;
  assets: LifeAsset[];
  history: string[];
  passedGrades: number[];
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
}
