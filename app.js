// ===============================
// MOCK DATA
// ===============================

let challenges = [
  {
    id: 1,
    title: "Morning Run",
    emoji: "🏃",
    daysLeft: 12,
    totalDays: 30,
    streak: 8,
    stake: 50,
    checkedToday: false,
    progress: 60,
    poolTotal: 200
  },
  {
    id: 2,
    title: "No Social Media",
    emoji: "📵",
    daysLeft: 5,
    totalDays: 14,
    streak: 9,
    stake: 30,
    checkedToday: true,
    progress: 85,
    poolTotal: 90
  },
  {
    id: 3,
    title: "Read 30 Minutes",
    emoji: "📚",
    daysLeft: 21,
    totalDays: 28,
    streak: 3,
    stake: 20,
    checkedToday: false,
    progress: 25,
    poolTotal: 40
  },
  {
    id: 4,
    title: "Cold Shower",
    emoji: "🚿",
    daysLeft: 2,
    totalDays: 7,
    streak: 5,
    stake: 25,
    checkedToday: true,
    progress: 71,
    poolTotal: 175
  }
];

let feed = [
  {
    user: "Mia Chen",
    avatar: "👩",
    challenge: "Morning Run",
    proof: "🌅",
    caption: "4.2 miles completed before sunrise.",
    time: "2m ago"
  },
  {
    user: "Sam Park",
    avatar: "🧔",
    challenge: "Cold Shower",
    proof: "❄️",
    caption: "Day 5 complete.",
    time: "14m ago"
  },
  {
    user: "Ava Torres",
    avatar: "👩‍🦰",
    challenge: "No Social Media",
    proof: "🧘",
    caption: "Journaled instead of scrolling today.",
    time: "1h ago"
  }
];

stakeSlider.addEventListener("input", () => {
  stakeAmount.textContent = stakeSlider.value;
});
// ===============================
// DOM
// ===============================

const screens = document.querySelectorAll(".screen");
const navButtons = document.querySelectorAll(".nav-btn");

const challengeGrid =
  document.getElementById("challengeGrid");

const feedContainer =
  document.getElementById("feedContainer");

const stakeSlider =
  document.getElementById("stakeSlider");

const stakeAmount =
  document.getElementById("stakeAmount");

const createBtn =
  document.getElementById("createBtn");

const newOathBtn =
  document.getElementById("newOathBtn");

// ===============================
// NAVIGATION
// ===============================

function showScreen(screenId) {

  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  navButtons.forEach(btn => {
    btn.classList.remove("active");
  });

  document
    .getElementById(screenId)
    .classList.add("active");

  document
    .querySelector(`[data-screen="${screenId}"]`)
    ?.classList.add("active");
}

navButtons.forEach(btn => {

  btn.addEventListener("click", () => {

    const screen =
      btn.dataset.screen;

    showScreen(screen);

  });

});

newOathBtn?.addEventListener("click", () => {
  showScreen("create");
});

// ===============================
// STATS
// ===============================

function updateStats() {

  const totalStake =
    challenges.reduce(
      (sum, c) => sum + c.stake,
      0
    );

  const checkedCount =
    challenges.filter(
      c => c.checkedToday
    ).length;

  document.getElementById(
    "activeStake"
  ).textContent =
    `$${totalStake}`;

  document.getElementById(
    "todayProgress"
  ).textContent =
    `${checkedCount}/${challenges.length}`;
}

// ===============================
// DASHBOARD
// ===============================

function renderChallenges() {

  challengeGrid.innerHTML = "";

  challenges.forEach(challenge => {

    const card =
      document.createElement("div");

    card.className =
      "challenge-card";

    card.innerHTML = `
      <div class="challenge-top">

        <div class="challenge-emoji">
          ${challenge.emoji}
        </div>

        <div class="stake-badge">
          $${challenge.stake}
        </div>

      </div>

      <h4>
        ${challenge.title}
      </h4>

      <div class="challenge-meta">
        ${challenge.daysLeft}d left
        • 🔥 ${challenge.streak}
      </div>

      <div class="progress-wrap">

        <div class="progress-bar">
          <div
            class="progress-fill"
            style="
              width:${challenge.progress}%;
            "
          ></div>
        </div>

      </div>

      <div class="challenge-footer">

        <div class="pool">
          Pool $${challenge.poolTotal}
        </div>

        ${
          challenge.checkedToday
          ?
          `
          <div class="checked">
            ✅ Done
          </div>
          `
          :
          `
          <button
            class="check-btn"
            onclick="checkIn(${challenge.id})"
          >
            Check In
          </button>
          `
        }

      </div>
    `;

    challengeGrid.appendChild(card);

  });

}

stakeAmount.textContent = stakeSlider.value;
