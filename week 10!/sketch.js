
let videos = [
  'video1.mp4',
  'video2.mp4',
  'video3.mp4'
];

let driveVideo;

let currentVideo = 0;
let videoReady = false;
let changingVideo = false;

let sceneStart = 0;
let sceneDuration = 10000;
let glitchDuration = 2000;

let isGlitching = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);

  driveVideo = createVideo(
    [videos[currentVideo]],
    videoLoaded
  );

  driveVideo.hide();
  driveVideo.volume(0);
}

function videoLoaded() {
  videoReady = true;
  driveVideo.loop();
  driveVideo.volume(0);

  sceneStart = millis();
}

function draw() {
  background(0);

  let elapsed = millis() - sceneStart;

  // Check if it is time to glitch
  if (elapsed >= sceneDuration && !changingVideo) {
    changingVideo = true;
    isGlitching = true;

    driveVideo.pause();
  }

  // Show the current video
  if (videoReady && !isGlitching) {
    image(driveVideo, 0, 0, width, height);
  }

  // Show television static
  if (isGlitching) {
    drawGlitch();

    // Change to the next video after the glitch
    if (elapsed >= sceneDuration + glitchDuration) {
      nextVideo();
    }
  }

  drawScanlines();
}

// SWITCH TO NEXT VIDEO

function nextVideo() {
  currentVideo++;

  // Start over after the third video
  if (currentVideo >= videos.length) {
    currentVideo = 0;
  }

  changingVideo = false;
  isGlitching = false;

  driveVideo.elt.onloadeddata = function() {
    driveVideo.elt.onloadeddata = null;

    driveVideo.loop();
    driveVideo.volume(0);

    sceneStart = millis();
    videoReady = true;
  };

  videoReady = false;

  driveVideo.stop();
  driveVideo.elt.src = videos[currentVideo];
  driveVideo.elt.load();
}

// TELEVISION STATIC

function drawGlitch() {
  background(8, 10, 15);

  // Random static particles
  for (let i = 0; i < 1800; i++) {
    let x = random(width);
    let y = random(height);
    let brightness = random(80, 255);

    noStroke();
    fill(
      brightness,
      brightness,
      brightness,
      random(50, 180)
    );

    rect(x, y, random(1, 5), random(1, 4));
  }

  // Horizontal interference lines
  for (let i = 0; i < 12; i++) {
    let y = random(height);

    fill(255, 255, 255, random(30, 130));
    rect(0, y, width, random(2, 12));
  }

  // Dark signal bars
  for (let i = 0; i < 5; i++) {
    fill(0, 0, 0, 150);
    rect(0, random(height), width, random(5, 25));
  }

  // Color distortion
  fill(255, 20, 40, 25);
  rect(random(-8, 8), 0, width, height);

  fill(20, 80, 255, 25);
  rect(random(-8, 8), 0, width, height);
}

// SCANLINES

function drawScanlines() {
  noStroke();

  for (let y = 0; y < height; y += 4) {
    fill(0, 0, 0, 22);
    rect(0, y, width, 1);
  }
}

