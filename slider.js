let sliderR, sliderG, sliderB;
let r = 0, g = 0, b = 0;
function setup() {
  sliderR = createSlider(0, 100, 20);
  sliderR.parent("sliderContainer");

  sliderG = createSlider(0, 100, 20);
  sliderG.parent("sliderContainer");

  sliderB = createSlider(0, 100, 20);
  sliderB.parent("sliderContainer");

  const mixBtn = document.getElementById("mixBtn");
  if (mixBtn) {
    mixBtn.addEventListener("click", saveAndToResult);
  }
}

function colorValues() {
  let valR = sliderR.value();
  let valG = sliderG.value();
  let valB = sliderB.value();

  r = map(valR, 0, 100, 50, 220);
  g = map(valG, 0, 100, 80, 200);
  b = map(valB, 0, 100, 100, 240);
}

function saveAndToResult() {
  colorValues();

  const rVal = sliderR.value();
  const gVal = sliderG.value();
  const bVal = sliderB.value();
  const totalScore = rVal + gVal + bVal;

  const dataCollected = {
    anger: rVal,
    happiness: gVal,
    sadness: bVal,
    total: totalScore,
    rgb: [Math.round(r), Math.round(g), Math.round(b)]
  };

  localStorage.setItem("mixedEmotionData", JSON.stringify(dataCollected));
  window.location.href = "result.html";
}