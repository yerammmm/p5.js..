let isLaughing = false; 
let dyer;
let eyeX = 0;
let eyeY = 0;

function setup() {
  createCanvas(600, 400);
  dyer = createGraphics(600, 400);
}

function draw() {
  background("#E6E6FA");

  eyeX = map(mouseX, 0, width, -3, 3);
  eyeY = map(mouseY, 0, height, -2, 2);

  // 1. 머리카락 
  fill("#000000");
  noStroke();
  rect(150, 160, 300, 200); 
  ellipse(300, 160, 300, 310);

  // 2. 목 
  fill("#FCE8DC");
  rect(270, 250, 60, 60); 

  // 3. 옷 
  fill("#313030");
  ellipse(300, 380, 350, 150);
  rect(125, 380, 350, 100);

  // 4. 얼굴 
  fill("#FCE8DC");
  beginShape();
  vertex(220, 100);
  bezierVertex(200, 200, 230, 260, 300, 300); 
  bezierVertex(370, 260, 400, 200, 380, 100);
  bezierVertex(340, 40, 260, 40, 220, 100);
  endShape(CLOSE);

  // 5. 앞머리
  fill(0);
  arc(300, 105, 235, 175, PI, 0);
  rect(170, 100, 260, 54);
  rect(170, 140, 40, 120); 
  rect(390, 140, 40, 120); 

  // 인터랙션: 마우스 머리 염색
  if (mouseIsPressed) {
    dyer.noStroke();
    dyer.fill(255, 178, 220);
    dyer.ellipse(mouseX, mouseY, 40, 40);
  }
  image(dyer, 0, 0);

  // 6. 귀 및 에어팟
  fill("#FCE8DC");
  ellipse(410, 185, 30, 50); 
  ellipse(190, 185, 30, 50); 
  fill(255);
  ellipse(410, 185, 13, 18); rect(410, 195, 5, 20, 3); 
  ellipse(190, 185, 13, 18); rect(185, 195, 5, 20, 3); 

  // 7. 코
  stroke(100);
  strokeWeight(1); 
  line(295, 191, 290, 205);
  line(290, 205, 295, 215);

  // 8. 볼터치 
  noStroke();
  fill(255, 150, 150, 40);
  ellipse(365, 200, 50, 28);
  ellipse(231, 200, 50, 28);

  // 9. 눈 (상태에 따른 표정 변화)
  if (isLaughing) {
    noFill(); stroke("#3B3A3A"); strokeWeight(4);
    arc(245, 180, 45, 15, PI, TWO_PI); 
    arc(352, 180, 45, 15, PI, TWO_PI); 
    strokeWeight(1);
  } else {
    fill("#3B3A3A"); noStroke();
    bezier(274, 175, 256, 166, 229, 170, 218, 171); 
    triangle(268, 171, 212, 165, 218, 172); 
    triangle(264, 170, 218, 164, 214, 172); 
    stroke("#3B3A3A"); strokeWeight(1);
    arc(244, 173, 30, 30, 0, PI); 
    fill("#626161"); ellipse(243 + eyeX, 182 + eyeY, 18, 8); 
    fill("#ffffff"); circle(235 + eyeX, 179 + eyeY, 5); 

    fill("#3B3A3A"); noStroke();
    bezier(322, 175, 340, 166, 367, 170, 378, 171); 
    triangle(328, 171, 384, 165, 378, 172); 
    triangle(332, 170, 378, 164, 374, 172); 
    stroke("#3B3A3A"); strokeWeight(1);
    arc(352, 173, 30, 30, 0, PI); 
    fill("#626161"); ellipse(353 + eyeX, 182 + eyeY, 20, 8); 
    fill("#ffffff"); circle(343 + eyeX, 179 + eyeY, 5); 
  }

  // 10. 입
  if (isLaughing) {
    fill("#FFB2B2"); stroke("#C97B86"); strokeWeight(2);
    arc(300, 250, 45, 30, 0, PI, CHORD); 
    fill(255); noStroke(); rect(285, 250, 30, 5, 2); 
  } else {
    noStroke(); fill("#FFB2B2");
    arc(300, 257, 20, 10, 0, PI); 
    stroke("#C97B86"); strokeWeight(3); noFill();
    arc(300, 252, 35, 10, 0.2, PI-0.2);
  }

  // 마우스 붓 포인터
  noStroke();
  fill(255, 178, 220, 150); 
  ellipse(mouseX, mouseY, 30, 30);
}

function keyPressed() {
  if (key === 'h' || key === 'H') isLaughing = true; 
  if (key === 'n' || key === 'N') isLaughing = false; 
  if (key === 'c' || key === 'C') dyer.clear(); 
  if (key === 's' || key === 'S') saveGif('mySketch', 5);
}