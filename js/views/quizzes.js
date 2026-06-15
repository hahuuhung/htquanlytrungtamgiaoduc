import db from "../state.js";

// Quiz content config
const QUESTIONS = [
  {
    id: 1,
    question: "Choose the correct relative pronoun: 'The teacher _____ teaches us English is very kind.'",
    options: ["who", "which", "whom", "whose"],
    correct: 0
  },
  {
    id: 2,
    question: "Fill in the blank: 'If it rains tomorrow, we _____ the picnic.'",
    options: ["cancel", "would cancel", "will cancel", "canceled"],
    correct: 2
  }
];

const MATCHING_LEFT = ["apple", "hello", "school", "teacher"];
const MATCHING_RIGHT = ["trường học", "quả táo", "giáo viên", "xin chào"];
const MATCH_ANSWERS = {
  "apple": "quả táo",
  "hello": "xin chào",
  "school": "trường học",
  "teacher": "giáo viên"
};

const FLASHCARDS = [
  { term: "Persistence", desc: "Sự kiên trì, bền bỉ vượt qua khó khăn" },
  { term: "Acquire", desc: "Thu nhận được, đạt được (kiến thức, kỹ năng)" },
  { term: "Interactive", desc: "Có tính chất tương tác qua lại" },
  { term: "Evaluate", desc: "Đánh giá, nhận xét chất lượng" }
];

export default {
  currentQuizIndex: 0,
  selectedOption: null,
  selectedLeft: null,
  selectedRight: null,
  score: 0,

  render() {
    const leaderboard = db.get("quizLeaderboard");
    const currentQuestion = QUESTIONS[this.currentQuizIndex];

    const leaderboardHTML = leaderboard.map((item, index) => {
      const medal = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`;
      return `
        <div class="leaderboard-item ${index === 0 ? 'rank-1' : ''}">
          <div class="leaderboard-info">
            <span class="leaderboard-rank">${medal}</span>
            <span class="leaderboard-name">${item.studentName}</span>
          </div>
          <div class="leaderboard-score">
            <span class="primary-score">${item.quizzesSolved} bài</span>
            <div class="sub-score">Độ chính xác: ${item.accuracy}% - ${item.timeUsed}</div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="glass-panel" style="padding: 24px; margin-bottom: 32px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 4px;">Kho Học Tập & Quiz Tương Tác</h2>
          <p style="font-size: 13px; color: var(--text-secondary);">Trải nghiệm các dạng câu hỏi tương tác hiện đại và theo dõi bảng xếp hạng thi đua.</p>
        </div>
      </div>

      <div class="quiz-container">
        <div class="quiz-card glass-panel">
          <div class="quiz-types-tab">
            <button class="tab-btn active" id="btnMcq">Trắc Nghiệm</button>
            <button class="tab-btn" id="btnMatch">Nối Cặp Từ</button>
            <button class="tab-btn" id="btnFlashcard">Thẻ Ghi Nhớ</button>
          </div>

          <!-- Multiple Choice Question Section -->
          <div id="sectionMcq" style="display: block;">
            <div class="quiz-question">${currentQuestion.question}</div>
            <div class="quiz-options">
              ${currentQuestion.options.map((opt, idx) => `
                <button class="option-btn" data-idx="${idx}">${opt}</button>
              `).join("")}
            </div>
            <button class="btn btn-primary" id="btnSubmitMcq" disabled>Kiểm Tra Đáp Án</button>
          </div>

          <!-- Matching Section -->
          <div id="sectionMatch" style="display: none;">
            <div class="quiz-question" style="font-size: 15px; margin-bottom: 24px;">Chọn một từ Tiếng Anh và nối với nghĩa Tiếng Việt tương ứng:</div>
            <div class="matching-board">
              <div class="matching-column" id="leftMatchCol">
                ${MATCHING_LEFT.map(item => `<div class="match-item left-item" data-val="${item}">${item}</div>`).join("")}
              </div>
              <div class="matching-column" id="rightMatchCol">
                ${MATCHING_RIGHT.map(item => `<div class="match-item right-item" data-val="${item}">${item}</div>`).join("")}
              </div>
            </div>
          </div>

          <!-- Flashcard Section -->
          <div id="sectionFlashcard" style="display: none; height: 100%;">
            <div class="quiz-question" style="font-size: 15px; margin-bottom: 24px; text-align: center;">Bấm vào thẻ để lật xem ý nghĩa của từ vựng:</div>
            <div class="flashcard-wrapper">
              <div class="flashcard" id="flashcardElement">
                <div class="card-face card-front">
                  <div class="term">${FLASHCARDS[0].term}</div>
                  <div class="desc">Chạm để lật nghĩa</div>
                </div>
                <div class="card-face card-back">
                  <div class="term" style="color: var(--success);">${FLASHCARDS[0].term}</div>
                  <div class="desc">${FLASHCARDS[0].desc}</div>
                </div>
              </div>
            </div>
            <div style="display:flex; justify-content:center; gap:20px; margin-top:24px;">
              <button class="btn btn-secondary btn-sm" id="btnPrevCard"><i data-lucide="chevron-left"></i> Trước</button>
              <button class="btn btn-secondary btn-sm" id="btnNextCard">Tiếp theo <i data-lucide="chevron-right"></i></button>
            </div>
          </div>
        </div>

        <div>
          <h2 style="font-size: 16px; font-weight: 700; margin-bottom: 16px;"><i data-lucide="trophy" style="color:var(--warning);"></i> Bảng Xếp Hạng Học Viên</h2>
          <div class="leaderboard-list">
            ${leaderboardHTML}
          </div>
        </div>
      </div>
    `;
  },

  init() {
    const btnMcq = document.getElementById("btnMcq");
    const btnMatch = document.getElementById("btnMatch");
    const btnFlashcard = document.getElementById("btnFlashcard");

    const sectionMcq = document.getElementById("sectionMcq");
    const sectionMatch = document.getElementById("sectionMatch");
    const sectionFlashcard = document.getElementById("sectionFlashcard");

    // Tab switcher
    const switchTab = (activeBtn, showSec) => {
      [btnMcq, btnMatch, btnFlashcard].forEach(b => b.classList.remove("active"));
      [sectionMcq, sectionMatch, sectionFlashcard].forEach(s => s.style.display = "none");
      activeBtn.classList.add("active");
      showSec.style.display = "block";
    };

    btnMcq?.addEventListener("click", () => switchTab(btnMcq, sectionMcq));
    btnMatch?.addEventListener("click", () => switchTab(btnMatch, sectionMatch));
    btnFlashcard?.addEventListener("click", () => switchTab(btnFlashcard, sectionFlashcard));

    this.initMcq();
    this.initMatching();
    this.initFlashcards();
  },

  initMcq() {
    const optionBtns = document.querySelectorAll(".option-btn");
    const submitBtn = document.getElementById("btnSubmitMcq");
    let selectedIdx = null;

    optionBtns.forEach(btn => {
      btn.addEventListener("click", (e) => {
        optionBtns.forEach(b => b.classList.remove("selected"));
        e.currentTarget.classList.add("selected");
        selectedIdx = parseInt(e.currentTarget.getAttribute("data-idx"));
        submitBtn.removeAttribute("disabled");
      });
    });

    submitBtn?.addEventListener("click", () => {
      const currentQuestion = QUESTIONS[this.currentQuizIndex];
      const correctIdx = currentQuestion.correct;
      
      optionBtns.forEach(btn => {
        const idx = parseInt(btn.getAttribute("data-idx"));
        if (idx === correctIdx) {
          btn.classList.add("correct");
        } else if (idx === selectedIdx) {
          btn.classList.add("wrong");
        }
        btn.setAttribute("disabled", "true");
      });

      submitBtn.setAttribute("disabled", "true");

      setTimeout(() => {
        // Record log to leaderboard
        if (selectedIdx === correctIdx) {
          this.score += 10;
          this.updateUserLeaderboard("Bạn (Học viên)", 1, 100);
        } else {
          this.updateUserLeaderboard("Bạn (Học viên)", 1, 0);
        }

        // Load next question or reset
        this.currentQuizIndex = (this.currentQuizIndex + 1) % QUESTIONS.length;
        this.renderView();
      }, 2000);
    });
  },

  initMatching() {
    const leftItems = document.querySelectorAll(".left-item");
    const rightItems = document.querySelectorAll(".right-item");

    const checkMatch = () => {
      if (this.selectedLeft && this.selectedRight) {
        const leftVal = this.selectedLeft.getAttribute("data-val");
        const rightVal = this.selectedRight.getAttribute("data-val");

        if (MATCH_ANSWERS[leftVal] === rightVal) {
          this.selectedLeft.classList.add("matched");
          this.selectedRight.classList.add("matched");
          this.selectedLeft.classList.remove("selected");
          this.selectedRight.classList.remove("selected");
          this.updateUserLeaderboard("Bạn (Học viên)", 1, 100);
        } else {
          const l = this.selectedLeft;
          const r = this.selectedRight;
          l.style.borderColor = "var(--error)";
          r.style.borderColor = "var(--error)";
          setTimeout(() => {
            l.style.borderColor = "var(--border-glass)";
            r.style.borderColor = "var(--border-glass)";
            l.classList.remove("selected");
            r.classList.remove("selected");
          }, 800);
        }
        this.selectedLeft = null;
        this.selectedRight = null;
      }
    };

    leftItems.forEach(item => {
      item.addEventListener("click", (e) => {
        if (e.currentTarget.classList.contains("matched")) return;
        leftItems.forEach(i => i.classList.remove("selected"));
        e.currentTarget.classList.add("selected");
        this.selectedLeft = e.currentTarget;
        checkMatch();
      });
    });

    rightItems.forEach(item => {
      item.addEventListener("click", (e) => {
        if (e.currentTarget.classList.contains("matched")) return;
        rightItems.forEach(i => i.classList.remove("selected"));
        e.currentTarget.classList.add("selected");
        this.selectedRight = e.currentTarget;
        checkMatch();
      });
    });
  },

  flashcardIndex: 0,
  initFlashcards() {
    const flashcardElement = document.getElementById("flashcardElement");
    const btnPrevCard = document.getElementById("btnPrevCard");
    const btnNextCard = document.getElementById("btnNextCard");

    flashcardElement?.addEventListener("click", () => {
      flashcardElement.classList.toggle("flipped");
    });

    const updateCardContent = () => {
      const card = FLASHCARDS[this.flashcardIndex];
      flashcardElement.classList.remove("flipped");
      setTimeout(() => {
        const fronts = flashcardElement.querySelectorAll(".card-front .term");
        const backsTerm = flashcardElement.querySelectorAll(".card-back .term");
        const backsDesc = flashcardElement.querySelectorAll(".card-back .desc");
        if(fronts.length) fronts[0].textContent = card.term;
        if(backsTerm.length) backsTerm[0].textContent = card.term;
        if(backsDesc.length) backsDesc[0].textContent = card.desc;
      }, 200);
    };

    btnPrevCard?.addEventListener("click", () => {
      this.flashcardIndex = (this.flashcardIndex - 1 + FLASHCARDS.length) % FLASHCARDS.length;
      updateCardContent();
    });

    btnNextCard?.addEventListener("click", () => {
      this.flashcardIndex = (this.flashcardIndex + 1) % FLASHCARDS.length;
      updateCardContent();
    });
  },

  updateUserLeaderboard(name, quizCount, acc) {
    let leaderboard = db.get("quizLeaderboard");
    let user = leaderboard.find(l => l.studentName === name);
    if (!user) {
      user = { studentName: name, quizzesSolved: 0, accuracy: 0, timeUsed: "00:30" };
      leaderboard.push(user);
    }
    user.quizzesSolved += quizCount;
    user.accuracy = Math.round((user.accuracy + acc) / (user.quizzesSolved > 1 ? 2 : 1));
    db.set("quizLeaderboard", leaderboard);
  },

  renderView() {
    const container = document.getElementById("dynamicPageContent");
    if(container) {
      container.innerHTML = this.render();
      this.init();
    }
  }
};
