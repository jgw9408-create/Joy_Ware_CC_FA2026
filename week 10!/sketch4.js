let pMapper;

let quadMap, quadMap2, quadMap3;
let quadMap4, quadMap5, quadMap6, quadMap7;

// Scene buffers
let crtBuffer;
let memoryBuffer;
let radioBuffer;
let boothBuffer;

// Girlzz World booth
let boothFrame;
let boothVisible = true;
let boothReady = false;

// QR code
let qrCode;

const websiteURL =
  "https://www.figma.com/design/OM3WT9whXWObfRwfmfpUeI/Nostalgia-Time-Capsule?t=HHM4ELUHAlwlkpne-1";

// Memory videos
let memoryVideos = [];
let memoryIndex = 0;
let memoryStarted = 0;
let memoryGlitch = false;
let memoryPlaying = false;

const memoryFiles = [
  "video1.mp4",
  "video2.mp4",
  "video3.mp4"
];

const memoryDuration = 10000;
const glitchDuration = 1800;

// Radio videos
let radioVideos = [];
let radioIndex = 0;
let radioStarted = 0;

const radioFiles = [
  "tom_joyner.mp4",
  "rickey_smiley.mp4",
  "russ_parr.mp4",
  "breakfast_club.mp4"
];

const radioNames = [
  "TOM JOYNER MORNING SHOW",
  "RICKEY SMILEY MORNING SHOW",
  "RUSS PARR MORNING SHOW",
  "THE BREAKFAST CLUB"
];

const radioDuration = 14000;

// Radio scenery images
let leftWindowImg;
let rightWindowImg;
let windshieldImg;

// Animation
let sceneryOffset = 0;
let radioPulse = 0;


// -------------------------------------
// IMAGE LOADING
// -------------------------------------

async function safeImage(filename) {
  try {
    return await loadImage(filename);
  } catch (error) {
    console.error("Could not load image:", filename);
    return null;
  }
}


// -------------------------------------
// GIRLZZ WORLD WINDOW
// -------------------------------------

function createBoothWindow() {

  boothFrame = document.createElement("iframe");

  boothFrame.src = "girlzz-world.html";

  boothFrame.title = "Girlzz World Photo Booth";

  boothFrame.allow = "camera; microphone";

  boothFrame.style.position = "fixed";
  boothFrame.style.top = "15px";
  boothFrame.style.right = "15px";

  boothFrame.style.width = "850px";
  boothFrame.style.height = "720px";

  boothFrame.style.maxWidth = "95vw";
  boothFrame.style.maxHeight = "90vh";

  boothFrame.style.border = "2px solid #6b1a45";
  boothFrame.style.background = "#f8d7e6";

  boothFrame.style.zIndex = "1000";
  boothFrame.style.boxShadow = "8px 8px 0 rgba(107,26,69,0.25)";

  boothFrame.style.display = "block";

  document.body.appendChild(boothFrame);

  boothFrame.addEventListener("load", function() {
    boothReady = true;
    console.log("Girlzz World booth connected.");
  });

}


// -------------------------------------
// SETUP
// -------------------------------------

async function setup() {

  createCanvas(windowWidth, windowHeight, WEBGL);

  pixelDensity(1);
  angleMode(DEGREES);

  // Initialize projection mapper
  pMapper = createProjectionMapper(this);

  // Seven projection surfaces
  quadMap = pMapper.createQuadMap(600, 600, 20, 20);
  quadMap2 = pMapper.createQuadMap(600, 400, 20, 20);
  quadMap3 = pMapper.createQuadMap(600, 400, 20, 20);
  quadMap4 = pMapper.createQuadMap(600, 400, 20, 20);
  quadMap5 = pMapper.createQuadMap(600, 400, 20, 20);
  quadMap6 = pMapper.createQuadMap(450, 338, 20, 20);

  // New seventh surface for Girlzz World
  quadMap7 = pMapper.createQuadMap(600, 400, 20, 20);

  // Create graphics buffers
  crtBuffer = createGraphics(600, 600);
  memoryBuffer = createGraphics(600, 400);
  radioBuffer = createGraphics(600, 400);
  boothBuffer = createGraphics(600, 400);

  crtBuffer.pixelDensity(1);
  memoryBuffer.pixelDensity(1);
  radioBuffer.pixelDensity(1);
  boothBuffer.pixelDensity(1);

  // Load scenery images
  [
    leftWindowImg,
    rightWindowImg,
    windshieldImg
  ] = await Promise.all([
    safeImage("left_window.jpg"),
    safeImage("right_window.jpg"),
    safeImage("windshield.jpg")
  ]);

  // Generate QR code
  if (typeof qrcode !== "undefined") {

    qrCode = qrcode(0, "M");
    qrCode.addData(websiteURL);
    qrCode.make();

  } else {

    console.error("QR code library did not load.");

  }

  // Create memory videos
  for (let filename of memoryFiles) {

    let video = createVideo(filename);

    video.hide();
    video.elt.muted = true;
    video.elt.loop = true;
    video.volume(0);

    memoryVideos.push(video);

  }

  // Create radio videos
  for (let filename of radioFiles) {

    let video = createVideo(filename);

    video.hide();
    video.elt.muted = true;
    video.elt.loop = true;
    video.volume(0);

    radioVideos.push(video);

  }

  // Create the separate Girlzz World window
  createBoothWindow();

  console.log("Nostalgia Time Capsule loaded.");

}


// -------------------------------------
// MAIN DRAW
// -------------------------------------

function draw() {

  background(0);

  drawCRTScene(crtBuffer);
  drawMemoryScene(memoryBuffer);
  drawRadioCarScene(radioBuffer);

  // Capture the photo booth canvas
  drawBoothScene(boothBuffer);

  // Surface 1: CRT QR code
  quadMap.displayTexture(crtBuffer);

  // Surfaces 2, 3 and 4: memory video scene
  quadMap2.displayTexture(memoryBuffer);
  quadMap3.displayTexture(memoryBuffer);
  quadMap4.displayTexture(memoryBuffer);

  // Surfaces 5 and 6: radio/car scene
  quadMap5.displayTexture(radioBuffer);
  quadMap6.displayTexture(radioBuffer);

  // Surface 7: Girlzz World photo booth
  quadMap7.displayTexture(boothBuffer);

}


// =====================================
// SCENE 1: CRT / QR CODE
// =====================================

function drawCRTScene(pg) {

  pg.background(5, 8, 12);

  // Television frame
  pg.noStroke();
  pg.fill(30, 29, 27);
  pg.rect(25, 25, 550, 550, 30);

  // Screen
  pg.fill(4, 12, 14);
  pg.rect(50, 50, 500, 500, 18);

  pg.fill(30, 75, 75, 35);
  pg.rect(50, 50, 500, 500);

  // Draw QR code directly from its modules
  if (qrCode) {

    let count = qrCode.getModuleCount();
    let qrSize = 330;
    let quiet = 4;

    let cell = qrSize / (count + quiet * 2);

    let x0 = (pg.width - qrSize) / 2;
    let y0 = (pg.height - qrSize) / 2;

    pg.noStroke();
    pg.fill(255);
    pg.rect(x0, y0, qrSize, qrSize);

    pg.fill(0);

    for (let row = 0; row < count; row++) {

      for (let col = 0; col < count; col++) {

        if (qrCode.isDark(row, col)) {

          pg.rect(
            x0 + (col + quiet) * cell,
            y0 + (row + quiet) * cell,
            ceil(cell),
            ceil(cell)
          );

        }

      }

    }

  }

  // CRT scanlines
  pg.stroke(0, 0, 0, 100);
  pg.strokeWeight(1);

  for (let y = 55; y < 545; y += 5) {
    pg.line(50, y, 550, y);
  }

  // Screen flicker
  pg.noStroke();
  pg.fill(255, 255, 255, random(2, 12));
  pg.rect(50, 50, 500, 500);

  // Screen text
  pg.fill(220, 235, 220);
  pg.textAlign(CENTER, CENTER);
  pg.textFont("monospace");

  pg.textSize(19);
  pg.text("NOSTALGIA TIME CAPSULE", 300, 82);

  pg.textSize(13);
  pg.text("SCAN TO ENTER", 300, 525);

  pg.textSize(10);
  pg.text("SIGNAL 01", 300, 550);

}


// =====================================
// SCENE 2: MEMORY VIDEO SEQUENCE
// =====================================

function drawMemoryScene(pg) {

  pg.background(0);

  let currentVideo = memoryVideos[memoryIndex];

  // Wait for the first click before starting the sequence
  if (!memoryPlaying) {

    pg.fill(220);
    pg.textAlign(CENTER, CENTER);
    pg.textFont("monospace");
    pg.textSize(17);
    pg.text("MEMORY LOADING", 300, 200);

    pg.textSize(11);
    pg.text("CLICK TO BEGIN", 300, 230);

    return;

  }

  let elapsed = millis() - memoryStarted;

  // Begin glitch after video duration
  if (!memoryGlitch && elapsed >= memoryDuration) {

    memoryGlitch = true;

    if (currentVideo) {
      currentVideo.pause();
    }

  }

  // Display current memory video
  if (!memoryGlitch) {

    if (
      currentVideo &&
      currentVideo.elt.readyState >= 2
    ) {

      pg.image(
        currentVideo,
        0,
        0,
        pg.width,
        pg.height
      );

    } else {

      pg.fill(220);
      pg.textAlign(CENTER, CENTER);
      pg.textSize(18);
      pg.text("LOADING MEMORY...", 300, 200);

    }

  }

  // Glitch transition
  else {

    drawMemoryGlitch(pg);

    if (elapsed >= memoryDuration + glitchDuration) {

      memoryIndex =
        (memoryIndex + 1) % memoryVideos.length;

      memoryStarted = millis();
      memoryGlitch = false;

      playMemoryVideo();

    }

  }

}


// -------------------------------------
// MEMORY GLITCH
// -------------------------------------

function drawMemoryGlitch(pg) {

  pg.background(random(180, 255));

  for (let i = 0; i < 30; i++) {

    let y = random(pg.height);
    let h = random(2, 18);

    pg.noStroke();
    pg.fill(random(255));

    pg.rect(
      random(-30, 30),
      y,
      pg.width,
      h
    );

  }

  for (let i = 0; i < 45; i++) {

    pg.fill(
      random(255),
      random(255),
      random(255),
      180
    );

    pg.rect(
      random(pg.width),
      random(pg.height),
      random(10, 100),
      random(2, 15)
    );

  }

  pg.fill(0);
  pg.textAlign(CENTER, CENTER);
  pg.textSize(24);
  pg.text("SIGNAL LOST", 300, 200);

}


// -------------------------------------
// PLAY MEMORY VIDEO
// -------------------------------------

function playMemoryVideo() {

  let video = memoryVideos[memoryIndex];

  if (video) {

    video.elt.currentTime = 0;

    video.elt.play().catch(error => {
      console.log("Memory video waiting for playback.");
    });

  }

}


// =====================================
// SCENE 3: RADIO / CAR
// =====================================

function drawRadioCarScene(pg) {

  pg.background(35, 37, 36);

  sceneryOffset += 0.35;

  // Windows
  drawCarWindows(pg);

  // Car roof
  pg.noStroke();
  pg.fill(25, 22, 21);
  pg.rect(0, 0, 600, 45);

  // Dashboard
  pg.fill(49, 38, 33);

  pg.beginShape();
  pg.vertex(0, 255);
  pg.vertex(600, 255);
  pg.vertex(600, 400);
  pg.vertex(0, 400);
  pg.endShape(CLOSE);

  // Warm dashboard lighting
  pg.fill(151, 106, 72, 35);
  pg.rect(0, 255, 600, 25);

  // Radio casing
  pg.fill(22, 21, 20);
  pg.rect(190, 275, 260, 100, 12);

  pg.noFill();
  pg.stroke(95, 75, 58);
  pg.strokeWeight(2);
  pg.rect(192, 277, 256, 96, 12);

  // Radio display
  pg.noStroke();
  pg.fill(188, 165, 119);
  pg.rect(210, 290, 165, 42, 4);

  // Current station
  pg.fill(40, 35, 28);
  pg.textAlign(CENTER, CENTER);
  pg.textFont("monospace");
  pg.textSize(9);

  pg.text(
    radioNames[radioIndex],
    292,
    311
  );

  // Radio buttons
  for (let i = 0; i < 4; i++) {

    if (i === radioIndex) {
      pg.fill(183, 150, 101);
    } else {
      pg.fill(91, 77, 64);
    }

    pg.rect(
      210 + i * 38,
      345,
      28,
      10,
      3
    );

  }

  // Radio speaker
  pg.fill(16, 15, 14);
  pg.ellipse(410, 325, 65, 65);

  pg.noFill();
  pg.stroke(130, 105, 80);
  pg.strokeWeight(2);

  pg.ellipse(410, 325, 48, 48);
  pg.ellipse(410, 325, 30, 30);
  pg.ellipse(410, 325, 12, 12);

  // Speaker pulse
  radioPulse += 0.04;

  pg.stroke(190, 153, 105, 75);

  let pulse = 70 + sin(radioPulse) * 5;

  pg.ellipse(410, 325, pulse, pulse);

  // Breakfast cup
  pg.noStroke();
  pg.fill(238, 139, 39);
  pg.rect(65, 285, 35, 85, 5);

  pg.fill(210, 205, 190);
  pg.rect(60, 278, 45, 10, 4);

  pg.fill(255, 180, 75, 90);
  pg.rect(70, 295, 7, 65);

  // Breakfast sandwich
  pg.fill(166, 108, 57);
  pg.ellipse(130, 350, 100, 35);

  pg.fill(250, 218, 147);
  pg.ellipse(130, 340, 90, 25);

  pg.fill(204, 146, 80);
  pg.ellipse(130, 330, 100, 35);

  // Backpack
  pg.fill(79, 54, 42);
  pg.rect(500, 300, 75, 90, 12);

  pg.fill(108, 77, 58);
  pg.rect(510, 330, 55, 40, 8);

  // Film grain
  pg.noStroke();

  for (let i = 0; i < 90; i++) {

    pg.fill(230, 210, 180, random(8, 20));

    pg.rect(
      random(pg.width),
      random(pg.height),
      1,
      1
    );

  }

  // Automatically change radio station
  if (
    memoryPlaying &&
    millis() - radioStarted >= radioDuration
  ) {

    changeRadioStation();

  }

}


// -------------------------------------
// CAR WINDOWS
// -------------------------------------

function drawCarWindows(pg) {

  drawPhotoWindow(
    pg,
    rightWindowImg,
    55, 45, 490, 190,
    sceneryOffset * 0.3
  );

  drawPhotoWindow(
    pg,
    leftWindowImg,
    0, 65, 55, 185,
    sceneryOffset * 0.8
  );

  drawPhotoWindow(
    pg,
    windshieldImg,
    545, 65, 55, 185,
    sceneryOffset * 0.5
  );

}


function drawPhotoWindow(pg, img, x, y, w, h, drift) {

  pg.push();

  pg.drawingContext.save();

  pg.drawingContext.beginPath();
  pg.drawingContext.rect(x, y, w, h);
  pg.drawingContext.clip();

  if (img && img.width > 0) {

    let scaleFactor = max(
      w / img.width,
      h / img.height
    );

    let imgW = img.width * scaleFactor;
    let imgH = img.height * scaleFactor;

    let imgX = x + (w - imgW) / 2;
    let imgY = y + (h - imgH) / 2;

    let movement = sin(drift * 0.01) * 8;

    pg.image(
      img,
      imgX + movement,
      imgY,
      imgW,
      imgH
    );

    pg.noStroke();
    pg.fill(48, 65, 58, 35);
    pg.rect(x, y, w, h);

  } else {

    pg.noStroke();
    pg.fill(75, 85, 82);
    pg.rect(x, y, w, h);

  }

  pg.drawingContext.restore();

  // Window frame
  pg.noFill();
  pg.stroke(27, 23, 22);
  pg.strokeWeight(8);
  pg.rect(x, y, w, h);

  pg.pop();

}


// =====================================
// SCENE 4: GIRLZZ WORLD
// =====================================

function drawBoothScene(pg) {

  pg.background(248, 215, 230);

  // Keep the booth projection alive even if its window is hidden
  if (!boothReady || !boothFrame) {

    pg.fill(107, 26, 69);
    pg.textAlign(CENTER, CENTER);
    pg.textFont("monospace");
    pg.textSize(20);
    pg.text("GIRLZZ WORLD", 300, 175);

    pg.textSize(12);
    pg.text("WAITING FOR PHOTO BOOTH...", 300, 215);

    return;

  }

  try {

    let boothDocument = boothFrame.contentDocument;

    if (!boothDocument) return;

    let boothCanvas = boothDocument.querySelector(
      "#canvas-holder canvas"
    );

    if (!boothCanvas) return;

    let sourceW = boothCanvas.width;
    let sourceH = boothCanvas.height;

    if (sourceW === 0 || sourceH === 0) return;

    // Fit the complete booth canvas into the projection buffer
    let scaleFactor = min(
      pg.width / sourceW,
      pg.height / sourceH
    );

    let displayW = sourceW * scaleFactor;
    let displayH = sourceH * scaleFactor;

    let x = (pg.width - displayW) / 2;
    let y = (pg.height - displayH) / 2;

    pg.drawingContext.drawImage(
      boothCanvas,
      x,
      y,
      displayW,
      displayH
    );

  } catch (error) {

    // This can happen briefly while the iframe is loading
    console.log("Waiting for Girlzz World canvas.");

  }

}


// =====================================
// RADIO VIDEO CONTROLS
// =====================================

function changeRadioStation() {

  radioIndex =
    (radioIndex + 1) % radioVideos.length;

  radioStarted = millis();

  playRadioVideo();

}


function playRadioVideo() {

  let video = radioVideos[radioIndex];

  if (video) {

    video.elt.currentTime = 0;

    video.elt.play().catch(error => {
      console.log("Radio video waiting for playback.");
    });

  }

}


// =====================================
// START VIDEOS
// =====================================

function mousePressed() {

  if (memoryPlaying) return;

  memoryPlaying = true;

  memoryStarted = millis();
  radioStarted = millis();

  playMemoryVideo();
  playRadioVideo();

}


// =====================================
// KEYBOARD CONTROLS
// =====================================

function keyPressed() {

  // Projection calibration
  if (key === "c" || key === "C") {
    pMapper.toggleCalibration();
  }

  // Save projection layout
  if (key === "s" || key === "S") {
    pMapper.save("map.json");
  }

  // Load projection layout
  if (key === "l" || key === "L") {
    pMapper.load("maps/map.json");
  }

  // Fullscreen
  if (key === "f" || key === "F") {
    fullscreen(!fullscreen());
  }

  // Toggle Girlzz World window
  if (key === "b" || key === "B") {

    boothVisible = !boothVisible;

    if (boothFrame) {
      boothFrame.style.display =
        boothVisible ? "block" : "none";
    }

  }

  // Manually switch radio station
  if (key >= "1" && key <= "4") {

    radioIndex = int(key) - 1;
    radioStarted = millis();

    if (memoryPlaying) {
      playRadioVideo();
    }

  }

}


// =====================================
// RESIZE
// =====================================

function windowResized() {

  resizeCanvas(windowWidth, windowHeight);

}