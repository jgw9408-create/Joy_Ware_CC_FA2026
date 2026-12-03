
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
let onOff = 0

// Visual animation
let sceneryOffset = 0
let radioPulse = 0
let handTap = 0

function preload() {
  radioStatic = loadSound('audio/radio_static.wav')
  carAmbience = loadSound('audio/car_ambience.wav')
}

function setup() {
  createCanvas(windowWidth, windowHeight)

  // Radio clips
  tomJoyner = createVideo('audio/tom_joyner.mp4')
  rickeySmiley = createVideo('audio/rickey_smiley.mp4')
  russParr = createVideo('audio/russ_parr.mp4')
  breakfastClub = createVideo('audio/breakfast_club.mp4')

  // Hide the video images, keep their audio
  tomJoyner.hide()
  rickeySmiley.hide()
  russParr.hide()
  breakfastClub.hide()

  stations = [
    tomJoyner,
    rickeySmiley,
    russParr,
    breakfastClub
  ]

  // Let each radio clip repeat
  for (let i = 0; i < stations.length; i++) {
    stations[i].elt.loop = true
  }
}

function draw() {
  background(226, 211, 177)

  // Fit the scene inside the canvas
  let sceneScale = min(width / 900, height / 600)

  push()

  translate(
    (width - 900 * sceneScale) / 2,
    (height - 600 * sceneScale) / 2
  )

  scale(sceneScale)

  // Morning sky
  background(230, 215, 179)

  // Sunlight
  noStroke()
  fill(255, 238, 180, 90)
  ellipse(690, 105, 260, 260)

  fill(255, 244, 208, 90)
  triangle(
    690, 105,
    390, 470,
    900, 470
  )

  // Neighborhood moving outside
  drawScenery()

  // Window frame
  noFill()
  stroke(62, 48, 39)
  strokeWeight(28)
  rect(30, 35, 840, 390, 35)

  // Windshield divider
  strokeWeight(16)
  line(450, 40, 450, 420)

  // Dashboard
  noStroke()
  fill(64, 49, 42)
  rect(0, 405, 900, 195)

  // Soft light on dashboard
  fill(142, 102, 68, 100)
  rect(0, 405, 900, 30)

  // Interior details
  drawSeats()
  drawDriver()
  drawSteeringWheel()
  drawRadio()
  drawBackpack()

  // Foreground edge of car
  noStroke()
  fill(38, 31, 29)
  rect(0, 570, 900, 30)

  pop()

  // Radio information
  fill(255, 239, 204)
  noStroke()
  textAlign(LEFT)
  textSize(14)

  text("BACKSEAT RADIO", 25, 28)
  text("Station: " + stationNames[currentStation], 25, 50)

  if (onOff == 0) {
    text("Click to listen", 25, 72)
  } else {
    text("Playing", 25, 72)
  }

  text("Press 1–4 to change stations", 25, 94)
}

// Outside scenery
function drawScenery() {
  sceneryOffset += 1.2

  if (sceneryOffset > 300) {
    sceneryOffset = 0
  }

  // Sky through windows
  noStroke()
  fill(188, 211, 214)
  rect(45, 50, 810, 350)

  // Distant neighborhood
  fill(164, 174, 158)
  rect(45, 270, 810, 130)

  // Houses in the distance
  for (let x = -100; x < 1000; x += 190) {
    let houseX = x - sceneryOffset * 0.35

    fill(194, 179, 151)
    rect(houseX, 215, 130, 100)

    fill(111, 91, 77)
    triangle(
      houseX - 15, 215,
      houseX + 65, 155,
      houseX + 145, 215
    )

    // Windows
    fill(112, 137, 142)
    rect(houseX + 20, 245, 25, 30)
    rect(houseX + 80, 245, 25, 30)
  }

  // Trees
  for (let x = -100; x < 1000; x += 150) {
    let treeX = x - sceneryOffset * 0.8

    fill(102, 91, 67)
    rect(treeX + 35, 250, 18, 100)

    fill(105, 135, 101)
    ellipse(treeX + 45, 235, 90, 105)
    ellipse(treeX + 15, 255, 65, 70)
    ellipse(treeX + 70, 260, 65, 75)
  }

  // Telephone poles and wires
  for (let x = -100; x < 1000; x += 260) {
    let poleX = x - sceneryOffset

    stroke(91, 75, 61)
    strokeWeight(7)
    line(poleX, 100, poleX, 400)

    strokeWeight(5)
    line(poleX - 35, 130, poleX + 35, 130)

    stroke(77, 72, 65, 150)
    strokeWeight(2)
    line(poleX - 130, 145, poleX + 130, 145)
  }

  // Passing cars
  drawPassingCar(
    160 - sceneryOffset * 1.4,
    345,
    0.8
  )

  drawPassingCar(
    700 - sceneryOffset * 1.1,
    325,
    0.6
  )

  // Road
  noStroke()
  fill(104, 100, 91)
  rect(45, 350, 810, 50)

  // Road markings
  fill(231, 218, 177)

  for (let x = -100; x < 1000; x += 130) {
    rect(x - sceneryOffset * 1.5, 372, 55, 5)
  }
}

// Passing cars
function drawPassingCar(x, y, s) {
  push()

  translate(x, y)
  scale(s)

  noStroke()

  fill(119, 91, 76)
  rect(-45, -25, 100, 35, 12)

  fill(74, 83, 84)
  quad(
    -25, -25,
    -5, -50,
    30, -50,
    45, -25
  )

  fill(45, 48, 49)
  ellipse(-25, 10, 25, 25)
  ellipse(35, 10, 25, 25)

  fill(190, 188, 171)
  ellipse(-25, 10, 12, 12)
  ellipse(35, 10, 12, 12)

  pop()
}

// Front seats
function drawSeats() {
  noStroke()

  // Driver's seat
  fill(48, 39, 35)
  rect(85, 300, 190, 280, 45)

  fill(67, 54, 47)
  rect(105, 280, 150, 230, 40)

  // Passenger seat
  fill(48, 39, 35)
  rect(625, 300, 190, 280, 45)

  fill(67, 54, 47)
  rect(645, 280, 150, 230, 40)

  // Seat highlights
  fill(91, 73, 60, 100)
  rect(120, 310, 20, 190, 10)
  rect(660, 310, 20, 190, 10)
}

// Driver silhouette
function drawDriver() {
  push()

  // Slight movement, like someone shifting in the seat
  let headMove = sin(frameCount * 0.025) * 2

  translate(headMove, 0)

  noStroke()

  // Shoulders and upper body
  fill(45, 37, 34)
  ellipse(185, 365, 175, 180)

  // Neck
  rect(160, 260, 45, 75, 15)

  // Head silhouette
  fill(39, 32, 30)
  ellipse(180, 230, 105, 125)

  // Hair shape
  fill(30, 25, 24)
  ellipse(180, 205, 115, 95)

  // Profile hint
  fill(39, 32, 30)
  ellipse(225, 238, 35, 45)

  // Warm light along the silhouette
  stroke(174, 129, 82, 120)
  strokeWeight(3)
  noFill()
  arc(180, 230, 110, 125, -HALF_PI, HALF_PI)

  pop()
}

// Steering wheel and tapping hand
function drawSteeringWheel() {
  // Steering wheel
  push()

  translate(300, 390)

  noFill()
  stroke(32, 29, 27)
  strokeWeight(18)
  ellipse(0, 0, 130, 130)

  stroke(70, 60, 51)
  strokeWeight(8)
  line(0, 0, -45, -45)
  line(0, 0, 45, -45)
  line(0, 0, 0, 55)

  noStroke()
  fill(48, 40, 35)
  ellipse(0, 0, 35, 35)

  pop()

  // Hand gently tapping the wheel
  handTap = sin(frameCount * 0.12) * 4

  push()

  translate(300, 390 + handTap)

  noStroke()
  fill(91, 63, 48)

  // Wrist and hand resting on the wheel
  ellipse(35, -48, 42, 25)
  ellipse(50, -55, 28, 18)

  // Fingers
  rect(38, -65, 8, 24, 4)
  rect(48, -67, 8, 23, 4)
  rect(58, -63, 8, 20, 4)

  pop()
}

// Radio
function drawRadio() {
  noStroke()

  // Radio casing
  fill(39, 35, 32)
  rect(310, 435, 280, 105, 12)

  // Radio screen
  fill(180, 164, 119)
  rect(340, 455, 150, 40, 5)

  // Station display
  fill(49, 43, 35)
  textAlign(CENTER, CENTER)
  textSize(15)
  text("MORNING RADIO", 415, 475)

  // Radio buttons
  fill(126, 112, 91)

  for (let i = 0; i < 5; i++) {
    rect(345 + i * 27, 510, 18, 12, 3)
  }

  // Speaker
  fill(25, 23, 22)
  ellipse(535, 485, 65, 65)

  // Speaker rings
  noFill()
  stroke(110, 100, 88)
  strokeWeight(2)
  ellipse(535, 485, 48, 48)
  ellipse(535, 485, 25, 25)

  // Subtle sound pulse
  radioPulse += 0.08

  let pulseSize = 75 + sin(radioPulse) * 8

  noFill()
  stroke(222, 184, 111, 100)
  strokeWeight(2)
  ellipse(535, 485, pulseSize, pulseSize)
}

// Backpack beside you
function drawBackpack() {
  push()

  translate(735, 505)

  noStroke()

  // Backpack body
  fill(112, 76, 55)
  rect(-50, -60, 100, 110, 18)

  // Front pocket
  fill(145, 103, 74)
  rect(-35, -20, 70, 55, 12)

  // Handle
  noFill()
  stroke(80, 55, 42)
  strokeWeight(8)
  arc(0, -60, 35, 30, PI, TWO_PI)

  // Zipper
  stroke(205, 174, 128)
  strokeWeight(2)
  line(-25, -5, 25, -5)

  pop()
}

// Play or stop the radio
function mousePressed() {
  if (stations.length === 0 || !stations[currentStation]) {
    return
  }

  if (onOff == 0) {
    stations[currentStation].play()
    carAmbience.loop()

    onOff = 1
  } else {
    stations[currentStation].stop()
    carAmbience.stop()

    onOff = 0
  }
}

// Change stations
function keyPressed() {
  if (key >= '1' && key <= '4') {
    // Stop the current station safely
    if (stations[currentStation]) {
      stations[currentStation].stop()
    }

    currentStation = int(key) - 1

    if (onOff == 1 && stations[currentStation]) {
      if (radioStatic && radioStatic.isLoaded()) {
        radioStatic.play()
      }

      stations[currentStation].play()
    }
  }
}

// Resize the canvas with the browser
function windowResized() {
  resizeCanvas(windowWidth, windowHeight)
}
