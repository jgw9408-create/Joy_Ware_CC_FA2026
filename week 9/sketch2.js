
 // backseat radio
 // a nostalgic morning drive through the eyes of a child.

 let tomJoyner, rickeySmiley, russParr, breakfastClub;
let carAmbience;

let driverImg;
let leftWindowImg;
let rightWindowImg;
let windshieldImg;

let stations = [];

let stationNames = [
  "TOM JOYNER MORNING SHOW",
  "RICKEY SMILEY MORNING SHOW",
  "RUSS PARR MORNING SHOW",
  "BREAKFAST CLUB"
];

let frequencies = ["98.7", "105.1", "102.3", "105.1"];

let currentStation = 0;

let started = false;
let isPaused = false;

let staticStartedAt = 0;
let staticDuration = 550;

let sceneScale = 1;

const SCENE_W = 1280;
const SCENE_H = 720;


// preload

function preload() {

  driverImg = loadImage("images/driver.jpg");
  leftWindowImg = loadImage("images/left_window.jpg");
  rightWindowImg = loadImage("images/right_window.jpg");
  windshieldImg = loadImage("images/windshield.jpg");

  carAmbience = loadSound("audio/car_ambience.wav");

}


// set up

function setup() {

  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);

  // hidden radio video clips
  // their audio plays while the video remains invisible

  let tomJoyner = createVideo("audio/tom_joyner.mp4");
  let rickeySmiley = createVideo("audio/rickey_smiley.mp4");
  let russParr = createVideo("audio/russ_parr.mp4");
  let breakfastClub = createVideo("audio/breakfast_club.mp4");

  stations = [
    tomJoyner,
    rickeySmiley,
    russParr,
    breakfastClub
  ];

  for (let i = 0; i < stations.length; i++) {

    stations[i].hide();
    stations[i].volume(0.85);

    stations[i].elt.onended = function() {

      if (started && !isPaused && currentStation === i) {
        changeStation((currentStation + 1) % stations.length);
      }

    };
  }

  textFont("Courier New");
  imageMode(CORNER);
}


// main drawing loop

function draw() {

  background(10);

  sceneScale = min(width / SCENE_W, height / SCENE_H);

  push();

  translate(
    (width - SCENE_W * sceneScale) / 2,
    (height - SCENE_H * sceneScale) / 2
  );

  scale(sceneScale);

  drawOutsideViews();
  drawCarInterior();
  drawRadio();
  drawScreenDetails();

  pop();
}


// image cropping

function drawWindowImage(img, x, y, w, h, pan = 0.5) {

  if (!img || !img.width) {

    noStroke();
    fill(76, 91, 99);
    rect(x, y, w, h);

    return;
  }

  let sourceRatio = img.width / img.height;
  let targetRatio = w / h;

  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (sourceRatio > targetRatio) {

    sw = img.height * targetRatio;
    sx = (img.width - sw) * pan;

  } else {

    sh = img.width / targetRatio;
    sy = (img.height - sh) / 2;

  }

  image(
    img,
    x, y, w, h,
    sx, sy, sw, sh
  );
}


// show the entire driver photograph

function drawDriverImage(img, x, y, w, h) {

  if (!img || !img.width) return;

  let scaleFactor = min(
    w / img.width,
    h / img.height
  );

  let displayW = img.width * scaleFactor;
  let displayH = img.height * scaleFactor;

  let displayX = x + (w - displayW) / 2;
  let displayY = y + (h - displayH) / 2;

  image(
    img,
    displayX,
    displayY,
    displayW,
    displayH
  );
}


// outside windows

function drawOutsideViews() {

  noStroke();
  fill(17, 24, 29);
  rect(0, 0, SCENE_W, SCENE_H);

  // left passenger side window

  drawWindowImage(
    leftWindowImg,
    25, 105,
    300, 260,
    0.5
  );

  // large front windshield

  drawWindowImage(
    windshieldImg,
    350, 35,
    580, 330,
    0.5
  );

  // right passenger side window

  drawWindowImage(
    rightWindowImg,
    955, 105,
    300, 260,
    0.5
  );

  // slight blue green glass tint

  noStroke();
  fill(20, 35, 43, 30);

  rect(25, 105, 300, 260, 12);
  rect(350, 35, 580, 330, 15);
  rect(955, 105, 300, 260, 12);

  // rounded black window frames

  noFill();
  stroke(19, 22, 24);
  strokeWeight(15);

  rect(25, 105, 300, 260, 12);
  rect(350, 35, 580, 330, 15);
  rect(955, 105, 300, 260, 12);

  // interior window trim

  stroke(105, 109, 110, 120);
  strokeWeight(2);

  rect(38, 118, 274, 234, 8);
  rect(363, 48, 554, 304, 10);
  rect(968, 118, 274, 234, 8);
}


// car interior

function drawCarInterior() {

  // roof and upper interior

  noStroke();
  fill(25, 27, 29);

  beginShape();
  vertex(0, 0);
  vertex(1280, 0);
  vertex(1280, 100);
  vertex(930, 35);
  vertex(350, 35);
  vertex(0, 115);
  endShape(CLOSE);


  // driver image

  drawDriverImage(
    driverImg,
    75, 100,
    230, 270
  );


  // dark overlay

  noStroke();
  fill(20, 22, 23, 55);
  rect(75, 340, 230, 30);


  // rearview mirror

  fill(15, 17, 18);
  rect(545, 20, 190, 22, 8);
  rect(600, 42, 80, 14, 5);

  fill(85, 100, 103, 100);
  rect(554, 24, 172, 12, 5);


  // dashboard base

  noStroke();
  fill(43, 45, 47);

  beginShape();
  vertex(0, 390);
  vertex(1280, 390);
  vertex(1280, 720);
  vertex(0, 720);
  endShape(CLOSE);


  // soft upper dashboard highlight

  fill(70, 73, 75, 100);

  beginShape();
  vertex(0, 390);
  vertex(1280, 390);
  vertex(1280, 410);
  vertex(0, 410);
  endShape(CLOSE);


  // dashboard seam

  stroke(105, 108, 110, 130);
  strokeWeight(3);
  line(0, 395, 1280, 395);


  // rounded center console

  noStroke();
  fill(30, 32, 34);
  rect(415, 405, 450, 250, 35);


  // silver gray console trim

  noFill();
  stroke(105, 108, 110);
  strokeWeight(3);
  rect(425, 415, 430, 230, 30);


  // left and right dashboard sections

  noStroke();
  fill(28, 30, 32);

  beginShape();
  vertex(0, 510);
  vertex(270, 465);
  vertex(365, 720);
  vertex(0, 720);
  endShape(CLOSE);

  beginShape();
  vertex(1280, 510);
  vertex(1010, 465);
  vertex(915, 720);
  vertex(1280, 720);
  endShape(CLOSE);


  // driver steering wheel

  noFill();
  stroke(12, 14, 15);
  strokeWeight(23);
  ellipse(190, 470, 180, 180);

  stroke(85, 88, 89);
  strokeWeight(4);
  ellipse(190, 470, 145, 145);

  noStroke();
  fill(25, 27, 28);
  ellipse(190, 470, 65, 65);


  // subtle steering wheel center

  fill(65, 68, 69);
  ellipse(190, 470, 12, 12);


  // dashboard side details

  stroke(105, 108, 110, 100);
  strokeWeight(2);

  line(45, 565, 225, 530);
  line(1235, 565, 1055, 530);
}


// radio

function drawRadio() {

  // radio body

  noStroke();
  fill(8, 10, 11);
  rect(465, 445, 350, 185, 18);


  // outer radio trim

  noFill();
  stroke(105, 108, 108);
  strokeWeight(3);
  rect(470, 450, 340, 175, 15);


  // radio screen

  noStroke();
  fill(12, 25, 24);
  rect(490, 465, 300, 92, 8);


  // screen border

  noFill();
  stroke(48, 85, 73);
  strokeWeight(2);
  rect(490, 465, 300, 92, 8);


  // station name

  noStroke();
  fill(140, 255, 190);

  textAlign(CENTER, CENTER);
  textSize(13);
  textStyle(BOLD);

  text(
    stationNames[currentStation],
    500,
    476,
    280,
    25
  );


  // frequency

  fill(185, 255, 205);
  textSize(24);

  text(
    frequencies[currentStation] + " FM",
    640,
    522
  );


  drawEqualizer();


  // radio controls

  drawRadioButton(530, 585, "−");
  drawRadioButton(640, 585, "◉");
  drawRadioButton(750, 585, "+");


  fill(150);
  textSize(9);
  textStyle(NORMAL);

  text("TUNE", 530, 611);
  text("POWER", 640, 611);
  text("TUNE", 750, 611);
}


// radio buttons

function drawRadioButton(x, y, symbol) {

  noStroke();
  fill(45, 48, 49);
  ellipse(x, y, 43, 43);

  noFill();
  stroke(120, 123, 123);
  strokeWeight(2);
  ellipse(x, y, 43, 43);

  noStroke();
  fill(205);
  textAlign(CENTER, CENTER);
  textSize(19);

  text(symbol, x, y - 1);
}


// equalizer animation

function drawEqualizer() {

  let barCount = 24;
  let barWidth = 5;
  let spacing = 7;

  let startX = 640 - ((barCount * spacing) / 2);

  noStroke();

  for (let i = 0; i < barCount; i++) {

    let wave = sin(frameCount * 0.12 + i * 0.7);
    let wave2 = sin(frameCount * 0.08 + i * 0.35);

    let barHeight = started && !isPaused
      ? 5 + abs(wave * wave2) * 22
      : 4;

    fill(110, 255, 165, 210);

    rect(
      startX + i * spacing,
      547 - barHeight,
      barWidth,
      barHeight,
      2
    );
  }
}


// screen details

function drawScreenDetails() {

  // radio static transition

  if (millis() - staticStartedAt < staticDuration) {

    let alpha = map(
      millis() - staticStartedAt,
      0,
      staticDuration,
      90,
      0
    );

    noStroke();
    fill(210, 230, 225, alpha);
    rect(490, 465, 300, 92, 8);

    stroke(230, 245, 240, alpha);
    strokeWeight(2);

    for (let i = 0; i < 12; i++) {

      let y = random(470, 552);
      line(495, y, 785, y);

    }
  }


  // playback status

  noStroke();
  fill(180);
  textAlign(CENTER);
  textSize(10);

  if (!started) {

    text("CLICK TO START THE RIDE", 640, 680);

  } else if (isPaused) {

    text("RADIO PAUSED  •  PRESS SPACE TO PLAY", 640, 680);

  } else {

    text("ON AIR  •  PRESS 1–4 TO CHANGE STATIONS", 640, 680);

  }


  // project title

  fill(210, 215, 212, 180);
  textAlign(LEFT);
  textSize(10);
  text("BACKSEAT RADIO", 35, 685);

  fill(140, 145, 143, 160);
  textAlign(RIGHT);
  text("A MEMORY IN MOTION", 1245, 685);
}


// start ride

function startRide() {

  if (started) return;

  userStartAudio();

  started = true;
  isPaused = false;


  // start car ambience

  if (carAmbience && carAmbience.isLoaded()) {

    carAmbience.setVolume(0.35);
    carAmbience.loop();

  }


  playCurrentStation();
}


function playCurrentStation() {

  if (!stations.length) return;

  let station = stations[currentStation];

  if (!station) {

    console.error("Selected radio station does not exist.");
    return;

  }

  station.volume(0.85);

  let playResult = station.play();

  if (playResult && typeof playResult.catch === "function") {

    playResult.catch(error => {
      console.error("Radio playback could not start:", error);
    });

  }
}


function stopCurrentStation() {

  if (!stations.length) return;

  let station = stations[currentStation];

  if (station) {

    station.pause();
    station.time(0);

  }
}


function changeStation(newStation) {

  if (!stations.length) return;

  let nextStation =
    (newStation + stations.length) % stations.length;

  if (nextStation === currentStation) return;


  stopCurrentStation();

  currentStation = nextStation;


  // play radio static during station changes

  if (radioStatic && radioStatic.isLoaded()) {

    radioStatic.setVolume(0.5);
    radioStatic.play();

  }


  staticStartedAt = millis();


  if (started && !isPaused) {

    playCurrentStation();

  }
}


function togglePlayback() {

  if (!started) {

    startRide();
    return;

  }


  if (!isPaused) {

    isPaused = true;

    if (stations[currentStation]) {
      stations[currentStation].pause();
    }

    if (carAmbience && carAmbience.isPlaying()) {
      carAmbience.pause();
    }

  } else {

    isPaused = false;

    userStartAudio();

    playCurrentStation();

    if (carAmbience && carAmbience.isLoaded()) {
      carAmbience.loop();
    }

  }
}


// mouse controls

function mousePressed() {

  if (!started) {

    startRide();

  } else {

    togglePlayback();

  }

  return false;
}


// keyboard controls

function keyPressed() {

  if (key === " ") {

    togglePlayback();
    return false;

  }


  if (key === "1") {

    if (!started) startRide();
    changeStation(0);

  }


  if (key === "2") {

    if (!started) startRide();
    changeStation(1);

  }


  if (key === "3") {

    if (!started) startRide();
    changeStation(2);

  }


  if (key === "4") {

    if (!started) startRide();
    changeStation(3);

  }


  if (keyCode === RIGHT_ARROW) {

    if (!started) startRide();
    changeStation(currentStation + 1);

  }


  if (keyCode === LEFT_ARROW) {

    if (!started) startRide();
    changeStation(currentStation - 1);

  }

}


// responsive canvas

function windowResized() {

  resizeCanvas(windowWidth, windowHeight);

}

 