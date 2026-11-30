  let r,g,b;
  let sliderR, sliderG, sliderB;
  let journalInput;

function setup() {
  createCanvas(windowWidth, windowHeight * 3);
  textFont("helvetica")

//sec1
  sliderR=createSlider(0,100,20);
  sliderR.position(20,50);
  sliderG=createSlider(0,100,20);
  sliderG.position(20,90);  
  sliderB=createSlider(0,100,20);
  sliderB.position(20,130);  
 
//sec3
  journalInput=createElement("textarea");
  journalInput.style("font-family", "Georgia");
  journalInput.position(100, windowHeight * 2 + 260);
  journalInput.size(300, 150);

}

function draw() {
  background(240, 237, 234);

  let valR=sliderR.value();
  let valG=sliderG.value();
  let valB=sliderB.value();
  let total=valR+valG+valB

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
  textSize(12);
  text("Anger / Disgust", 165, 65);
  text("Embarrassment / Guilt", 165, 105);
  text("Sadness / Destress", 165, 145);

//sec2
  let inkH = map(total, 0, 300, 0, 165);
  let surfaceY = windowHeight + 495 - inkH; 

  if (inkH > 1) {
    fill(r, g, b, 185);
    noStroke();
    beginShape();
    for (let i = 0; i <= 20; i++) {
      let t = i / 20;
      let px = lerp(105, 295, t);
      let wave = sin(frameCount * 0.04 + t * TWO_PI) * 2.8;
      vertex(px, surfaceY + wave);
    }
    vertex(295, windowHeight+495);
    vertex(105, windowHeight+495);
    endShape(CLOSE);
  }

//sec2
  noFill();
  stroke(255);
  strokeWeight(5);
  rect(166, windowHeight + 289, 68, 26, 2);
  line(162, windowHeight + 289, 238, windowHeight + 289);
  rect(100, windowHeight + 315, 200, 185, 8);
  
  stroke(255, 255, 255, 120);
  fill(240, 237, 234);
  stroke(255, 255, 255, 170);
  strokeWeight(5);
  line(112, windowHeight + 327, 112, windowHeight + 340);
  line(112, windowHeight + 360, 112, windowHeight + 486);

//sec3
  let targetChars = round(30 + (total / 300) * 170);
  let currentChars = journalInput.value().length;

  fill(0);
  noStroke();
  textSize(14);
  text("WRITE YOUR REFLECTION", 100, windowHeight * 2 + 240);

  textSize(12);
  text(`${currentChars} / ${targetChars} chars`, 100, windowHeight * 2 + 435);

  if (currentChars >= targetChars && total > 0) {
    fill(35, 33, 30);
    textSize(13);
    text(`Anger / Disgust: ${perR}%`, 100, windowHeight * 2 + 465);
    text(`Embarrassment / Guilt: ${perG}%`, 100, windowHeight * 2 + 488);
    text(`Sadness / Destress: ${perB}%`, 100, windowHeight * 2 + 511);
  }
}