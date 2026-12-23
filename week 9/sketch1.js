
let tomJoyner, rickeySmiley, russParr, breakfastClub;
let carAmbience;

let stations = [];
let stationNames = [
  "TOM JOYNER",
  "RICKEY SMILEY",
  "RUSS PARR",
  "THE BREAKFAST CLUB'"
];

let frequencies = ["100.3 FM", "92.3 FM", "102.3 FM", "105.1 FM"];

let currentStation = 2;
let radioOn = false;

let sceneryOffset = 0;
let roadOffset = 0;
let sceneScale = 1;


function setup() {
  createCanvas(windowWidth, windowHeight);

  // Create hidden audio-only radio sources.
  // The MP4 imagery will never be displayed in the sketch.

  tomJoyner = createVideo("audio/tom_joyner.mp4");
  rickeySmiley = createVideo("audio/rickey_smiley.mp4");
  russParr = createVideo("audio/russ_parr.mp4");
  breakfastClub = createVideo("audio/breakfast_club.mp4");

  stations = [
    tomJoyner,
    rickeySmiley,
    russParr,
    breakfastClub
  ];

  for (let station of stations) {
    station.hide();
    station.volume(0);
    station.elt.loop = true;
  }

  textFont("monospace");
}

function draw() {
  background(28, 26, 24);

  sceneScale = min(width / 900, height / 600);

  push();

  translate(
    (width - 900 * sceneScale) / 2,
    (height - 600 * sceneScale) / 2
  );

  scale(sceneScale);

  drawWindowScene();
  drawSideMirrors();
  drawCarInterior();
  drawDriver();
  drawSteeringWheel();
  drawPassengerSeat();
  drawBackpack();
  drawRadio();
  drawBreakfast();
  drawRadioInterface();
  drawFilmGrain();

  pop();
}


function drawWindowScene() {
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(140, 55, 620, 285);
  drawingContext.clip();

  noStroke();
  fill(177, 190, 183);
  rect(140, 55, 620, 285);

  // morning sunlight
  fill(255, 232, 166, 75);
  ellipse(650, 110, 190, 190);

  fill(255, 239, 190, 45);
  ellipse(650, 110, 260, 260);

  // clouds stay higher in the windshield
  drawCloud(270, 105);
  drawCloud(510, 75);

  // vertical movement of the neighborhood
  sceneryOffset += 2.2;

  push();
  translate(0, sceneryOffset % 145);

  for (let y = -290; y < 650; y += 145) {
    drawDistantHousesRow(y);
    drawHouseRow(y + 75);
    drawTreeRow(y + 35);
    // drawTelephonePoleRow(y + 20);
  }

  pop();

  // road moves vertically toward the viewer
  drawRoad();

  drawingContext.restore();

  // windshield frame
  noFill();
  stroke(49, 35, 29);
  strokeWeight(25);
  rect(125, 30, 650, 330, 42);



  // reflections
  noStroke();
  fill(255, 244, 200, 35);
  triangle(500, 40, 700, 40, 790, 330);

  fill(255, 244, 200, 20);
  triangle(520, 45, 640, 45, 790, 350);
}

function drawCloud(x, y) {
  noStroke();
  fill(245, 238, 215, 110);

  ellipse(x, y, 75, 35);
  ellipse(x + 35, y - 10, 65, 40);
  ellipse(x + 65, y, 75, 35);
}

function drawDistantHousesRow(y) {
  for (let x = 120; x < 780; x += 180) {
    noStroke();

    fill(111, 91, 75);
    triangle(
      x, y + 20,
      x + 75, y - 30,
      x + 150, y + 20
    );

    fill(201, 190, 155);
    rect(x + 10, y + 20, 130, 85);

    fill(113, 145, 151);
    rect(x + 28, y + 45, 24, 30);
    rect(x + 95, y + 45, 24, 30);
  }
}

function drawHouseRow(y) {
  for (let x = 150; x < 780; x += 190) {
    drawHouse(x, y);
  }
}

function drawHouse(x, y) {
  noStroke();

  fill(105, 82, 66);
  triangle(
    x, y,
    x + 40, y - 32,
    x + 80, y
  );

  fill(190, 177, 145);
  rect(x + 5, y, 70, 65);

  fill(111, 150, 157);
  rect(x + 18, y + 17, 17, 22);
  rect(x + 48, y + 17, 17, 22);
}

function drawTreeRow(y) {
  for (let x = 160; x < 780; x += 155) {
    drawTree(x, y);
  }
}

function drawTree(x, y) {
  noStroke();

  fill(94, 76, 52);
  rect(x - 7, y + 25, 14, 105);

  fill(76, 117, 83);
  ellipse(x, y, 75, 85);

  fill(112, 145, 99, 130);
  ellipse(x - 12, y - 12, 35, 40);
}

function drawTelephonePoleRow(y) {
  for (let x = 180; x < 780; x += 200) {
    drawTelephonePole(x, y);
  }
}

function drawTelephonePole(x, y) {
  stroke(104, 79, 57);
  strokeWeight(5);

  line(x, y, x, y + 185);
  line(x - 27, y + 25, x + 27, y + 25);

  strokeWeight(2);
  line(x, y + 25, x, y + 185);
}

function drawRoad() {
  noStroke();

  // perspective road
  fill(82, 91, 85);
  beginShape();
  vertex(390, 275);
  vertex(510, 275);
  vertex(795, 390);
  vertex(105, 390);
  endShape(CLOSE);

  // road edges
  stroke(232, 213, 164);
  strokeWeight(3);
  line(390, 275, 105, 390);
  line(510, 275, 795, 390);

  // lane markings move down the windshield
  roadOffset += 4;

  for (let i = 0; i < 7; i++) {
    let y = 275 + ((i * 22 + roadOffset) % 115);
    let progress = (y - 275) / 115;

    let lineWidth = lerp(3, 12, progress);
    let lineHeight = lerp(5, 17, progress);

    stroke(246, 225, 171);
    strokeWeight(lineWidth);

    line(
      450,
      y,
      450,
      y + lineHeight
    );
  }
}

function drawSideMirrors() {
  // driver side mirror
  push();
  translate(135, 275);

  stroke(48, 35, 29);
  strokeWeight(8);
  line(0, 0, -18, 15);

  noStroke();
  fill(48, 35, 30);
  rect(-48, -15, 48, 34, 12);

  fill(115, 139, 137);
  rect(-43, -10, 38, 24, 8);

  fill(210, 218, 197, 90);
  rect(-38, -7, 13, 4, 2);
  pop();

  // passenger side mirror
  push();
  translate(765, 275);

  stroke(48, 35, 29);
  strokeWeight(8);
  line(0, 0, 18, 15);

  noStroke();
  fill(48, 35, 30);
  rect(0, -15, 48, 34, 12);

  fill(115, 139, 137);
  rect(5, -10, 38, 24, 8);

  fill(210, 218, 197, 90);
  rect(10, -7, 13, 4, 2);
  pop();
}

function drawCarInterior() {
  noStroke();

  fill(53, 39, 32);
  rect(105, 360, 690, 240);

  fill(82, 59, 44);
  rect(105, 350, 690, 35);

  fill(42, 31, 26);
  rect(105, 390, 690, 210);

  fill(116, 83, 58, 65);
  rect(105, 390, 690, 8);
}

function drawDriver() {
  noStroke();

  fill(53, 39, 34);
  rect(170, 280, 150, 265, 45);

  fill(80, 57, 45);
  rect(180, 300, 130, 200, 38);

  fill(67, 47, 39);
  ellipse(245, 405, 175, 210);

  fill(113, 76, 55);
  rect(225, 285, 43, 65, 15);

  fill(119, 79, 57);
  ellipse(245, 260, 100, 115);

  fill(37, 29, 27);
  arc(245, 245, 105, 110, PI, TWO_PI);
  ellipse(205, 240, 35, 75);
  ellipse(275, 240, 35, 65);

  fill(119, 79, 57);
  push();
  translate(300, 350);
  rotate(-0.5 + sin(frameCount * 0.04) * 0.04);
  rect(0, 0, 95, 28, 15);
  pop();
}

function drawSteeringWheel() {
  push();
  translate(340, 365);

  noFill();
  stroke(18, 18, 17);
  strokeWeight(13);
  ellipse(0, 0, 115, 115);

  stroke(90, 67, 48);
  strokeWeight(7);
  line(0, 0, -37, -35);
  line(0, 0, 38, -35);
  line(0, 0, 0, 52);

  noStroke();
  fill(30, 27, 24);
  ellipse(0, 0, 27, 27);

  fill(130, 85, 61);
  ellipse(38, -45 + sin(frameCount * 0.08) * 4, 34, 20);

  pop();
}

function drawPassengerSeat() {
  noStroke();

  fill(48, 35, 30);
  rect(590, 235, 150, 315, 40);

  fill(73, 52, 43);
  rect(605, 255, 120, 235, 32);

  fill(89, 65, 52);
  rect(615, 265, 30, 210, 15);
}

function drawBackpack() {
  push();
  translate(615, 405);

  noStroke();

  fill(73, 48, 37);
  rect(0, 0, 115, 140, 22);

  fill(112, 75, 52);
  rect(10, 45, 95, 80, 15);

  fill(135, 91, 63);
  rect(20, 62, 75, 60, 12);

  stroke(195, 153, 105);
  strokeWeight(3);
  line(32, 82, 83, 82);

  noStroke();
  fill(54, 38, 31);
  rect(36, -8, 43, 20, 10);

  noFill();
  stroke(70, 46, 35);
  strokeWeight(8);
  arc(10, 75, 45, 120, HALF_PI, PI);
  arc(105, 75, 45, 120, 0, HALF_PI);

  pop();
}

function drawRadio() {
  push();

  noStroke();
  fill(22, 22, 19);
  rect(285, 455, 220, 100, 14);

  stroke(133, 116, 84);
  strokeWeight(2);
  noFill();
  rect(285, 455, 220, 100, 14);

  // radio screen
  noStroke();
  fill(157, 183, 135);
  rect(305, 475, 125, 42, 4);

  noFill();
  stroke(49, 60, 43);
  strokeWeight(2);
  rect(305, 475, 125, 42, 4);

  // station name fitted inside screen
  noStroke();
  fill(38, 49, 33);
  textAlign(CENTER, CENTER);

  let stationLabel = stationNames[currentStation];
  let labelSize = 11;

  textSize(labelSize);

  while (textWidth(stationLabel) > 112 && labelSize > 6) {
    labelSize--;
    textSize(labelSize);
  }

  text(stationLabel, 367.5, 489);

  textSize(10);
  text(frequencies[currentStation], 367.5, 504);

  // speaker
  noFill();
  stroke(116, 108, 81);
  strokeWeight(2);

  ellipse(467, 505, 65, 65);
  ellipse(467, 505, 45, 45);
  ellipse(467, 505, 25, 25);

  // buttons
  noStroke();
  fill(124, 104, 77);

  for (let i = 0; i < 5; i++) {
    rect(310 + i * 22, 530, 14, 9, 3);
  }

  stroke(185, 150, 87);
  strokeWeight(2);
  line(315, 547, 385, 547);

  pop();
}

function drawBreakfast() {
  // bacon egg and cheese sandwich
  push();
  translate(520, 465);

  noStroke();

  fill(190, 151, 99);
  quad(0, 15, 65, 15, 60, 95, 5, 95);

  fill(221, 187, 133);
  quad(0, 15, 65, 15, 60, 32, 5, 32);

  fill(235, 222, 190);
  rect(5, 42, 55, 42, 6);

  fill(218, 170, 75);
  rect(12, 49, 42, 7, 3);

  fill(116, 83, 53);
  rect(12, 57, 42, 8, 3);

  fill(230, 190, 113);
  rect(12, 66, 42, 7, 3);

  fill(80, 57, 41);
  textAlign(CENTER, CENTER);
  textSize(6);
  text("BACON EGG", 32, 89);

  pop();

  // mccafé orange juice
  push();
  translate(600, 465);

  noStroke();

  fill(226, 179, 100, 190);
  rect(0, 15, 48, 85, 8);

  fill(255, 183, 65);
  rect(4, 25, 40, 70, 5);

  fill(255, 224, 165, 130);
  rect(7, 30, 5, 55, 3);

  fill(235, 226, 205);
  rect(-3, 10, 54, 10, 4);

  fill(191, 177, 148);
  rect(13, 5, 26, 7, 3);

  stroke(239, 232, 211);
  strokeWeight(4);
  line(27, 7, 31, -17);

  noStroke();
  fill(255, 245, 220);
  textAlign(CENTER, CENTER);
  textSize(7);
  text("McCAFÉ", 24, 58);

  textSize(6);
  text("ORANGE", 24, 68);
  text("JUICE", 24, 77);

  pop();
}

function drawRadioInterface() {
  noStroke();
  fill(229, 219, 190);

  textAlign(LEFT, TOP);
  textSize(10);
  text("BACKSEAT RADIO", 18, 15);

  textSize(8);
  text("STATION 0" + (currentStation + 1), 18, 32);

  text(
    radioOn ? "now playing" : "click to start listening",
    18,
    47
  );

  textSize(7);
  text("1-4 TO CHANGE STATION", 18, 65);
}

function drawFilmGrain() {
  noStroke();

  for (let i = 0; i < 45; i++) {
    fill(255, 255, 255, random(5, 18));
    rect(random(105, 795), random(0, 600), 1, 1);
  }

  stroke(20, 20, 20, 20);
  strokeWeight(1);

  for (let y = 0; y < 600; y += 4) {
    line(105, y, 795, y);
  }
}


function mousePressed() {
  let sceneX = (mouseX - (width - 900 * sceneScale) / 2) / sceneScale;
  let sceneY = (mouseY - (height - 600 * sceneScale) / 2) / sceneScale;

  if (
    sceneX >= 285 &&
    sceneX <= 505 &&
    sceneY >= 455 &&
    sceneY <= 555
  ) {
    toggleRadio();
  }
}

function keyPressed() {
  if (key === " ") {
    toggleRadio();
  }

  if (key >= "1" && key <= "4") {
    changeStation(Number(key) - 1);
  }

  if (keyCode === RIGHT_ARROW) {
    changeStation((currentStation + 1) % 4);
  }

  if (keyCode === LEFT_ARROW) {
    changeStation((currentStation + 3) % 4);
  }
}

function toggleRadio() {
  userStartAudio();

  radioOn = !radioOn;

  if (radioOn) {
    stations[currentStation].volume(1);
    stations[currentStation].loop();

    if (carAmbience && carAmbience.isLoaded()) {
      carAmbience.setVolume(0.25);
      carAmbience.loop();
    }
  } else {
    for (let station of stations) {
      station.pause();
    }

    if (carAmbience && carAmbience.isPlaying()) {
      carAmbience.pause();
    }
  }
}

function changeStation(nextStation) {
  if (nextStation < 0 || nextStation > 3) return;

  currentStation = nextStation;

  if (radioOn) {
    for (let station of stations) {
      station.pause();
      station.volume(0);
    }

    stations[currentStation].volume(1);
    stations[currentStation].loop();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

