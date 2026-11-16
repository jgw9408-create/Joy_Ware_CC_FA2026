
/*
 * Spider-Man: Brand New Day inspired
 * Interactive hand tracking web
 *
 * Pinch your thumb and index finger to shoot a web.
 * Point your index finger in the direction you want it to travel.
 */

let handPose;
let video;
let hands = [];
let dotNumber = 0;

// original professor variables
let shapePoints = [];
let numPoints = 6;

let pinch = 0;
let pinchLoc;


// web variables
let webX = 0;
let webY = 0;

let webLength = 0;
let webSpeed = 12;

let shooting = false;
let retracting = false;

// these remember the direction of the web
let webDirX = 0;
let webDirY = -1;


// 
// setup loads the model and starts the webcam
async function setup() {

  createCanvas(640, 480);

  handPose = await ml5.handPose({ flipped: true });

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  handPose.detectStart(video, gotHands);

  // create the original professor shape points
  for (let i = 0; i < numPoints; i++) {
    shapePoints[i] = createVector(
      random(width * 0.25, width * 0.75),
      random(height * 0.25, height * 0.75)
    );
  }
}


// --------------------------------------------------
// draw runs repeatedly to update the sketch-

function draw() {

  // dark blue background for the Spider-Man theme
  background(8, 15, 35);

  // display the webcam as a mirrored image
  push();
  scale(-1, 1);
  image(video, -width, 0, width, height);
  pop();


  // reset pinch before checking the current hands
  // this prevents the pinch from staying active
  // when the hand disappears from the camera atleast I think it should 
  pinch = 0;


  // 
  // hand tracking

  for (let i = 0; i < hands.length; i++) {

    let hand = hands[i];

    // keypoint 0 is the wrist
    // keypoint 4 is the thumb tip
    // keypoint 8 is the index finger tip

    let wrist = createVector(
      hand.keypoints[0].x,
      hand.keypoints[0].y
    );

    let thumb = createVector(
      hand.keypoints[4].x,
      hand.keypoints[4].y
    );

    let index = createVector(
      hand.keypoints[8].x,
      hand.keypoints[8].y
    );


    // check the distance between the thumb and index
    // when they are close together, the hand is pinching

    if (thumb.dist(index) < 30) {

      pinch = 1;

      // save the location of the pinch
      pinchLoc = thumb.copy();

    }


    // draw only the fingertips instead of all 21 points
    // this keeps the tracking display less distracting

    stroke(255, 40, 40);
    strokeWeight(6);
    point(thumb.x, thumb.y);

    stroke(255);
    point(index.x, index.y);


    // 
    // start a web when the pinch first happens
  

    if (pinch == 1 && !shooting && !retracting) {

      shooting = true;
      webLength = 0;

      // the web begins at the pinch location
      webX = pinchLoc.x;
      webY = pinchLoc.y;

      // calculate the direction from the wrist
      // toward the index finger

      let direction = p5.Vector.sub(index, wrist);

      // normalize makes the vector length equal to 1
      // so it stores direction rather than distance

      direction.normalize();

      webDirX = direction.x;
      webDirY = direction.y;
    }
  }


  // web extension 

  if (shooting) {
    webLength += webSpeed;

    // stop the web when it reaches the canvas edge
    if (webLength > width) {
      shooting = false;
    }
  }


  // releasing the pinch retracts the web
  if (pinch == 0 && shooting) {
    shooting = false;
    retracting = true;
  }


  if (retracting) {
    webLength -= webSpeed;

    if (webLength <= 0) {
      webLength = 0;
      retracting = false;
    }
  }


  // draws the web strands //

  if (shooting || retracting) {

    // the perpendicular vector lets us move sideways
    // from the direction in which the web is traveling

    let sideX = -webDirY;
    let sideY = webDirX;

    // calculate the end of the web
    let endX = webX + webDirX * webLength;
    let endY = webY + webDirY * webLength;

    // the web gets wider as it travels outward
    let webWidth = webLength * 0.18;


    stroke(255);
    strokeWeight(2);
    noFill();


    // draw the left strand
    line(
      webX, webY,
      endX + sideX * webWidth,
      endY + sideY * webWidth
    );


    // draw the center strand
    line(webX, webY, endX, endY);


    // draw the right strand
    line(
      webX, webY,
      endX - sideX * webWidth,
      endY - sideY * webWidth
    );


    // connect the strands with smaller web lines
    // t represents a percentage of the web length

    for (let t = 0.2; t < 1; t += 0.2) {

      let centerX = webX + webDirX * webLength * t;
      let centerY = webY + webDirY * webLength * t;

      let currentWidth = webWidth * t;

      line(
        centerX + sideX * currentWidth,
        centerY + sideY * currentWidth,

        centerX - sideX * currentWidth,
        centerY - sideY * currentWidth
      );
    }
  }




  stroke(200);
  strokeWeight(1);

  beginShape();

  for (let p = 0; p < numPoints; p++) {
    vertex(shapePoints[p].x, shapePoints[p].y);
  }

  endShape(CLOSE);


  // draw the original shape handles
  for (let p = 0; p < numPoints; p++) {
    circle(shapePoints[p].x, shapePoints[p].y, 5);
  }
}



// gotHands receives the tracking results
// 

function gotHands(results) {
  hands = results;
}


// 
// mousePressed selects the next keypoin

function mousePressed() {

  dotNumber++;

  if (dotNumber == 21) {
    dotNumber = 0;
  }
}