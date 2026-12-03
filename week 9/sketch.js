
let tomJoyner, rickeySmiley, russParr, breakfastClub
let radioStatic, carAmbience

let stations = []

let stationNames = [
  "Tom Joyner Morning Show",
  "Rickey Smiley Morning Show",
  "Russ Parr Morning Show",
  "The Breakfast Club"
]

let currentStation = 0
let radioOn = false

let leftView, rightView, windshieldView

let sceneryOffset = 0
let radioPulse = 0

// Preload assets like audio and images
function preload() {

  radioStatic = loadSound('audio/radio_static.wav')
  carAmbience = loadSound('audio/car_ambience.wav')

  leftView = loadImage('images/left_window.jpg')
  rightView = loadImage('images/right_window.jpg')
  windshieldView = loadImage('images/windshield.jpg')

}

// set up 

function setup() {

  createCanvas(windowWidth, windowHeight)

  tomJoyner = createVideo('audio/tom_joyner.mp4')
  rickeySmiley = createVideo('audio/rickey_smiley.mp4')
  russParr = createVideo('audio/russ_parr.mp4')
  breakfastClub = createVideo('audio/breakfast_club.mp4')

  stations = [
    tomJoyner,
    rickeySmiley,
    russParr,
    breakfastClub
  ]

  for (let station of stations) {

    station.hide()
    station.elt.loop = true
    station.volume(0.8)

  }

}

// The main draw loop

function draw() {

  background(20, 18, 17)

  let s = min(width / 900, height / 600)

  push()

  translate(
    (width - 900 * s) / 2,
    (height - 600 * s) / 2
  )

  scale(s)

  sceneryOffset += 0.35

  drawWindows()
  drawCarInterior()
  drawRadio()
  drawBreakfast()
  drawForeground()
  drawFilmGrain()

  pop()

}

// Windows and outside scenery drawing function

function drawWindows() {

  // Main windshield: suburban street
  drawPhotoWindow(
    rightView,
    65, 65, 770, 300,
    sceneryOffset * 0.3
  )

  // Left side window
  drawPhotoWindow(
    leftView,
    0, 105, 65, 260,
    sceneryOffset * 0.8
  )

  // Small side window detail
  drawPhotoWindow(
    windshieldView,
    835, 105, 65, 260,
    sceneryOffset * 0.5
  )

}

function drawPhotoWindow(img, x, y, w, h, drift) {

  push()

  drawingContext.save()

  drawingContext.beginPath()
  drawingContext.rect(x, y, w, h)
  drawingContext.clip()

  if (img && img.width > 0) {

    let scaleFactor = max(
      w / img.width,
      h / img.height
    )

    let imgW = img.width * scaleFactor
    let imgH = img.height * scaleFactor

    let imgX = x + (w - imgW) / 2
    let imgY = y + (h - imgH) / 2

    // Gentle movement outside the car
    let movement = sin(drift * 0.01) * 10

    image(
      img,
      imgX + movement,
      imgY,
      imgW,
      imgH
    )

    // Muted morning tint
    noStroke()
    fill(48, 65, 58, 35)
    rect(x, y, w, h)

    // Warm vintage overlay
    fill(155, 112, 76, 15)
    rect(x, y, w, h)

  } else {

    noStroke()
    fill(75, 85, 82)
    rect(x, y, w, h)

  }

  drawingContext.restore()

  // Window frame
  noFill()
  stroke(27, 23, 22)
  strokeWeight(12)
  rect(x, y, w, h)

  pop()

}

// Car Interior drawing function

function drawCarInterior() {

  noStroke()

  // Roof
  fill(25, 22, 21)
  rect(0, 0, 900, 65)

  // Side pillars
  rect(0, 65, 65, 350)
  rect(835, 65, 65, 350)

  // Top windshield frame
  fill(29, 25, 23)
  rect(0, 65, 900, 12)

  // Dashboard
  fill(49, 38, 33)

  beginShape()
  vertex(0, 365)
  vertex(900, 365)
  vertex(900, 600)
  vertex(0, 600)
  endShape(CLOSE)

  // Warm dashboard highlight
  fill(151, 106, 72, 35)

  beginShape()
  vertex(0, 365)
  vertex(900, 365)
  vertex(900, 395)
  vertex(0, 415)
  endShape(CLOSE)

  // Dashboard seam
  stroke(100, 75, 58, 70)
  strokeWeight(2)
  line(0, 420, 900, 420)

  // Lower dashboard shadow
  noStroke()
  fill(30, 25, 23, 120)
  rect(0, 525, 900, 75)

}

// McCafe breakfast drawing function

function drawBreakfast() {

  // Slight movement as the car drives
  let movement = sin(frameCount * 0.025) * 2

  push()
  translate(0, movement)

  // McCafe orange juice

  push()

  translate(105, 475)

  // Cup shadow
  noStroke()
  fill(10, 9, 8, 70)
  ellipse(0, 94, 60, 13)

  // Orange juice
  fill(238, 139, 39)
  rect(-22, -5, 44, 100, 7)

  // Cup highlight
  fill(255, 180, 75, 90)
  rect(-15, 5, 7, 78, 3)

  // Cup bottom
  fill(215, 110, 27)
  rect(-20, 83, 40, 12, 4)

  // Lid
  fill(210, 205, 190)
  rect(-26, -12, 52, 11, 4)

  // Lid opening
  fill(90, 80, 65)
  ellipse(0, -7, 12, 5)

  // Straw
  stroke(235, 225, 205)
  strokeWeight(6)
  line(5, -10, 14, -65)

  // McCafe label
  noStroke()
  fill(105, 53, 35)
  rect(-17, 30, 34, 30, 3)

  fill(255, 240, 215)
  textAlign(CENTER, CENTER)
  textStyle(BOLD)
  textSize(8)
  text("McCafé", 0, 43)

  textStyle(NORMAL)
  textSize(6)
  text("ORANGE", 0, 53)

  pop()

  // Bacon, egg, and biscuit sandwich

  push()

  translate(245, 510)
  rotate(-0.06)

  // Wrapper underneath biscuit
  noStroke()
  fill(205, 185, 150)

  beginShape()
  vertex(-65, 10)
  vertex(60, -5)
  vertex(85, 65)
  vertex(-45, 75)
  endShape(CLOSE)

  // Bottom biscuit
  fill(166, 108, 57)
  ellipse(0, 12, 115, 42)

  // Egg
  fill(250, 218, 147)
  ellipse(0, -2, 105, 30)

  // Melted cheese
  fill(255, 185, 43)

  beginShape()
  vertex(-45, -15)
  vertex(45, -15)
  vertex(55, 15)
  vertex(25, 8)
  vertex(0, 20)
  vertex(-30, 8)
  vertex(-55, 15)
  endShape(CLOSE)

  // Bacon
  fill(139, 55, 37)

  beginShape()
  vertex(-48, -18)
  vertex(-30, -30)
  vertex(-10, -20)
  vertex(10, -32)
  vertex(30, -20)
  vertex(48, -27)
  vertex(50, -10)
  vertex(25, -4)
  vertex(5, -13)
  vertex(-15, -5)
  vertex(-35, -12)
  endShape(CLOSE)

  // Top biscuit
  fill(204, 146, 80)
  ellipse(0, -25, 115, 40)

  // Biscuit texture
  fill(231, 181, 111)
  ellipse(-25, -32, 18, 6)
  ellipse(15, -35, 20, 6)
  ellipse(35, -24, 13, 5)

  // Biscuit edge
  noFill()
  stroke(143, 91, 49)
  strokeWeight(2)
  arc(0, -25, 112, 39, 0, PI)

  pop()

  pop()

}

// radio drawing function

function drawRadio() {

  push()

  translate(385, 415)

  // Radio casing
  noStroke()
  fill(22, 21, 20)
  rect(0, 0, 290, 105, 10)

  // Casing highlight
  noFill()
  stroke(75, 61, 48, 80)
  strokeWeight(2)
  rect(2, 2, 286, 101, 10)

  // Radio display
  noStroke()
  fill(188, 165, 119)
  rect(18, 17, 180, 36, 4)

  // Station name
  fill(47, 39, 31)
  textAlign(LEFT, CENTER)
  textStyle(NORMAL)
  textSize(10)

  // Clip text inside display
  drawingContext.save()
  drawingContext.beginPath()
  drawingContext.rect(23, 18, 170, 34)
  drawingContext.clip()

  text(
    stationNames[currentStation],
    25, 35
  )

  drawingContext.restore()

  // Radio buttons
  for (let i = 0; i < 4; i++) {

    if (i == currentStation) {
      fill(183, 150, 101)
    } else {
      fill(91, 77, 64)
    }

    rect(
      20 + i * 40,
      70,
      28,
      12,
      3
    )

  }

  // Speaker
  fill(16, 15, 14)
  ellipse(245, 52, 70, 70)

  noFill()
  stroke(99, 83, 65)
  strokeWeight(2)

  ellipse(245, 52, 52, 52)
  ellipse(245, 52, 34, 34)
  ellipse(245, 52, 17, 17)

  // Speaker pulse
  radioPulse += 0.04

  stroke(190, 153, 105, 65)

  let pulseSize = 76 + sin(radioPulse) * 4

  ellipse(
    245,
    52,
    pulseSize,
    pulseSize
  )

  pop()

}

// -Foreground elements like backpack and dark lower edge

function drawForeground() {

  // Dark lower edge
  noStroke()
  fill(15, 14, 13, 100)
  rect(0, 575, 900, 25)

  // Backpack beside passenger
  push()

  translate(770, 520)
  rotate(0.08)

  fill(79, 54, 42)
  rect(-45, -45, 90, 100, 15)

  fill(108, 77, 58)
  rect(-30, -10, 60, 45, 10)

  pop()

}

// Film Grain 

function drawFilmGrain() {

  push()

  randomSeed(12)

  noStroke()

  for (let i = 0; i < 100; i++) {

    let x = random(900)
    let y = random(600)

    fill(230, 210, 180, random(8, 20))

    rect(x, y, 1, 1)

  }

  pop()

}

// the audio controls for the radio and car ambianc 

function mousePressed() {

  if (!stations[currentStation]) return

  if (!radioOn) {

    stations[currentStation].play()

    if (carAmbience && !carAmbience.isPlaying()) {
      carAmbience.loop()
    }

    radioOn = true

  } else {

    stations[currentStation].stop()

    if (carAmbience) {
      carAmbience.stop()
    }

    radioOn = false

  }

}

// Switching stations with number keys 1-4

function keyPressed() {

  if (key >= '1' && key <= '4') {

    // Stop previous station
    if (stations[currentStation]) {
      stations[currentStation].stop()
    }

    currentStation = int(key) - 1

    // Play radio static
    if (radioStatic) {

      if (radioStatic.isPlaying()) {
        radioStatic.stop()
      }

      radioStatic.play()

    }

    // Play selected station if radio is on
    if (radioOn && stations[currentStation]) {
      stations[currentStation].play()
    }

  }

}

// resie the canvas

function windowResized() {

  resizeCanvas(windowWidth, windowHeight)

}
