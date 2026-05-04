/**
 * Utility functions for formatting
 */

export const formatFullDate = (totalDays: number) => {
  const startDate = new Date(2026, 4, 1); // Start T5/2026
  const currentDate = new Date(startDate.getTime() + totalDays * 24 * 60 * 60 * 1000);

  return currentDate.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};

export const formatSemester = (days: number) => {
  if (days <= 0) return "Lớp 10 - Kỳ 1";
  // 180 days per semester
  const grade = Math.floor(Math.max(0, days - 1) / 360) + 10;
  const semester = Math.floor((Math.max(0, days - 1) % 360) / 180) + 1;

  if (grade > 12) return "Đã tốt nghiệp THPT";
  return `Lớp ${grade} - Kỳ ${semester}`;
};

export const formatCurrency = (amount: number) => {
  return amount.toLocaleString('vi-VN') + 'đ';
};
