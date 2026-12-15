// ============================================
// WEEK 10: NOSTALGIA PROJECTION MAPPING
// CRT QR CODE, BACKSEAT VIDEOS, RADIO / CAR
// ============================================


// ============================================
// PROJECTION MAPPING
// ============================================

let pMapper;

let quadMap;
let quadMap2;
let quadMap3;
let quadMap4;
let quadMap5;
let quadMap6;


// ============================================
// SCENE BUFFERS
// ============================================

let crtBuffer;
let memoryBuffer;
let radioBuffer;


// ============================================
// CRT QR CODE
// ============================================

let websiteURL = "https://www.figma.com/design/OM3WT9whXWObfRwfmfpUeI/Nostalgia-Time-Capsule?t=HHM4ELUHAlwlkpne-1";

let qr;


// ============================================
// THREE BACKSEAT VIDEOS
// ============================================

let memoryVideos = [];
let memoryVideoIndex = 0;

let memoryVideoStart = 0;
let memoryVideoDuration = 10000;
let memoryGlitchDuration = 2000;

let memoryGlitching = false;
let memoryGlitchStart = 0;


// ============================================
// RADIO / CAR SCENE
// ============================================

let radioVideos = [];

let radioStationNames = [
    "TOM JOYNER MORNING SHOW",
    "RICKEY SMILEY MORNING SHOW",
    "RUSS PARR MORNING SHOW",
    "THE BREAKFAST CLUB"
];

let radioVideoFiles = [
    "tom_joyner.mp4",
    "rickey_smiley.mp4",
    "russ_parr.mp4",
    "breakfast_club.mp4"
];

let radioStationIndex = 0;

let radioStationStart = 0;
let radioStationDuration = 14000;

let radioStatic;
let carAmbience;

let leftWindow;
let rightWindow;
let windshield;

let audioStarted = false;


// ============================================
// SETUP
// ============================================

function preload() {

    // QR CODE

    qr = qrcode(0, "M");
    qr.addData(websiteURL);
    qr.make();


    // CAR WINDOW IMAGES

    leftWindow = loadImage("left_window.jpg");
    rightWindow = loadImage("right_window.jpg");
    windshield = loadImage("windshield.jpg");


    // AUDIO

    radioStatic = loadSound("radio_static.wav");
    carAmbience = loadSound("car_ambience.wav");

}


// ============================================
// CREATE VIDEO ELEMENT
// ============================================

function createHiddenVideo(filename) {

    let vid = createVideo(filename);

    vid.hide();
    vid.volume(0);
    vid.elt.muted = true;

    return vid;

}


// ============================================
// INITIALIZE SKETCH
// ============================================

function setup() {

    createCanvas(windowWidth, windowHeight, WEBGL);

    angleMode(DEGREES);

    pMapper = createProjectionMapper(this);


    // ORIGINAL SIX PROJECTION MAPS

    quadMap = pMapper.createQuadMap(600, 600, 20, 20);

    quadMap2 = pMapper.createQuadMap(600, 400, 20, 20);

    quadMap3 = pMapper.createQuadMap(600, 400, 20, 20);

    quadMap4 = pMapper.createQuadMap(600, 400, 20, 20);

    quadMap5 = pMapper.createQuadMap(600, 400, 20, 20);

    quadMap6 = pMapper.createQuadMap(450, 338, 20, 20);


    // CREATE SCENE BUFFERS

    crtBuffer = createGraphics(600, 600);

    memoryBuffer = createGraphics(600, 400);

    radioBuffer = createGraphics(600, 400);


    // CREATE THE THREE MEMORY VIDEOS

    memoryVideos.push(createHiddenVideo("video1.mp4"));

    memoryVideos.push(createHiddenVideo("video2.mp4"));

    memoryVideos.push(createHiddenVideo("video3.mp4"));


    // CREATE RADIO STATION VIDEOS

    for (let i = 0; i < radioVideoFiles.length; i++) {

        let vid = createHiddenVideo(radioVideoFiles[i]);

        radioVideos.push(vid);

    }


    // START VIDEO SEQUENCES

    memoryVideoStart = millis();

    radioStationStart = millis();

}


// ============================================
// DRAW
// ============================================

function draw() {

    background(0);


    // DRAW EACH SCENE

    drawCRTScene();

    drawMemoryVideoScene();

    drawRadioScene();


    // DISPLAY SCENES ON PROJECTION MAPS

    quadMap.displayTexture(crtBuffer);

    quadMap2.displayTexture(memoryBuffer);

    quadMap3.displayTexture(radioBuffer);


    // THE REMAINING THREE MAPS ARE PRESERVED
    // FOR FUTURE PROJECTION CONTENT

}


// ============================================
// CRT QR CODE SCENE
// ============================================

function drawCRTScene() {

    let pg = crtBuffer;

    pg.background(8, 12, 16);


    // OUTER TV FRAME

    pg.noStroke();

    pg.fill(20, 25, 30);

    pg.rect(15, 15, 570, 570, 35);


    // SCREEN

    pg.fill(0);

    pg.rect(35, 35, 530, 530, 25);


    // QR CODE

    let qrSize = 330;

    let qrX = (600 - qrSize) / 2;

    let qrY = 115;


    pg.push();

    pg.translate(qrX, qrY);

    pg.scale(qrSize / qr.getModuleCount());


    pg.noStroke();

    pg.fill(255);


    for (let r = 0; r < qr.getModuleCount(); r++) {

        for (let c = 0; c < qr.getModuleCount(); c++) {

            if (qr.isDark(r, c)) {

                pg.rect(c, r, 1, 1);

            }

        }

    }

    pg.pop();


    // CRT TEXT

    pg.textAlign(CENTER);

    pg.textFont("monospace");


    pg.fill(120, 255, 180);

    pg.textSize(15);

    pg.text("NOSTALGIA TIME CAPSULE", 300, 80);


    pg.fill(120, 255, 180);

    pg.textSize(12);

    pg.text("SCAN TO ENTER", 300, 475);


    pg.fill(100, 150, 130);

    pg.textSize(10);

    pg.text("SIGNAL FOUND // MEMORY ARCHIVE", 300, 515);


    // SCANLINES

    drawScanlines(pg);


    // SCREEN FLICKER

    if (frameCount % 7 === 0) {

        pg.fill(255, 255, 255, random(5, 18));

        pg.rect(35, 35, 530, 530);

    }

}


// ============================================
// THREE VIDEO MEMORY SCENE
// ============================================

function drawMemoryVideoScene() {

    let elapsed = millis() - memoryVideoStart;


    // VIDEO PLAYING

    if (!memoryGlitching && elapsed >= memoryVideoDuration) {

        memoryGlitching = true;

        memoryGlitchStart = millis();


        let currentVideo = memoryVideos[memoryVideoIndex];

        currentVideo.pause();

    }


    // GLITCH TRANSITION

    if (memoryGlitching) {

        drawMemoryGlitch(memoryBuffer);


        if (millis() - memoryGlitchStart >= memoryGlitchDuration) {

            memoryGlitching = false;

            memoryVideoIndex++;

            if (memoryVideoIndex >= memoryVideos.length) {

                memoryVideoIndex = 0;

            }


            let nextVideo = memoryVideos[memoryVideoIndex];

            nextVideo.time(0);

            nextVideo.loop();

            nextVideo.volume(0);

            memoryVideoStart = millis();

        }

        return;

    }


    // DRAW CURRENT VIDEO

    let currentVideo = memoryVideos[memoryVideoIndex];

    memoryBuffer.background(0);


    if (currentVideo.elt.readyState >= 2) {

        memoryBuffer.image(currentVideo, 0, 0, 600, 400);

    }


    // VIDEO TEXTURE TREATMENT

    drawScanlines(memoryBuffer);


    // SMALL VIDEO LABEL

    memoryBuffer.noStroke();

    memoryBuffer.fill(0, 150);

    memoryBuffer.rect(0, 365, 600, 35);

    memoryBuffer.fill(255);

    memoryBuffer.textFont("monospace");

    memoryBuffer.textSize(12);

    memoryBuffer.textAlign(LEFT);

    memoryBuffer.text(
        "MEMORY " + (memoryVideoIndex + 1) + " / 3",
        20,
        388
    );

}


// ============================================
// MEMORY GLITCH TRANSITION
// ============================================

function drawMemoryGlitch(pg) {

    pg.background(0);


    // STATIC

    for (let i = 0; i < 2500; i++) {

        let x = random(pg.width);

        let y = random(pg.height);

        let brightness = random(80, 255);

        pg.stroke(brightness, random(80, 200));

        pg.point(x, y);

    }


    // HORIZONTAL GLITCH BANDS

    pg.noStroke();

    for (let i = 0; i < 18; i++) {

        let y = random(pg.height);

        let h = random(2, 15);

        pg.fill(
            random(100, 255),
            random(100, 255),
            random(100, 255),
            150
        );

        pg.rect(random(-40, 40), y, pg.width, h);

    }


    // SIGNAL TEXT

    pg.fill(255);

    pg.textFont("monospace");

    pg.textSize(18);

    pg.textAlign(CENTER);

    pg.text("SIGNAL LOST", 300, 205);


    drawScanlines(pg);

}


// ============================================
// RADIO / CAR SCENE
// ============================================

function drawRadioScene() {

    let pg = radioBuffer;

    pg.background(12, 14, 18);


    // AUTO CHANGE RADIO STATION

    if (millis() - radioStationStart >= radioStationDuration) {

        changeRadioStation();

    }


    // LEFT WINDOW

    if (leftWindow) {

        pg.image(leftWindow, 0, 0, 180, 220);

    }


    // RIGHT WINDOW

    if (rightWindow) {

        pg.image(rightWindow, 420, 0, 180, 220);

    }


    // WINDSHIELD

    if (windshield) {

        pg.image(windshield, 180, 0, 240, 220);

    }


    // CAR DASHBOARD

    pg.noStroke();

    pg.fill(15, 15, 18);

    pg.rect(0, 205, 600, 195);


    // DASHBOARD DETAILS

    pg.fill(35, 35, 40);

    pg.rect(0, 220, 600, 15);

    pg.fill(5, 5, 8);

    pg.rect(0, 250, 600, 150);


    // RADIO BODY

    pg.fill(25, 27, 30);

    pg.rect(105, 255, 390, 125, 12);


    // RADIO SCREEN

    pg.fill(5, 15, 12);

    pg.rect(125, 270, 350, 75, 5);


    // CURRENT RADIO VIDEO

    let currentRadioVideo = radioVideos[radioStationIndex];


    if (
        currentRadioVideo &&
        currentRadioVideo.elt.readyState >= 2
    ) {

        pg.image(currentRadioVideo, 135, 275, 150, 65);

    }


    // RADIO STATION INFORMATION

    pg.fill(120, 255, 170);

    pg.textFont("monospace");

    pg.textAlign(LEFT);

    pg.textSize(11);

    pg.text(
        radioStationNames[radioStationIndex],
        300,
        292
    );


    pg.textSize(10);

    pg.text("FM RADIO // LIVE BROADCAST", 300, 315);


    // RADIO FREQUENCY

    pg.textSize(13);

    pg.text("88.9 FM", 300, 335);


    // RADIO BUTTONS

    pg.fill(60, 65, 70);

    pg.circle(145, 360, 20);

    pg.circle(455, 360, 20);


    // RADIO DETAILS

    pg.fill(120, 255, 170);

    pg.textSize(9);

    pg.textAlign(CENTER);

    pg.text("VOL", 145, 365);

    pg.text("TUNE", 455, 365);


    // DASHBOARD GLOW

    pg.fill(255, 160, 70, 30);

    pg.rect(0, 390, 600, 10);


    // FILM GRAIN

    for (let i = 0; i < 450; i++) {

        pg.stroke(255, random(10, 40));

        pg.point(
            random(pg.width),
            random(pg.height)
        );

    }


    // SCANLINES

    drawScanlines(pg);

}


// ============================================
// CHANGE RADIO STATION
// ============================================

function changeRadioStation() {

    let oldVideo = radioVideos[radioStationIndex];

    if (oldVideo) {

        oldVideo.pause();

        oldVideo.volume(0);

    }


    radioStationIndex++;

    if (radioStationIndex >= radioVideos.length) {

        radioStationIndex = 0;

    }


    let newVideo = radioVideos[radioStationIndex];

    newVideo.time(0);

    newVideo.loop();


    if (audioStarted) {

        newVideo.volume(0.75);

    }


    // STATIC BETWEEN STATIONS

    if (audioStarted && radioStatic && !radioStatic.isPlaying()) {

        radioStatic.play();

    }


    radioStationStart = millis();

}


// ============================================
// SCANLINES
// ============================================

function drawScanlines(pg) {

    pg.stroke(0, 0, 0, 55);

    pg.strokeWeight(1);


    for (let y = 0; y < pg.height; y += 4) {

        pg.line(0, y, pg.width, y);

    }

}


// ============================================
// START AUDIO
// ============================================

function startAllAudio() {

    if (audioStarted) {

        return;

    }


    userStartAudio();

    audioStarted = true;


    // CAR AMBIENCE

    if (carAmbience && !carAmbience.isPlaying()) {

        carAmbience.setVolume(0.35);

        carAmbience.loop();

    }


    // RADIO VIDEO AUDIO

    let currentRadioVideo = radioVideos[radioStationIndex];

    if (currentRadioVideo) {

        currentRadioVideo.volume(0.75);

    }


    // START CURRENT RADIO VIDEO

    if (currentRadioVideo) {

        currentRadioVideo.loop();

    }


    // START MEMORY VIDEO

    let currentMemoryVideo = memoryVideos[memoryVideoIndex];

    if (currentMemoryVideo) {

        currentMemoryVideo.loop();

    }

}


// ============================================
// MOUSE CLICK
// FIRST CLICK ENABLES AUDIO
// ============================================

function mousePressed() {

    if (!audioStarted) {

        startAllAudio();

    }

}


// ============================================
// KEYBOARD CONTROLS
// ============================================

function keyPressed() {

    // C = CALIBRATION

    if (key === "c" || key === "C") {

        pMapper.toggleCalibration();

    }


    // F = FULLSCREEN

    if (key === "f" || key === "F") {

        let fs = fullscreen();

        fullscreen(!fs);

    }


    // L = LOAD PROJECTION MAP

    if (key === "l" || key === "L") {

        pMapper.load("maps/map.json");

    }


    // S = SAVE PROJECTION MAP

    if (key === "s" || key === "S") {

        pMapper.save("maps/map.json");

    }

}


// ============================================
// WINDOW RESIZE
// ============================================

function windowResized() {

    resizeCanvas(windowWidth, windowHeight);

}