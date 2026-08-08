/**
 * =====================================================================
 *  MOCK TEST SYSTEM — CORE LOGIC
 * =====================================================================
 *  File này KHÔNG chứa dữ liệu câu hỏi (xem data.js).
 *  Toàn bộ state của một phiên thi được quản lý tập trung trong `state`.
 * =====================================================================
 */

const TOTAL_QUESTIONS_PER_SESSION = 30;

/** ------------------------------------------------------------------
 *  STATE — nguồn sự thật duy nhất (single source of truth)
 * ------------------------------------------------------------------ */
const state = {
  sessionQuestions: [],      // 30 câu hỏi đã được random cho phiên thi hiện tại
  currentIndex: 0,           // vị trí câu đang xem (0-based)
  userAnswers: {},           // { [questionId]: "A" | "B" | "C" | "D" }
  checkedQuestions: {},      // { [questionId]: true } — đã bấm "Kiểm tra" (xem giải thích) chưa
  mode: "testing",           // "testing" | "review"
  isFinished: false          // đã nộp bài chưa
};

/** ------------------------------------------------------------------
 *  DOM REFERENCES
 * ------------------------------------------------------------------ */
const els = {
  testScreen: document.getElementById("testScreen"),
  resultScreen: document.getElementById("resultScreen"),

  currentIndexLabel: document.getElementById("currentIndexLabel"),
  totalLabel: document.getElementById("totalLabel"),
  accuracyLabel: document.getElementById("accuracyLabel"),

  questionText: document.getElementById("questionText"),
  optionsList: document.getElementById("optionsList"),
  checkBtn: document.getElementById("checkBtn"),
  submitBtn: document.getElementById("submitBtn"),
  restartBtn: document.getElementById("restartBtn"),

  explanationPanel: document.getElementById("explanationPanel"),
  explanationPlaceholder: document.getElementById("explanationPlaceholder"),
  explanationContent: document.getElementById("explanationContent"),

  pagination: document.getElementById("pagination"),
  prevPageBtn: document.getElementById("prevPageBtn"),
  nextPageBtn: document.getElementById("nextPageBtn"),

  reviewBadge: document.getElementById("reviewBadge"),
  headerCountLabel: document.getElementById("headerCountLabel"),

  scoreValue: document.getElementById("scoreValue"),
  scoreMessage: document.getElementById("scoreMessage"),
  scorePercentLabel: document.getElementById("scorePercentLabel"),
  scoreRing: document.getElementById("scoreRing"),
  retakeBtn: document.getElementById("retakeBtn"),
  reviewResultBtn: document.getElementById("reviewResultBtn")
};

/** ------------------------------------------------------------------
 *  UTILITIES
 * ------------------------------------------------------------------ */

// Thuật toán Fisher–Yates — xáo trộn mảng một cách ngẫu nhiên & đều
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getRandomSession(bank, count) {
  const size = Math.min(count, bank.length);
  return shuffleArray(bank).slice(0, size);
}

function currentQuestion() {
  return state.sessionQuestions[state.currentIndex];
}

function isAnswered(question) {
  return state.userAnswers[question.id] !== undefined;
}

function isCorrect(question) {
  return state.userAnswers[question.id] === question.correctAnswer;
}

/** ------------------------------------------------------------------
 *  SESSION LIFECYCLE
 * ------------------------------------------------------------------ */

function startNewTest() {
  // Hiển thị tổng số câu hỏi hiện có trong ngân hàng đề (questionBank),
  // dù ngân hàng có hàng trăm/hàng nghìn câu thì con số này vẫn tự cập nhật.
  els.headerCountLabel.textContent = `${questionBank.length} câu hỏi`;

  state.sessionQuestions = getRandomSession(questionBank, TOTAL_QUESTIONS_PER_SESSION);
  state.currentIndex = 0;
  state.userAnswers = {};
  state.checkedQuestions = {};
  state.mode = "testing";
  state.isFinished = false;

  els.totalLabel.textContent = state.sessionQuestions.length;

  buildPagination();
  showTestScreen();
  renderQuestion();
}

function finishTest() {
  state.isFinished = true;
  renderResultScreen();
  showResultScreen();
}

function enterReviewMode() {
  state.mode = "review";
  state.currentIndex = 0;
  showTestScreen();
  renderQuestion();
  buildPagination();
}

/** ------------------------------------------------------------------
 *  SCORING
 * ------------------------------------------------------------------ */

function computeScore() {
  let correct = 0;
  state.sessionQuestions.forEach((q) => {
    if (isCorrect(q)) correct++;
  });
  return { correct, total: state.sessionQuestions.length };
}

function scoreMessageFor(percent) {
  if (percent === 100) return "Hoàn hảo! Bạn đã nắm vững toàn bộ kiến thức trong đề thi này. 🏆";
  if (percent >= 80) return "Xuất sắc! Bạn đã làm rất tốt, chỉ còn vài lỗi nhỏ cần lưu ý. 🎉";
  if (percent >= 60) return "Khá tốt! Hãy xem lại các câu sai để củng cố kiến thức nhé. 👍";
  if (percent >= 40) return "Bạn cần luyện tập thêm. Đừng nản lòng, hãy xem lại phần giải thích! 💪";
  return "Hãy dành thời gian ôn tập kỹ hơn và thử lại nhé, bạn sẽ tiến bộ! 📚";
}

/** ------------------------------------------------------------------
 *  RENDER: SCREEN SWITCHING
 * ------------------------------------------------------------------ */

function showTestScreen() {
  els.testScreen.classList.remove("hidden");
  els.resultScreen.classList.add("hidden");
}

function showResultScreen() {
  els.testScreen.classList.add("hidden");
  els.resultScreen.classList.remove("hidden");
}

/** ------------------------------------------------------------------
 *  RENDER: QUESTION CARD
 * ------------------------------------------------------------------ */

function renderQuestion() {
  const q = currentQuestion();
  if (!q) return;

  const reviewing = state.mode === "review";

  // Header progress
  els.currentIndexLabel.textContent = state.currentIndex + 1;
  const correctSoFar = state.sessionQuestions.filter(isCorrect).length;
  const answeredSoFar = state.sessionQuestions.filter(isAnswered).length;
  els.accuracyLabel.textContent = answeredSoFar > 0
    ? Math.round((correctSoFar / answeredSoFar) * 100) + "%"
    : "100%";

  els.reviewBadge.classList.toggle("hidden", !reviewing);
  els.checkBtn.classList.toggle("hidden", reviewing);
  els.submitBtn.classList.toggle("hidden", reviewing);

  // Question text
  els.questionText.textContent = q.question;

  // Options
  els.optionsList.innerHTML = "";
  Object.entries(q.options).forEach(([letter, text]) => {
    els.optionsList.appendChild(buildOptionEl(q, letter, text, reviewing));
  });

  // Explanation panel
  const shouldShowExplanation = reviewing || state.checkedQuestions[q.id];
  renderExplanationPanel(q, shouldShowExplanation);

  // Pagination sync
  syncPaginationActiveState();

  // Prev/Next buttons
  els.prevPageBtn.disabled = state.currentIndex === 0;
  els.nextPageBtn.disabled = state.currentIndex === state.sessionQuestions.length - 1;
}

function buildOptionEl(question, letter, text, reviewing) {
  const wrapper = document.createElement("button");
  wrapper.type = "button";
  wrapper.className = "option-btn";

  const selected = state.userAnswers[question.id] === letter;
  const checked = state.checkedQuestions[question.id];
  const showFeedback = reviewing || checked;

  if (showFeedback) {
    if (letter === question.correctAnswer) {
      wrapper.classList.add("option-correct");
    } else if (selected) {
      wrapper.classList.add("option-wrong");
    } else {
      wrapper.classList.add("option-disabled");
    }
  } else if (selected) {
    wrapper.classList.add("option-selected");
  }

  if (reviewing) {
    wrapper.disabled = true;
  }

  wrapper.innerHTML = `
    <span class="option-letter">${letter}</span>
    <span class="option-text">${text}</span>
    ${showFeedback && letter === question.correctAnswer ? '<span class="option-icon">✓</span>' : ""}
    ${showFeedback && selected && letter !== question.correctAnswer ? '<span class="option-icon">✕</span>' : ""}
  `;

  wrapper.addEventListener("click", () => {
    if (reviewing) return;
    selectAnswer(question, letter);
  });

  return wrapper;
}

function selectAnswer(question, letter) {
  // Nếu câu đã "Kiểm tra" rồi thì khóa lại, không cho đổi đáp án nữa
  if (state.checkedQuestions[question.id]) return;
  state.userAnswers[question.id] = letter;
  renderQuestion();
}

function renderExplanationPanel(question, show) {
  els.explanationPlaceholder.classList.toggle("hidden", show);
  els.explanationContent.classList.toggle("hidden", !show);

  if (!show) return;

  const userLetter = state.userAnswers[question.id];
  const correctLetter = question.correctAnswer;
  const resultBadge = userLetter === correctLetter
    ? '<span class="badge badge-correct">✓ Chính xác</span>'
    : userLetter
      ? '<span class="badge badge-wrong">✕ Chưa chính xác</span>'
      : '<span class="badge badge-neutral">Chưa trả lời</span>';

  els.explanationContent.innerHTML = `
    <div class="explanation-block">
      ${resultBadge}
      <h3 class="explanation-heading">Giải thích</h3>
      <p class="explanation-text">${question.explanation}</p>
    </div>
    <div class="explanation-block">
      <h3 class="explanation-heading">Dịch nghĩa</h3>
      <p class="explanation-text">${question.translation}</p>
    </div>
    <div class="explanation-block">
      <h3 class="explanation-heading">Từ vựng</h3>
      <ul class="vocab-list">
        ${question.vocabulary.map(v => `
          <li><span class="vocab-term">${v.term}</span><span class="vocab-meaning">${v.meaning}</span></li>
        `).join("")}
      </ul>
    </div>
  `;
}

/** ------------------------------------------------------------------
 *  RENDER: PAGINATION (chỉ hiển thị câu 1 → 30)
 * ------------------------------------------------------------------ */

function buildPagination() {
  els.pagination.innerHTML = "";
  state.sessionQuestions.forEach((q, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "page-dot";
    btn.textContent = index + 1;
    btn.addEventListener("click", () => {
      state.currentIndex = index;
      renderQuestion();
    });
    els.pagination.appendChild(btn);
  });
  syncPaginationActiveState();
}

function syncPaginationActiveState() {
  const reviewing = state.mode === "review";
  const dots = els.pagination.querySelectorAll(".page-dot");

  dots.forEach((dot, index) => {
    const q = state.sessionQuestions[index];
    dot.classList.remove("dot-active", "dot-answered", "dot-correct", "dot-wrong");

    if (reviewing) {
      if (isAnswered(q)) {
        dot.classList.add(isCorrect(q) ? "dot-correct" : "dot-wrong");
      }
    } else if (isAnswered(q)) {
      dot.classList.add("dot-answered");
    }

    if (index === state.currentIndex) {
      dot.classList.add("dot-active");
    }
  });
}

/** ------------------------------------------------------------------
 *  RENDER: RESULT SCREEN
 * ------------------------------------------------------------------ */

function renderResultScreen() {
  const { correct, total } = computeScore();
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  els.scoreValue.textContent = `${correct}/${total}`;
  els.scorePercentLabel.textContent = `${percent}%`;
  els.scoreMessage.textContent = scoreMessageFor(percent);

  // Vẽ vòng tròn % (SVG stroke-dasharray)
  const circumference = 2 * Math.PI * 54; // r = 54
  const offset = circumference - (percent / 100) * circumference;
  els.scoreRing.style.strokeDasharray = `${circumference}`;
  els.scoreRing.style.strokeDashoffset = `${circumference}`;
  requestAnimationFrame(() => {
    els.scoreRing.style.strokeDashoffset = `${offset}`;
  });
}

/** ------------------------------------------------------------------
 *  EVENT BINDINGS
 * ------------------------------------------------------------------ */

els.checkBtn.addEventListener("click", () => {
  const q = currentQuestion();
  if (!isAnswered(q)) {
    els.checkBtn.classList.add("shake");
    setTimeout(() => els.checkBtn.classList.remove("shake"), 400);
    return;
  }
  state.checkedQuestions[q.id] = true;
  renderQuestion();
});

els.prevPageBtn.addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    renderQuestion();
  }
});

els.nextPageBtn.addEventListener("click", () => {
  if (state.currentIndex < state.sessionQuestions.length - 1) {
    state.currentIndex++;
    renderQuestion();
  } else if (state.mode === "testing") {
    confirmAndFinish();
  }
});

els.submitBtn.addEventListener("click", confirmAndFinish);

function confirmAndFinish() {
  const answeredCount = state.sessionQuestions.filter(isAnswered).length;
  const remaining = state.sessionQuestions.length - answeredCount;

  const message = remaining > 0
    ? `Bạn còn ${remaining} câu chưa trả lời. Bạn có chắc chắn muốn nộp bài không?`
    : "Bạn có chắc chắn muốn nộp bài không?";

  if (confirm(message)) {
    finishTest();
  }
}

els.restartBtn.addEventListener("click", () => {
  if (confirm("Bạn có chắc muốn thoát và bắt đầu bài thi mới không?")) {
    startNewTest();
  }
});

els.retakeBtn.addEventListener("click", startNewTest);
els.reviewResultBtn.addEventListener("click", enterReviewMode);

// Cho phép điều hướng bằng phím mũi tên (trải nghiệm mượt hơn)
document.addEventListener("keydown", (e) => {
  if (els.resultScreen.classList.contains("hidden") === false) return;
  if (e.key === "ArrowRight") els.nextPageBtn.click();
  if (e.key === "ArrowLeft") els.prevPageBtn.click();
});

/** ------------------------------------------------------------------
 *  INIT
 * ------------------------------------------------------------------ */
startNewTest();
