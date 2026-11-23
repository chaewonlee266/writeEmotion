let emotionData;

function loadEmotionData() {
  const saved = localStorage.getItem("mixedEmotionData");
  if (saved) {
    return JSON.parse(saved);
  }

  return {
    anger: 20,
    happiness: 20,
    sadness: 20,
    total: 60,
    rgb: [100, 110, 130]
  };
}

function renderBreakdown(data) {

  const total = data.total || 0;
  const totalEl = document.getElementById("total-score");
  if (totalEl) {
    totalEl.textContent = `TOTAL EMOTION: ${total}`;
  }

  const pct = (val) => (total > 0 ? Math.round((val / total) * 100) : 0);

  const angerEl = document.getElementById("anger-stat");
  if (angerEl) {
    angerEl.textContent = `ANGER: ${data.anger} (${pct(data.anger)}%)`;
  }

  const happinessEl = document.getElementById("happiness-stat");
  if (happinessEl) {
    happinessEl.textContent = `HAPPINESS: ${data.happiness} (${pct(data.happiness)}%)`;
  }

  const sadnessEl = document.getElementById("sadness-stat");
  if (sadnessEl) {
    sadnessEl.textContent = `SADNESS: ${data.sadness} (${pct(data.sadness)}%)`;
  }
}

function setup() {
  emotionData = loadEmotionData();
  renderBreakdown(emotionData);

  const canvas = createCanvas(260, 260);
}

function draw() {
  background(255);

  const [r, g, b] = emotionData.rgb || [100, 110, 130];
  const total = Math.max(0, Math.min(300, emotionData.total || 0));


  stroke(20);
  noFill();
  rect(40, 30, 180, 200);

 
  const maxInkHeight = 190;
  const inkHeight = map(total, 0, 300, 10, maxInkHeight);
  const bottomY = 225;
  const inkY = bottomY - inkHeight;

  noStroke();
  fill(r, g, b);
  rect(45, inkY, 170, inkHeight);
}