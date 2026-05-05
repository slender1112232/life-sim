import { Career, PartTimeJob } from '../types';

export const INTERVIEW_QUESTIONS: Record<string, { question: string; options: string[]; correct: number }[]> = {
  'security': [
    {
      question: "Nếu thấy người lạ đột nhập vào ban đêm, bạn sẽ làm gì đầu tiên?",
      options: ["Hét lên và đuổi theo", "Giữ khoảng cách, quan sát và báo cáo cấp trên", "Lại gần hỏi chuyện", "Bỏ đi chỗ khác"],
      correct: 1
    },
    {
      question: "Tố chất quan trọng nhất của một nhân viên bảo vệ là gì?",
      options: ["Sức khỏe tốt", "Sự trung thực và tinh thần trách nhiệm", "Khả năng võ thuật", "Ngoại hình đẹp"],
      correct: 1
    },
    {
      question: "Bạn thấy một đồng nghiệp đang ngủ gật trong ca trực, bạn sẽ làm gì?",
      options: ["Để họ ngủ tiếp", "Nhắc nhở nhẹ nhàng để họ tỉnh dậy", "Báo cáo ngay lên giám đốc để họ bị đuổi việc", "Ngủ cùng họ"],
      correct: 1
    }
  ],
  'labor': [
    {
      question: "Khi làm việc trong nhà máy, quy tắc nào là quan trọng nhất?",
      options: ["Hoàn thành nhanh nhất có thể", "An toàn lao động và kỷ luật", "Nói chuyện với đồng nghiệp cho vui", "Làm việc theo ý mình"],
      correct: 1
    },
    {
      question: "Nếu máy móc gặp sự cố, bạn nên làm gì?",
      options: ["Tự mình sửa chữa ngay", "Tiếp tục làm việc bình thường", "Dừng máy và báo cho kỹ thuật", "Bỏ mặc máy đó"],
      correct: 2
    }
  ],
  'default': [
    {
      question: "Tại sao chúng tôi nên nhận bạn vào làm việc?",
      options: ["Vì tôi cần tiền", "Vì tôi có kỹ năng phù hợp và thái độ cầu tiến", "Vì tôi không có việc gì làm", "Tôi cũng không biết"],
      correct: 1
    },
    {
      question: "Bạn sẽ làm gì nếu gặp áp lực lớn trong công việc?",
      options: ["Nghỉ việc ngay", "Cố gắng giữ bình tĩnh và giải quyết từng việc một", "Than phiền với đồng nghiệp", "Đi ngủ"],
      correct: 1
    }
  ]
};

export const PART_TIME_JOBS_POOL: Omit<PartTimeJob, 'id'>[] = [
  // Entry level (No skills required)
  { name: 'Phục vụ quán cafe', salary: 180000, duration: 20, requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Phát tờ rơi', salary: 250000, duration: 5, requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Rửa bát thuê', salary: 200000, duration: 10, requiredAssetTypes: ['Apparel_Worker'] },
  { name: 'Bốc xếp kho bãi', salary: 450000, duration: 7, requiredAssetTypes: ['Apparel_Worker'] },
  { name: 'Phụ hồ công trình', salary: 480000, duration: 5, requiredAssetTypes: ['Apparel_Worker'] },
  { name: 'Dọn dẹp nhà cửa', salary: 350000, duration: 5, requiredAssetTypes: ['Apparel_Worker'] },
  { name: 'Sửa ống nước dạo', salary: 400000, duration: 3, requiredAssetTypes: ['Apparel_Worker'] },
  { name: 'Trông trẻ theo giờ', salary: 300000, duration: 7, requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Giao cơm hộp', salary: 220000, duration: 14, requiredAssetTypes: ['Apparel_Basic'] },
  
  // Skilled jobs
  { name: 'Dịch thuật tài liệu đơn giản', salary: 500000, duration: 7, requiredSkill: 'english_basic', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Trực fanpage bán hàng', salary: 320000, duration: 30, requiredSkill: 'office_basic', requiredAssetTypes: ['Apparel_Basic'], rewardSkill: 'social_media_mgmt', daysToReward: 30 },
  { name: 'Tài xế công nghệ (GrabCar)', salary: 650000, duration: 30, requiredSkill: 'driving_b2', requiredAssetTypes: ['Vehicle_Car', 'Apparel_Basic'] },
  { name: 'Gia sư Tiếng Anh (IELTS)', salary: 1200000, duration: 30, requiredSkill: 'english_ielts', requiredAssetTypes: ['Apparel_Office'] },
  { name: 'Gia sư Tiếng Anh cơ bản', salary: 550000, duration: 20, requiredSkill: 'english_comm', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Freelance Designer (UI/UX)', salary: 1800000, duration: 21, requiredSkill: 'design_graphic', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Content Creator (Tiếng Anh)', salary: 950000, duration: 30, requiredSkill: 'english_comm', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Cộng tác viên Code (Junior)', salary: 1550000, duration: 45, requiredSkill: 'coding_basic', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Phân tích báo cáo Excel', salary: 750000, duration: 30, requiredSkill: 'office_basic', requiredAssetTypes: ['Apparel_Basic'], rewardSkill: 'data_analysis', daysToReward: 30 },
  { name: 'Hát phòng trà cuối tuần', salary: 1500000, duration: 5, requiredSkill: 'singing_skill', requiredAssetTypes: ['Apparel_Office'] },
  { name: 'Chơi chứng khoán lướt sóng', salary: 3000000, duration: 7, requiredSkill: 'stock_investment', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Cố vấn Quỹ đầu tư (Part-time)', salary: 15000000, duration: 15, requiredSkill: 'advanced_finance', requiredAssetTypes: ['Apparel_Formal'] },
  { name: 'Prompt Engineer (Freelance)', salary: 2500000, duration: 45, requiredSkill: 'ai_prompting', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Biên tập Video Tiktok', salary: 1200000, duration: 30, requiredSkill: 'video_editing', requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Quản trị Web chuyên sâu', salary: 1800000, duration: 30, requiredSkill: 'data_analysis', requiredAssetTypes: ['Apparel_Basic'] },
];

export const BROKER_FEE = 1500000;

export const JOBS: Career[] = [
  // Entry Level
  { id: 'labor', name: 'Công nhân nhà máy', salary: 350000, requiredEducation: 'JuniorHigh', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 500000 },
  { id: 'security', name: 'Nhân viên bảo vệ', salary: 400000, requiredEducation: 'JuniorHigh', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 600000 },
  { id: 'salesman', name: 'Nhân viên bán hàng', salary: 500000, requiredEducation: 'Highschool', requiredAssetTypes: ['Apparel_Office'], applicationFee: 1000000, rewardSkill: 'office_basic', daysToReward: 30 },
  { id: 'shipper', name: 'Shipper chuyên nghiệp', salary: 650000, requiredEducation: 'Highschool', requiredAssetTypes: ['Vehicle_Motorbike', 'Apparel_Basic'], applicationFee: 1500000, rewardSkill: 'driving_b2', daysToReward: 60 },
  { id: 'delivery_van', name: 'Tài xế tải nhẹ', salary: 900000, requiredEducation: 'Highschool', requiredSkill: 'driving_b2', requiredAssetTypes: ['Vehicle_Truck', 'Apparel_Basic'], applicationFee: 2500000, rewardSkill: 'auto_mechanic', daysToReward: 90 },
  { id: 'customer_service', name: 'CSKH (Tổng đài viên)', salary: 600000, requiredEducation: 'Highschool', requiredSkill: 'office_basic', requiredAssetTypes: ['Apparel_Office'], applicationFee: 1200000, rewardSkill: 'english_comm', daysToReward: 45 },
  { id: 'barista', name: 'Barista (Pha chế)', salary: 550000, requiredEducation: 'Highschool', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 1000000, rewardSkill: 'professional_chef', daysToReward: 60 },

  // Vocational Jobs
  { id: 'telecom_tech', name: 'Kỹ thuật viên Viễn thông', salary: 1200000, requiredEducation: 'Vocational', requiredSkill: 'electric_repair', requiredAssetTypes: ['Apparel_Worker', 'Vehicle_Motorbike'], applicationFee: 3000000 },
  { id: 'mechanic', name: 'Kỹ thuật viên ô tô', salary: 1100000, requiredEducation: 'Vocational', requiredSkill: 'auto_mechanic', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 2500000 },
  { id: 'chef', name: 'Đầu bếp chính', salary: 1400000, requiredEducation: 'Vocational', requiredSkill: 'professional_chef', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 4000000 },
  { id: 'fashion_designer', name: 'Thợ may cao cấp', salary: 1050000, requiredEducation: 'Vocational', requiredSkill: 'tailoring', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 2000000 },
  { id: 'beauty_tech', name: 'Kỹ thuật viên Spa', salary: 950000, requiredEducation: 'Vocational', requiredSkill: 'beauty_spa', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 1500000 },

  // University Jobs
  { id: 'accountant', name: 'Kế toán viên', salary: 1350000, requiredEducation: 'University', requiredSkill: 'office_pro', requiredAssetTypes: ['Apparel_Office'], applicationFee: 5000000 },
  { id: 'banker', name: 'Chuyên viên Ngân hàng', salary: 1800000, requiredEducation: 'University', requiredSkill: 'finance_mgmt', requiredAssetTypes: ['Apparel_Formal'], applicationFee: 8000000 },
  { id: 'lawyer', name: 'Luật sư tập sự', salary: 2200000, requiredEducation: 'University', requiredSkill: 'legal_advice', requiredAssetTypes: ['Apparel_Formal'], applicationFee: 10000000 },
  { id: 'architect', name: 'Kiến trúc sư', salary: 2500000, requiredEducation: 'University', requiredSkill: 'arch_design', requiredAssetTypes: ['Apparel_Office'], applicationFee: 12000000 },
  { id: 'marketer', name: 'Chuyên viên Marketing', salary: 1600000, requiredEducation: 'University', requiredSkill: 'marketing_digital', requiredAssetTypes: ['Apparel_Office'], applicationFee: 6000000 },
  { id: 'dev', name: 'Lập trình viên Senior', salary: 3500000, requiredEducation: 'University', requiredSkill: 'coding_fullstack', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 15000000 },

  // Specialized / High Level
  { id: 'doctor', name: 'Bác sĩ bệnh viện QT', salary: 7500000, requiredEducation: 'PHD', requiredSkill: 'medical_license', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 50000000 },
  { id: 'manager', name: 'Giám đốc Marketing', salary: 6000000, requiredEducation: 'University', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 40000000 },
  { id: 'ceo', name: 'Giám đốc Điều hành', salary: 25000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car', 'House'], applicationFee: 150000000 },
];
