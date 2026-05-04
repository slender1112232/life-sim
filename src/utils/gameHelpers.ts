import { LifeAsset, LifeState } from '../types';
import { PART_TIME_JOBS_POOL, BOOK_POOL } from '../constants';

export const getAssetTypeLabel = (type: string) => {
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

export const generateRandomJobs = (transportLevel: number = 0, assets: LifeAsset[] = [], skills: string[] = []) => {
  const entryLevel = PART_TIME_JOBS_POOL.filter(j => !j.requiredSkill).sort(() => 0.5 - Math.random());
  const skilled = PART_TIME_JOBS_POOL.filter(j => j.requiredSkill).sort(() => 0.5 - Math.random());

  let entryBonus = 0;
  let skilledBonus = 0;

  if (transportLevel === 1) entryBonus = 1;
  if (transportLevel === 2) entryBonus = 2;
  if (transportLevel === 3) { entryBonus = 2; skilledBonus = 1; }
  if (transportLevel === 4) { entryBonus = 3; skilledBonus = 1; }
  if (transportLevel === 5) { entryBonus = 5; skilledBonus = 2; }

  const ownedTypes = assets.map(a => a.type);
  const hasMotorLicense = skills.includes('driving_a1');
  const hasCarLicense = skills.includes('driving_b2');

  if (ownedTypes.includes('Vehicle_Bicycle')) entryBonus += 1;
  if (ownedTypes.includes('Vehicle_Motorbike') && hasMotorLicense) { entryBonus += 1; skilledBonus += 1; }
  if (ownedTypes.includes('Vehicle_Truck') && hasCarLicense) entryBonus += 2;
  if (ownedTypes.includes('Vehicle_Car') && hasCarLicense) skilledBonus += 2;

  const selected = [
    ...entryLevel.slice(0, 2 + entryBonus),
    ...skilled.slice(0, 1 + skilledBonus)
  ];

  return selected.map((job, index) => ({
    ...job,
    id: `pt-${Date.now()}-${index}`
  }));
};

export const generateLibraryBooks = (readBookNames: string[] = []) => {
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

export const getStudySpeed = (life: LifeState) => {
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
  const readingBuff = life.skills.includes('reading_books') ? 1.15 : 1;
  const systemsBuff = life.skills.includes('systems_thinking') ? 1.05 : 1;
  
  return rentStudySpeed * iqBuff * readingBuff * systemsBuff;
};

export const getTaxBracket = (monthlyIncome: number) => {
  if (monthlyIncome > 30000000) return 0.2;
  if (monthlyIncome > 10000000) return 0.1;
  return 0;
};

