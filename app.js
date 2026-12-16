/* AlpenAlarm.com — Lightweight interactivity (zero dependencies) */
(function () {
  // Mobile navigation toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("primary-nav");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive Math Mission Demo (mirrors WakeMission.swift MathProblem.make)
  const problemEl = document.getElementById("demo-problem");
  const inputEl = document.getElementById("demo-input");
  const formEl = document.getElementById("demo-form");
  const feedbackEl = document.getElementById("demo-feedback");
  const progressLabelEl = document.getElementById("demo-progress-label");
  const barFillEl = document.getElementById("demo-bar-fill");
  const diffBtns = document.querySelectorAll(".diff-btn");

  if (!problemEl || !inputEl || !formEl) return;

  const TOTAL = 3;
  let difficulty = "medium";
  let solved = 0;
  let currentAnswer = 0;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function makeProblem(diff) {
    if (diff === "easy") {
      const a = randInt(10, 49);
      const b = randInt(10, 49);
      return { text: `${a} + ${b} = ?`, answer: a + b };
    }
    if (diff === "hard") {
      const a = randInt(13, 49);
      const b = randInt(12, 29);
      const c = randInt(100, 399);
      return { text: `${a} × ${b} − ${c} = ?`, answer: a * b - c };
    }
    const a = randInt(12, 49);
    const b = randInt(3, 9);
    const c = randInt(10, 99);
    return { text: `${a} × ${b} + ${c} = ?`, answer: a * b + c };
  }

  function renderProgress() {
    if (progressLabelEl) progressLabelEl.textContent = `${solved}/${TOTAL} solved`;
    if (barFillEl) barFillEl.style.width = `${(solved / TOTAL) * 100}%`;
  }

  function nextProblem() {
    const p = makeProblem(difficulty);
    currentAnswer = p.answer;
    problemEl.textContent = p.text;
    inputEl.value = "";
  }

  function resetDemo() {
    solved = 0;
    renderProgress();
    if (feedbackEl) {
      feedbackEl.textContent = "Alarm paused while you solve...";
      feedbackEl.className = "demo-feedback";
    }
    nextProblem();
  }

  diffBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      diffBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      difficulty = btn.dataset.diff || "medium";
      resetDemo();
      inputEl.focus();
    });
  });

  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = parseInt(inputEl.value.trim(), 10);
    if (Number.isNaN(val)) return;

    if (val === currentAnswer) {
      solved += 1;
      renderProgress();
      if (solved >= TOTAL) {
        problemEl.textContent = "Alarm dismissed ✓";
        if (feedbackEl) {
          feedbackEl.textContent = "You're awake! Wake Check will confirm in 3 min. Starting fresh...";
          feedbackEl.className = "demo-feedback ok";
        }
        setTimeout(() => {
          resetDemo();
        }, 2400);
      } else {
        if (feedbackEl) {
          feedbackEl.textContent = "Correct! Next problem...";
          feedbackEl.className = "demo-feedback ok";
        }
        nextProblem();
        inputEl.focus();
      }
    } else {
      if (feedbackEl) {
        feedbackEl.textContent = "Not quite — alarm keeps ringing until you solve it.";
        feedbackEl.className = "demo-feedback err";
      }
      inputEl.select();
    }
  });

  resetDemo();
})();
