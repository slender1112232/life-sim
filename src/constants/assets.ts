import { LifeAsset } from '../types';

export const ASSETS_MARKET: LifeAsset[] = [
  // Apparel (Trang phục)
  { id: 'basic_clothes', name: 'Quần áo phổ thông', price: 500000, dailyMaintenanceCost: 1000, type: 'Apparel_Basic' },
  { id: 'uniform_basic', name: 'Đồng phục bảo hộ / Công nhân', price: 1000000, dailyMaintenanceCost: 2000, type: 'Apparel_Worker' },
  { id: 'office_outfit', name: 'Trang phục công sở (Sơ mi & Quần tây)', price: 3000000, dailyMaintenanceCost: 5000, type: 'Apparel_Office' },
  { id: 'office_suit', name: 'Bộ Vest công sở lịch sự', price: 15000000, dailyMaintenanceCost: 20000, type: 'Apparel_Formal' },
  { id: 'luxury_suit', name: 'Âu phục Bespoke (Cao cấp)', price: 80000000, dailyMaintenanceCost: 100000, type: 'Apparel_Formal' },

  // Vehicles (Phương tiện)
  { id: 'old_bicycle', name: 'Xe đạp cũ', price: 1500000, dailyMaintenanceCost: 500, type: 'Vehicle_Bicycle' },
  { id: 'new_bicycle', name: 'Xe đạp thể thao', price: 8000000, dailyMaintenanceCost: 2000, type: 'Vehicle_Bicycle' },
  { id: 'electric_scooter', name: 'Xe đạp điện', price: 15000000, dailyMaintenanceCost: 5000, type: 'Vehicle_Motorbike' },
  { id: 'old_motorbike', name: 'Xe máy cũ (Số)', price: 12000000, dailyMaintenanceCost: 10000, type: 'Vehicle_Motorbike' },
  { id: 'modern_motorbike', name: 'Xe tay ga hiện đại', price: 45000000, dailyMaintenanceCost: 25000, type: 'Vehicle_Motorbike' },
  { id: 'delivery_truck', name: 'Xe tải nhẹ 1.5 tấn', price: 350000000, dailyMaintenanceCost: 150000, type: 'Vehicle_Truck' },
  { id: 'sedan_basic', name: 'Ô tô Sedan phổ thông', price: 600000000, dailyMaintenanceCost: 250000, type: 'Vehicle_Car' },
  { id: 'luxury_car', name: 'Xe sang (Mercedes/BMW)', price: 2500000000, dailyMaintenanceCost: 1000000, type: 'Vehicle_Car' },
  { id: 'super_car', name: 'Siêu xe (Ferrari/Lambo)', price: 15000000000, dailyMaintenanceCost: 5000000, type: 'Vehicle_Car' },

  // Real Estate (Bất động sản)
  { id: 'studio_apt', name: 'Căn hộ Studio mini', price: 800000000, dailyMaintenanceCost: 40000, type: 'House' },
  { id: 'basic_apt', name: 'Chung cư 2 phòng ngủ', price: 2500000000, dailyMaintenanceCost: 100000, type: 'House' },
  { id: 'garden_house', name: 'Nhà phố trung tâm', price: 8500000000, dailyMaintenanceCost: 350000, type: 'House' },
  { id: 'villa_resort', name: 'Biệt thự sân vườn', price: 35000000000, dailyMaintenanceCost: 2000000, type: 'House' },
  { id: 'luxury_mansion', name: 'Dinh thự siêu sang', price: 150000000000, dailyMaintenanceCost: 10000000, type: 'House' },
];

export const BOOK_POOL: any[] = [
  // --- Science & Logic (IQ) ---
  { name: 'Vũ trụ trong vỏ hạt dẻ', category: 'Science', price: 500000, type: 'Book_IQ', impact: 1, duration: 5 },
  { name: 'Lược sử thời gian', category: 'Science', price: 850000, type: 'Book_IQ', impact: 2, duration: 6 },
  { name: 'Tư duy nhanh và chậm', category: 'Science', price: 1200000, type: 'Book_IQ', impact: 3, duration: 7 },
  { name: 'Cấu trúc các cuộc cách mạng khoa học', category: 'Science', price: 2000000, type: 'Book_IQ', impact: 4, duration: 8 },
  { name: 'Bản thiết kế vĩ đại', category: 'Science', price: 3500000, type: 'Book_IQ', impact: 5, duration: 9 },
  { name: 'Lý thuyết trò chơi ứng dụng', category: 'Science', price: 5000000, type: 'Book_IQ', impact: 8, duration: 10 },
  { name: 'Thuật toán tối ưu hóa cuộc đời', category: 'Science', price: 8000000, type: 'Book_IQ', impact: 12, duration: 12 },
  { name: 'Trí tuệ nhân tạo & Tương lai nhân loại', category: 'Science', price: 15000000, type: 'Book_IQ', impact: 20, duration: 15 },

  // --- Arts & Psychology (EQ) ---
  { name: 'Đắc nhân tâm', category: 'Arts', price: 350000, type: 'Book_EQ', impact: 1, duration: 5 },
  { name: 'Hiểu về trái tim', category: 'Arts', price: 600000, type: 'Book_EQ', impact: 2, duration: 6 },
  { name: 'Tâm lý học đám đông', category: 'Arts', price: 1500000, type: 'Book_EQ', impact: 4, duration: 8 },
  { name: 'Điểm bùng phát', category: 'Arts', price: 2500000, type: 'Book_EQ', impact: 6, duration: 10 },
  { name: 'Nghệ thuật tinh tế của việc đếch quan tâm', category: 'Arts', price: 4000000, type: 'Book_EQ', impact: 10, duration: 12 },
  { name: 'Trí tuệ cảm ứng', category: 'Arts', price: 7500000, type: 'Book_EQ', impact: 15, duration: 14 },
  { name: 'Kỹ năng thương thuyết đỉnh cao', category: 'Arts', price: 12000000, type: 'Book_EQ', impact: 25, duration: 18 },

  // --- Business & Finance (Skill / Buff) ---
  { name: 'Cha giàu cha nghèo', category: 'Finance', price: 800000, type: 'Book_Skill', rewardSkillId: 'finance_mindset', duration: 15 },
  { name: 'Nhà đầu tư thông minh', category: 'Finance', price: 4500000, type: 'Book_Skill', rewardSkillId: 'stock_investment', duration: 20 },
  { name: 'Định giá doanh nghiệp kỳ lân', category: 'Finance', price: 25000000, type: 'Book_Skill', rewardSkillId: 'advanced_finance', duration: 30 },
  { name: 'Chiến lược đại dương xanh', category: 'Finance', price: 1500000, type: 'Book_IQ', impact: 3, duration: 8 },
  { name: 'Khởi nghiệp tinh gọn', category: 'Finance', price: 2000000, type: 'Book_Skill', rewardSkillId: 'office_pro', duration: 15 },

  // --- Fiction & Culture (Mixed small buffs) ---
  { name: 'Suối nguồn', category: 'Fiction', price: 1200000, type: 'Book_IQ', impact: 2, duration: 7 },
  { name: 'Nhà giả kim', category: 'Fiction', price: 400000, type: 'Book_EQ', impact: 1, duration: 5 },
  { name: 'Rừng Na Uy', category: 'Fiction', price: 550000, type: 'Book_EQ', impact: 1, duration: 5 },
  { name: '1Q84', category: 'Fiction', price: 1800000, type: 'Book_EQ', impact: 3, duration: 8 },
  { name: 'Sự im lặng của bầy cừu', category: 'Fiction', price: 900000, type: 'Book_IQ', impact: 2, duration: 6 },
  { name: 'Bố già (The Godfather)', category: 'Fiction', price: 1500000, type: 'Book_EQ', impact: 4, duration: 9 },

  // --- Special "Surprise" Books ---
  { name: 'Nghệ thuật ảo thuật đường phố', category: 'Arts', price: 200000, type: 'Book_EQ', impact: 2, triggerEventId: 'event_book_magic', duration: 5 },
  { name: 'Cơ bản về tấn công mạng', category: 'Science', price: 1500000, type: 'Book_IQ', impact: 5, triggerEventId: 'event_book_hack', duration: 10 },
  { name: 'Bí kíp trúng số độc đắc', category: 'Finance', price: 50000, type: 'Book_EQ', impact: 1, triggerEventId: 'event_book_lottery', duration: 3 },
  { name: 'Cách trở nên vô hình trước đám đông', category: 'Arts', price: 300000, type: 'Book_IQ', impact: 1, triggerEventId: 'event_book_invisible', duration: 4 },
  { name: 'Làm giàu không khó (Phiên bản giới hạn)', category: 'Finance', price: 1000000, type: 'Book_EQ', impact: 1, triggerEventId: 'event_book_rich', duration: 6 },
];

const extraTitles = [
  "Cách để không bị KPI đè bẹp", "Nghệ thuật 'thao túng tâm lý' sếp", "Làm thế nào để giàu mà không cần làm gì (Ảo tưởng)",
  "Code dạo ký sự: Từ Zero đến Hero", "Sống sót qua mùa layoff", "Nghệ thuật từ chối làm thêm giờ",
  "Cách giải thích bug mà vẫn giữ được sự tự tôn", "Giao tiếp bằng mắt với máy tính", "Ăn mì gói sang chảnh",
  "Bí kíp ngủ gật không bị phát hiện", "Excel cho người lười", "PowerPoint cứu rỗi cuộc đời",
  "Làm sao để không bị đồng nghiệp mượn tiền", "Nghệ thuật 'rep' mail vào lúc 11h đêm", "Hướng dẫn đi xin việc mà không có kinh nghiệm",
  "Elon Musk: Tesla, SpaceX và sứ mệnh tương lai", "Bill Gates: Con đường phía trước", "Steve Jobs: Thiết kế hay là chết",
  "Bốn thỏa ước", "Sức mạnh của thói quen", "Người giàu nhất thành Babylon", "Đừng bao giờ đi ăn một mình",
  "Quốc gia khởi nghiệp", "Lược sử loài người (Sapiens)", "Lược sử tương lai (Homo Deus)", "21 bài học cho thế kỷ 21",
  "Kinh tế học hài hước", "Chiến tranh tiền tệ", "Lời thú tội của một sát thủ kinh tế", "Phù thủy sàn chứng khoán",
  "Chết vì chứng khoán", "Cổ phiếu thường, lợi nhuận phi thường", "Nhà đầu tư thông minh",
  "Dạy con làm giàu (Toàn tập)", "Cha giàu cha nghèo", "Bí mật tư duy triệu phú", "Thịnh vượng tài chính tuổi 30",
  "Khéo ăn nói sẽ có được thiên hạ", "Tâm lý học tội phạm", "Đọc vị bất kỳ ai", "Sức mạnh của ngôn từ",
  "Nghệ thuật quyến rũ", "7 thói quen để thành đạt", "Đánh thức con người phi thường trong bạn",
  "Dám bị ghét", "Lối sống tối giản của người Nhật", "Một nghệ thuật sống", "Suối nguồn tươi trẻ",
  "Cơ thể tự chữa lành", "Nhân tố Enzyme", "Thoát khỏi bẫy thu nhập trung bình", "Nghệ thuật giải quyết vấn đề",
  "Vũ trụ", "Thế giới phẳng", "Súng, vi trùng và thép", "Nguồn gốc các loài", "Bàn về tự do",
  "Khế ước xã hội", "Vật lý của các thiên thần", "Vũ trụ song song", "Tương lai của nhân loại",
  "Trí tuệ nhân tạo (AI): Kỷ nguyên mới", "Dữ liệu lớn (Big Data)", "BlockChain: Cách mạng tiền tệ",
  "Cánh đồng bất tận", "Tuổi trẻ đáng giá bao nhiêu", "Nhắm mắt thấy mùa hè", "Hành trình về phương Đông",
  "Muôn kiếp nhân sinh", "Dấu chân trên cát", "Bên rặng Tuyết Sơn", "Trở về từ cõi sáng",
  "Tôi thấy hoa vàng trên cỏ xanh", "Cho tôi một vé đi tuổi thơ", "Kính vạn hoa", "Lá nằm trong lá",
  "Cách tán tỉnh Crush bằng Code", "Hướng dẫn sử dụng người yêu", "Bí kíp nấu ăn cho người không biết gì",
  "Sống sót trong thế giới Zombie", "Cách trở thành tỷ phú trong mơ", "Nghệ thuật cãi lộn thắng 100%",
  "Làm sao để bớt đẹp trai/xinh gái", "Cách tiêu 1 tỷ trong 1 ngày", "Sổ tay thám tử lừng danh",
  "Thám tử Conan (Full bộ)", "Doraemon (Tuyển tập)", "Dragon Ball: Tìm kiếm ngọc rồng",
  "Naruto: Con đường Ninja", "One Piece: Kho báu vĩ đại"
];

extraTitles.forEach((title) => {
  const categories = ['Science', 'Arts', 'Finance', 'Fiction', 'SelfHelp'];
  const cat = categories[Math.floor(Math.random() * categories.length)];
  const type = ((cat === 'Science' || cat === 'SelfHelp') && Math.random() < 0.5) ? 'Book_IQ' : 'Book_EQ';

  BOOK_POOL.push({
    name: title,
    category: cat,
    price: Math.floor(Math.random() * 8000000) + 150000,
    type: type,
    impact: Math.floor(Math.random() * 5) + 1,
    duration: Math.floor(Math.random() * 10) + 5
  });
});
