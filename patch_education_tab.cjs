const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'tabs', 'EducationTab.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// Normalize line endings to LF to perform replacements reliably
content = content.replace(/\r\n/g, '\n');

// 1. Destructure payTuitionDebt
const searchDestruct = `  const {
    life, setLife, expandedStudySection, setExpandedStudySection, toggleIntensiveStudy,
    toggleEducationPause, takeEducationExam, retakeEducationExam, bribeEducationExam,
    startEducation, RETAKE_FEE, withdrawEducation,`;

const replaceDestruct = `  const {
    life, setLife, expandedStudySection, setExpandedStudySection, toggleIntensiveStudy,
    toggleEducationPause, takeEducationExam, retakeEducationExam, bribeEducationExam,
    startEducation, RETAKE_FEE, withdrawEducation, payTuitionDebt,`;

if (!content.includes(searchDestruct)) {
  console.error("Could not find searchDestruct in EducationTab.tsx!");
  process.exit(1);
}
content = content.replace(searchDestruct, replaceDestruct);

// 2. Add tuition debt warning card
const searchPortal = `      {activeSubTab === 'official' && (
        <div className="space-y-4">
          {/* Current Education Section */}
          {life.activeEducation ? (`;

const replacePortal = `      {activeSubTab === 'official' && (
        <div className="space-y-4">
          {/* Tuition Debt Alert / Payment Block */}
          {life.tuitionDebt > 0 && (
            <div className="bg-zinc-950 p-4 rounded-2xl border border-red-500/20 space-y-3 shadow-lg shadow-red-500/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-400 flex-shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-black text-white leading-tight uppercase tracking-wider">
                    Nợ học phí tích lũy
                  </h3>
                  <div className="text-lg font-black text-red-400 font-display mt-0.5 font-mono">
                    {life.tuitionDebt.toLocaleString()}đ
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 font-bold leading-normal">
                {life.activeEducation?.isPartTime 
                  ? "Bạn đang học ở chế độ Vừa học vừa làm (Tốc độ học giảm 70%). Cần thanh toán nợ học phí về 0 để quay lại tốc độ học bình thường."
                  : "Cần thanh toán nợ học phí về 0 trước khi đăng ký thi tốt nghiệp."
                }
              </p>
              <button
                onClick={payTuitionDebt}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider rounded-lg shadow-md transition-all touch-target active:scale-[0.98]"
              >
                Thanh toán nợ học phí
              </button>
            </div>
          )}

          {/* Current Education Section */}
          {life.activeEducation ? (`;

if (!content.includes(searchPortal)) {
  console.error("Could not find searchPortal in EducationTab.tsx!");
  process.exit(1);
}
content = content.replace(searchPortal, replacePortal);

// 3. Disable exam and bribe buttons under debt
const searchExam = `              {/* Exam Alerts */}
              {(life.activeEducation.status === 'ready_for_exam' || life.activeEducation.status === 'failed_exam') && (
                <div className={\`p-3.5 rounded-xl border mt-2 \${life.activeEducation.status === 'failed_exam' ? 'bg-red-500/10 border-red-500/20' : 'bg-blue-500/10 border-blue-500/20'}\`}>
                  <div className="text-left mb-2">
                    <h4 className={\`text-xs font-black uppercase tracking-wider \${life.activeEducation.status === 'failed_exam' ? 'text-red-400' : 'text-blue-400'}\`}>
                      {life.activeEducation.status === 'failed_exam' ? 'Không qua kỳ thi' : 'Dự thi Tốt nghiệp'}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {life.activeEducation.status === 'failed_exam' ? 'Bạn cần nộp lệ phí để thi lại.' : 'Bạn đã đủ điều kiện tốt nghiệp. Làm bài thi ngay!'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={life.activeEducation.status === 'ready_for_exam' ? takeEducationExam : retakeEducationExam}
                      className="flex-1 py-2 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black uppercase tracking-wider rounded-lg shadow-md touch-target"
                    >
                      {life.activeEducation.status === 'ready_for_exam' ? 'Làm bài thi' : \`Thi lại (\${RETAKE_FEE.toLocaleString()}đ)\`}
                    </button>
                    <button
                      onClick={bribeEducationExam}
                      className="px-3 py-2 bg-amber-500/20 text-amber-500 text-[10px] font-black uppercase tracking-wider rounded-lg border border-amber-500/20 touch-target"
                    >
                      Hối lộ (200k)
                    </button>
                  </div>
                </div>
              )}`;

const replaceExam = `              {/* Exam Alerts */}
              {(life.activeEducation.status === 'ready_for_exam' || life.activeEducation.status === 'failed_exam') && (
                <div className={\`p-3.5 rounded-xl border mt-2 \${life.activeEducation.status === 'failed_exam' ? 'bg-red-500/10 border-red-500/20' : 'bg-blue-500/10 border-blue-500/20'}\`}>
                  <div className="text-left mb-2">
                    <h4 className={\`text-xs font-black uppercase tracking-wider \${life.activeEducation.status === 'failed_exam' ? 'text-red-400' : 'text-blue-400'}\`}>
                      {life.activeEducation.status === 'failed_exam' ? 'Không qua kỳ thi' : 'Dự thi Tốt nghiệp'}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {life.activeEducation.status === 'failed_exam' 
                        ? 'Bạn cần nộp lệ phí để thi lại.' 
                        : life.tuitionDebt > 0
                          ? 'Bạn cần thanh toán nợ học phí về 0 để dự thi tốt nghiệp.'
                          : 'Bạn đã đủ điều kiện tốt nghiệp. Làm bài thi ngay!'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={life.activeEducation.status === 'ready_for_exam' ? takeEducationExam : retakeEducationExam}
                      disabled={life.activeEducation.status === 'ready_for_exam' && life.tuitionDebt > 0}
                      className={\`flex-1 py-2 text-white text-[10px] font-black uppercase tracking-wider rounded-lg shadow-md touch-target transition-all active:scale-[0.98] \${
                        life.activeEducation.status === 'ready_for_exam' && life.tuitionDebt > 0
                          ? 'bg-zinc-800 text-zinc-600 border border-zinc-700/50 cursor-not-allowed shadow-none active:scale-100'
                          : 'bg-blue-600 hover:bg-blue-500'
                      }\`}
                    >
                      {life.activeEducation.status === 'ready_for_exam' ? 'Làm bài thi' : \`Thi lại (\${RETAKE_FEE.toLocaleString()}đ)\`}
                    </button>
                    <button
                      onClick={bribeEducationExam}
                      disabled={life.activeEducation.status === 'ready_for_exam' && life.tuitionDebt > 0}
                      className={\`px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg border touch-target transition-all active:scale-[0.98] \${
                        life.activeEducation.status === 'ready_for_exam' && life.tuitionDebt > 0
                          ? 'bg-zinc-900/50 border-zinc-800 text-zinc-700 cursor-not-allowed active:scale-100'
                          : 'bg-amber-500/20 text-amber-500 border-amber-500/20 hover:bg-amber-500/30'
                      }\`}
                    >
                      Hối lộ (200k)
                    </button>
                  </div>
                </div>
              )}`;

if (!content.includes(searchExam)) {
  console.error("Could not find searchExam in EducationTab.tsx!");
  process.exit(1);
}
content = content.replace(searchExam, replaceExam);

// Convert back to CRLF before writing on Windows
content = content.replace(/\n/g, '\r\n');

fs.writeFileSync(filePath, content, 'utf8');
console.log("Successfully patched EducationTab.tsx!");
