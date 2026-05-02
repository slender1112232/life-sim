/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type EducationLevel = 'JuniorHigh' | 'Highschool' | 'University' | 'PHD';

export interface Career {
  id: string;
  name: string;
  salary: number;
  requiredEducation: EducationLevel;
  requiredSkill?: string;
  requiredAssetTypes?: ('House' | 'Car' | 'Apparel')[];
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
}

export interface ActiveLearning {
  skillId: string;
  startTime: number;
  duration: number;
}

export interface LifeState {
  time: number;
  money: number;
  education: EducationLevel;
  activeEducation: ActiveEducation | null;
  currentJob: Career | null;
  currentPartTime: PartTimeJob | null;
  availablePartTimeJobs: PartTimeJob[];
  skills: string[]; // IDs of learned skills
  activeLearning: ActiveLearning | null;
  assets: LifeAsset[];
  history: string[];
}
