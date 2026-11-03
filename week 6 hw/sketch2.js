let flowerBuf
let flowers = []
let paintBrush

function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL)
    angleMode(DEGREES)

    flowerBuf = createGraphics(windowWidth, windowHeight)
    flowerBuf.angleMode(DEGREES)

    for (let i = 0; i < 50; i++) {
        flowers.push(
            new Flower(
                random(flowerBuf.width),
                random(flowerBuf.height)
            )
        )
    }

    paintBrush = new PaintBrush(flowerBuf)
}

function draw() {
    background(0)

    flowerRoseSketch(flowerBuf)

    // Preview the rose scene on the main canvas
    push()
    resetMatrix()
    translate(-width / 2, -height / 2)
    image(flowerBuf, 0, 0, width, height)
    pop()
}

function flowerRoseSketch(pg) {
    pg.background(20, 35, 29)

    for (let i = 0; i < flowers.length; i++) {
        let d = map(mouseX, 0, width, -2, 2)

        flowers[i].move(pg, d)
        flowers[i].paint(paintBrush.tipX, paintBrush.tipY)
        flowers[i].display(pg)
    }

    paintBrush.move(pg)
    paintBrush.display(pg)
}

function mouseDragged() {
    let roseX = map(mouseX, 0, width, 0, flowerBuf.width)
    let roseY = map(mouseY, 0, height, 0, flowerBuf.height)

    flowers.push(new Flower(roseX, roseY))
}

class Flower {
    constructor(x, y) {
        this.x = x
        this.y = y

        this.size = random(0.65, 1.1)
        this.rotations = random(360)
        this.rV = random(-0.5, 0.5)

        this.xV = random(-1.2, 1.2)
        this.yV = random(-1.2, 1.2)

        this.petals = []

        this.addLayer(5, 7, 10, 20, 18)
        this.addLayer(8, 20, 15, 29, 25)
        this.addLayer(10, 36, 20, 37, 31)
    }

    addLayer(count, radius, layerWidth, length, petalWidth) {
        for (let i = 0; i < count; i++) {
            this.petals.push({
                angle: (360 / count) * i + random(-12, 12),
                radius: radius,
                length: length,
                width: petalWidth,
                layerWidth: layerWidth,
                painted: random() < 0.08 ? 1 : 0,
                dots: random() < 0.3
            })
        }
    }

    move(pg, d) {
        this.x += this.xV
        this.y += this.yV
        this.rotations += this.rV * d

        if (this.x > pg.width + 100) this.x = -100
        if (this.x < -100) this.x = pg.width + 100
        if (this.y > pg.height + 100) this.y = -100
        if (this.y < -100) this.y = pg.height + 100
    }

    paint(brushX, brushY) {
        for (let p of this.petals) {
            let a = this.rotations + p.angle

            let px = this.x +
                cos(a) * (p.radius + p.length * 0.25) * this.size

            let py = this.y +
                sin(a) * (p.radius + p.length * 0.25) * this.size

            let distanceToBrush = dist(px, py, brushX, brushY)

            if (distanceToBrush < 19 * this.size) {
                p.painted = min(1, p.painted + 0.045)
            }
        }
    }

    display(pg) {
        pg.push()
        pg.translate(this.x, this.y)
        pg.rotate(this.rotations)
        pg.scale(this.size)

        // Green calyx beneath the rose
        pg.noStroke()
        pg.fill(55, 105, 58)

        for (let i = 0; i < 5; i++) {
            pg.push()
            pg.rotate(i * 72)
            pg.triangle(-3, 5, 4, 12, 13, 2)
            pg.pop()
        }

        // Layered rose petals
        for (let p of this.petals) {
            pg.push()
            pg.rotate(p.angle)
            pg.translate(p.radius, 0)

            let white = color(255, 244, 224)
            let redPetal = color(190, 27, 48)
            let petalColor = lerpColor(white, redPetal, p.painted)

            pg.fill(petalColor)
            pg.stroke(112, 49, 49)
            pg.strokeWeight(1)

            pg.beginShape()

            pg.vertex(-p.width * 0.3, -p.width * 0.15)

            pg.bezierVertex(
                -p.width * 0.7, -p.width * 1.1,
                p.length * 0.35, -p.width * 1.05,
                p.length, 0
            )

            pg.bezierVertex(
                p.length * 0.5, p.width * 0.9,
                -p.width * 0.6, p.width * 0.8,
                -p.width * 0.3, -p.width * 0.15
            )

            pg.endShape(CLOSE)

            // Polka-dot details
            if (p.dots) {
                pg.noStroke()

                let dotColor = p.painted > 0.5
                    ? color(255, 244, 224)
                    : color(190, 27, 48)

                pg.fill(dotColor)
                pg.circle(p.length * 0.3, -p.width * 0.15, 3.5)
                pg.circle(p.length * 0.58, p.width * 0.12, 4)
            }

            pg.pop()
        }

        // Curled rose center
        pg.noFill()
        pg.stroke(105, 27, 37)
        pg.strokeWeight(2)

        pg.beginShape()

        for (let a = 0; a < 540; a += 8) {
            let r = map(a, 0, 540, 1, 11)
            pg.vertex(cos(a) * r, sin(a) * r)
        }

        pg.endShape()

        // Golden pollen details
        pg.noStroke()
        pg.fill(238, 190, 73)
        pg.circle(-3, -2, 2.5)
        pg.circle(4, 3, 2.5)

        pg.pop()
    }
}

class PaintBrush {
    constructor(pg) {
        this.x = 0
        this.y = pg.height * 0.5

        this.tipX = this.x
        this.tipY = this.y

        this.previousX = 0
        this.previousY = 0
        this.angle = 0
    }

    move(pg) {
        this.previousX = this.x
        this.previousY = this.y

        this.x = (frameCount * 2.5) % (pg.width + 120) - 60

        this.y = pg.height * 0.5
            + sin(frameCount * 1.2) * pg.height * 0.28
            + sin(frameCount * 0.45) * 35

        this.angle = atan2(
            this.y - this.previousY,
            this.x - this.previousX
        )

        this.tipX = this.x + cos(this.angle + 90) * 27
        this.tipY = this.y + sin(this.angle + 90) * 27
    }

    display(pg) {
        pg.push()
        pg.translate(this.x, this.y)
        pg.rotate(this.angle + 90)

        // Shadow
        pg.noStroke()
        pg.fill(0, 0, 0, 65)
        pg.ellipse(4, 0, 12, 65)

        // Wooden handle
        pg.stroke(112, 67, 35)
        pg.strokeWeight(10)
        pg.strokeCap(ROUND)
        pg.line(0, -35, 0, 18)

        pg.stroke(214, 155, 83)
        pg.strokeWeight(2)
        pg.line(-2, -30, -2, 10)

        // Metal ferrule
        pg.stroke(185, 184, 157)
        pg.strokeWeight(9)
        pg.line(0, 14, 0, 26)

        pg.stroke(95, 93, 80)
        pg.strokeWeight(1)
        pg.line(-4, 18, 4, 18)
        pg.line(-4, 23, 4, 23)

        // Red paintbrush bristles
        pg.noStroke()
        pg.fill(190, 27, 48)

        pg.beginShape()
        pg.vertex(-5, 25)

        pg.bezierVertex(
            -6, 32,
            -3, 40,
            0, 44
        )

        pg.bezierVertex(
            3, 40,
            6, 32,
            5, 25
        )

        pg.endShape(CLOSE)

        // Wet paint highlight
        pg.fill(242, 105, 116)
        pg.ellipse(-1, 32, 2, 7)

        pg.pop()
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight)
}