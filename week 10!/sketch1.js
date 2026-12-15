
let qr;
let qrReady = false;
let qrBuffer;

let qrSize = 320;
let flickerAmount = 0;
let signalFlash = false;

let websiteURL = "https://www.figma.com/design/OM3WT9whXWObfRwfmfpUeI/Nostalgia-Time-Capsule?t=HHM4ELUHAlwlkpne-1";

function setup() {
  createCanvas(800, 600);
  pixelDensity(1);
  noSmooth();

  // Create the QR code using the same structure as the professor's example
  qr = qrcode(0, "M");
  qr.addData(websiteURL);
  qr.make();

  // Draw the QR code into its own graphics buffer
  qrBuffer = createGraphics(qrSize, qrSize);
  qrBuffer.pixelDensity(1);
  qrBuffer.noSmooth();

  drawQR(qrBuffer);
  qrReady = true;
}

function draw() {
  background(5, 5, 8);

  // Random CRT brightness flickering
  flickerAmount = random(0.82, 1.05);

  // Occasionally interrupt the signal
  signalFlash = frameCount % 210 < 5;

  if (signalFlash) {
    background(0);
  } else {
    drawLostSignal();
  }

  // Draw horizontal scanlines
  drawScanlines();

  // Draw random analog interference
  drawStatic();

  // Draw the QR code on top of the interference
  // This keeps it readable when people scan it
  if (qrReady) {
    push();
    let qrX = (width - qrSize) / 2;
    let qrY = 115;

    image(qrBuffer, qrX, qrY);

    // White frame around the QR code
    noFill();
    stroke(255, 255, 255, 150);
    strokeWeight(2);
    rect(qrX - 5, qrY - 5, qrSize + 10, qrSize + 10);
    pop();
  }

  // Television text
  drawTVText();

  // Subtle screen brightness flicker
  if (random() > 0.97) {
    fill(0, 0, 0, 35);
    rect(0, 0, width, height);
  }
}


// CREATE THE QR CODE
function drawQR(buffer) {
  let count = qr.getModuleCount();

  buffer.background(255);

  // Leave a quiet white border around the QR code
  let border = 4;
  let totalModules = count + border * 2;
  let cellSize = qrSize / totalModules;

  buffer.noStroke();
  buffer.fill(255);
  buffer.rect(0, 0, qrSize, qrSize);

  buffer.fill(0);

  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {

      if (qr.isDark(row, col)) {
        buffer.rect(
          (col + border) * cellSize,
          (row + border) * cellSize,
          Math.ceil(cellSize),
          Math.ceil(cellSize)
        );
      }
    }
  }
}


// LOST COLOR SIGNAL
function drawLostSignal() {

  background(8, 8, 12);

  // Occasionally flash vintage television color bars
  if (frameCount % 240 < 12) {

    let colors = [
      [230, 230, 230],
      [255, 220, 0],
      [0, 220, 220],
      [0, 180, 80],
      [220, 0, 220],
      [200, 0, 0],
      [0, 0, 160]
    ];

    let barWidth = width / colors.length;

    for (let i = 0; i < colors.length; i++) {
      fill(colors[i][0], colors[i][1], colors[i][2]);
      noStroke();
      rect(i * barWidth, 0, barWidth, height);
    }

    // Darken the color bars to create an old-TV appearance
    fill(0, 0, 0, 120);
    rect(0, 0, width, height);
  }

  // Flickering dark horizontal interference bands
  for (let i = 0; i < 5; i++) {
    let y = random(height);

    noStroke();
    fill(0, 0, 0, random(30, 110));
    rect(0, y, width, random(2, 12));
  }

  // Occasional white signal distortion
  if (random() > 0.92) {
    fill(255, 255, 255, 35);
    rect(0, random(height), width, random(1, 5));
  }
}


// CRT SCANLINES
function drawScanlines() {
  noStroke();

  for (let y = 0; y < height; y += 4) {
    fill(0, 0, 0, 65);
    rect(0, y, width, 1);
  }
}


// ANALOG STATIC
function drawStatic() {

  // Random television noise
  for (let i = 0; i < 180; i++) {
    let x = random(width);
    let y = random(height);

    stroke(255, random(20, 130));
    strokeWeight(random(1, 2));
    point(x, y);
  }

  // Moving horizontal interference line
  let interferenceY = (frameCount * 3) % height;

  stroke(255, 255, 255, 35);
  strokeWeight(2);
  line(0, interferenceY, width, interferenceY);
}


// TELEVISION TEXT
function drawTVText() {

  push();
  textAlign(CENTER, CENTER);

  // Header
  fill(255, 255, 255, 220);
  noStroke();
  textSize(18);
  textFont("monospace");
  text("NOW TRANSMITTING", width / 2, 65);

  // Signal status
  textSize(12);
  fill(180, 180, 180, 180);

  if (frameCount % 240 < 12 || signalFlash) {
    text("SIGNAL LOST", width / 2, 510);
  } else {
    text("SEARCHING FOR SIGNAL . . .", width / 2, 510);
  }

  // Small vintage television timestamp-style detail
  textSize(10);
  fill(160, 160, 160, 150);
  text("CHANNEL 03  |  ANALOG BROADCAST", width / 2, 550);

  pop();
}
