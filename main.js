  let r,g,b;
  let sliderR, sliderG, sliderB;
  let journalInput;

  function setupSlider(slider, x, y, w, colorHex) {
  slider.addClass("emotion-slider");
  slider.position(x, y);
  slider.style("width", `${w}px`);
  slider.elt.style.setProperty("--fill-color", colorHex);
  slider.elt.style.setProperty("--pct", `${slider.value()}%`);
}

function setup() {
  createCanvas(windowWidth, windowHeight * 3);
  textFont("helvetica")

//sec1
let sliderW=windowWidth * 0.45
let sliderX = windowWidth / 2 - sliderW / 2;

sliderR = createSlider(0, 100, 20);
  setupSlider(sliderR, sliderX, 125, sliderW, "#9a6167");

  sliderG = createSlider(0, 100, 20);
  setupSlider(sliderG, sliderX, 185, sliderW, "#a4c199");

  sliderB = createSlider(0, 100, 20);
  setupSlider(sliderB, sliderX, 245, sliderW, "#98b3c8") 
 
//sec3
  let journalW = constrain(windowWidth * 0.45, 260, 520);
  let journalH = constrain(windowWidth * 0.16, 130, 180);
  let journalX = windowWidth / 2 - journalW / 2;

  journalInput=createElement("textarea");
  journalInput.style("font-family", "Georgia");
  journalInput.position(journalX, windowHeight * 2 + 260);
  journalInput.size(journalW, journalH);

}

function draw() {
  background(240, 237, 234);

  let valR=sliderR.value();
  let valG=sliderG.value();
  let valB=sliderB.value();
  let total=valR+valG+valB

let sliderW = windowWidth * 0.45;
let sliderX = windowWidth / 2 - sliderW / 2;

sliderR.elt.style.setProperty("--pct", `${valR}%`);
sliderG.elt.style.setProperty("--pct", `${valG}%`);
sliderB.elt.style.setProperty("--pct", `${valB}%`);

  r = map(valR, 0, 100, 50, 220);
  g = map(valG, 0, 100, 80, 200); 
  b = map(valB, 0, 100, 100, 240);

  let perR, perG, perB;
  if(total>0){
    perR=round((valR/total)*100);
    perG=round((valG/total)*100);
    perB=round((valB/total)*100)
  }else{
    perR = 0;
    perG = 0;
    perB = 0;
  }

  //sec1
  fill(0);
  noStroke();
  textSize(13);
  textAlign(LEFT, BOTTOM);
  text("Anger / Disgust", sliderX, 118);
  text("Embarrassment / Guilt", sliderX, 178);
  text("Sadness / Destress", sliderX, 238);
  textAlign(LEFT, BASELINE);

//sec2
let centerX=windowWidth/2;
let topY=windowHeight+285;
let inkH = map(total, 0, 300, 0, 215);
let surfaceY = (topY + 238) - inkH; 

  if (inkH > 1) {
    fill(r, g, b, 185);
    noStroke();
    beginShape();
    for (let i = 0; i <= 20; i++) {
      let t = i / 20;
      let px = lerp(centerX - 93, centerX + 93, t);
      let wave = sin(frameCount * 0.04 + t * TWO_PI) * 2.8;
      vertex(px, surfaceY + wave);
    }
    vertex(centerX + 93, topY + 238);
    vertex(centerX - 93, topY +238);
    endShape(CLOSE);
  }
  
  fill(166, 134, 98);
  stroke(122, 96, 68, 145);
  strokeWeight(1.2);
  rect(centerX - 26, topY - 34, 52, 19, 3);
  noStroke();
  fill(255, 255, 255, 55);
  rect(centerX - 23, topY - 32, 46, 3, 2);


  fill(249, 247, 244, 50);
  stroke(255);
  strokeWeight(2);
  rect(centerX - 29, topY - 24, 58, 24, 2);
  rect(centerX - 100, topY, 200, 245, 14);

//sec3

  let targetChars = round(30 + (total / 300) * 170);
  let currentChars = journalInput.value().length;
  let journalW = constrain(windowWidth * 0.45, 260, 520); 
  let journalH = constrain(windowWidth * 0.16, 130, 180); 
  let journalX = windowWidth / 2 - journalW / 2; 
  let journalTopY = windowHeight * 2 + 260;

  fill(0);
  noStroke();
  textSize(14);
  text("WRITE YOUR REFLECTION", journalX, journalTopY - 20);

  textSize(12);
  text(`${currentChars} / ${targetChars} chars`, journalX, journalTopY + journalH + 25);

  if (currentChars >= targetChars && total > 0) {
    fill(35, 33, 30);
    textSize(13);
    text(`Anger / Disgust: ${perR}%`, journalX, journalTopY + journalH + 55); 
    text(`Embarrassment / Guilt: ${perG}%`, journalX, journalTopY + journalH + 78); 
    text(`Sadness / Destress: ${perB}%`, journalX, journalTopY + journalH + 101); 
  }
}