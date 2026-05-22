const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'contexts', 'GameContext.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// Normalize line endings to LF to perform replacements reliably
content = content.replace(/\r\n/g, '\n');

// 1. Update dailyStats dailyTuition computation
const searchStats = `    const speedMultiplier = getStudySpeed(life) * (life.activeEducation?.isIntensive ? 2 : 1);
    const dailyTuition = (
      life.activeEducation && 
      !life.activeEducation.isPaused && 
      life.activeEducation.status === 'studying' &&
      life.activeEducation.dailyTuition
    ) ? Math.floor(life.activeEducation.dailyTuition * speedMultiplier) : 0;`;

const replaceStats = `    const speedMultiplier = getStudySpeed(life) * (life.activeEducation?.isIntensive ? 2 : 1);
    const isPartTime = !!life.activeEducation?.isPartTime;
    const dailyTuition = (
      life.activeEducation && 
      !life.activeEducation.isPaused && 
      life.activeEducation.status === 'studying' &&
      life.activeEducation.dailyTuition &&
      !isPartTime
    ) ? Math.floor(life.activeEducation.dailyTuition * speedMultiplier) : 0;`;

if (!content.includes(searchStats)) {
  console.error("Could not find searchStats in GameContext.tsx!");
  process.exit(1);
}
content = content.replace(searchStats, replaceStats);

// 2. Update daily education tick block (voluntary pause and study speed/tuition)
const searchTick = `        if (updatedActiveEducation && !updatedActiveEducation.isPaused && (!updatedActiveEducation.status || updatedActiveEducation.status === 'studying') && !newState.examState) {
          let isIntensiveActive = !!updatedActiveEducation.isIntensive;
          if (isIntensiveActive && newState.energy < INTENSIVE_STUDY_DAILY_ENERGY_COST) {
            updatedActiveEducation = { ...updatedActiveEducation, isIntensive: false };
            isIntensiveActive = false;
            showNotification(LOW_ENERGY_MESSAGE);
          }
          if (isIntensiveActive) {
            newState.energy -= INTENSIVE_STUDY_DAILY_ENERGY_COST;
          }

          const baseSpeed = isIntensiveActive ? 2 : 1;
          const finalStudySpeed = baseSpeed * getStudySpeed(newState);
          intensiveStudyCost = isIntensiveActive ? 50000 : 0;

          const baseDailyTuition = updatedActiveEducation.dailyTuition || 0;
          const tuitionCharge = Math.floor(baseDailyTuition * finalStudySpeed);

          if (newState.money < (tuitionCharge + intensiveStudyCost)) {
            updatedActiveEducation = { ...updatedActiveEducation, isPaused: true };
            showNotification(\`Số dư không đủ để đóng tiền học hằng ngày (\${(tuitionCharge + intensiveStudyCost).toLocaleString()}đ). Chương trình học đã tạm dừng.\`);
            intensiveStudyCost = 0;
          } else {
            newState.money -= tuitionCharge; // Intensive cost is handled in dailyExpenses below
            updatedActiveEducation = {
              ...updatedActiveEducation,
              totalDaysStudied: (updatedActiveEducation.totalDaysStudied || 0) + finalStudySpeed
            };

            const isPrivateActual = updatedActiveEducation.type === 'Private';
            if (isPrivateActual && newTime % 20 === 0) {
              iqGain = Math.random() < 0.5 ? 1 : 0;
              eqGain = Math.random() < 0.5 ? 1 : 0;
            }
          }
        }`;

const replaceTick = `        // Voluntary Pause Limit Check (Max 120 days)
        if (updatedActiveEducation) {
          if (updatedActiveEducation.isPaused) {
            const currentPausedDays = (updatedActiveEducation.pausedDays || 0) + 1;
            if (currentPausedDays > 120) {
              newState.history = [...newState.history, \`[Ngày \${newTime}] Hồ sơ học tập chương trình \${EDUCATION_LABELS[updatedActiveEducation.level]} đã tự động bị hủy do bảo lưu quá 120 ngày liên tục.\`].slice(-50);
              updatedActiveEducation = null;
              showNotification("Thời gian bảo lưu đã vượt quá 120 ngày. Hồ sơ học tập đã bị hủy!");
            } else {
              updatedActiveEducation = {
                ...updatedActiveEducation,
                pausedDays: currentPausedDays
              };
            }
          } else {
            if (updatedActiveEducation.pausedDays) {
              updatedActiveEducation = {
                ...updatedActiveEducation,
                pausedDays: 0
              };
            }
          }
        }

        // Daily Study / Tuition Check
        if (updatedActiveEducation && !updatedActiveEducation.isPaused && (!updatedActiveEducation.status || updatedActiveEducation.status === 'studying') && !newState.examState) {
          let isIntensiveActive = !!updatedActiveEducation.isIntensive;
          if (isIntensiveActive && newState.energy < INTENSIVE_STUDY_DAILY_ENERGY_COST) {
            updatedActiveEducation = { ...updatedActiveEducation, isIntensive: false };
            isIntensiveActive = false;
            showNotification(LOW_ENERGY_MESSAGE);
          }
          if (isIntensiveActive) {
            newState.energy -= INTENSIVE_STUDY_DAILY_ENERGY_COST;
          }

          const baseSpeed = isIntensiveActive ? 2 : 1;
          const normalStudySpeed = baseSpeed * getStudySpeed(newState);
          const isPartTime = !!updatedActiveEducation.isPartTime;
          const finalStudySpeed = isPartTime ? normalStudySpeed * 0.3 : normalStudySpeed;
          intensiveStudyCost = isIntensiveActive ? 50000 : 0;

          const baseDailyTuition = updatedActiveEducation.dailyTuition || 0;
          const tuitionCharge = Math.floor(baseDailyTuition * finalStudySpeed);

          if (!isPartTime && newState.money < (tuitionCharge + intensiveStudyCost)) {
            // Trigger auto switch to part-time study
            updatedActiveEducation = {
              ...updatedActiveEducation,
              isPartTime: true,
              isIntensive: false // Force turn off intensive study as part-time
            };
            intensiveStudyCost = 0;
            showNotification("Số dư không đủ đóng học phí hằng ngày. Tự động chuyển sang chế độ Vừa học vừa làm (Học bán thời gian).");
            
            // Recompute study speed and tuition charge under part-time study
            const ptStudySpeed = normalStudySpeed * 0.3;
            const ptTuitionCharge = Math.floor(baseDailyTuition * ptStudySpeed);
            
            newState.tuitionDebt = (newState.tuitionDebt || 0) + ptTuitionCharge;
            updatedActiveEducation = {
              ...updatedActiveEducation,
              totalDaysStudied: (updatedActiveEducation.totalDaysStudied || 0) + ptStudySpeed
            };
            
            newState.history = [...prev.history, \`[Ngày \${newTime}] Ví không đủ tiền đóng học phí hằng ngày. Tự động chuyển sang chế độ Vừa học vừa làm. Nợ học phí tích lũy tăng thêm +\${ptTuitionCharge.toLocaleString()}đ.\`].slice(-50);
          } else if (isPartTime) {
            // In part-time study mode: daily tuition = 0 (paid from money), but added to tuitionDebt
            newState.tuitionDebt = (newState.tuitionDebt || 0) + tuitionCharge;
            updatedActiveEducation = {
              ...updatedActiveEducation,
              totalDaysStudied: (updatedActiveEducation.totalDaysStudied || 0) + finalStudySpeed
            };
          } else {
            // Normal study mode
            newState.money -= tuitionCharge;
            updatedActiveEducation = {
              ...updatedActiveEducation,
              totalDaysStudied: (updatedActiveEducation.totalDaysStudied || 0) + finalStudySpeed
            };

            const isPrivateActual = updatedActiveEducation.type === 'Private';
            if (isPrivateActual && newTime % 20 === 0) {
              iqGain = Math.random() < 0.5 ? 1 : 0;
              eqGain = Math.random() < 0.5 ? 1 : 0;
            }
          }
        }`;

if (!content.includes(searchTick)) {
  console.error("Could not find searchTick in GameContext.tsx!");
  process.exit(1);
}
content = content.replace(searchTick, replaceTick);

// 3. Simplify awaiting_tuition logic
const searchAwaiting = `        if (newState.activeEducation && (!newState.activeEducation.status || newState.activeEducation.status === 'studying')) {
          const elapsed = newState.activeEducation.totalDaysStudied || 0;
          const daysPaidFor = newState.activeEducation.daysPaidFor || 0;
          const totalCost = EDUCATION_TYPES[newState.activeEducation.level][newState.activeEducation.type].cost;
          if (totalCost > 0 && elapsed >= daysPaidFor && elapsed < newState.activeEducation.duration) {
            newState.activeEducation = { ...newState.activeEducation, status: 'awaiting_tuition' };
            showNotification("Đến hạn đóng học phí! Hãy vào tab Học tập để thanh toán.");
          } else if (totalCost === 0 && elapsed >= daysPaidFor) {
            newState.activeEducation = { ...newState.activeEducation, daysPaidFor: daysPaidFor + 90 };
          } else if (elapsed >= newState.activeEducation.duration) {
            newState.activeEducation = { ...newState.activeEducation, status: 'ready_for_exam' };
            newState.history = [...prev.history, \`[Ngày \${newTime}] Bạn đã hoàn thành chương trình học \${EDUCATION_LABELS[newState.activeEducation.level]}. Hãy tham gia kỳ thi tốt nghiệp!\`].slice(-50);
          }
        }`;

const replaceAwaiting = `        if (newState.activeEducation && (!newState.activeEducation.status || newState.activeEducation.status === 'studying')) {
          const elapsed = newState.activeEducation.totalDaysStudied || 0;
          if (elapsed >= newState.activeEducation.duration) {
            newState.activeEducation = { ...newState.activeEducation, status: 'ready_for_exam' };
            newState.history = [...prev.history, \`[Ngày \${newTime}] Bạn đã hoàn thành chương trình học \${EDUCATION_LABELS[newState.activeEducation.level]}. Hãy tham gia kỳ thi tốt nghiệp!\`].slice(-50);
          }
        }`;

if (!content.includes(searchAwaiting)) {
  console.error("Could not find searchAwaiting in GameContext.tsx!");
  process.exit(1);
}
content = content.replace(searchAwaiting, replaceAwaiting);

// 4. Update toggleEducationPause
const searchPause = `  const toggleEducationPause = () => {
    if (!life.activeEducation) return;
    if (life.currentJob && life.activeEducation.isPaused) { showNotification("Bạn đang đi làm toàn thời gian. Vui lòng nghỉ việc trước khi đi học lại!"); return; }
    setLife(prev => {
      const isPaused = !prev.activeEducation!.isPaused;
      return {
        ...prev,
        activeEducation: { ...prev.activeEducation!, isPaused },
        history: [...prev.history, \`[Ngày \${prev.time}] \${isPaused ? 'Tạm dừng' : 'Tiếp tục'} chương trình học \${EDUCATION_LABELS[prev.activeEducation!.level]}.\`].slice(-50)
      };
    });
  };`;

const replacePause = `  const toggleEducationPause = () => {
    if (!life.activeEducation) return;
    if (life.currentJob && life.activeEducation.isPaused) { showNotification("Bạn đang đi làm toàn thời gian. Vui lòng nghỉ việc trước khi đi học lại!"); return; }
    setLife(prev => {
      const isPaused = !prev.activeEducation!.isPaused;
      return {
        ...prev,
        activeEducation: { ...prev.activeEducation!, isPaused, pausedDays: isPaused ? 0 : 0 },
        history: [...prev.history, \`[Ngày \${prev.time}] \${isPaused ? 'Tạm dừng' : 'Tiếp tục'} chương trình học \${EDUCATION_LABELS[prev.activeEducation!.level]}.\`].slice(-50)
      };
    });
  };`;

if (!content.includes(searchPause)) {
  console.error("Could not find searchPause in GameContext.tsx!");
  process.exit(1);
}
content = content.replace(searchPause, replacePause);

// 5. Update takeEducationExam
const searchExam = `  const takeEducationExam = () => {
    if (!life.activeEducation || life.activeEducation.status !== 'ready_for_exam') return;
    
    const waitDays = Math.floor(Math.random() * 3) + 3; // 3-5 days
    setLife(prev => ({`;

const replaceExam = `  const takeEducationExam = () => {
    if (!life.activeEducation || life.activeEducation.status !== 'ready_for_exam') return;
    if (life.tuitionDebt > 0) {
      showNotification("Bạn không được phép đăng ký thi tốt nghiệp khi còn nợ học phí!");
      return;
    }
    
    const waitDays = Math.floor(Math.random() * 3) + 3; // 3-5 days
    setLife(prev => ({`;

if (!content.includes(searchExam)) {
  console.error("Could not find searchExam in GameContext.tsx!");
  process.exit(1);
}
content = content.replace(searchExam, replaceExam);

// 6. Update bribeEducationExam
const searchBribe = `  const bribeEducationExam = () => {
    if (!life.activeEducation || (life.activeEducation.status !== 'ready_for_exam' && life.activeEducation.status !== 'failed_exam')) return;
    type EducationBribeConfig = { bribeCost: number; caughtChance: number; fine: number; eqPenalty: number };`;

const replaceBribe = `  const bribeEducationExam = () => {
    if (!life.activeEducation || (life.activeEducation.status !== 'ready_for_exam' && life.activeEducation.status !== 'failed_exam')) return;
    if (life.tuitionDebt > 0) {
      showNotification("Bạn cần thanh toán nợ học phí trước khi tốt nghiệp!");
      return;
    }
    type EducationBribeConfig = { bribeCost: number; caughtChance: number; fine: number; eqPenalty: number };`;

if (!content.includes(searchBribe)) {
  console.error("Could not find searchBribe in GameContext.tsx!");
  process.exit(1);
}
content = content.replace(searchBribe, replaceBribe);

// 7. Expose payTuitionDebt and define it after withdrawEducation
const searchWithdraw = `  const withdrawEducation = () => {
    if (!life.activeEducation) return;
    setConfirmDialog({
      title: "Thôi học",
      message: \`Bạn có chắc chắn muốn thôi học \${EDUCATION_LABELS[life.activeEducation.level]}? Mọi tiến độ và học phí đã đóng sẽ mất sạch.\`,
      onConfirm: () => {
        setLife(prev => ({
          ...prev,
          activeEducation: null,
          history: [...prev.history, \`[Ngày \${prev.time}] Bạn đã thôi học chương trình \${EDUCATION_LABELS[life.activeEducation!.level]}.\`].slice(-50)
        }));
        setConfirmDialog(null);
      }
    });
  };`;

const replaceWithdraw = `  const withdrawEducation = () => {
    if (!life.activeEducation) return;
    setConfirmDialog({
      title: "Thôi học",
      message: \`Bạn có chắc chắn muốn thôi học \${EDUCATION_LABELS[life.activeEducation.level]}? Mọi tiến độ và học phí đã đóng sẽ mất sạch.\`,
      onConfirm: () => {
        setLife(prev => ({
          ...prev,
          activeEducation: null,
          history: [...prev.history, \`[Ngày \${prev.time}] Bạn đã thôi học chương trình \${EDUCATION_LABELS[life.activeEducation!.level]}.\`].slice(-50)
        }));
        setConfirmDialog(null);
      }
    });
  };

  const payTuitionDebt = () => {
    if (life.tuitionDebt <= 0) {
      showNotification("Bạn không có nợ học phí cần thanh toán.");
      return;
    }
    if (life.money < life.tuitionDebt) {
      showNotification(\`Không đủ tiền để thanh toán nợ học phí (\${life.tuitionDebt.toLocaleString()}đ)!\`);
      return;
    }

    const debt = life.tuitionDebt;
    setLife(prev => ({
      ...prev,
      money: prev.money - debt,
      tuitionDebt: 0,
      activeEducation: prev.activeEducation ? {
        ...prev.activeEducation,
        isPartTime: false
      } : null,
      transactions: [...prev.transactions, {
        time: prev.time,
        amount: -debt,
        description: 'Thanh toán nợ học phí tích lũy',
        type: 'expense'
      }].slice(-30),
      history: [...prev.history, \`[Ngày \${prev.time}] Đã thanh lý toàn bộ nợ học phí tích lũy: \${debt.toLocaleString()}đ và quay lại học bình thường.\`].slice(-50)
    }));
    triggerMoneyChange(debt, 'expense');
    showNotification("Đã thanh toán nợ học phí thành công!");
  };`;

if (!content.includes(searchWithdraw)) {
  console.error("Could not find searchWithdraw in GameContext.tsx!");
  process.exit(1);
}
content = content.replace(searchWithdraw, replaceWithdraw);

// 8. Replace payTuition in GameContextType interface
const searchType = `  payTuition: () => void;`;
const replaceType = `  payTuitionDebt: () => void;`;

if (!content.includes(searchType)) {
  console.error("Could not find payTuition in GameContextType!");
  process.exit(1);
}
content = content.replace(searchType, replaceType);

// 9. Add payTuitionDebt to GameContext.Provider value
const searchProviderValue = `      setLifestyleLevel, handleEventOption, closeEventResult, takeEducationExam, retakeEducationExam,`;
const replaceProviderValue = `      setLifestyleLevel, handleEventOption, closeEventResult, takeEducationExam, retakeEducationExam, payTuitionDebt,`;

if (!content.includes(searchProviderValue)) {
  console.error("Could not find searchProviderValue in GameContext.tsx!");
  process.exit(1);
}
content = content.replace(searchProviderValue, replaceProviderValue);

// Convert back to CRLF before writing on Windows
content = content.replace(/\n/g, '\r\n');

fs.writeFileSync(filePath, content, 'utf8');
console.log("Successfully patched GameContext.tsx!");
