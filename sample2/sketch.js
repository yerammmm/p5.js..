function setup() {
  createCanvas(600, 400);
}

  function draw() {
  background("#E6E6FA");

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
  fill("#000000");
  arc(300, 105, 235, 175, PI, 0);
  rect(170, 100, 260, 54);
  rect(170, 140, 40, 120); 
  rect(390, 140, 40, 120); 

  // 6. 귀 및 에어팟
  fill("#FCE8DC");
  ellipse(410, 185, 30, 50); 
  ellipse(190, 185, 30, 50); 

  // 에어팟 (양쪽)
  fill(255);
  ellipse(410, 185, 13, 18); rect(410, 195, 5, 20, 3); 
  ellipse(190, 185, 13, 18); rect(185, 195, 5, 20, 3); 

  // 코
  stroke(100);
  line(295, 191, 290, 205);
  line(290, 205, 295, 215);

  // 볼터치
  noStroke();
  fill(255, 150, 150, 40);
  ellipse(365, 200, 50, 28);
  ellipse(231, 200, 50, 28);

  // 오른쪽 눈
  fill("#3B3A3A");
  noStroke();
  bezier(322, 175, 340, 166, 367, 170, 378, 171);
  triangle(328, 171, 384, 165, 378, 172);
  stroke("#3B3A3A");
  strokeWeight(1);
  line(332, 168, 378, 164);
  arc(352, 173, 30, 30, 0, PI);
  fill("#626161"); ellipse(353, 182, 20, 8);
  fill("#ffffff"); circle(343, 179, 5);

  // 왼쪽 눈
  fill("#3B3A3A");
  noStroke();
  bezier(274, 175, 256, 166, 229, 170, 218, 171);
  triangle(268, 171, 212, 165, 218, 172);
  stroke("#3B3A3A");
  line(264, 168, 218, 164);
  arc(244, 173, 30, 30, 0, PI);
  fill("#626161"); ellipse(243, 182, 18, 8);
  fill("#ffffff"); circle(235, 179, 5);
  
  // 입
// --- 입술 (살짝 올라간 입꼬리) ---
  noStroke();
  fill("#FFB2B2");
  arc(300, 257, 20, 10, 0, PI); 
  stroke("#C97B86");
  strokeWeight(3);
  noFill();
  arc(300, 252, 35, 10, 0.2, PI-0.2);
}