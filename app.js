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

  // Interactive Wake-Up Challenge Selector
  const selectorBtns = document.querySelectorAll(".selector-btn");
  const recBadgeEl = document.getElementById("rec-badge");
  const recTitleEl = document.getElementById("rec-title");
  const recWhyEl = document.getElementById("rec-why");
  const recMissionEl = document.getElementById("rec-mission");
  const recSnoozeEl = document.getElementById("rec-snooze");
  const recSafetyEl = document.getElementById("rec-safety");
  const recProTipEl = document.getElementById("rec-pro-tip");

  const recommendations = {
    snooze: {
      badge: "Included in Alpen Free",
      title: "Math Mission + Snooze Off + Wake Check",
      why: "Snoozing fragments your final minutes of sleep and deepens grogginess. Disabling snooze removes the negotiation, 3 medium math problems wake up your thinking brain, and Wake Check catches you if you lie back down.",
      mission: "Math · Medium (3 problems)",
      snooze: "Snooze Off (or max 1 snooze)",
      safety: "Wake Check ON (3-min verify)",
      proTip: "Want an extra layer? Alpen Pro lets you stack Math + Steps on the same alarm."
    },
    loud: {
      badge: "Included in Alpen Free",
      title: "Instant Full Volume + Shake Mission",
      why: "Alpen rings through Silent Mode and Focus via Apple’s native AlarmKit. Setting volume ramp to 0 seconds with strong vibration pulls you out of deep sleep, and shaking your phone gets blood moving right away.",
      mission: "Shake · 40–60 shakes",
      snooze: "Instant loud (0s fade) + Vibration ON",
      safety: "AlarmKit + Wake Check ON",
      proTip: "Alpen Pro also lets you wake up to an Apple Music song, imported audio, or your own recorded voice."
    },
    autopilot: {
      badge: "Included in Alpen Free",
      title: "Memory Grid or Hard Math + Snooze Off",
      why: "Standard alarms can be silenced in two seconds on motor autopilot before your prefrontal cortex wakes up. Repeating a 4×4 tile pattern or solving multi-step math requires conscious focus—and Alpen resumes ringing if you pause.",
      mission: "Memory (4×4, 2 rounds) or Hard Math",
      snooze: "Snooze Off",
      safety: "Wake Check ON (3-min verify)",
      proTip: "Need both brain and body engaged? Stack Shake + Math + Typing with Alpen Pro."
    },
    bed: {
      badge: "Alpen Pro · 3-Day Free Trial",
      isPro: true,
      title: "QR / Barcode or Photo in Another Room",
      why: "Once you stand up and walk into a lit room, the hardest 30 seconds of the morning are behind you. Register a barcode on your toothpaste or a photo of your bathroom sink so the alarm only stops when you leave bed.",
      mission: "QR / Barcode or Photo (bathroom/kitchen)",
      snooze: "Snooze Off",
      safety: "Wake Check ON + 3-Min Morning Ritual",
      proTip: "Stack Shake + QR / Barcode + Steps in Alpen Pro to guarantee you stay on your feet."
    }
  };

  if (selectorBtns.length && recTitleEl) {
    selectorBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.problem;
        const rec = recommendations[key];
        if (!rec) return;

        selectorBtns.forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");

        if (recBadgeEl) {
          recBadgeEl.textContent = rec.badge;
          recBadgeEl.className = rec.isPro ? "badge badge-pro" : "badge badge-free";
        }
        recTitleEl.textContent = rec.title;
        if (recWhyEl) recWhyEl.textContent = rec.why;
        if (recMissionEl) recMissionEl.textContent = rec.mission;
        if (recSnoozeEl) recSnoozeEl.textContent = rec.snooze;
        if (recSafetyEl) recSafetyEl.textContent = rec.safety;
        if (recProTipEl) recProTipEl.textContent = rec.proTip;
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
