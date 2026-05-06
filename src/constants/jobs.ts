import { Career, PartTimeJob } from '../types';

const IT_QUESTIONS = [
  {
    question: "Một máy tính của nhân viên không lên nguồn, bước đầu tiên bạn làm gì?",
    options: ["Cài lại Windows", "Kiểm tra dây nguồn và ổ cắm", "Báo hỏng và mua máy mới", "Tháo tung máy ra kiểm tra mainboard"],
    correct: 1
  },
  {
    question: "RAM có tác dụng gì trong máy tính?",
    options: ["Lưu trữ dữ liệu vĩnh viễn", "Xử lý đồ họa", "Bộ nhớ đệm tạm thời để xử lý dữ liệu", "Làm mát CPU"],
    correct: 2
  },
  {
    question: "Bạn sẽ làm gì nếu gặp một bug mà mình không thể giải quyết ngay?",
    options: ["Giấu đi và coi như không có", "Thử mọi cách một mình đến khi được thì thôi", "Nghiên cứu tài liệu, Google và hỏi ý kiến đồng nghiệp/Senior", "Nghỉ việc"],
    correct: 2
  }
];

const OFFICE_QUESTIONS = [
  {
    question: "Bạn nhận được một email khẩn cấp từ sếp nhưng bạn đang dở việc khác quan trọng không kém?",
    options: ["Lờ đi", "Dừng mọi việc lại làm cho sếp", "Phản hồi xác nhận đã nhận và báo thời gian hoàn thành dự kiến", "Chuyển tiếp cho người khác làm"],
    correct: 2
  },
  {
    question: "Kỹ năng nào quan trọng nhất trong môi trường văn phòng?",
    options: ["Làm việc độc lập", "Giao tiếp và phối hợp nhóm", "Kỹ năng nịnh bợ", "Sức khỏe"],
    correct: 1
  }
];

const FINANCE_QUESTIONS = [
  {
    question: "Tại sao tính trung thực lại quan trọng nhất trong ngành tài chính?",
    options: ["Để được tăng lương", "Vì liên quan trực tiếp đến tiền bạc và lòng tin của khách hàng", "Để không bị công an bắt", "Vì đó là quy định"],
    correct: 1
  },
  {
    question: "Bạn làm gì nếu phát hiện một sai sót nhỏ trong báo cáo tài chính đã nộp?",
    options: ["Kệ nó đi, chắc không ai thấy đâu", "Sửa lén nếu có thể", "Báo cáo ngay với quản lý và xin phương án khắc phục", "Đổ lỗi cho người nhập liệu"],
    correct: 2
  }
];

const MEDICAL_QUESTIONS = [
  {
    question: "Điều quan trọng nhất khi tiếp xúc với bệnh nhân là gì?",
    options: ["Kê đơn thuốc thật đắt", "Thái độ bình tĩnh, lắng nghe và thấu cảm", "Làm việc thật nhanh", "Yêu cầu họ nộp viện phí trước"],
    correct: 1
  },
  {
    question: "Bạn làm gì nếu gặp một ca cấp cứu vượt quá khả năng chuyên môn của mình?",
    options: ["Vẫn cố gắng tự xử lý", "Bỏ chạy", "Sơ cứu cơ bản và gọi hỗ trợ từ cấp trên/đồng nghiệp chuyên môn cao", "Đứng quan sát"],
    correct: 2
  }
];

const LEADERSHIP_QUESTIONS = [
  {
    question: "Cách tốt nhất để giải quyết xung đột giữa hai nhân viên trong nhóm?",
    options: ["Phớt lờ họ", "Nghe ý kiến cả hai phía và cùng tìm giải pháp công bằng", "Đuổi việc cả hai", "Đứng về phía người mình thích"],
    correct: 1
  },
  {
    question: "Tầm nhìn (Vision) quan trọng như thế nào đối với một lãnh đạo?",
    options: ["Không quan trọng bằng lợi nhuận", "Giúp định hướng và truyền cảm hứng cho cả tập thể", "Chỉ là những lời sáo rỗng", "Chỉ sếp mới cần biết"],
    correct: 1
  }
];

const MECH_QUESTIONS = [
  {
    question: "Khi một khách hàng mang xe đến và nói 'có tiếng động lạ', bạn làm gì đầu tiên?",
    options: ["Tháo máy ra kiểm tra", "Hỏi kỹ khách hàng tiếng động xuất hiện khi nào và lái thử nếu cần", "Đoán mò và thay phụ tùng", "Bảo khách mua xe mới"],
    correct: 1
  }
];

const ELEC_QUESTIONS = [
  {
    question: "Trước khi sửa chữa điện, việc quan trọng nhất là gì?",
    options: ["Chuẩn bị kìm", "Ngắt nguồn điện (Cầu dao/CB)", "Đeo găng tay", "Cầu nguyện"],
    correct: 1
  }
];

const CHEF_QUESTIONS = [
  {
    question: "Nguyên tắc quan trọng nhất trong vệ sinh an toàn thực phẩm là gì?",
    options: ["Rửa tay thường xuyên và giữ bếp sạch sẽ", "Nấu thật nhanh", "Dùng nhiều gia vị", "Trình bày đẹp"],
    correct: 1
  }
];

export const INTERVIEW_QUESTIONS: Record<string, { question: string; options: string[]; correct: number }[]> = {
  'security': [
    {
      question: "Nếu thấy người lạ đột nhập vào ban đêm, bạn sẽ làm gì đầu tiên?",
      options: ["Hét lên và đuổi theo", "Giữ khoảng cách, quan sát và báo cáo cấp trên", "Lại gần hỏi chuyện", "Bỏ đi chỗ khác"],
      correct: 1
    }
  ],
  'labor': [
    {
      question: "Khi làm việc trong nhà máy, quy tắc nào là quan trọng nhất?",
      options: ["Hoàn thành nhanh nhất có thể", "An toàn lao động và kỷ luật", "Nói chuyện với đồng nghiệp cho vui", "Làm việc theo ý mình"],
      correct: 1
    }
  ],
  // IT Path
  'it_intern': IT_QUESTIONS,
  'it_junior': IT_QUESTIONS,
  'it_mid': IT_QUESTIONS,
  'it_senior': IT_QUESTIONS,
  'it_lead': LEADERSHIP_QUESTIONS,
  'it_cto': LEADERSHIP_QUESTIONS,

  // Business Path
  'biz_intern': OFFICE_QUESTIONS,
  'biz_assistant': OFFICE_QUESTIONS,
  'biz_specialist': OFFICE_QUESTIONS,
  'biz_manager': LEADERSHIP_QUESTIONS,
  'biz_coo': LEADERSHIP_QUESTIONS,
  'biz_ceo': LEADERSHIP_QUESTIONS,

  // Finance Path
  'fin_intern': FINANCE_QUESTIONS,
  'fin_specialist': FINANCE_QUESTIONS,
  'fin_auditor': FINANCE_QUESTIONS,
  'fin_analyst': FINANCE_QUESTIONS,
  'fin_cfo': LEADERSHIP_QUESTIONS,
  'fin_chairman': LEADERSHIP_QUESTIONS,

  // Medical Path
  'med_assistant': MEDICAL_QUESTIONS,
  'med_resident': MEDICAL_QUESTIONS,
  'med_doctor': MEDICAL_QUESTIONS,
  'med_head': LEADERSHIP_QUESTIONS,
  'med_director': LEADERSHIP_QUESTIONS,
  'med_minister': LEADERSHIP_QUESTIONS,

  // Law Path
  'law_intern': OFFICE_QUESTIONS,
  'law_junior': OFFICE_QUESTIONS,
  'law_specialist': OFFICE_QUESTIONS,
  'law_senior': OFFICE_QUESTIONS,
  'law_partner': LEADERSHIP_QUESTIONS,
  'law_judge': LEADERSHIP_QUESTIONS,

  // Architecture Path
  'arch_draftsman': OFFICE_QUESTIONS,
  'arch_junior': OFFICE_QUESTIONS,
  'arch_architect': OFFICE_QUESTIONS,
  'arch_lead': OFFICE_QUESTIONS,
  'arch_director': LEADERSHIP_QUESTIONS,
  'arch_chairman': LEADERSHIP_QUESTIONS,

  // Vocational Mechanics
  'mech_apprentice': MECH_QUESTIONS,
  'mech_junior': MECH_QUESTIONS,
  'mech_senior': MECH_QUESTIONS,
  'mech_lead': LEADERSHIP_QUESTIONS,
  'mech_manager': LEADERSHIP_QUESTIONS,
  'mech_owner': LEADERSHIP_QUESTIONS,

  // Vocational Electric
  'elec_apprentice': ELEC_QUESTIONS,
  'elec_junior': ELEC_QUESTIONS,
  'elec_tech': ELEC_QUESTIONS,
  'elec_expert': ELEC_QUESTIONS,
  'elec_lead': LEADERSHIP_QUESTIONS,
  'elec_director': LEADERSHIP_QUESTIONS,

  // Vocational Culinary
  'chef_apprentice': CHEF_QUESTIONS,
  'chef_commis': CHEF_QUESTIONS,
  'chef_main': CHEF_QUESTIONS,
  'chef_sous': CHEF_QUESTIONS,
  'chef_head': LEADERSHIP_QUESTIONS,
  'chef_executive': LEADERSHIP_QUESTIONS,

  // Vocational Fashion
  'fashion_apprentice': OFFICE_QUESTIONS,
  'fashion_tailor': OFFICE_QUESTIONS,
  'fashion_pattern': OFFICE_QUESTIONS,
  'fashion_designer': OFFICE_QUESTIONS,
  'fashion_director': LEADERSHIP_QUESTIONS,
  'fashion_owner': LEADERSHIP_QUESTIONS,

  // Vocational Beauty
  'beauty_apprentice': OFFICE_QUESTIONS,
  'beauty_tech': OFFICE_QUESTIONS,
  'beauty_specialist': OFFICE_QUESTIONS,
  'beauty_manager': LEADERSHIP_QUESTIONS,
  'beauty_director': LEADERSHIP_QUESTIONS,
  'beauty_owner': LEADERSHIP_QUESTIONS,

  'default': [
    {
      question: "Tại sao chúng tôi nên nhận bạn vào làm việc?",
      options: ["Vì tôi cần tiền", "Vì tôi có kỹ năng phù hợp và thái độ cầu tiến", "Vì tôi không có việc gì làm", "Tôi cũng không biết"],
      correct: 1
    }
  ]
};

export const PART_TIME_JOBS_POOL: Omit<PartTimeJob, 'id'>[] = [
  { name: 'Phục vụ quán cafe', salary: 180000, duration: 20, requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Phát tờ rơi', salary: 250000, duration: 5, requiredAssetTypes: ['Apparel_Basic'] },
  { name: 'Rửa bát thuê', salary: 200000, duration: 10, requiredAssetTypes: ['Apparel_Worker'] },
  { name: 'Bốc xếp kho bãi', salary: 450000, duration: 7, requiredAssetTypes: ['Apparel_Worker'] },
];

export const BROKER_FEE = 1500000;

export const JOBS: Career[] = [
  // --- BASE JOBS (No degree or basic) ---
  { id: 'labor', name: 'Công nhân nhà máy', company: 'KCN Hiệp Phước', salary: 350000, requiredEducation: 'JuniorHigh', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 500000 },
  { id: 'security', name: 'Nhân viên bảo vệ', company: 'Bảo vệ Long Hải', salary: 400000, requiredEducation: 'JuniorHigh', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 600000 },
  { id: 'salesman', name: 'Nhân viên bán hàng', company: 'VinMart+', salary: 500000, requiredEducation: 'Highschool', requiredAssetTypes: ['Apparel_Office'], applicationFee: 1000000 },

  // --- IT CAREER LADDER ---
  { id: 'it_intern', name: 'Thực tập sinh IT', company: 'FPT Software', salary: 1100000, requiredEducation: 'University', requiredAssetTypes: ['Apparel_Office'], applicationFee: 3000000, rewardSkill: 'coding_logic', daysToReward: 60, nextJobId: 'it_junior' },
  { id: 'it_junior', name: 'Lập trình viên Junior', company: 'VNG Corp', salary: 2200000, requiredEducation: 'University', requiredSkill: 'coding_logic', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 8000000, requiredJobId: 'it_intern', requiredJobDays: 60, rewardSkill: 'coding_basic', daysToReward: 90, nextJobId: 'it_mid', requiredLifestyle: { food: 2, rent: 3 } },
  { id: 'it_mid', name: 'Lập trình viên Mid-level', company: 'Tiki.vn', salary: 3500000, requiredEducation: 'University', requiredSkill: 'coding_basic', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 15000000, requiredJobId: 'it_junior', requiredJobDays: 180, rewardSkill: 'coding_fullstack', daysToReward: 180, nextJobId: 'it_senior', requiredLifestyle: { food: 3, rent: 3, transport: 3 } },
  { id: 'it_senior', name: 'Kỹ sư phần mềm Senior', company: 'Google VN', salary: 5500000, requiredEducation: 'University', requiredSkill: 'coding_fullstack', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 25000000, requiredJobId: 'it_mid', requiredJobDays: 360, nextJobId: 'it_lead', requiredLifestyle: { food: 4, rent: 4, transport: 4 } },
  { id: 'it_lead', name: 'Quản lý kỹ thuật (Tech Lead)', company: 'Amazon VN', salary: 8500000, requiredEducation: 'University', requiredSkill: 'it_system_design', requiredAssetTypes: ['Apparel_Formal'], applicationFee: 50000000, requiredJobId: 'it_senior', requiredJobDays: 720, rewardSkill: 'management_mba', daysToReward: 360, nextJobId: 'it_cto', requiredLifestyle: { food: 4, rent: 5, transport: 5 } },
  { id: 'it_cto', name: 'Giám đốc công nghệ (CTO)', company: 'VinAI', salary: 25000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 150000000, requiredJobId: 'it_lead', requiredJobDays: 1080, requiredLifestyle: { food: 5, rent: 6, transport: 5 } },

  // --- BUSINESS CAREER LADDER ---
  { id: 'biz_intern', name: 'Thực tập hành chính', company: 'VinGroup', salary: 1000000, requiredEducation: 'University', requiredAssetTypes: ['Apparel_Office'], applicationFee: 2500000, rewardSkill: 'office_basic', daysToReward: 60, nextJobId: 'biz_assistant' },
  { id: 'biz_assistant', name: 'Trợ lý dự án', company: 'Sungroup', salary: 1800000, requiredEducation: 'University', requiredSkill: 'office_basic', requiredAssetTypes: ['Apparel_Office'], applicationFee: 5000000, requiredJobId: 'biz_intern', requiredJobDays: 60, rewardSkill: 'office_pro', daysToReward: 120, nextJobId: 'biz_specialist', requiredLifestyle: { food: 2, rent: 3 } },
  { id: 'biz_specialist', name: 'Chuyên viên vận hành', company: 'Shopee VN', salary: 2800000, requiredEducation: 'University', requiredSkill: 'office_pro', requiredAssetTypes: ['Apparel_Office'], applicationFee: 10000000, requiredJobId: 'biz_assistant', requiredJobDays: 180, rewardSkill: 'management_mba', daysToReward: 180, nextJobId: 'biz_manager', requiredLifestyle: { food: 3, rent: 3, transport: 3 } },
  { id: 'biz_manager', name: 'Trưởng phòng kinh doanh', company: 'Masan Group', salary: 6500000, requiredEducation: 'University', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 45000000, requiredJobId: 'biz_specialist', requiredJobDays: 360, nextJobId: 'biz_coo', requiredLifestyle: { food: 4, rent: 4, transport: 5 } },
  { id: 'biz_coo', name: 'Giám đốc vận hành (COO)', company: 'Grab VN', salary: 15000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 100000000, requiredJobId: 'biz_manager', requiredJobDays: 720, nextJobId: 'biz_ceo', requiredLifestyle: { food: 4, rent: 5, transport: 5 } },
  { id: 'biz_ceo', name: 'Tổng giám đốc (CEO)', company: 'Tập đoàn Hòa Phát', salary: 45000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car', 'House'], applicationFee: 300000000, requiredJobId: 'biz_coo', requiredJobDays: 1080, requiredLifestyle: { food: 5, rent: 6, transport: 5 } },

  // --- FINANCE CAREER LADDER ---
  { id: 'fin_intern', name: 'Giao dịch viên tập sự', company: 'Vietcombank', salary: 1200000, requiredEducation: 'University', requiredAssetTypes: ['Apparel_Office'], applicationFee: 3500000, rewardSkill: 'office_pro', daysToReward: 90, nextJobId: 'fin_specialist' },
  { id: 'fin_specialist', name: 'Chuyên viên tín dụng', company: 'Techcombank', salary: 2100000, requiredEducation: 'University', requiredSkill: 'office_pro', requiredAssetTypes: ['Apparel_Office'], applicationFee: 7000000, requiredJobId: 'fin_intern', requiredJobDays: 90, rewardSkill: 'finance_mgmt', daysToReward: 120, nextJobId: 'fin_auditor', requiredLifestyle: { food: 2, rent: 3 } },
  { id: 'fin_auditor', name: 'Kiểm toán viên', company: 'Big4 Accounting', salary: 3200000, requiredEducation: 'University', requiredSkill: 'finance_mgmt', requiredAssetTypes: ['Apparel_Formal'], applicationFee: 12000000, requiredJobId: 'fin_specialist', requiredJobDays: 180, nextJobId: 'fin_analyst', requiredLifestyle: { food: 3, rent: 3, transport: 3 } },
  { id: 'fin_analyst', name: 'Phân tích đầu tư', company: 'Dragon Capital', salary: 5800000, requiredEducation: 'University', requiredSkill: 'finance_mgmt', requiredAssetTypes: ['Apparel_Formal'], applicationFee: 25000000, requiredJobId: 'fin_auditor', requiredJobDays: 360, rewardSkill: 'advanced_finance', daysToReward: 180, nextJobId: 'fin_cfo', requiredLifestyle: { food: 4, rent: 4, transport: 5 } },
  { id: 'fin_cfo', name: 'Giám đốc tài chính (CFO)', company: 'Masterise Homes', salary: 18000000, requiredEducation: 'PHD', requiredSkill: 'advanced_finance', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 120000000, requiredJobId: 'fin_analyst', requiredJobDays: 720, nextJobId: 'fin_chairman', requiredLifestyle: { food: 4, rent: 5, transport: 5 } },
  { id: 'fin_chairman', name: 'Chủ tịch hội đồng quản trị', company: 'Ngân hàng VPBank', salary: 65000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car', 'House'], applicationFee: 500000000, requiredJobId: 'fin_cfo', requiredJobDays: 1080, requiredLifestyle: { food: 5, rent: 6, transport: 5 } },

  // --- MEDICAL CAREER LADDER ---
  { id: 'med_assistant', name: 'Trợ lý y khoa', company: 'Bệnh viện Chợ Rẫy', salary: 1200000, requiredEducation: 'University', requiredAssetTypes: ['Apparel_Office'], applicationFee: 4000000, rewardSkill: 'medical_basic', daysToReward: 180, nextJobId: 'med_resident' },
  { id: 'med_resident', name: 'Bác sĩ nội trú', company: 'Bệnh viện 115', salary: 2500000, requiredEducation: 'University', requiredSkill: 'medical_basic', requiredAssetTypes: ['Apparel_Office'], applicationFee: 15000000, requiredJobId: 'med_assistant', requiredJobDays: 180, rewardSkill: 'medical_license', daysToReward: 360, nextJobId: 'med_doctor', requiredLifestyle: { food: 2, rent: 3 } },
  { id: 'med_doctor', name: 'Bác sĩ chuyên khoa', company: 'Bệnh viện FV', salary: 8500000, requiredEducation: 'PHD', requiredSkill: 'medical_license', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 80000000, requiredJobId: 'med_resident', requiredJobDays: 360, nextJobId: 'med_head', requiredLifestyle: { food: 3, rent: 4, transport: 5 } },
  { id: 'med_head', name: 'Bác sĩ trưởng khoa', company: 'Bệnh viện Việt Đức', salary: 15000000, requiredEducation: 'PHD', requiredSkill: 'medical_license', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 150000000, requiredJobId: 'med_doctor', requiredJobDays: 720, nextJobId: 'med_director', requiredLifestyle: { food: 4, rent: 5, transport: 5 } },
  { id: 'med_director', name: 'Giám đốc bệnh viện', company: 'Bệnh viện Bạch Mai', salary: 35000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car', 'House'], applicationFee: 350000000, requiredJobId: 'med_head', requiredJobDays: 1080, nextJobId: 'med_minister', requiredLifestyle: { food: 5, rent: 6, transport: 5 } },
  { id: 'med_minister', name: 'Bộ trưởng Y tế', company: 'Chính phủ', salary: 120000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car', 'House'], applicationFee: 1000000000, requiredJobId: 'med_director', requiredJobDays: 1800, requiredLifestyle: { food: 5, rent: 6, transport: 5 } },

  // --- LAW CAREER LADDER ---
  { id: 'law_intern', name: 'Thực tập sinh Luật', company: 'Luật Việt', salary: 1100000, requiredEducation: 'University', requiredAssetTypes: ['Apparel_Office'], applicationFee: 3000000, nextJobId: 'law_junior' },
  { id: 'law_junior', name: 'Luật sư tập sự', company: 'Baker McKenzie', salary: 2200000, requiredEducation: 'University', requiredAssetTypes: ['Apparel_Formal'], applicationFee: 8000000, requiredJobId: 'law_intern', requiredJobDays: 180, rewardSkill: 'legal_advice', daysToReward: 180, nextJobId: 'law_specialist', requiredLifestyle: { food: 2, rent: 3 } },
  { id: 'law_specialist', name: 'Luật sư chính thức', company: 'VILAF', salary: 3800000, requiredEducation: 'University', requiredSkill: 'legal_advice', requiredAssetTypes: ['Apparel_Formal'], applicationFee: 15000000, requiredJobId: 'law_junior', requiredJobDays: 360, nextJobId: 'law_senior', requiredLifestyle: { food: 3, rent: 3, transport: 3 } },
  { id: 'law_senior', name: 'Luật sư cấp cao', company: 'YKVN', salary: 7500000, requiredEducation: 'PHD', requiredSkill: 'legal_advice', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 50000000, requiredJobId: 'law_specialist', requiredJobDays: 720, nextJobId: 'law_partner', requiredLifestyle: { food: 4, rent: 4, transport: 5 } },
  { id: 'law_partner', name: 'Đối tác điều hành (Partner)', company: 'Allens VN', salary: 18000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 150000000, requiredJobId: 'law_senior', requiredJobDays: 1080, nextJobId: 'law_judge', requiredLifestyle: { food: 4, rent: 5, transport: 5 } },
  { id: 'law_judge', name: 'Thẩm phán Tòa án tối cao', company: 'Tòa án Nhân dân', salary: 45000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car', 'House'], applicationFee: 500000000, requiredJobId: 'law_partner', requiredJobDays: 1800, requiredLifestyle: { food: 5, rent: 6, transport: 5 } },

  // --- ARCHITECTURE CAREER LADDER ---
  { id: 'arch_draftsman', name: 'Họa viên kiến trúc', company: 'Hòa Bình Corp', salary: 1300000, requiredEducation: 'University', requiredAssetTypes: ['Apparel_Office'], applicationFee: 3500000, rewardSkill: 'arch_design', daysToReward: 90, nextJobId: 'arch_junior' },
  { id: 'arch_junior', name: 'Kiến trúc sư Junior', company: 'Sơn Hà Group', salary: 2200000, requiredEducation: 'University', requiredSkill: 'arch_design', requiredAssetTypes: ['Apparel_Office'], applicationFee: 8000000, requiredJobId: 'arch_draftsman', requiredJobDays: 180, nextJobId: 'arch_architect', requiredLifestyle: { food: 2, rent: 3 } },
  { id: 'arch_architect', name: 'Kiến trúc sư chính', company: 'Archetype Group', salary: 3800000, requiredEducation: 'University', requiredSkill: 'arch_design', requiredAssetTypes: ['Apparel_Office', 'Vehicle_Motorbike'], applicationFee: 15000000, requiredJobId: 'arch_junior', requiredJobDays: 360, nextJobId: 'arch_lead', requiredLifestyle: { food: 3, rent: 3, transport: 4 } },
  { id: 'arch_lead', name: 'Chủ trì thiết kế', company: 'Foster + Partners VN', salary: 7500000, requiredEducation: 'PHD', requiredSkill: 'arch_design', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 60000000, requiredJobId: 'arch_architect', requiredJobDays: 720, nextJobId: 'arch_director', requiredLifestyle: { food: 4, rent: 4, transport: 5 } },
  { id: 'arch_director', name: 'Giám đốc sáng tạo', company: 'Vincons', salary: 16000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 150000000, requiredJobId: 'arch_lead', requiredJobDays: 1080, nextJobId: 'arch_chairman', requiredLifestyle: { food: 4, rent: 5, transport: 5 } },
  { id: 'arch_chairman', name: 'Chủ tịch tập đoàn xây dựng', company: 'Coteccons', salary: 55000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car', 'House'], applicationFee: 600000000, requiredJobId: 'arch_director', requiredJobDays: 1800, requiredLifestyle: { food: 5, rent: 6, transport: 5 } },

  // --- VOCATIONAL MECHANICS ---
  { id: 'mech_apprentice', name: 'Học việc cơ khí', company: 'Garage Thanh Đa', salary: 700000, requiredEducation: 'Vocational', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 1500000, rewardSkill: 'auto_mechanic', daysToReward: 90, nextJobId: 'mech_junior' },
  { id: 'mech_junior', name: 'Thợ phụ cơ khí', company: 'Garage Toyota', salary: 1200000, requiredEducation: 'Vocational', requiredSkill: 'auto_mechanic', requiredAssetTypes: ['Apparel_Worker', 'Vehicle_Motorbike'], applicationFee: 3000000, requiredJobId: 'mech_apprentice', requiredJobDays: 90, nextJobId: 'mech_senior', requiredLifestyle: { food: 2, rent: 2 } },
  { id: 'mech_senior', name: 'Thợ chính cơ khí', company: 'Mercedes VN', salary: 2500000, requiredEducation: 'Vocational', requiredSkill: 'auto_mechanic', requiredAssetTypes: ['Apparel_Worker', 'Vehicle_Motorbike'], applicationFee: 10000000, requiredJobId: 'mech_junior', requiredJobDays: 180, nextJobId: 'mech_lead', requiredLifestyle: { food: 3, rent: 3 } },
  { id: 'mech_lead', name: 'Tổ trưởng kỹ thuật', company: 'Thaco Auto', salary: 4500000, requiredEducation: 'Vocational', requiredSkill: 'auto_mechanic', requiredAssetTypes: ['Apparel_Office', 'Vehicle_Motorbike'], applicationFee: 25000000, requiredJobId: 'mech_senior', requiredJobDays: 360, rewardSkill: 'management_mba', daysToReward: 180, nextJobId: 'mech_manager', requiredLifestyle: { food: 3, rent: 3, transport: 4 } },
  { id: 'mech_manager', name: 'Quản lý xưởng', company: 'VinFast Service', salary: 8500000, requiredEducation: 'Vocational', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 60000000, requiredJobId: 'mech_lead', requiredJobDays: 720, nextJobId: 'mech_owner', requiredLifestyle: { food: 4, rent: 4, transport: 5 } },
  { id: 'mech_owner', name: 'Chủ xưởng cơ khí', company: 'Doanh nghiệp tư nhân', salary: 25000000, requiredEducation: 'Vocational', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car', 'House'], applicationFee: 250000000, requiredJobId: 'mech_manager', requiredJobDays: 1080, requiredLifestyle: { food: 4, rent: 5, transport: 5 } },

  // --- VOCATIONAL ELECTRIC ---
  { id: 'elec_apprentice', name: 'Phụ tá điện', company: 'Điện lực Quận 1', salary: 800000, requiredEducation: 'Vocational', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 1800000, rewardSkill: 'electric_repair', daysToReward: 90, nextJobId: 'elec_junior' },
  { id: 'elec_junior', name: 'Thợ điện dân dụng', company: 'Điện lực Thành phố', salary: 1400000, requiredEducation: 'Vocational', requiredSkill: 'electric_repair', requiredAssetTypes: ['Apparel_Worker', 'Vehicle_Motorbike'], applicationFee: 4000000, requiredJobId: 'elec_apprentice', requiredJobDays: 90, nextJobId: 'elec_tech', requiredLifestyle: { food: 2, rent: 2 } },
  { id: 'elec_tech', name: 'Kỹ thuật viên Viễn thông', company: 'FPT Telecom', salary: 2800000, requiredEducation: 'Vocational', requiredSkill: 'electric_repair', requiredAssetTypes: ['Apparel_Worker', 'Vehicle_Motorbike'], applicationFee: 12000000, requiredJobId: 'elec_junior', requiredJobDays: 180, nextJobId: 'elec_expert', requiredLifestyle: { food: 3, rent: 3 } },
  { id: 'elec_expert', name: 'Chuyên viên mạng lưới', company: 'Viettel Network', salary: 5500000, requiredEducation: 'Vocational', requiredSkill: 'electric_repair', requiredAssetTypes: ['Apparel_Office', 'Vehicle_Motorbike'], applicationFee: 30000000, requiredJobId: 'elec_tech', requiredJobDays: 360, nextJobId: 'elec_lead', requiredLifestyle: { food: 3, rent: 3, transport: 4 } },
  { id: 'elec_lead', name: 'Đội trưởng thi công', company: 'VNPT Group', salary: 12000000, requiredEducation: 'Vocational', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Motorbike'], applicationFee: 80000000, requiredJobId: 'elec_expert', requiredJobDays: 720, nextJobId: 'elec_director', requiredLifestyle: { food: 4, rent: 4, transport: 5 } },
  { id: 'elec_director', name: 'Giám đốc dự án hạ tầng', company: 'Tập đoàn Điện lực', salary: 35000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 400000000, requiredJobId: 'elec_lead', requiredJobDays: 1080, requiredLifestyle: { food: 5, rent: 6, transport: 5 } },

  // --- VOCATIONAL CULINARY ---
  { id: 'chef_apprentice', name: 'Phụ bếp học việc', company: 'Nhà hàng Ngon', salary: 800000, requiredEducation: 'Vocational', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 1500000, rewardSkill: 'professional_chef', daysToReward: 90, nextJobId: 'chef_commis' },
  { id: 'chef_commis', name: 'Đầu bếp cấp dưới', company: 'Pizza 4Ps', salary: 1500000, requiredEducation: 'Vocational', requiredSkill: 'professional_chef', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 4000000, requiredJobId: 'chef_apprentice', requiredJobDays: 90, nextJobId: 'chef_main', requiredLifestyle: { food: 2, rent: 2 } },
  { id: 'chef_main', name: 'Đầu bếp chính', company: 'Khách sạn Caravelle', salary: 2800000, requiredEducation: 'Vocational', requiredSkill: 'professional_chef', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 12000000, requiredJobId: 'chef_commis', requiredJobDays: 180, nextJobId: 'chef_sous', requiredLifestyle: { food: 3, rent: 3 } },
  { id: 'chef_sous', name: 'Bếp phó (Sous Chef)', company: 'InterContinental', salary: 6500000, requiredEducation: 'Vocational', requiredSkill: 'professional_chef', requiredAssetTypes: ['Apparel_Office'], applicationFee: 45000000, requiredJobId: 'chef_main', requiredJobDays: 360, rewardSkill: 'management_mba', daysToReward: 180, nextJobId: 'chef_head', requiredLifestyle: { food: 4, rent: 4, transport: 4 } },
  { id: 'chef_head', name: 'Bếp trưởng (Executive Chef)', company: 'The Reverie', salary: 15000000, requiredEducation: 'Vocational', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 120000000, requiredJobId: 'chef_sous', requiredJobDays: 720, nextJobId: 'chef_executive', requiredLifestyle: { food: 4, rent: 5, transport: 5 } },
  { id: 'chef_executive', name: 'Giám đốc ẩm thực', company: 'Tập đoàn RedSun', salary: 45000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car', 'House'], applicationFee: 400000000, requiredJobId: 'chef_head', requiredJobDays: 1080, requiredLifestyle: { food: 5, rent: 6, transport: 5 } },

  // --- VOCATIONAL FASHION ---
  { id: 'fashion_apprentice', name: 'Học việc may mặc', company: 'Xưởng may Việt Tiến', salary: 750000, requiredEducation: 'Vocational', requiredAssetTypes: ['Apparel_Worker'], applicationFee: 1200000, rewardSkill: 'tailoring', daysToReward: 90, nextJobId: 'fashion_tailor' },
  { id: 'fashion_tailor', name: 'Thợ may lành nghề', company: 'May 10', salary: 1400000, requiredEducation: 'Vocational', requiredSkill: 'tailoring', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 3500000, requiredJobId: 'fashion_apprentice', requiredJobDays: 180, nextJobId: 'fashion_pattern', requiredLifestyle: { food: 2, rent: 2 } },
  { id: 'fashion_pattern', name: 'Thợ cắt mẫu', company: 'An Phước', salary: 2500000, requiredEducation: 'Vocational', requiredSkill: 'tailoring', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 10000000, requiredJobId: 'fashion_tailor', requiredJobDays: 360, nextJobId: 'fashion_designer', requiredLifestyle: { food: 3, rent: 3 } },
  { id: 'fashion_designer', name: 'Thiết kế viên', company: 'Ivy Moda', salary: 5500000, requiredEducation: 'Vocational', requiredSkill: 'design_graphic', requiredAssetTypes: ['Apparel_Office'], applicationFee: 35000000, requiredJobId: 'fashion_pattern', requiredJobDays: 360, nextJobId: 'fashion_director', requiredLifestyle: { food: 3, rent: 3, transport: 4 } },
  { id: 'fashion_director', name: 'Giám đốc sáng tạo', company: 'Canifa', salary: 18000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 180000000, requiredJobId: 'fashion_designer', requiredJobDays: 720, nextJobId: 'fashion_owner', requiredLifestyle: { food: 4, rent: 5, transport: 5 } },
  { id: 'fashion_owner', name: 'Chủ thương hiệu thời trang', company: 'Thương hiệu cá nhân', salary: 65000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car', 'House'], applicationFee: 600000000, requiredJobId: 'fashion_director', requiredJobDays: 1080, requiredLifestyle: { food: 5, rent: 6, transport: 5 } },

  // --- VOCATIONAL BEAUTY ---
  { id: 'beauty_apprentice', name: 'Học việc Spa', company: 'Seoul Spa', salary: 700000, requiredEducation: 'Vocational', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 1000000, rewardSkill: 'beauty_spa', daysToReward: 60, nextJobId: 'beauty_tech' },
  { id: 'beauty_tech', name: 'Kỹ thuật viên Spa', company: 'Shiseido Spa', salary: 1500000, requiredEducation: 'Vocational', requiredSkill: 'beauty_spa', requiredAssetTypes: ['Apparel_Basic'], applicationFee: 4500000, requiredJobId: 'beauty_apprentice', requiredJobDays: 90, nextJobId: 'beauty_specialist', requiredLifestyle: { food: 2, rent: 2 } },
  { id: 'beauty_specialist', name: 'Chuyên viên thẩm mỹ', company: 'Thẩm mỹ viện Kangnam', salary: 3500000, requiredEducation: 'Vocational', requiredSkill: 'beauty_spa', requiredAssetTypes: ['Apparel_Office'], applicationFee: 15000000, requiredJobId: 'beauty_tech', requiredJobDays: 240, nextJobId: 'beauty_manager', requiredLifestyle: { food: 3, rent: 3 } },
  { id: 'beauty_manager', name: 'Quản lý cơ sở', company: 'Bệnh viện thẩm mỹ JW', salary: 8500000, requiredEducation: 'Vocational', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal'], applicationFee: 65000000, requiredJobId: 'beauty_specialist', requiredJobDays: 480, nextJobId: 'beauty_director', requiredLifestyle: { food: 4, rent: 4, transport: 4 } },
  { id: 'beauty_director', name: 'Giám đốc hệ thống Spa', company: 'Gala Spa Group', salary: 22000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car'], applicationFee: 250000000, requiredJobId: 'beauty_manager', requiredJobDays: 720, nextJobId: 'beauty_owner', requiredLifestyle: { food: 4, rent: 5, transport: 5 } },
  { id: 'beauty_owner', name: 'Chủ chuỗi thẩm mỹ viện', company: 'Doanh nghiệp tư nhân', salary: 85000000, requiredEducation: 'PHD', requiredSkill: 'management_mba', requiredAssetTypes: ['Apparel_Formal', 'Vehicle_Car', 'House'], applicationFee: 800000000, requiredJobId: 'beauty_director', requiredJobDays: 1080, requiredLifestyle: { food: 5, rent: 6, transport: 5 } },
];

