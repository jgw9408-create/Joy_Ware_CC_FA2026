class PaintBrush {
    constructor() {
        this.x = -60
        this.y = 0
        this.tipX = this.x
        this.tipY = this.y

        this.target = null
        this.petalIndex = 0
        this.phase = "searching"
        this.timer = 0
        this.angle = 0
    }

    move(flowers) {
        // Find a flower that still has white petals
        if (this.phase === "searching") {
            let available = flowers.filter(f =>
                f.petals.some(p => p.painted < 1)
            )

            if (available.length > 0) {
                this.target = random(available)
                this.petalIndex = 0
                this.phase = "approaching"
            }
        }

        if (this.target) {
            // Move toward the chosen rose
            let targetX = this.target.x
            let targetY = this.target.y - 45

            if (this.phase === "approaching") {
                this.x = lerp(this.x, targetX, 0.045)
                this.y = lerp(this.y, targetY, 0.045)

                if (dist(this.x, this.y, targetX, targetY) < 12) {
                    this.phase = "painting"
                    this.timer = 0
                }
            }

            // Paint petals individually in sequence
            if (this.phase === "painting") {
                this.timer++

                let unpainted = this.target.petals.filter(
                    p => p.painted < 1
                )

                if (unpainted.length > 0) {
                    let petal = unpainted[this.petalIndex % unpainted.length]

                    let a = this.target.rotations + petal.angle

                    // Follow the petal's position
                    let px = this.target.x +
                        cos(a) * (petal.radius + petal.length * 0.25) *
                        this.target.size

                    let py = this.target.y +
                        sin(a) * (petal.radius + petal.length * 0.25) *
                        this.target.size

                    this.x = lerp(this.x, px, 0.12)
                    this.y = lerp(this.y, py, 0.12)

                    // Gradually turn this petal red
                    if (this.timer % 2 === 0) {
                        petal.painted = min(1, petal.painted + 0.035)
                    }

                    // Move to the next petal after a short pause
                    if (petal.painted >= 1) {
                        this.petalIndex++
                        this.timer = 0
                    }
                } else {
                    // This rose is finished; choose another
                    this.phase = "leaving"
                }
            }

            if (this.phase === "leaving") {
                this.target = null
                this.phase = "searching"
            }
        }

        // Angle the bristles toward the direction of movement
        this.angle = lerp(
            this.angle,
            atan2(
                this.y - this.tipY,
                this.x - this.tipX
            ),
            0.15
        )

        this.tipX = this.x + cos(this.angle + 90) * 27
        this.tipY = this.y + sin(this.angle + 90) * 27
    }

    display() {
        push()
        translate(this.x, this.y)
        rotate(this.angle + 90)

        // Wooden handle
        stroke(112, 67, 35)
        strokeWeight(10)
        strokeCap(ROUND)
        line(0, -35, 0, 18)

        // Handle highlight
        stroke(214, 155, 83)
        strokeWeight(2)
        line(-2, -30, -2, 10)

        // Metal ferrule
        stroke(185, 184, 157)
        strokeWeight(9)
        line(0, 14, 0, 26)

        // Red bristles
        noStroke()
        fill(190, 27, 48)

        beginShape()
        vertex(-5, 25)
        bezierVertex(-6, 32, -3, 40, 0, 44)
        bezierVertex(3, 40, 6, 32, 5, 25)
        endShape(CLOSE)

        // Wet paint highlight
        fill(255, 130, 140)
        circle(-1, 32, 3)

        pop()
    }
}
