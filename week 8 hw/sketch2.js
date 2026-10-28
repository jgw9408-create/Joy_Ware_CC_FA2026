
let vid
async function setup() {
  createCanvas(windowWidth, windowHeight);
  vid = await createVideo('AliceinWonderland.mov')  

  print('loaded')
  vid.loop()
   vid.volume(0)
}

function draw() {

  image(vid,0,0)
  
}



let vidDuration

function preload(){

  vid = createVideo('clip.mov')  
}

function setup() {
  createCanvas(windowWidth, windowHeight,WEBGL);
  

  imageMode(CENTER)

  // vid.loop()
  vid.volume(0)
  vid.hide()
  vid.loop()
}



function draw() {

  // the video's length is NaN until it finishes loading, so keep checking
  if (!vidDuration) {
    vidDuration = vid.duration()
  }

  if (vidDuration) {
    vid.time(map(mouseX, 0,width,0,vidDuration))
  }


  background(0)
  image(vid,0,0)
  image(vid,0,100)

  blendMode(SUBTRACT)
  // filter(THRESHOLD)
  
  
}
