Hãy rework lại cơ chế đọc sách trong game để việc đọc sách cần thời gian tích lũy thay vì nhận chỉ số ngay lập tức.

Yêu cầu thực hiện trong `src/contexts/GameContext.tsx` và UI:
1. Khi người chơi nhấn đọc một cuốn sách (`readBook`), sách không biến mất ngay. Cuốn sách đó chuyển sang trạng thái "Đang đọc" (Active Reading) và trừ 30 Energy.
2. Khóa tính năng bán cuốn sách đang đọc trong Inventory. Người chơi chỉ được phép đọc tối đa 1 cuốn sách tại một thời điểm, nút đọc ở các cuốn sách khác sẽ bị vô hiệu hóa.
3. Thiết lập thuộc tính `readingProgress` (0 đến 100%) và `duration` (số ngày game cần để đọc xong, ví dụ: sách IQ cần 10 ngày, sách kỹ năng cần 20 ngày).
4. Trong hàm tick thời gian `useEffect`, mỗi ngày trôi qua sẽ tự động cộng tiến độ đọc dựa trên chỉ số tốc độ học tập hiện tại của người chơi (`getStudySpeed(life)`). 
5. Hiển thị một thanh tiến trình (Progress Bar) trực quan trên giao diện sách đang đọc để người chơi theo dõi %.
6. Khi đạt 100%, cộng chỉ số IQ/EQ hoặc Kỹ năng tương ứng, xóa cuốn sách khỏi inventory và lưu lịch sử.