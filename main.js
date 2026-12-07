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
let sliderW=windowWidth * 0.5
let sliderX = windowWidth / 2 - sliderW / 2;
let sec1CenterY = windowHeight * 0.5;

sliderR = createSlider(0, 100, 20);
setupSlider(sliderR, sliderX, sec1CenterY - 45, sliderW, "#9a6167");

sliderG = createSlider(0, 100, 20);
setupSlider(sliderG, sliderX, sec1CenterY + 37, sliderW, "#a4c199");

sliderB = createSlider(0, 100, 20);
setupSlider(sliderB, sliderX, sec1CenterY + 119, sliderW, "#98b3c8");
 
//sec3
  let journalW = constrain(windowWidth * 0.45, 260, 520);
  let journalH = constrain(windowWidth * 0.16, 130, 180);
  let journalX = windowWidth / 2 - journalW / 2;
  let sec3CenterY = windowHeight * 2 + windowHeight * 0.5;
  let journalTopY = sec3CenterY - journalH / 2;

  journalInput=createElement("textarea");
  journalInput.style("font-family", "Georgia");
  journalInput.position(journalX, journalTopY);
  journalInput.attribute("placeholder", "Write up to the character count below...");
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
  let sec1CenterY = windowHeight * 0.5;
  sliderR.style("width", `${sliderW}px`); 
  sliderG.style("width", `${sliderW}px`); 
  sliderB.style("width", `${sliderW}px`); 
  sliderR.position(sliderX, sec1CenterY - 45); 
  sliderG.position(sliderX, sec1CenterY + 37); 
  sliderB.position(sliderX, sec1CenterY + 119); 

  fill(0);
  noStroke();
  textSize(13);
  textAlign(LEFT, BOTTOM);
  text("Anger / Disgust", sliderX, sec1CenterY - 53);
  text("Embarrassment / Guilt", sliderX, sec1CenterY + 29);
  text("Sadness / Destress", sliderX, sec1CenterY + 111);
  textAlign(LEFT, BASELINE);

  textSize(20);
  textLeading(28);
  fill(65,62,59);
  text("Adjust the sliders based on the emotions you felt today\nMove through each feeling at your own pace",
    sliderX,sec1CenterY - 145);
    textLeading(16);

//sec2
let centerX=windowWidth/2;
let sec2CenterY = windowHeight + windowHeight * 0.5;
let s = 1.25;
let bottleH = 245 * s;
let topY = sec2CenterY - bottleH / 2 + 12;
let inkMaxH = 215 * s;
let inkH = map(total, 0, 300, 0, inkMaxH);
let liquidBottomY = topY + 238 * s;
let surfaceY = liquidBottomY - inkH;

  noStroke();
  textSize(20);
  textLeading(28);
  fill(65,62,59);
  textAlign(CENTER, TOP);
  text("This is the color and amount of the emotions you feel\nAll feelings are okay—what matters is taking time to process them",
    centerX,topY - 145);
   textAlign(LEFT, BASELINE);
  textLeading(16);

  if (inkH > 1) {
    fill(r, g, b, 185);
    noStroke();
    beginShape();
    for (let i = 0; i <= 20; i++) {
      let t = i / 20;
      let px = lerp(centerX - 93 * s, centerX + 93 * s, t); 
      let wave = sin(frameCount * 0.04 + t * TWO_PI) * (2.8 * s);
      vertex(px, surfaceY + wave);
    }
    vertex(centerX + 93 * s, liquidBottomY); 
    vertex(centerX - 93 * s, liquidBottomY);
    endShape(CLOSE);
  }
  
  fill(166, 134, 98);
  stroke(122, 96, 68, 145);
  strokeWeight(1.2);
  rect(centerX - 26 * s, topY - 34 * s, 52 * s, 19 * s, 3 * s);
  noStroke();
  fill(255, 255, 255, 55);
  rect(centerX - 23 * s, topY - 32 * s, 46 * s, 3 * s, 2 * s);

  fill(249, 247, 244, 50);
  stroke(255);
  strokeWeight(2);
  rect(centerX - 29 * s, topY - 24 * s, 58 * s, 24 * s, 2 * s);
  rect(centerX - 100 * s, topY, 200 * s, 245 * s, 14 * s);

//sec3

  let targetChars = round(30 + (total / 300) * 170);
  let currentChars = journalInput.value().length;
  let journalW = constrain(windowWidth * 0.45, 260, 520); 
  let journalH = constrain(windowWidth * 0.16, 130, 180); 
  let journalX = windowWidth / 2 - journalW / 2; 
  let sec3CenterY = windowHeight * 2 + windowHeight * 0.5
  let journalTopY = sec3CenterY - journalH / 2;

  journalInput.position(journalX, journalTopY);
  journalInput.size(journalW, journalH);

  fill(0);
  noStroke();
  textSize(20);
  textLeading(28);
  fill(65, 62, 59); 
  text( 
    "Write about how you feel today\nDescribe what your mood is like and why you felt that way", // 👈 바뀐 부분
    journalX, 
    journalTopY - 72);
  textLeading(16);
  
  fill(0);
  textSize(12);
  text(`${currentChars} / ${targetChars} chars`, journalX, journalTopY + journalH + 25);

  if (currentChars >= targetChars && total > 0) {
    let labelW = journalW; 
    let labelX = journalX;
    let labelY = journalTopY + journalH + 45; 

    let hexR = hex(constrain(round(r), 0, 255), 2); 
    let hexG = hex(constrain(round(g), 0, 255), 2);
    let hexB = hex(constrain(round(b), 0, 255), 2); 
    let hexCode = `#${hexR}${hexG}${hexB}`;

    stroke(35, 33, 30); 
    strokeWeight(3.5); 
    line(labelX, labelY, labelX + labelW, labelY);

    noStroke(); 
    fill(35, 33, 30);
    textSize(min(26, labelW * 0.062)); 
    textAlign(LEFT, CENTER); 
    text(`MIXED EMOTION ${hexCode}`, labelX, labelY + 24)

    stroke(35, 33, 30); 
    strokeWeight(3.5); 
    line(labelX, labelY + 48, labelX + labelW, labelY + 48);

    let tableTopY = labelY + 68; 
    noStroke(); 
    fill(35, 33, 30); 
    textSize(12); 
    textAlign(RIGHT, BOTTOM); 
    text("% Daily Value", labelX + labelW, tableTopY); 

    let rows = [ 
      { name: "Anger / Disgust", pct: `${perR}%` },
      { name: "Embarrassment / Guilt", pct: `${perG}%` },
      { name: "Sadness / Destress", pct: `${perB}%` }
    ];

    let rowH = 34;
    for (let i = 0; i < rows.length; i++) {
      let y1 = tableTopY + 6 + i * rowH;
      let yMid = y1 + rowH / 2;

      stroke(35, 33, 30, 180);
      strokeWeight(1.2);
      line(labelX, y1, labelX + labelW, y1);

      noStroke();
      fill(35, 33, 30);
      textSize(14);
      textAlign(LEFT, CENTER);
      text(rows[i].name, labelX, yMid);

      textAlign(RIGHT, CENTER);
      text(rows[i].pct, labelX + labelW, yMid);
    }

    let tableBottomY = tableTopY + 6 + rows.length * rowH;
    stroke(35, 33, 30, 180); 
    strokeWeight(1.2);
    line(labelX, tableBottomY, labelX + labelW, tableBottomY);

    let now = new Date();
    let formatYYMMDD = (d) => {
      let yy = String(d.getFullYear()).slice(-2);
      let mm = String(d.getMonth() + 1).padStart(2, "0");
      let dd = String(d.getDate()).padStart(2, "0");
      return `${yy}${mm}${dd}`;
    };
    let todayStr = formatYYMMDD(now);

    noStroke();
    fill(35, 33, 30);
    textSize(15);
    textAlign(CENTER, TOP);
    text(
      `MFG: ${todayStr}\nEXP: ${todayStr}`,
      labelX + labelW / 2,
      tableBottomY + 20
    );

    textAlign(LEFT, BASELINE); 
  }
}