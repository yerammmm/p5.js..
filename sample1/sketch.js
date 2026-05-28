function setup() {
  createCanvas(600, 400);

  // 배경 (하늘, 잔디, 길)
  background(190, 230, 255);
  noStroke();
  fill(150, 220, 150);
  rect(0, 260, 600, 140);
  fill(210, 190, 160);
  rect(0, 300, 600, 50);

  // 태양, 구름
  fill(255, 210, 80);
  ellipse(500, 70, 70, 70);
  fill(255);
  ellipse(140, 90, 50, 50);
  ellipse(170, 90, 50, 50);
  ellipse(200, 90, 50, 50);

  // ME
  noStroke();
  fill(15, 50, 30);
  ellipse(200, 220, 45, 55);
  ellipse(200, 240, 45, 65);
  fill(255, 220, 190);
  ellipse(200, 215, 30, 30);
  fill(0);
  ellipse(195, 215, 3, 3);
  ellipse(205, 215, 3, 3);
  ellipse(200, 222, 4, 2);
  fill(255, 160, 180);
  rect(185, 240, 30, 50);
  fill(255, 220, 190);
  rect(180, 250, 6, 20);
  rect(214, 250, 6, 20);
  fill(80);
  rect(190, 290, 6, 20);
  rect(204, 290, 6, 20);

  // 목줄
  stroke(255, 100, 100);
  strokeWeight(3);
  line(215, 260, 270, 285);

  // 강아지 비숑 (두부)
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
  noStroke();
  fill(255);
  ellipse(295, 320, 10, 10);
  ellipse(315, 320, 10, 10);

  // 나무
  fill(130, 90, 50);
  rect(450, 230, 20, 70);
  fill(110, 200, 130);
  ellipse(460, 200, 70, 70);
  ellipse(420, 210, 60, 60);
  ellipse(500, 210, 60, 60);
  
  // 꽃
  fill(255, 170, 200);
  ellipse(100, 300, 15, 25);
  ellipse(110, 300, 15, 25);
  fill(255, 200, 0);
  ellipse(105, 300, 10, 10);
  fill(180, 140, 255);
  ellipse(500, 310, 15, 25);
  ellipse(510, 310, 15, 25);
  fill(255, 200, 0);
  ellipse(505, 310, 10, 10);
  stroke(255);
  point(200, 80);
  point(300, 60);
}