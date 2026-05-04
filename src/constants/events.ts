import { RandomEvent } from '../types';

export const RANDOM_EVENTS: RandomEvent[] = [
  {
    id: 'event_wedding',
    name: 'Bạn thân mời cưới',
    description: 'Thằng bạn thân chí cốt từ thời "cởi chuồng tắm mưa" vừa gửi thiệp mời cưới. Bạn sẽ làm gì?',
    options: [
      { text: 'Đi phong bì 500k', impact: -500000, eqImpact: 2, resultMessage: 'Bạn được ngồi mâm vip và ăn uống no nê. 🍗' },
      { text: 'Đi phong bì 2tr (Chơi lớn)', impact: -2000000, eqImpact: 10, resultMessage: 'Cả hội bạn nể phục, bạn là tâm điểm của buổi tiệc! 🥳' },
      { text: 'Lấy lý do bận, gửi lời chúc', impact: 0, eqImpact: -5, resultMessage: 'Bạn tiết kiệm được tiền nhưng quan hệ bạn bè sứt mẻ nhẹ. 💔' }
    ],
    oneTime: true,
    category: 'humor'
  },
  {
    id: 'event_boss_angry',
    name: 'Sếp Tổng Đang Cáu',
    description: 'Sếp vừa bị vợ mắng sáng nay nên đến công ty nhìn ai cũng thấy "ngứa mắt". Bạn vô tình làm đổ trà đá lên sấp tài liệu quan trọng!',
    requiresJob: true,
    options: [
      { text: 'Xin lỗi rối rít, hứa làm bù xuyên đêm', impact: 0, eqImpact: 5, iqImpact: 2, resultMessage: 'Sếp nguôi giận nhưng bạn thức trắng đêm, mắt thâm như gấu trúc. 🐼' },
      { text: 'Đổ tội cho con mèo hoang vào văn phòng', impact: 0, eqImpact: -15, resultMessage: 'Sếp không tin và tặng bạn một "vé" trừ lương vì tội nói dối. 😿' },
      { text: 'Rủ sếp đi làm cốc bia hơi giải sầu', impact: -200000, eqImpact: 20, resultMessage: 'Sếp tâm sự hết nỗi lòng, bạn bỗng thành "đệ cứng" của sếp! 😂' }
    ],
    category: 'humor'
  },
  {
    id: 'event_crypto_scam',
    name: 'Kèo Thơm "Lùa Gà"',
    description: 'Thằng bạn từ thời cởi chuồng tắm mưa bỗng nhắn tin: "Dạo này khỏe không?" kèm theo link app đầu tư coin rác x100 tài sản.',
    options: [
      { text: 'Thử vận may với 2 triệu', impact: -2000000, resultMessage: 'App sập sau 3 ngày, bạn chính thức trở thành "con gà" bị lùa. 💀' },
      { text: 'Block ngay và luôn', impact: 0, iqImpact: 10, resultMessage: 'Bạn quá tỉnh táo! "Đừng nghe nó kể chuyện, hãy nhìn nó làm". ✌️' },
      { text: 'Mắng cho một trận vì tội lừa bạn', impact: 0, eqImpact: 5, resultMessage: 'Bạn giải tỏa được cục tức nhưng cũng mất luôn thằng bạn. 😤' }
    ],
    category: 'humor'
  },
  {
    id: 'event_old_crush',
    name: 'Gặp Lại Người Yêu Cũ',
    description: 'Đang ngồi trà đá vỉa hè, răng còn dính lá lốt bún chả thì gặp ngay người yêu cũ đi cùng "phi công" trẻ đi ngang qua.',
    options: [
      { text: 'Tự tin vẫy tay chào: "Ê, khỏe không?"', eqImpact: 15, resultMessage: 'Bạn thể hiện bản lĩnh "chia tay vẫn là bạn", crush cũ nể phục. 😎' },
      { text: 'Lấy tờ báo che mặt, giả vờ không thấy', eqImpact: -5, resultMessage: 'Bạn bị sặc trà đá, trông thật thảm hại trong mắt bà bán trà. 🍵' },
      { text: 'Rút chìa khóa xe Mẹc (thuê) ra đặt lên bàn', impact: -1000000, eqImpact: -25, resultMessage: 'Người cũ cười khẩy: "Vẫn thói sống ảo thế à?". Đau hơn thiến! 😂' }
    ],
    category: 'humor'
  },
  {
    id: 'event_strange_box',
    name: 'Chiếc Phong Bì Bỏ Quên',
    description: 'Nhặt được một chiếc phong bì ghi "Mừng cưới em Lan" ở gốc cây đa đầu làng. Không biết bên trong có gì...',
    options: [
      { text: 'Mở ra xem thử (Tò mò chết người)', impact: 2000000, resultMessage: 'Úi giời! Bên trong có 2 triệu đồng thật. Bạn vừa giàu thêm một chút. 💸' },
      { text: 'Giao cho tổ dân phố', eqImpact: 15, resultMessage: 'Bác tổ trưởng khen bạn là "Cháu ngoan Bác Hồ". 🎖️' },
      { text: 'Kệ nó, chắc là phong bì... giả đấy', iqImpact: 5, resultMessage: 'An toàn là trên hết, ai biết bên trong có bùa ngải gì không. 🛡️' }
    ],
    category: 'normal'
  },
  {
    id: 'event_weather_hanoi',
    name: 'Trời Nồm Hà Nội',
    description: 'Trời nồm ẩm, tường nhà chảy nước, quần áo phơi 3 ngày không khô. Bạn thấy người mệt rũ rượi.',
    options: [
      { text: 'Mua máy hút ẩm (3.5 triệu)', impact: -3500000, iqImpact: 5, resultMessage: 'Nhà khô ráo, đầu óc minh mẫn hẳn ra. Đắt xắt ra miếng! ✨' },
      { text: 'Cố chịu đựng, bật quạt cho khô', impact: 0, eqImpact: -5, resultMessage: 'Nhà càng ẩm thêm, bạn trượt chân ngã một cú đau điếng. 🤕' },
      { text: 'Đi ăn bát phở bát đá cho ấm người', impact: -150000, eqImpact: 10, resultMessage: 'Cảm giác nồm ẩm tan biến sau làn khói phở thơm phức. 🍜' }
    ],
    category: 'critical'
  },
  {
    id: 'event_traffic_jam',
    name: 'Tắc Đường Ngã Tư Sở',
    description: 'Bạn đang đi phỏng vấn thì bị kẹt cứng ở Ngã Tư Sở lúc 8h sáng. Kim đồng hồ đã điểm giờ hẹn.',
    options: [
      { text: 'Phi xe lên vỉa hè để kịp giờ', impact: -500000, iqImpact: -5, resultMessage: 'Bị các anh áo vàng xích lại. Tiền phạt bay màu 500k. 💸' },
      { text: 'Gọi điện xin lỗi và dời lịch', eqImpact: 10, resultMessage: 'Nhà tuyển dụng đánh giá cao sự trung thực của bạn. 🤝' },
      { text: 'Bỏ xe đi bộ cho nhanh', impact: 0, eqImpact: 5, resultMessage: 'Bạn đến nơi mồ hôi nhễ nhại nhưng đúng giờ. 😂' }
    ],
    category: 'critical'
  },
  {
    id: 'event_lake_encounter',
    name: 'Cuộc Gặp Gỡ Ở Bờ Hồ',
    description: 'Bạn đang đi dạo quanh hồ thì bắt gặp một thanh niên trẻ tuổi (nhìn mặt non choẹt, chắc kém tầm 4 tuổi). Cậu ta cứ đứng nhìn bạn rồi cười mỉm một cách khó hiểu.',
    oneTime: true,
    options: [
      { text: 'Lại gần làm quen và xin số Zalo', eqImpact: 20, resultMessage: 'Cậu ta nháy mắt: "Em chờ chị ở đây từ kiếp trước rồi". Bạn thấy vừa buồn cười vừa có chút gì đó... định mệnh. 😂' },
      { text: 'Nhìn cái gì mà nhìn, đồ biến thái!', eqImpact: -5, resultMessage: 'Cậu ta cười một cách biến thái "Muahahahahha" rồi bỏ đi. 🙄' },
      { text: 'Lơ đi và đi đạp vịt', resultMessage: 'Con vịt kêu quạc quạc như đang trêu chọc bạn. Cậu thanh niên vẫn đứng đó nhìn theo mỉm cười. 🦆' }
    ],
    category: 'heartwarming'
  },
  {
    id: 'event_acceptance_mirror',
    name: 'Chiếc Gương Không Phán Xét',
    description: 'Bạn đang rơi vào vòng lặp tự trách và nghĩ mình "tệ hại" vì những vết xước trong quá khứ. Một người bạn bỗng nhìn thẳng vào mắt bạn, điềm tĩnh bảo: "Tôi không thấy sự điên rồ nào cả, tôi chỉ thấy một tâm hồn đã chiến đấu quá kiên cường để tồn tại. Đối với tôi, em hoàn toàn bình thường, thậm chí là rất đáng yêu"',
    oneTime: true,
    options: [
      { text: '"Sao anh lại kiên nhẫn với em thế?"', eqImpact: 30, resultMessage: '"Rảnh rỗi sinh nông nỗi, chỉ bận mỗi việc đợi em khoẻ mạnh lại thôi". Bỗng dưng bạn thấy nhẹ lòng lạ thường. 😂' },
      { text: '"Em thấy ổn hơn rồi, mình đi ăn nhé"', eqImpact: 20, resultMessage: '"Được chứ, sẵn sàng hộ tống người đẹp". Một bữa cơm ấm áp giúp bạn thấy mình được trân trọng. 🍲' },
      { text: '"Bố cái thằng điên"', eqImpact: 10, resultMessage: '😂' }
    ],
    category: 'heartwarming'
  },
  {
    id: 'event_kind_neighbor',
    name: 'Bát Canh Cua Nghĩa Tình',
    description: 'Tối muộn đi làm về đói mèm, bác hàng xóm bỗng gõ cửa mang sang bát canh cua cà pháo: "Thấy cháu cày cuốc khuya quá, ăn đi cho mát bụng".',
    oneTime: true,
    options: [
      { text: 'Cảm ơn và biếu bác túi hoa quả', impact: -100000, eqImpact: 20, resultMessage: 'Tình làng nghĩa xóm thêm bền chặt. Bát canh ngon nhất bạn từng ăn! 🍲' },
      { text: 'Nhận canh và gửi lời cảm ơn chân thành', eqImpact: 10, resultMessage: 'Lòng bạn thấy ấm áp lạ thường giữa thủ đô xô bồ. ❤️' }
    ],
    category: 'heartwarming'
  },
  {
    id: 'event_rainy_old_lady',
    name: 'Cụ Già Dưới Mưa Phùn',
    description: 'Hà Nội mưa phùn rét buốt, bạn thấy một cụ già ngồi bán nốt mớ rau muộn để kịp về ăn cơm tất niên.',
    options: [
      { text: 'Mua hết mớ rau và gửi thêm tiền', impact: -200000, eqImpact: 25, resultMessage: 'Ánh mắt hạnh phúc của cụ bà khiến bạn thấy mùa đông không còn lạnh. ❤️' },
      { text: 'Mua giúp cụ một ít rau', impact: -20000, eqImpact: 10, resultMessage: 'Góp một chút sức nhỏ để cụ được về sớm với gia đình. 🥬' }
    ],
    category: 'heartwarming'
  },
  {
    id: 'event_broken_bike_help',
    name: 'Người Lạ Tốt Bụng',
    description: 'Xe hỏng giữa đường vắng lúc 11h đêm. Đang dắt bộ mồ hôi nhễ nhại thì một anh Grab dừng lại giúp sửa xe giúp mà không lấy tiền.',
    options: [
      { text: 'Gửi anh tiền uống nước', eqImpact: 15, resultMessage: 'Anh từ chối cười bảo "Giúp nhau là chính em ơi". Bạn thấy tin vào tình người hơn. ❤️' },
      { text: 'Lấy số điện thoại anh để sau này cảm ơn', eqImpact: 10, resultMessage: 'Bạn có thêm một người anh xã hội tốt tính. ✨' }
    ],
    category: 'heartwarming'
  },
  {
    id: 'event_bus_kindness',
    name: 'Chuyến Xe Buýt Cuối Ngày',
    description: 'Bạn ngủ quên trên xe buýt và đánh rơi ví. Sáng hôm sau nhận được cuộc gọi từ bác tài bảo đến bến nhận lại, không thiếu một đồng.',
    options: [
      { text: 'Viết thư cảm ơn gửi lên xí nghiệp xe buýt', eqImpact: 20, iqImpact: 5, resultMessage: 'Hành động đẹp của bạn giúp bác tài được tuyên dương. 📜' },
      { text: 'Mua giỏ quà đến cảm ơn bác tài', impact: -300000, eqImpact: 15, resultMessage: 'Bác tài xoa đầu bảo: "Cẩn thận lần sau nhé cháu". ❤️' }
    ],
    category: 'heartwarming'
  }
];

export const BOOK_EVENTS: Record<string, RandomEvent> = {
  'event_book_magic': {
    id: 'event_book_magic',
    name: 'Ảo Thuật Vỉa Hè',
    description: 'Đọc xong sách ảo thuật, bạn thử biến tờ 500k thành 50k trước mặt đám bạn và... thành công rực rỡ, không biến lại được!',
    options: [
      { text: 'Cười trừ bảo là "diễn sâu"', impact: -450000, resultMessage: 'Mất 450k nhưng được tiếng là hài hước.' },
      { text: 'Cố vái lạy tờ tiền cho nó quay lại', iqImpact: -10, resultMessage: 'Bạn trông thật ngớ ngẩn, đám bạn cười vào mặt cho.' }
    ],
    category: 'humor'
  },
  'event_book_hack': {
    id: 'event_book_hack',
    name: 'Hacker Mũ Cối',
    description: 'Vừa học xong khóa "Hacker 3 phút", bạn thử bẻ khóa Wifi nhà hàng xóm và bị chủ nhà cầm chổi đuổi chạy mất dép.',
    options: [
      { text: 'Mua trà sữa sang xin lỗi', impact: -200000, eqImpact: 10, resultMessage: 'Hàng xóm nguôi giận và cho luôn mật khẩu.' },
      { text: 'Hack sập luôn modem nhà họ', iqImpact: 15, eqImpact: -30, resultMessage: 'Bạn rất giỏi nhưng giờ cả khu phố ghét bạn.' }
    ],
    category: 'humor'
  },
  'event_book_invisible': {
    id: 'event_book_invisible',
    name: 'Vô Hình Ở Ngã Tư',
    description: 'Bạn tưởng mình đã luyện được thuật vô hình nên thản nhiên vượt đèn đỏ. Và cái kết là gặp ngay "các anh áo vàng".',
    options: [
      { text: 'Nộp phạt 2 triệu cho kho bạc', impact: -2000000, resultMessage: 'Hết vô hình ngay lập tức! Bài học đắt giá.' },
      { text: 'Dùng "tình cảm" để xin xỏ', eqImpact: 10, resultMessage: 'Các anh tha cho nhưng bắt dắt xe bộ 1km. Mỏi nhừ chân!' }
    ],
    category: 'critical'
  },
  'event_book_lottery': {
    id: 'event_book_lottery',
    name: 'Luận Đề Đêm Khuya',
    description: 'Đọc xong sách bí kíp, tối ngủ mơ thấy cụ đồ dạy con số "69". Sáng ra thấy con chó hàng xóm cũng sủa 6 tiếng, 9 tiếng.',
    options: [
      { text: 'Làm con lô 100 điểm (2.3tr)', impact: -2300000, resultMessage: 'Tối về: "Về 96". Cay đắng nhìn đời!' },
      { text: 'Kệ, tiền trong túi mình là tiền thật', iqImpact: 10, resultMessage: 'Bạn đã thắng được cơn khát bạc. Đỉnh của chóp! 😂' }
    ],
    category: 'humor'
  },
  'event_book_rich': {
    id: 'event_book_rich',
    name: 'Sống Ảo Hồ Tây',
    description: 'Học xong sách làm giàu, bạn đi thuê bộ vest và con xe Mẹc ra Hồ Tây chụp ảnh check-in rồi lỡ tay làm xước sơn xe.',
    options: [
      { text: 'Đền bù thiệt hại 1 triệu', impact: -1000000, resultMessage: 'Bức ảnh check-in đắt nhất lịch sử của bạn.' },
      { text: 'Giả vờ là khách du lịch nói tiếng Lào', eqImpact: -20, resultMessage: 'Chủ xe là người Nghệ An, họ nghe phát ra ngay. Bạn bị mắng té tát!' }
    ],
    category: 'humor'
  }
};
