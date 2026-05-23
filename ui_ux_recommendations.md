# Đánh giá & Đề xuất Cải thiện UI/UX — Life Simulator

Tài liệu này phân tích chi tiết các vấn đề UI/UX trong dự án **Life Simulator** và đưa ra giải pháp cụ thể kèm Git Diff để dễ dàng áp dụng.

---

## Mục lục
1. [Design Tokens chuẩn cho dự án](#1-design-tokens-chuẩn-cho-dự-án)
2. [Vấn đề #1: Font size quá nhỏ — vi phạm WCAG](#2-vấn-đề-1-font-size-quá-nhỏ--vi-phạm-wcag)
3. [Vấn đề #2: Border-radius không đồng nhất](#3-vấn-đề-2-border-radius-không-đồng-nhất)
4. [Vấn đề #3: Padding không theo hệ thống](#4-vấn-đề-3-padding-không-theo-hệ-thống)
5. [Vấn đề #4: Alignment & Spacing](#5-vấn-đề-4-alignment--spacing)
6. [Vấn đề #5: Mobile Responsive](#6-vấn-đề-5-mobile-responsive)
7. [Vấn đề #6: Contrast & Accessibility](#7-vấn-đề-6-contrast--accessibility)
8. [Vấn đề #7: Interactive Elements thiếu touch target](#8-vấn-đề-7-interactive-elements-thiếu-touch-target)
9. [Tổng kết Diff index.css](#9-tổng-kết-diff-toàn-bộ-indexcss)

---

## 1. Design Tokens chuẩn cho dự án

Các giá trị được chọn dựa trên:
- **WCAG 2.1 AA**: font size tối thiểu 12px cho body text, contrast ratio 4.5:1
- **Mobile-first**: mọi giá trị đều khả dụng trên màn hình 320px width
- **8px Grid System**: mọi spacing là bội số của 4px hoặc 8px
- **Material Design 3**: tham khảo hệ thống type scale, shape scale

### Typography Scale

| Token | Desktop | Mobile | Use Case |
|-------|---------|--------|----------|
| `text-2xs` | 10px | 10px | Chỉ dùng cho badge/count nhỏ |
| `text-xs` | 12px | 11px | Caption, helper text, label phụ |
| `text-sm` | 14px | 13px | Body text, list items, value |
| `text-base` | 16px | 15px | Body chính, paragraph |
| `text-lg` | 18px | 16px | Subtitle, card title lớn |
| `text-xl` | 20px | 18px | Section heading |
| `text-2xl` | 24px | 20px | Page heading |
| `text-3xl` | 32px | 26px | Hero/Display |

> **WCAG requirement**: Body text dưới 12px FAIL AA ở mọi contrast ratio. Tối thiểu 11px cho secondary text.

### Spacing Scale (8px grid)

| Token | Value | Use Case |
|-------|-------|----------|
| `space-1` | 4px | Icon gap, inline tight |
| `space-2` | 8px | Item gap, inner padding nhỏ |
| `space-3` | 12px | Card padding mobile compact |
| `space-4` | 16px | Card padding default |
| `space-6` | 24px | Card padding desktop large |
| `space-8` | 32px | Section spacing desktop |

### Border Radius Scale

| Token | Value | Use Case |
|-------|-------|----------|
| `radius-sm` | 8px | Button nhỏ, input, badge |
| `radius-md` | 12px | Card phụ (list item), tag |
| `radius-lg` | 16px | Card chính (primary card) |
| `radius-xl` | 20px | Modal/dialog container |
| `radius-2xl` | 24px | Sheet/bottom sheet |
| `radius-full` | 9999px | Pill, badge, progress bar |

| Tailwind Class | Giá trị | Áp dụng cho |
|---------------|--------|-------------|
| `rounded-lg` | 8px | Button nhỏ, input, badge |
| `rounded-xl` | 12px | Card phụ (list item), tag |
| `rounded-2xl` | 16px | Card chính (có background ảnh) |
| `rounded-[20px]` | 20px | Modal/sheet container |
| `rounded-full` | 9999px | Pill, progress bar |

### Touch Target

| Standard | Value | Note |
|----------|-------|------|
| Min touch target | 44px | WCAG 2.5.5 / iOS HIG / MD3 |
| Min touch (tight) | 40px | Compact grid items |

---

## 2. Vấn đề #1: Font size quá nhỏ — vi phạm WCAG

### Mức độ nghiêm trọng: CRITICAL

Hầu hết text trong app dùng `text-[7px]`, `text-[8px]`, `text-[9px]` — nhỏ hơn nhiều so với ngưỡng WCAG AA (12px). Gây mỏi mắt và không thể đọc trên mobile.

### Danh sách vi phạm tiêu biểu:

| File | Dòng | Hiện tại | Vấn đề |
|------|------|----------|--------|
| `CareerTab.tsx` | 106, 209, 244 | `text-[7px]` | Job tag labels — quá nhỏ |
| `CareerTab.tsx` | 133, 245 | `text-[7px]` | Salary meta label |
| `CareerTab.tsx` | 141, 257 | `text-[8px]` | Nút CTA "Nộp hồ sơ", "Nhận việc" |
| `CareerTab.tsx` | 298, 447 | `text-[8px]` | Job status, company info |
| `CareerTab.tsx` | 330 | `text-[8px]` | Progress label thăng chức |
| `OverviewTab.tsx` | 62, 81 | `text-[10px]` | Section heading (hơi nhỏ) |
| `OverviewTab.tsx` | 116, 234 | `text-[10px]` | Financial text |
| `OverviewTab.tsx` | 216-228 | `text-[8px]` | Cashflow collapsed view |
| `OverviewTab.tsx` | 129-206 | `text-[10px]` | Cashflow detail items |
| `AssetsTab.tsx` | 891, 897, 903 | `text-[7px]` | Top stats labels |
| `AssetsTab.tsx` | 508, 558 | `text-[8px]` | Button text trong inventory |
| `EducationTab.tsx` | 67, 77, 92 | `text-[10px]` | Sub tab labels (ổn hơn) |
| `Header.tsx` | 137 | `text-[8px]` | Stat bar labels |
| `Header.tsx` | 46 | `text-xs` | Player name (ổn) |
| `BottomNav.tsx` | 101 | `text-[11px]` | Nav labels (ổn nhất) |

### Git Diff #1 — CareerTab.tsx (file nhiều lỗi nhất):

```diff
// Dòng 106-109: Meta tags trong job card
- <span className="inline-flex items-center gap-0.5 px-1 py-0.25 rounded bg-white/5 text-[7px] font-black text-slate-400 uppercase tracking-tighter">
-   <Clock className="w-2.5 h-2.5" />
-   {job.duration} ngày
- </span>
+ <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-lg bg-white/5 text-[10px] font-bold text-slate-400 uppercase tracking-wide">
+   <Clock className="w-3 h-3" />
+   {job.duration} ngày
+ </span>

// Dòng 133-135: Salary label
- <span className="block text-[7px] text-slate-500 font-bold uppercase tracking-tighter">Thù lao</span>
- <span className="text-xs font-black text-emerald-400 font-mono">{job.salary.toLocaleString()}đ</span>
+ <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-wide">Thù lao</span>
+ <span className="text-sm font-bold text-emerald-400 font-mono">{job.salary.toLocaleString()}đ</span>

// Dòng 138-145: Nút CTA "Nhận việc"
- className={`w-full py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all ${
-   !isHospitalized && isQualified && hasEnergy && life.currentPartTime === null
-     ? 'bg-emerald-500 text-white shadow shadow-emerald-500/10 active:scale-[0.98]'
-     : 'bg-white/5 text-slate-600 cursor-not-allowed'
- }`}
+ className={`w-full py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wide transition-all min-h-[44px] ${
+   !isHospitalized && isQualified && hasEnergy && life.currentPartTime === null
+     ? 'bg-emerald-500 text-white shadow shadow-emerald-500/10 active:scale-[0.98]'
+     : 'bg-white/5 text-slate-600 cursor-not-allowed'
+ }`}

// Dòng 244: Salary label trong main job card
- <span className="block text-[7px] text-slate-500 font-bold uppercase tracking-tighter">Lương/ngày</span>
- <span className="text-xs font-black text-emerald-400 font-mono">{job.salary.toLocaleString()}đ</span>
+ <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-wide">Lương/ngày</span>
+ <span className="text-sm font-bold text-emerald-400 font-mono">{job.salary.toLocaleString()}đ</span>

// Dòng 250-258: Nút "Nộp hồ sơ"
- className={`w-full py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all ${!isHospitalized && isFullyQualified
-   ? 'bg-blue-500 text-white shadow shadow-blue-500/10 active:scale-[0.98]'
-   : 'bg-white/5 text-slate-600 cursor-not-allowed'
- }`}
+ className={`w-full py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wide transition-all min-h-[44px] ${!isHospitalized && isFullyQualified
+   ? 'bg-blue-500 text-white shadow shadow-blue-500/10 active:scale-[0.98]'
+   : 'bg-white/5 text-slate-600 cursor-not-allowed'
+ }`}

// Dòng 297-301: Job status info
- <h3 className="text-xs font-black text-white truncate leading-tight text-shadow-premium">{life.currentJob.name}</h3>
- <p className="text-[8px] text-blue-300 font-bold uppercase tracking-wider mt-0.5 text-shadow-subtle">
-   {life.currentJob.company} • {life.jobExperience[life.currentJob.id] || 0} ngày
- </p>
+ <h3 className="text-sm font-bold text-white truncate leading-snug text-shadow-premium">{life.currentJob.name}</h3>
+ <p className="text-[10px] text-blue-300 font-medium uppercase tracking-wide mt-0.5 text-shadow-subtle">
+   {life.currentJob.company} • {life.jobExperience[life.currentJob.id] || 0} ngày
+ </p>

// Dòng 328-346: Tiến độ thăng chức
- <div className="flex justify-between items-center text-[8px] font-bold">
+ <div className="flex justify-between items-center text-[10px] font-medium">

// Dòng 392-398: Yêu cầu thiếu tags
- <span key={i} className="text-[7px] px-1 py-0.25 bg-red-500/10 text-red-400 rounded border border-red-500/10 font-bold">
+ <span key={i} className="text-[10px] px-1.5 py-0.5 bg-red-500/10 text-red-400 rounded-lg border border-red-500/10 font-medium">

// Dòng 446-449: Freelance status info
- <h3 className="text-xs font-black text-white truncate leading-tight text-shadow-premium">{life.currentPartTime.name}</h3>
- <p className="text-[8px] text-emerald-300 font-bold uppercase tracking-wider mt-0.5 text-shadow-subtle">
+ <h3 className="text-sm font-bold text-white truncate leading-snug text-shadow-premium">{life.currentPartTime.name}</h3>
+ <p className="text-[10px] text-emerald-300 font-medium uppercase tracking-wide mt-0.5 text-shadow-subtle">
```

### Git Diff #2 — OverviewTab.tsx:

```diff
// Dòng 62-63: Section heading "Kim chỉ nam"
- <h3 className="text-[10px] font-black text-indigo-300 uppercase tracking-widest text-shadow-premium">Kim chỉ nam</h3>
+ <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-widest text-shadow-premium">Kim chỉ nam</h3>

// Dòng 81-82: Sub tab buttons
- className={`flex-1 sm:flex-none px-4 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg ...`}
+ className={`flex-1 sm:flex-none px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide rounded-xl min-h-[40px] ...`}

// Dòng 116: Card heading "Tài chính (/ngày)"
- <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-wider text-shadow-premium">Tài chính (/ngày)</h3>
+ <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wide text-shadow-premium">Tài chính (/ngày)</h3>

// Dòng 129-206: Cashflow items (tất cả text-[10px])
// Thay toàn bộ text-[10px] thành text-[11px] cho các dòng thu nhập/chi phí
- <div className="flex justify-between items-center pl-1 text-[10px]">
+ <div className="flex justify-between items-center pl-1 text-[11px]">

// Dòng 216-228: Collapsed cashflow view
- <div className="text-[8px] text-slate-300 font-bold uppercase text-shadow-subtle">Thu</div>
- <div className="text-[10px] font-bold text-emerald-300 text-shadow-subtle">+{dailyStats.income.toLocaleString()}</div>
+ <div className="text-[10px] text-slate-300 font-semibold uppercase text-shadow-subtle">Thu</div>
+ <div className="text-xs font-bold text-emerald-300 text-shadow-subtle">+{dailyStats.income.toLocaleString()}</div>

// Dòng 234: Thặng dư
- <span className="text-[10px] font-black text-white uppercase">Thặng dư</span>
+ <span className="text-xs font-bold text-white uppercase">Thặng dư</span>

// Dòng 258-260: Card heading "Học vấn", "Việc làm", "Phụ huynh"
- <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-wider mb-2 text-shadow-premium">Học vấn</h3>
+ <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wide mb-2.5 text-shadow-premium">Học vấn</h3>

// Dòng 419: Journal heading
- <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-wider text-shadow-premium">Nhật ký hành trình</h3>
+ <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wide text-shadow-premium">Nhật ký hành trình</h3>

// Dòng 441-444: Journal entries
- <div className="text-[11px] font-medium leading-relaxed italic">
+ <div className="text-sm font-normal leading-relaxed italic">

// Dòng 484-489: Transaction items
- <span className="text-xs text-white font-bold tracking-tight">{t.description}</span>
- <span className="text-[9px] text-slate-500 font-mono">Ngày {t.time}</span>
+ <span className="text-sm text-white font-semibold">{t.description}</span>
+ <span className="text-[11px] text-slate-400 font-mono">Ngày {t.time}</span>
```

### Git Diff #3 — AssetsTab.tsx:

```diff
// Dòng 891-897: Top stat cards
- <h3 className="text-[7px] sm:text-[8px] font-black text-slate-500 uppercase tracking-wider truncate">Tổng tài sản</h3>
- <div className="text-xs font-black text-white font-mono tracking-tighter truncate mt-0.5">{netWorth.toLocaleString()}</div>
- <div className="text-[6px] text-emerald-400 font-bold uppercase tracking-widest truncate">Net Worth</div>
+ <h3 className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wide truncate">Tổng tài sản</h3>
+ <div className="text-sm font-bold text-white font-mono tracking-tight truncate mt-0.5">{netWorth.toLocaleString()}</div>
+ <div className="text-[9px] text-emerald-400 font-medium uppercase tracking-wide truncate">Net Worth</div>

// Dòng 508-512: Inventory item name
- <h4 className="text-[10px] font-bold text-white leading-tight truncate max-w-[80px]" title={asset.name}>{asset.name}</h4>
+ <h4 className="text-xs font-semibold text-white leading-snug truncate" title={asset.name}>{asset.name}</h4>

// Dòng 534-545: Inventory buttons
- className={`w-full py-1 rounded text-[8px] font-black uppercase tracking-wider transition-all ${...}`}
+ className={`w-full py-2 rounded-lg text-[11px] font-semibold uppercase tracking-wide transition-all min-h-[40px] ${...}`}

// Dòng 546-558: Sell button
- className={`w-full py-1 border border-white/5 rounded text-[8px] font-black uppercase tracking-wider ...`}
+ className={`w-full py-2 border border-white/5 rounded-lg text-[11px] font-semibold uppercase tracking-wide ... min-h-[40px]`}

// Dòng 508: Badge "Đọc" icon
- <span className="px-1 py-0.25 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 text-[6px] font-black uppercase tracking-wider shrink-0">
+ <span className="px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 text-[9px] font-bold uppercase tracking-wide shrink-0">
```

### Git Diff #4 — EducationTab.tsx:

```diff
// Dòng 67-77: Sub tab buttons
- className={`flex-1 px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg ...`}
+ className={`flex-1 px-3 py-2.5 text-xs font-bold uppercase tracking-wide rounded-xl min-h-[40px] ...`}

// Dòng 632-636: Skill card name
- <h4 className="text-xs font-bold text-white truncate leading-snug">{skill.name}</h4>
+ <h4 className="text-sm font-semibold text-white truncate leading-snug">{skill.name}</h4>

// Dòng 641-646: Skill meta
- <div className="flex items-center gap-2 mt-1 text-[9px] text-slate-500 font-bold">
-   <span>{skill.duration} ngày</span>
+ <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400 font-medium">
+   <span>{skill.duration} ngày</span>

// Dòng 657-665: Learn button
- className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider ...`}
+ className={`px-3 py-2 rounded-xl text-[11px] font-semibold uppercase tracking-wide ... min-h-[40px]`}

// Dòng 736-738: Book item
- <h4 className="text-xs font-bold text-white truncate leading-snug">{book.name}</h4>
- <span className="text-[10px] font-black text-emerald-400 font-mono flex-shrink-0">{(book.price / 1000).toLocaleString()}k</span>
+ <h4 className="text-sm font-semibold text-white truncate leading-snug">{book.name}</h4>
+ <span className="text-sm font-bold text-emerald-400 font-mono flex-shrink-0">{(book.price / 1000).toLocaleString()}k</span>

// Dòng 765-772: Buy button
- className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider ...`}
+ className={`px-3 py-2 rounded-xl text-[11px] font-semibold uppercase tracking-wide ... min-h-[40px]`}
```

### Git Diff #5 — Header.tsx:

```diff
// Dòng 46: Player name
- <div className="text-xs font-black text-white tracking-tight leading-tight">
+ <div className="text-sm font-bold text-white tracking-tight leading-tight">

// Dòng 48-49: Age/date
- <div className="text-[11px] text-slate-300 font-medium">
+ <div className="text-sm text-slate-300 font-medium">

// Dòng 137-139: Stat bar labels
- <span className="text-slate-500">{stat.label}</span>
+ <span className="text-slate-400 text-[10px]">{stat.label}</span>
```

---

## 3. Vấn đề #2: Border-radius không đồng nhất

### Mức độ: HIGH

App dùng hỗn hợp `rounded-lg` (8px), `rounded-xl` (12px), `rounded-2xl` (16px), `rounded-3xl` (24px), `rounded-[48px]` một cách không có quy luật.

### Danh sách các vị trí không nhất quán:

| File | Dòng | Hiện tại | Vấn đề |
|------|------|----------|--------|
| `StartMenu.tsx` | 163 | `rounded-3xl sm:rounded-[48px]` | Quá to, không nhất quán với system |
| `StartMenu.tsx` | 191 | `rounded-2xl sm:rounded-3xl` | Input textarea |
| `OverviewTab.tsx` | 45-46 | `rounded-2xl` | Card motivations → OK |
| `OverviewTab.tsx` | 106 | `rounded-2xl` | Stats grid cards → OK |
| `CareerTab.tsx` | 98-100 | `rounded-xl` | Job list item → OK cho card phụ |
| `CareerTab.tsx` | 279 | `rounded-xl` | Job status card → nên là `rounded-2xl` |
| `CareerTab.tsx` | 405 | `rounded-xl` | Empty state card → nên là `rounded-2xl` |
| `CareerTab.tsx` | 429 | `rounded-xl` | Freelance active card → nên là `rounded-2xl` |
| `CareerTab.tsx` | 559, 586 | `rounded-xl` | Action grid cards → OK |
| `AssetsTab.tsx` | 888 | `rounded-xl` | Top stat card → OK |
| `AssetsTab.tsx` | 379 | `rounded-xl` | Market item card → OK |
| `AssetsTab.tsx` | 913-1015 | `rounded-xl` | Action grid cards → OK |
| `EducationTab.tsx` | 139 | `rounded-2xl` | Education card → OK |
| `EducationTab.tsx` | 354-486 | `rounded-xl` | Enrollment cards → nên là `rounded-2xl` |
| `RealEstateTab.tsx` | 56, 147 | `rounded-xl` | Property cards → OK |
| `Notification.tsx` | 18 | `rounded-2xl` | Notification toast → OK |
| `WikiTab.tsx` | 19 | `rounded-2xl` | Wiki container → OK |

### Quy tắc đề xuất:

| Component Type | Border Radius | Tailwind Class |
|----------------|---------------|----------------|
| Button (primary CTA) | 12px | `rounded-xl` |
| Button (inline/tag/small) | 8px | `rounded-lg` |
| Card chính (có background ảnh) | 16px | `rounded-2xl` |
| Card phụ (list item, inner card) | 12px | `rounded-xl` |
| Modal/sheet container | 20px | `rounded-[20px]` |
| Input/textarea | 12px | `rounded-xl` |
| Badge/pill/tag | 9999px | `rounded-full` |
| Progress bar | 9999px | `rounded-full` |

### Git Diff chuẩn hóa border-radius:

```diff
// StartMenu.tsx Dòng 163: Quiz card container
- className="w-full bg-zinc-950/85 border border-white/10 p-5 sm:p-10 rounded-3xl sm:rounded-[48px] backdrop-blur-3xl ..."
+ className="w-full bg-zinc-950/85 border border-white/10 p-5 sm:p-10 rounded-[20px] sm:rounded-[24px] backdrop-blur-3xl ..."

// StartMenu.tsx Dòng 191: Quiz textarea
- className="... rounded-2xl sm:rounded-3xl p-4 sm:p-6 ..."
+ className="... rounded-xl sm:rounded-2xl p-4 sm:p-6 ..."

// StartMenu.tsx Dòng 207: CTA button
- className={`w-full py-3 sm:py-4 rounded-xl sm:rounded-2xl font-black ...`}
+ className={`w-full py-3 sm:py-4 rounded-xl font-bold ...`}

// CareerTab.tsx Dòng 279: Job status card
- <div className="border border-blue-500/20 p-3 rounded-xl shadow space-y-2.5 ...">
+ <div className="border border-blue-500/20 p-4 rounded-2xl shadow space-y-3 ...">

// CareerTab.tsx Dòng 405: Empty state card
- <div className="border border-white/5 px-3 py-2.5 rounded-xl flex items-center gap-2.5 ...">
+ <div className="border border-white/5 px-4 py-3 rounded-2xl flex items-center gap-3 ...">

// CareerTab.tsx Dòng 429: Freelance active card
- <div className="border border-emerald-500/15 p-3 rounded-xl shadow flex items-center ...">
+ <div className="border border-emerald-500/15 p-4 rounded-2xl shadow flex items-center ...">

// CareerTab.tsx Dòng 492: Pending application
- <div className="bg-zinc-900/30 border border-white/10 p-3 rounded-xl space-y-3">
+ <div className="bg-zinc-900/30 border border-white/10 p-4 rounded-2xl space-y-3">

// EducationTab.tsx Dòng 354-486: Enrollment cards
- <div className="border border-white/10 p-3.5 rounded-xl flex flex-col ...">
+ <div className="border border-white/10 p-4 rounded-2xl flex flex-col ...">
```

### Sửa index.css mobile override:

```diff
// Trong @media (max-width: 639px) { ... }
- /* 5. Simplify border-radius extremes to reduce compositing layers */
- [class*="rounded-[32px]"], [class*="rounded-[40px]"], [class*="rounded-[48px]"] {
-   border-radius: 20px !important;
- }
+ /* 5. Normalize border-radius on mobile */
+ [class*="rounded-[32px]"], [class*="rounded-[40px]"], [class*="rounded-[48px]"], [class*="rounded-3xl"] {
+   border-radius: 16px !important;
+ }
```

---

## 4. Vấn đề #3: Padding không theo hệ thống

### Mức độ: MEDIUM

Padding các card không đồng nhất: có chỗ `p-3` (12px), `p-3.5` (14px), `p-4` (16px), `p-6` (24px).

### Danh sách các vị trí không nhất quán:

| File | Dòng | Hiện tại | Đề xuất |
|------|------|----------|---------|
| `OverviewTab.tsx` | 106 | `p-3 sm:p-6` | `p-4 sm:p-6` |
| `CareerTab.tsx` | 98 | `p-3` (job card) | `p-4` |
| `CareerTab.tsx` | 279 | `p-3` (status card) | `p-4` |
| `CareerTab.tsx` | 492 | `p-3` (pending) | `p-4` |
| `CareerTab.tsx` | 559, 586 | `p-3.5` (action card) | `p-4` |
| `EducationTab.tsx` | 139 | `p-4` (education card) | OK |
| `EducationTab.tsx` | 620 | `p-3` (skill item) | `p-4` |
| `AssetsTab.tsx` | 379 | `p-3` (market card) | `p-4` |
| `AssetsTab.tsx` | 888 | `p-2` (top stat) | `p-3` |
| `AssetsTab.tsx` | 913-1015 | `p-3.5` (action grid) | `p-4` |
| `RealEstateTab.tsx` | 56, 147 | `p-4` (listing card) | OK |
| `StartMenu.tsx` | 148 | `px-10 py-5` | OK (intro button) |
| `Notification.tsx` | 18 | `p-4` | OK |
| `WikiTab.tsx` | 19 | `p-4 sm:p-8` | OK |

### Quy tắc đề xuất:

| Card Type | Mobile Padding | Desktop Padding | Tailwind |
|-----------|---------------|-----------------|----------|
| Card chính (có ảnh nền) | 16px | 24px | `p-4 sm:p-6` |
| Card phụ (list item) | 16px | 16px | `p-4` |
| Card compact (stat nhỏ) | 12px | 16px | `p-3 sm:p-4` |
| Action card (grid 2-col) | 16px | 16px | `p-4` |
| Modal/sheet | 16px | 24px | `p-4 sm:p-6` |

### Git Diff padding chuẩn hóa:

```diff
// CareerTab.tsx Dòng 98: Job cards
- className={`p-3 rounded-xl border transition-all flex flex-col gap-2.5 ...`}
+ className={`p-4 rounded-xl border transition-all flex flex-col gap-3 ...`}

// CareerTab.tsx Dòng 279: Job status card
- <div className="border border-blue-500/20 p-3 rounded-xl shadow space-y-2.5 ...">
+ <div className="border border-blue-500/20 p-4 rounded-2xl shadow space-y-3 ...">

// CareerTab.tsx Dòng 405: Empty state cards
- <div className="border border-white/5 px-3 py-2.5 rounded-xl flex items-center gap-2.5 ...">
+ <div className="border border-white/5 px-4 py-3 rounded-2xl flex items-center gap-3 ...">

// CareerTab.tsx Dòng 559, 586: Action cards (2 grid)
- className="p-3.5 rounded-xl border ... h-[90px] ..."
+ className="p-4 rounded-2xl border ... h-[90px] ..."

// CareerTab.tsx Dòng 622-623: Sheet header
- <div className="flex items-center justify-between px-3 pb-2.5 pt-[calc(10px+env(safe-area-inset-top,0px))] ...">
+ <div className="flex items-center justify-between px-4 pb-3 pt-[calc(12px+env(safe-area-inset-top,0px))] ...">

// EducationTab.tsx Dòng 620-627: Skill/book items
- className={`p-3 rounded-xl border flex justify-between items-center gap-3 ...`}
+ className={`p-4 rounded-xl border flex justify-between items-center gap-3 ...`}

// AssetsTab.tsx Dòng 888-906: Top stat cards
- className="bg-zinc-900/40 border border-white/5 p-2 rounded-xl ...">
+ className="bg-zinc-900/40 border border-white/5 p-3 rounded-xl ...">

// AssetsTab.tsx Dòng 379: Market items
- className={`relative flex flex-col p-3 rounded-xl border ...`}
+ className={`relative flex flex-col p-4 rounded-xl border ...`}

// AssetsTab.tsx Dòng 493-494: Inventory items
- className={`p-2.5 border rounded-xl flex flex-col justify-between gap-2 shadow min-h-[110px] ...`}
+ className={`p-3 border rounded-xl flex flex-col justify-between gap-2 shadow min-h-[110px] ...`}

// AssetsTab.tsx Dòng 580, 699: Investment section cards
- <div className="bg-zinc-900/40 border border-white/5 p-4 rounded-xl space-y-4 ...">
+ <div className="bg-zinc-900/40 border border-white/5 p-5 rounded-2xl space-y-4 ...">
```

---

## 5. Vấn đề #4: Alignment & Spacing

### Mức độ: MEDIUM

### 5.1. Grid gap không đồng nhất

**File:** `OverviewTab.tsx`, dòng 106

```diff
// Overview stats grid — mobile gap quá rộng
- <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
+ <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">

// Journal + Transaction section gap
- <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-6">
+ <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
```

### 5.2. Card height không cân đối trên mobile

**File:** `OverviewTab.tsx`, dòng 406 và 453

```diff
// Journal height on mobile: 250px quá cao gây scroll dài
- <div className="lg:col-span-2 border border-white/5 p-4 rounded-2xl flex flex-col h-[250px] sm:h-[650px] ...">
+ <div className="lg:col-span-2 border border-white/5 p-4 rounded-2xl flex flex-col h-[220px] sm:h-[650px] ...">

// Transaction history height
- <div className="border border-white/5 p-4 rounded-2xl flex flex-col h-[200px] sm:h-[300px] ...">
+ <div className="border border-white/5 p-4 rounded-2xl flex flex-col h-[180px] sm:h-[300px] ...">
```

### 5.3. Bottom sheet padding bottom

Các bottom sheet đều có `pb-[calc(env(safe-area-inset-bottom,0px)+40px)]` — tăng lên 80px để tránh nội dung bị nav che khuất.

**File:** `CareerTab.tsx` dòng 638, `AssetsTab.tsx` dòng 1044, `RealEstateTab.tsx` dòng 361

```diff
- <div className="flex-1 overflow-y-auto px-4 py-4 pb-[calc(env(safe-area-inset-bottom,0px)+40px)] no-scrollbar">
+ <div className="flex-1 overflow-y-auto px-4 py-4 pb-[calc(env(safe-area-inset-bottom,0px)+80px)] no-scrollbar">
```

### 5.4. Nút Back trong bottom sheet

**File:** `CareerTab.tsx` dòng 623-628, `AssetsTab.tsx` dòng 1027-1032, `RealEstateTab.tsx` dòng 346-351

```diff
// Back button — thêm text label cho accessibility
- <button
-   onClick={() => setExpandedCareerSection('none')}
-   className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/5 text-slate-300 active:scale-90 transition-all shrink-0"
- >
-   <ArrowLeft className="w-5 h-5" />
- </button>
+ <button
+   onClick={() => setExpandedCareerSection('none')}
+   className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-white/5 text-slate-300 active:scale-90 transition-all shrink-0"
+   aria-label="Quay lại"
+ >
+   <ArrowLeft className="w-5 h-5" />
+   <span className="text-[11px] font-semibold uppercase tracking-wide">Quay lại</span>
+ </button>
```

### 5.5. Action card nội dung không căn giữa

**File:** `CareerTab.tsx` dòng 559 và 586 (card Freelance và Chính quy)

```diff
// Action card — đảm bảo nội dung không bị tràn
- className="p-3.5 rounded-xl border ... h-[90px] group active:scale-[0.98] ..."
+ className="p-4 rounded-2xl border ... min-h-[100px] group active:scale-[0.98] ..."
```

---

## 6. Vấn đề #5: Mobile Responsive

### Mức độ: MEDIUM

### 6.1. Desktop nav cần sticky

**File:** `App.tsx`, dòng 79-83

```diff
- {/* Desktop Navigation (Top) */}
- {!isSubviewOpen && (
-   <div className="hidden sm:block">
-      <BottomNav />
-   </div>
- )}
+ {/* Desktop Navigation — sticky top on desktop */}
+ {!isSubviewOpen && (
+   <div className="hidden sm:block sticky top-0 z-30 bg-[#050505]/90 backdrop-blur-sm border-b border-white/5">
+      <BottomNav />
+   </div>
+ )}
```

### 6.2. Sub-navigation full width trên desktop

**File:** `EducationTab.tsx`, dòng 64 và `OverviewTab.tsx`, dòng 78

```diff
// Sub tab — full width trên mobile, auto trên desktop
- <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-white/5 w-full">
+ <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-white/5 w-full sm:w-fit">
```

### 6.3. Thêm responsive image sizes

Trong tất cả các thẻ `<img>` — thêm `sizes` attribute cho mobile:

```diff
- <img src="..." alt="" className="..." loading="lazy" />
+ <img
+   src="..."
+   alt=""
+   className="..."
+   loading="lazy"
+   sizes="(max-width: 640px) 400px, 600px"
+ />
```

### 6.4. WikiTab padding an toàn cho mobile

**File:** `WikiTab.tsx`, dòng 14

```diff
- <div className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-md overflow-y-auto px-3 py-4 sm:p-8 flex items-start justify-center">
+ <div className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-md overflow-y-auto p-3 pt-[calc(env(safe-area-inset-top,0px)+12px)] sm:p-8 flex items-start justify-center">
```

---

## 7. Vấn đề #6: Contrast & Accessibility

### Mức độ: HIGH

### 7.1. Text `text-slate-500` quá mờ

Nhiều text dùng `text-slate-500` (`#64748b`) trên nền `bg-zinc-950` (`#09090b`) — contrast ratio ~3.1:1 (FAIL WCAG AA 4.5:1).

| File | Context | Hiện tại | Đề xuất |
|------|---------|----------|---------|
| `CareerTab.tsx` | Meta text, label | `text-slate-500` | `text-slate-400` |
| `AssetsTab.tsx` | Label text | `text-slate-500` | `text-slate-400` |
| `EducationTab.tsx` | Duration text | `text-slate-500` | `text-slate-400` |
| `Header.tsx` | Stat label | `text-slate-500` | `text-slate-400` |

```diff
// Global: trong index.css thêm utility
+ /* Accessibility: ensure minimum contrast for secondary text */
+ .text-muted {
+   color: #94a3b8; /* slate-400 — contrast ~5.5:1 on zinc-950 */
+ }
```

### 7.2. Placeholder text quá tối

**File:** `StartMenu.tsx`, dòng 191

```diff
- className="... placeholder:text-slate-500 ..."
+ className="... placeholder:text-slate-400 ..."
```

**File:** `AssetsTab.tsx`, dòng 630, 799

```diff
- className="... placeholder:text-zinc-600 ..."
+ className="... placeholder:text-zinc-500 ..."
```

### 7.3. Thêm override mobile cho text-slate-500

```diff
// Trong @media (max-width: 639px) { ... } của index.css
+ /* 9. Ensure minimum text contrast on mobile */
+ .text-slate-500 {
+   color: #94a3b8 !important; /* slate-400 — better contrast */
+ }
```

---

## 8. Vấn đề #7: Interactive Elements thiếu touch target

### Mức độ: HIGH

### 8.1. Nút nhỏ hơn 44px

Nhiều nút có `py-1.5` (6px) + text nhỏ → tổng chiều cao ~28px, thấp hơn nhiều so với yêu cầu WCAG 2.5.5 (44px).

**File:** `CareerTab.tsx` — các nút filter, sort:

```diff
// Filter buttons (dòng 68-78, 81-86)
- className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider ...`}
+ className={`px-3 py-2.5 rounded-lg text-[11px] font-semibold uppercase tracking-wide min-h-[40px] ...`}

// Sort buttons (dòng 177-186)
- className={`px-2.5 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-tight ...`}
+ className={`px-3 py-2 rounded-lg text-[10px] font-semibold uppercase tracking-wide min-h-[36px] ...`}
```

### 8.2. Icon buttons quá nhỏ

**File:** `CareerTab.tsx`, dòng 320 (nút nghỉ việc):

```diff
// Resign button
- className="w-7 h-7 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 flex items-center justify-center transition-all touch-target shrink-0"
+ className="w-9 h-9 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 flex items-center justify-center transition-all touch-target shrink-0"
```

### 8.3. Thêm media query cho coarse pointer

```diff
// Trong index.css, thêm section mới:
+ /* Accessibility: minimum touch target per WCAG 2.5.5 */
+ @media (pointer: coarse) {
+   button, [role="button"], a {
+     min-height: 44px;
+     min-width: 44px;
+   }
+ }
```

---

## 9. Tổng kết Diff toàn bộ index.css

```diff
--- a/src/index.css
+++ b/src/index.css
@@ -147,29 +147,23 @@
 @media (max-width: 639px) {
   /* Compact card padding */
   .card-compact {
-    padding: 12px !important;
-    border-radius: 16px !important;
+    padding: 14px !important;
+    border-radius: 14px !important;
   }
   
   /* Touch target assurance */
   .touch-target {
-    min-height: 48px !important;
-    min-width: 48px !important;
+    min-height: 44px !important;
+    min-width: 44px !important;
   }
 
-  /* Font sizing for legibility on small screens */
+  /* Font sizing — WCAG AA compliant minimums */
   .mobile-text-xxs {
-    font-size: 10px !important;
-    line-height: 12px !important;
+    font-size: 11px !important;
+    line-height: 14px !important;
   }
   .mobile-text-xs {
-    font-size: 11px !important;
-    line-height: 14px !important;
+    font-size: 12px !important;
+    line-height: 16px !important;
   }
   .mobile-text-sm {
-    font-size: 13px !important;
-    line-height: 16px !important;
+    font-size: 14px !important;
+    line-height: 18px !important;
   }
   .mobile-text-base {
-    font-size: 15px !important;
-    line-height: 20px !important;
+    font-size: 16px !important;
+    line-height: 22px !important;
   }
   
   /* Tighter section spacing */
   .section-compact > * + * {
-    margin-top: 8px;
+    margin-top: 10px;
   }
 
   /* === MOBILE PERFORMANCE: Kill expensive effects === */
@@ -206,9 +200,9 @@
   }
 
   /* 5. Simplify border-radius extremes to reduce compositing layers */
-  [class*="rounded-[32px]"], [class*="rounded-[40px]"], [class*="rounded-[48px]"] {
-    border-radius: 20px !important;
+  [class*="rounded-[32px]"], [class*="rounded-[40px]"], [class*="rounded-[48px]"], [class*="rounded-3xl"] {
+    border-radius: 16px !important;
   }
 
   /* 6. Remove will-change from everything — let browser decide */
@@ -226,6 +220,11 @@
   [style*="transform"] {
     transition-duration: 0.1s !important;
   }
+
+  /* 9. Ensure minimum text contrast on mobile */
+  .text-slate-500 {
+    color: #94a3b8 !important; /* slate-400 — better contrast */
+  }
 }
 
 /* GPU acceleration hints for interactive elements — desktop only */
@@ -249,6 +248,14 @@
   }
 }
 
+/* Accessibility: minimum touch target per WCAG 2.5.5 */
+@media (pointer: coarse) {
+  button, [role="button"], a {
+    min-height: 44px;
+    min-width: 44px;
+  }
+}
+
 /* Hide scrollbar but keep functionality */
 .no-scrollbar::-webkit-scrollbar {
   display: none;
```

---

## Tóm tắt ưu tiên sửa

| Ưu tiên | Vấn đề | Impact | Effort |
|---------|--------|--------|--------|
| **P0** | Font size < 10px toàn app | Người dùng không đọc được | 2-3h search & replace |
| **P0** | Text contrast `text-slate-500` | Không đọc được trên mobile | 30min global replace |
| **P1** | Border-radius inconsistency | Visual không chuyên nghiệp | 1h replace + test |
| **P1** | Touch target < 44px | Khó thao tác trên mobile | 1h CSS + component |
| **P2** | Padding inconsistency | Layout không cân đối | 1.5h replace |
| **P2** | Mobile scroll area padding | Content bị nav che | 30min CSS |
| **P3** | Image sizes attribute | Performance mobile | 1h add attributes |

**Khuyến nghị:** Sửa P0 trước (font size + contrast) vì đây là vấn đề accessibility nghiêm trọng nhất, sau đó đến P1, cuối cùng là P2-P3. Mỗi lần sửa một nhóm component để dễ test regression.
