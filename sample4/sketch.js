function setup() {
  createCanvas(600, 400);
  colorMode(RGB, 255);
}

function draw() {
  let t = frameCount;

  // 시간에 따른 색상 변화
  let skyColor1 = color(190, 230, 255);
  let skyColor2 = color(255, 220, 210);
  let skyMix = (sin(t * 0.02) + 1) / 2;
  let skyColor = lerpColor(skyColor1, skyColor2, skyMix);

  // 배경 (하늘, 잔디, 길)
  background(skyColor);
  noStroke();

  fill(150, 220, 150);
  rect(0, 260, 600, 140);

  fill(210, 190, 160);
  rect(0, 300, 600, 50);

  // 태양 - 크기와 색상 변화
  let sunSize = 70 + sin(t * 0.05) * 10;
  let sunColor1 = color(255, 210, 80);
  let sunColor2 = color(255, 140, 80);
  let sunColor = lerpColor(sunColor1, sunColor2, skyMix);

  fill(sunColor);
  ellipse(500, 70, sunSize, sunSize);

  // 구름 - 좌우로 천천히 이동
  let cloudX = (t * 0.4) % 700 - 100;
  fill(255);
  ellipse(cloudX + 140, 90, 50, 50);
  ellipse(cloudX + 170, 90, 50, 50);
  ellipse(cloudX + 200, 90, 50, 50);

  // ME - 몸이 살짝 위아래 움직임
  let meY = sin(t * 0.06) * 3;

  noStroke();
  fill(15, 50, 30);
  ellipse(200, 220 + meY, 45, 55);
  ellipse(200, 240 + meY, 45, 65);

  fill(255, 220, 190);
  ellipse(200, 215 + meY, 30, 30);

  fill(0);
  ellipse(195, 215 + meY, 3, 3);
  ellipse(205, 215 + meY, 3, 3);
  ellipse(200, 222 + meY, 4, 2);

  // 옷 색상 변화
  let shirtColor1 = color(255, 160, 180);
  let shirtColor2 = color(180, 180, 255);
  let shirtColor = lerpColor(shirtColor1, shirtColor2, skyMix);

  fill(shirtColor);
  rect(185, 240 + meY, 30, 50);

  fill(255, 220, 190);
  rect(180, 250 + meY, 6, 20);
  rect(214, 250 + meY, 6, 20);

  fill(80);
  rect(190, 290 + meY, 6, 20);
  rect(204, 290 + meY, 6, 20);

  // 목줄 - 끝점이 살짝 흔들림
  stroke(255, 100, 100);
  strokeWeight(3);
  let leashMove = sin(t * 0.08) * 8;
  line(215, 260 + meY, 270, 285 + leashMove);

  // 강아지 비숑 (두부) - 몸이 살짝 통통 튀는 움직임
  let dogY = sin(t * 0.08) * 4;
  let dogScale = 1 + sin(t * 0.06) * 0.03;

  push();
  translate(300, 295 + dogY);
  scale(dogScale);
  translate(-300, -295);

  noStroke();
  fill(255);
  ellipse(310, 300, 65, 45);
  ellipse(295, 300, 45, 40);
  ellipse(285, 270, 45, 45);

  fill(240);
  ellipse(265, 270, 15, 20);
  ellipse(305, 270, 15, 20);

  fill(255);
  ellipse(330, 300, 25, 25);
  ellipse(310, 320, 20, 20);

  fill(0);
  ellipse(275, 268, 5, 5);
  ellipse(295, 268, 5, 5);
  ellipse(285, 278, 6, 6);

  stroke(0);
  line(283, 283, 287, 283);

  // 꼬리 - 좌우로 흔들림
  stroke(255);
  strokeWeight(6);
  let tailMove = sin(t * 0.2) * 10;
  line(335, 295, 350, 285 + tailMove);

  noStroke();
  fill(255);
  ellipse(295, 320, 10, 10);
  ellipse(315, 320, 10, 10);

  pop();

  // 나무
  noStroke();
  fill(130, 90, 50);
  rect(450, 230, 20, 70);

  fill(110, 200, 130);
  ellipse(460, 200, 70, 70);
  ellipse(420, 210, 60, 60);
  ellipse(500, 210, 60, 60);

  // 꽃 - 색상과 크기 변화
  let flowerSize = 1 + sin(t * 0.07) * 0.15;
  let flowerColor1 = color(255, 170, 200);
  let flowerColor2 = color(255, 100, 140);
  let flowerColor = lerpColor(flowerColor1, flowerColor2, skyMix);

  push();
  translate(105, 300);
  scale(flowerSize);
  fill(flowerColor);
  ellipse(-5, 0, 15, 25);
  ellipse(5, 0, 15, 25);
  fill(255, 200, 0);
  ellipse(0, 0, 10, 10);
  pop();

  let flowerColor3 = color(180, 140, 255);
  let flowerColor4 = color(120, 200, 255);
  let flowerColorB = lerpColor(flowerColor3, flowerColor4, skyMix);

  push();
  translate(505, 310);
  scale(flowerSize);
  fill(flowerColorB);
  ellipse(-5, 0, 15, 25);
  ellipse(5, 0, 15, 25);
  fill(255, 200, 0);
  ellipse(0, 0, 10, 10);
  pop();

  // 반짝이는 점
  stroke(255);
  strokeWeight(2);
  if (frameCount % 40 < 20) {
    point(200, 80);
    point(300, 60);
  }
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('dubu_animation_assignment', 5);
  }
}