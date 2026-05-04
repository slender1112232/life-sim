export const DAILY_CONSUMPTION = {
  clothes_maint: 10000,
  rent: 150000,
  transport: 40000,
};

export const FOOD_LEVELS = [
  { name: 'Ăn cùng gia đình', cost: 0, availability: 'family_only', buffDesc: 'Mặc định (90 ngày Freelancer)' },
  { name: 'Mì gói cầm hơi', cost: 30000, availability: 'independent_only', buffDesc: '+15 ngày hạn Freelancer' },
  { name: 'Cơm bình dân', cost: 90000, availability: 'independent_only', buffDesc: '+30 ngày hạn Freelancer' },
  { name: 'Cơm văn phòng', cost: 180000, availability: 'independent_only', buffDesc: '+45 ngày Freelancer, +5% Tỷ lệ đỗ' },
  { name: 'Nhà hàng sang trọng', cost: 600000, availability: 'always', buffDesc: '+60 ngày Freelancer, +10% Tỷ lệ đỗ' },
  { name: 'Đầu bếp riêng', cost: 2500000, availability: 'always', buffDesc: '+75 ngày Freelancer, +15% Tỷ lệ đỗ' },
];

export const RENT_LEVELS = [
  { name: 'Ở với phụ huynh', cost: 0, availability: 'family_only', buffDesc: 'Mặc định' },
  { name: 'Gầm cầu / Khu ổ chuột', cost: 20000, availability: 'independent_only', buffDesc: '-10% Tỷ lệ đỗ, Giảm 20% tốc độ học' },
  { name: 'Ký túc xá / Ở ghép', cost: 50000, availability: 'independent_only', buffDesc: '+2% Tỷ lệ đỗ, +5% tốc độ học' },
  { name: 'Phòng trọ sinh viên', cost: 150000, availability: 'independent_only', buffDesc: '+5% Tỷ lệ đỗ, +10% tốc độ học' },
  { name: 'Căn hộ chung cư', cost: 400000, availability: 'independent_only', buffDesc: '+10% Tỷ lệ đỗ, +20% tốc độ học, +1 lần sai PV' },
  { name: 'Căn hộ cao cấp', cost: 1000000, availability: 'independent_only', buffDesc: '+15% Tỷ lệ đỗ, +35% tốc độ học, +2 lần sai PV' },
  { name: 'Penthouse / Biệt thự', cost: 5000000, availability: 'independent_only', buffDesc: '+25% Tỷ lệ đỗ, +50% tốc độ học, +3 lần sai PV' },
];

export const TRANSPORT_LEVELS = [
  { name: 'Đi bộ', cost: 0, buffDesc: 'Mặc định (2 việc PT, 1 kỹ năng)' },
  { name: 'Xe buýt công cộng', cost: 15000, buffDesc: '+1 việc phổ thông' },
  { name: 'Xe ôm / Grab / Taxi', cost: 80000, buffDesc: '+2 việc phổ thông' },
  { name: 'Xe đạp cá nhân', cost: 5000, buffDesc: '+3 PT, +1 kỹ năng (Cộng dồn nếu sở hữu thêm xe)' },
  { name: 'Xe máy cá nhân', cost: 30000, buffDesc: '+4 PT, +2 kỹ năng (Cần bằng lái. Có thể cộng dồn)' },
  { name: 'Ô tô / Taxi cao cấp', cost: 250000, buffDesc: '+5 PT, +4 kỹ năng' },
];
