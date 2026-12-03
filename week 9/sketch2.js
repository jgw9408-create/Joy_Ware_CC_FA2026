async function setup() {
 sample = await loadSound("audio/radio_static.wav");
 createCanvas(windowWidth, windowHeight);
 textAlign(CENTER);
 textWrap(WORD);
 textSize(8);
 describe("a sketch that plays a soundfile");
}

function draw() {
 background(220);
 //check if sample is playing or not
 if (!sample.isPlaying()) {
   text("click to play the sound, demonstrating the start() method", 0, 20, width);
 }
 else {
   text("click to stop the sound, demonstrating the stop() method", 0, 20, width);
 }
}

function mousePressed() {
 //check if sample is playing or not
 if (!sample.isPlaying()) {
   sample.start();
 }
 else {
   sample.stop();
 }
}