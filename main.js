  let r,g,b;
  let sliderR, sliderG, sliderB;
  let journalInput;
  let downloadBtn;
  let journalW;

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
  journalW = constrain(windowWidth * 0.45, 260, 520);
  let journalH = constrain(windowWidth * 0.16, 130, 180);
  let journalX = windowWidth / 2 - journalW / 2;
  let sec3CenterY = windowHeight * 2 + windowHeight * 0.5;
  let journalTopY = sec3CenterY - journalH / 2;

  journalInput=createElement("textarea");
  journalInput.addClass("journal-box");
  journalInput.style("font-family", "Georgia");
  journalInput.position(journalX, journalTopY);
  journalInput.attribute("placeholder", "Write up to the character count below...");
  journalInput.size(journalW, journalH);

  downloadBtn = createButton("DOWNLOAD"); 
  downloadBtn.addClass("download-btn"); 
  downloadBtn.hide(); 
  downloadBtn.mousePressed(downloadEmotionRecord);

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
  textAlign(CENTER, TOP);
  text("ADJUST THE SLIDERS BASED ON THE EMOTIONS YOU FELT TODAY\nMOVE THROUGH EACH FEELING AT YOUR OWN PACE",
    windowWidth / 2,
    sec1CenterY - 145);
    textLeading(30);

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
 text("THIS IS THE COLOR AND AMOUNT OF THE EMOTIONS YOU FEEL\nALL FEELINGS ARE OKAY—WHAT MATTERS IS TAKING TIME TO PROCESS THEM", // 👈 바뀐 부분 (모두 대문자로 변경)
    centerX,
    topY - 145);
   textAlign(LEFT, BASELINE);
  textLeading(30);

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
  let sec3CenterY = windowHeight * 2 + windowHeight * 0.5;
  let sec3OffsetY = 65;
  let journalTopY = sec3CenterY - journalH / 2 - sec3OffsetY;

  journalInput.position(journalX, journalTopY);
  journalInput.size(journalW, journalH);

  fill(0);
  noStroke();
  textSize(20);
  textLeading(30);
  fill(65, 62, 59); 
  textAlign(CENTER, TOP);
  text( 
    "WRITE ABOUT HOW YOU FEEL TODAY\nDESCRIBE WHAT YOUR MOOD IS LIKE AND WHY YOU FELT THAT WAY",
    windowWidth / 2, 
    journalTopY - 72
  );
  textAlign(LEFT, BASELINE);
  textLeading(30);
  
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

    let expBottomY = tableBottomY + 64; 
    downloadBtn.position(labelX + labelW / 2, expBottomY + 32); 
    downloadBtn.show();

    textAlign(LEFT, BASELINE);
  } else {
    if (downloadBtn) downloadBtn.hide();
  }
}

function downloadEmotionRecord() { // 👈 바뀐 부분 (.txt -> 섹션 3 스타일 .png 저장으로 변경)
  let valR = sliderR.value();
  let valG = sliderG.value();
  let valB = sliderB.value();
  let total = valR + valG + valB;

  let perR = total > 0 ? round((valR / total) * 100) : 0;
  let perG = total > 0 ? round((valG / total) * 100) : 0;
  let perB = total > 0 ? round((valB / total) * 100) : 0;

  let hexR = hex(constrain(round(r), 0, 255), 2);
  let hexG = hex(constrain(round(g), 0, 255), 2);
  let hexB = hex(constrain(round(b), 0, 255), 2);
  let hexCode = `#${hexR}${hexG}${hexB}`;

  let now = new Date();
  let yy = String(now.getFullYear()).slice(-2);
  let mm = String(now.getMonth() + 1).padStart(2, "0");
  let dd = String(now.getDate()).padStart(2, "0");
  let todayStr = `${yy}${mm}${dd}`;

  let journalText = journalInput.value();
  let cardW = max(360, round(journalW + 80)); // 👈 바뀐 부분 (카드 가로 폭)
  let padX = 40;
  let innerW = cardW - padX * 2;

  // 임시 그래픽으로 일기 줄바꿈 높이 계산
  let tempG = createGraphics(innerW, 200);
  tempG.textFont("Georgia");
  tempG.textSize(14);
  let lines = wrapTextLines(tempG, journalText, innerW);
  tempG.remove();

  let journalBoxH = max(130, lines.length * 23 + 32);
  let labelBlockH = 265;
  let cardH = 48 + journalBoxH + 24 + labelBlockH + 44;

  let pg = createGraphics(cardW, cardH); // 👈 바뀐 부분 (다운로드용 이미지 캔버스 생성)
  pg.background(240, 237, 234); // 👈 바뀐 부분 (섹션 배경과 동일한 종이색)

  // 1. 내가 쓴 일기 박스
  let boxY = 48;
  pg.fill(255, 255, 255, 110);
  pg.stroke(35, 33, 30, 110);
  pg.strokeWeight(1.5);
  pg.rect(padX, boxY, innerW, journalBoxH);

  pg.noStroke();
  pg.fill(35, 33, 30);
  pg.textFont("Georgia");
  pg.textSize(14);
  pg.textAlign(LEFT, TOP);
  for (let i = 0; i < lines.length; i++) {
    pg.text(lines[i], padX + 16, boxY + 14 + i * 23);
  }

  // 2. 성분표 라벨 (섹션 3과 동일한 구조)
  let ly = boxY + journalBoxH + 28;
  pg.textFont("Helvetica Neue");
  pg.stroke(35, 33, 30);
  pg.strokeWeight(3.5);
  pg.line(padX, ly, padX + innerW, ly);

  pg.noStroke();
  pg.fill(35, 33, 30);
  pg.textSize(min(26, innerW * 0.062));
  pg.textAlign(LEFT, CENTER);
  pg.text(`MIXED EMOTION ${hexCode}`, padX, ly + 24);

  pg.stroke(35, 33, 30);
  pg.strokeWeight(3.5);
  pg.line(padX, ly + 48, padX + innerW, ly + 48);

  let ty = ly + 68;
  pg.noStroke();
  pg.fill(35, 33, 30);
  pg.textSize(12);
  pg.textAlign(RIGHT, BOTTOM);
  pg.text("% DAILY VALUE", padX + innerW, ty);

  let rows = [
    { name: "ANGER / DISGUST", pct: `${perR}%` },
    { name: "EMBARRASSMENT / GUILT", pct: `${perG}%` },
    { name: "SADNESS / DESTRESS", pct: `${perB}%` }
  ];

  let rowH = 34;
  for (let i = 0; i < rows.length; i++) {
    let y1 = ty + 6 + i * rowH;
    let yMid = y1 + rowH / 2;

    pg.stroke(35, 33, 30, 180);
    pg.strokeWeight(1.2);
    pg.line(padX, y1, padX + innerW, y1);

    pg.noStroke();
    pg.fill(35, 33, 30);
    pg.textSize(14);
    pg.textAlign(LEFT, CENTER);
    pg.text(rows[i].name, padX, yMid);

    pg.textAlign(RIGHT, CENTER);
    pg.text(rows[i].pct, padX + innerW, yMid);
  }

  let tBottomY = ty + 6 + rows.length * rowH;
  pg.stroke(35, 33, 30, 180);
  pg.strokeWeight(1.2);
  pg.line(padX, tBottomY, padX + innerW, tBottomY);

  pg.noStroke();
  pg.fill(35, 33, 30);
  pg.textSize(15);
  pg.textAlign(CENTER, TOP);
  pg.text(`MFG: ${todayStr}\nEXP: ${todayStr}`, padX + innerW / 2, tBottomY + 20);

  pg.save(`emotion-${hexCode.slice(1)}-${todayStr}.png`);
  pg.remove();
}

function wrapTextLines(g, rawText, maxW) { // 👈 바뀐 부분 (긴 글 줄바꿈 도우미 함수)
  let paragraphs = (rawText || "").split("\n");
  let result = [];
  for (let p of paragraphs) {
    if (p.length === 0) {
      result.push("");
      continue;
    }
    let line = "";
    for (let ch of p) {
      let testLine = line + ch;
      if (g.textWidth(testLine) > maxW - 32 && line.length > 0) {
        result.push(line);
        line = ch;
      } else {
        line = testLine;
      }
    }
    result.push(line);
  }
  return result.length > 0 ? result : [""];
}