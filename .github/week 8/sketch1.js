let handPose;
let video;
let hands = [];

let trail = [];
let sparkles = [];

let camX = 100;
let camY = 65;
let camW = 440;
let camH = 330;

async function setup() {
  createCanvas(640, 480);

  // Load the handPose model asynchronously
  handPose = await ml5.handPose({maxHands: 1});

  // Create the webcam video and hide it
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  // Start detecting hands from the webcam video
  handPose.detectStart(video, gotHands);
}

function draw() {
  // Disney Channel blue background
  background(10, 35, 150);

  // Blue glow background
  noStroke();

  for (let i = 0; i < 8; i++) {
    fill(30, 100, 255, 25);
    ellipse(width / 2, height / 2, width - i * 50, height - i * 35);
  }

  // Background stars
  for (let i = 0; i < 35; i++) {
    fill(255, 255, 255, 120);
    circle((i * 83) % width, (i * 47) % height, 2);
  }

  // Draw webcam window
  push();
  translate(camX + camW, camY);
  scale(-1, 1);
  image(video, 0, 0, camW, camH);
  pop();

  // Webcam border
  noFill();
  stroke(100, 200, 255);
  strokeWeight(3);
  rect(camX, camY, camW, camH, 12);

  // Draw tracked hand points
  for (let i = 0; i < hands.length; i++) {
    let hand = hands[i];

    // Index fingertip
    let keypoint = hand.keypoints[8];

    let x = camX + camW - (keypoint.x / 640) * camW;
    let y = camY + (keypoint.y / 480) * camH;

    // Add fingertip to magical trail
    trail.push({x: x, y: y, alpha: 255});

    if (trail.length > 100) {
      trail.shift();
    }

    // Create sparkles
    if (frameCount % 3 == 0) {
      sparkles.push({
        x: x + random(-10, 10),
        y: y + random(-10, 10),
        size: random(3, 8),
        alpha: 255
      });
    }
  }

  // Draw magical trail
  for (let i = trail.length - 1; i >= 0; i--) {
    let point = trail[i];

    noStroke();
    fill(120, 220, 255, point.alpha);
    circle(point.x, point.y, 5);

    point.alpha -= 1;

    if (point.alpha <= 0) {
      trail.splice(i, 1);
    }
  }

  // Draw sparkles
  for (let i = sparkles.length - 1; i >= 0; i--) {
    let s = sparkles[i];

    drawSparkle(s.x, s.y, s.size, s.alpha);

    s.alpha -= 2;

    if (s.alpha <= 0) {
      sparkles.splice(i, 1);
    }
  }

  // Disney Channel inspired title
  noStroke();
  fill(255);
  textAlign(CENTER);
  textSize(18);
  text("MAGIC IN THE AIR ✦", width / 2, 35);
}

// Draw magical four-point star
function drawSparkle(x, y, size, alpha) {
  push();
  translate(x, y);

  noStroke();
  fill(255, 255, 255, alpha);

  beginShape();
  vertex(0, -size);
  vertex(size * 0.3, -size * 0.3);
  vertex(size, 0);
  vertex(size * 0.3, size * 0.3);
  vertex(0, size);
  vertex(-size * 0.3, size * 0.3);
  vertex(-size, 0);
  vertex(-size * 0.3, -size * 0.3);
  endShape(CLOSE);

  pop();
}

// Callback function for when handPose outputs data
function gotHands(results) {
  // Save the output to the hands variable
  hands = results;
}