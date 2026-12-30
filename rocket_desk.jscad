const jscad = require('@jscad/modeling')
const { cuboid, cylinder, cylinderElliptic, sphere } = jscad.primitives
const { translate, rotateX, rotateZ, rotateY } = jscad.transforms
const { union } = jscad.booleans
const { colorize } = jscad.colors

// Helper studio deak speaker with orange woofer cone
const makeSpeaker = (x, y) => [
    colorize([0.12, 0.13, 0.16], translate([x, y, 19.2], cuboid({ size: [4.2, 4.4, 6.4] }))),
    colorize([0.92, 0.36, 0.08], translate([x, y - 2.25, 18.2], rotateX(Math.PI /2, cylinder({ radius: 1.35, height: 0.25, segments: 18})))),
    colorize([0.2, 0.22, 0.26], translate([x, y - 2.25, 21.0], rotateX(Math.PI / 2, cylinder({ radius: 0.65, height: 0.25, segments: 14}))))
]

const main = () => {
    // --- Studio Floor Tile (top sits at Z = 0) ---
    const floor = colorize([0.18, 0.2, 0.24], translate([0, -6, -0.5], cuboid({ size: [86, 68, 1.0] })))

    // ---Modern Desk (desktop top sits at Z = 16.0) ---
    const deskTop = colorize([0.32, 0.22, 0.15], translate([0, 6, 15.2], cuboid({ size: [60, 26, 1.6] })))
    const deskMat = colorize([0.08, 0.09, 0.12], translate([-2, 3.5, 16.1], cuboid({ size: [34, 15, 0.2] })))
    const deskLegs = [
        colorize([0.12, 0.13, 0.16], translate([-26, 6, 7.2], cuboid({ size: [2.0, 22, 14.4] }))),
        colorize([0.12, 0.13, 0.16], translate([26, 6, 7.2], cuboid({ size: [2.0, 22, 14.4] }))),
        // Subtle rocket-red accent stripe along both legs
        colorize([0.85, 0.16, 0.12], translate([-27.05, 6, 7.2], cuboid({ size: [0.25, 2.0, 13.0] }))),
        colorize([0.85, 0.16, 0.12], translate([27.05, 6, 7.2], cuboid({ size: [0.25, 2.0, 13.0] }))),
        // Rear crossbar stabilizer
        colorize([0.12, 0.13, 0.16], translate([0, 16, 5.5], cuboid({ size: [52, 1.2, 1.8] })))
    ]

    // -- Ultrawide Monitor ---
    const Monitor = [
        colorize([0.14, 0.15, 0.18], translate([-2, 13.2, 16.35], cuboid({ size: [10, 6.2, 0.7] }))),  // base
        colorize([0.14, 0.15, 0.18], translate([-2, 14.6, 21.6], cuboid({ size: [2.0, 1.4, 10.6] }))), // neck
        colorize([0.09, 0.1, 0.13], translate([-2, 12.8, 25.4], cuboid({ size: [30, 1.2, 12.8] }))),   // bezel
        colorize([0.12, 0.42, 0.78], translate([-2, 12.05, 25.4], cuboid({ size: [28.4, 0.25, 11.2] }))), // screen
        colorize([0.95, 0.62, 0.15], translate([-9, 11.85, 26.8], sphere({ radius: 1.5, segments: 14 }))), // tiny planet graphic
        colorize([0.2, 0.85, 0.95], translate([4, 11.85, 24.0], cuboid({ size: [11, 0.15, 0.45] })))     // glowing HUD line
    ] 

    // --- Keyboard & Mouse ---
    const peripherals = [

        colorize([0.1,0.13, 0.16], translate([-4, 1.8, 16.5], cuboid({ size: [14.5, 5.2, 0.7] }))),
        colorize([0.22, 0.82, 0.95], translate([-4, 1.8, 16.92], cuboid({ size: [13.2, 3.8, 0.25] }))), // glowing keys
        colorize([0.95, 0.28, 0.14], translate([-9.4, 3.0, 16.98], cuboid({ size: [1.3, 1.0, 0.25] }))), // ESC key
        colorize([0.12, 0.13, 0.16], translate([7.5, 1.8, 16.6], cuboid({ size: [2.6, 4.2, 0.9] }))), // mouse
        colorize([0.95, 0.28, 0.14], translate([7.5, 2.7, 17.08], cuboid({ size: [0.4, 1.1, 0.2] }))) // scroll wheel
    ]

    // --- Pair of Studio Speakers ---
    const speakers = [
        ...makeSpeaker(-20, 11.5),
        ...makeSpeaker(15.5, 11.5)
    ]

    // --- RGB Gaming PC Tower (right rear corner, X = 23) ---
    const pcTower = [
        colorize([0.1, 0.11, 0.14], translate([23, 10, 22.8], cuboid({ size: [7.5, 14.5, 13.6] }))),
        colorize([0.35, 0.78, 0.95], translate([19.2, 10, 22.8], cuboid({ size: [0.3, 13.2, 12.2] }))),  // glass side
        colorize([0.2, 0.88, 1.0], translate([23, 2.7, 22.8], cuboid({ size: [0.6, 0.25, 11.8] }))),     // front RGB strip
        colorize([0.95, 0.25, 0.15], translate([19.5, 6.2, 22.8], rotateX(Math.PI / 2, cylinder({ radius: 1.8, height: 0.4, segments: 16 })))),  // fan glow
    ]

    // --- Collectible Display Rocket Standing on the Desk (X = -22, Y = 1.5) ---
    const rx = -23
    const ry = 1.5
    const rocket = [
        colorize([0.18, 0.2, 0.24], translate([rx, ry, 16.4], cylinder({ radius: 3.8, height: 0.8, segments: 20 }))),  // launch pad
        colorize([0.95, 0.45, 0.1], translate([rx, ry, 17.5], cylinderElliptic({ height: 1.8, startRadius: [1.5, 1.5], endRadius: [0.6, 0.6], segments: 16 }))), // thrust glow
        colorize([0.95, 0.96, 0.98], translate([rx, ry, 23.2], cylinder({ radius: 1.9, height: 10.0, segments: 24 }))),  // white fuselage
        colorize([0.88, 0.16, 0.12], translate([rx, ry, 25.0], cylinder({ radius: 1.98, height: 1.4, segments: 24 }))),  // red stripe
        colorize([0.88, 0.16, 0.12], translate([rx, ry, 30.8], cylinderElliptic({ height: 5.4, startRadius: [1.9, 1.9], endRadius: [0.1, 0.1], segments: 24 }))),  // nose cone
        colorize([0.2, 0.62, 0.92], translate([rx, ry - 1.85, 22.4], rotateX(Math.PI / 2, cylinder({ radius: 0.72, height: 0.35, segments: 16 })))),  // porthole
        // 3 red rocket fins
        colorize([0.88, 0.16, 0.12], translate([rx, ry, 19.6], cuboid({ size: [6.4, 0.45, 3.6] }))),
        colorize([0.88, 0.16, 0.12], translate([rx, ry, 19.6], rotateZ(Math.PI / 2, cuboid({ size: [6.4, 0.45, 3.6] }))))
    ]

    // --- Rocket-Red & Black Gaming Chair (facing +Y desk)---
    const cx = -2
    const cy = -14
    const chairLegs = [0, 1, 2, 3, 4].map((i) =>
        rotateZ((i * 2 * Math.PI) / 5, translate([0, 4.2, 1.6], cuboid({ size: [1.2, 8.4, 0.8] })))
    )
    const chairBase = translate([cx, cy, 0], union(...chairLegs))
    const chair = [
        colorize([0.12, 0.13, 0.16], chairBase),
        colorize([0.22, 0.24, 0.28], translate([cx, cy, 4.6], cylinder({ radius: 1.0, height: 6.2, segments: 14 }))), // lift cylinder
        colorize([0.12, 0.13, 0.16], translate([cx, cy, 8.2], cuboid({ size: [12.0, 11.4, 1.6] }))),                  // seat
        colorize([0.88, 0.16, 0.12], translate([cx, cy, 8.95], cuboid({ size: [7.6, 9.6, 0.4] }))),                   // red seat inlay
        colorize([0.12, 0.13, 0.16], translate([cx, cy - 5.2, 15.8], rotateX(0.12, cuboid({ size: [11.2, 1.8, 14.5] })))), // backrest
        colorize([0.88, 0.16, 0.12], translate([cx, cy - 4.35, 16.0], rotateX(0.12, cuboid({ size: [5.4, 0.45, 12.2] })))), // red stripe
        colorize([0.16, 0.18, 0.21], translate([cx - 6.4, cy - 0.5, 11.8], cuboid({ size: [1.4, 7.6, 0.9] }))),    // left armrest
        colorize([0.16, 0.18, 0.21], translate([cx + 6.4, cy - 0.5, 11.8], cuboid({ size: [1.4, 7.6, 0.9] }))),     // right armrest
        // High-back racing headrest + red neck pillow
        colorize([0.16, 0.18, 0.21], translate([cx - 1.5, cy - 6.05, 23.2], rotateX(0.12, cuboid({ size: [0.55, 0.55, 2.2] })))),
        colorize([0.16, 0.18, 0.21], translate([cx + 1.5, cy - 6.05, 23.2], rotateX(0.12, cuboid({ size: [0.55, 0.55, 2.2] })))),
        colorize([0.12, 0.13, 0.16], translate([cx, cy - 6.2, 24.9], rotateX(0.12, cuboid({ size: [6.8, 1.7, 3.8] })))),
        colorize([0.88, 0.16, 0.12], translate([cx, cy - 5.2, 24.7], rotateX(0.12, cuboid({ size: [4.8, 0.9, 2.0] }))))
    ]   
    
    // --- RGB Headset Stand & Gaming Headphones (front-right corner: X = 2.15, Y = -2.2) ---
    const hx = 21.5
    const hy = -2.2
    const headsetStand = [
        // Stand base, RGB cyan ring, post & top hook
        colorize([0.12, 0.13, 0.16], translate([hx, hy, 16.3], cylinder({ radius: 2.8, height: 0.6, segments: 20 }))),
        colorize([0.2, 0.88, 1.0], translate([hx, hy, 16.65], cylinder({ radius: 2.55, height: 0.15, segments: 20 }))),
        colorize([0.16, 0.18, 0.21], translate([hx, hy + 0.5, 20.6], cuboid({ size: [0.65, 0.65, 8.2] }))),
        colorize([0.16, 0.18, 0.21], translate([hx, hy - 0.35, 24.4], cuboid({ size: [1.6, 2.0, 0.45] }))),
        // Headphones: headband top, side arms & earcups
        colorize([0.88, 0.16, 0.12], translate([hx, hy - 0.45, 24.9], cuboid({ size: [4.8, 1.4, 0.55] }))),
        colorize([0.12, 0.13, 0.16], translate([hx - 2.35, hy - 0.4, 22.8], cuboid({ size: [0.45, 1.2, 4.0] }))),
        colorize([0.12, 0.13, 0.16], translate([hx + 2.35, hy - 0.45, 22.8], cuboid({ size: [0.45, 1.2, 4.0] }))),
        // Left & right earcups + rocket rocket-red Cushions
        colorize([0.12, 0.13, 0.16], translate([hx - 2.45, hy - 0.45, 20.4], rotateY(Math.PI / 2, cylinder({ radius: 1.45, height: 0.9, segments: 18 })))),
        colorize([0.12, 0.13, 0.16], translate([hx + 2.45, hy - 0.45, 20.4], rotateY(Math.PI / 2, cylinder({ radius: 1.45, height: 0.9, segments: 18 })))),
        colorize([0.88, 0.16, 0.12], translate([hx - 1.9, hy - 0.45, 20.4], rotateY(Math.PI / 2, cylinder({ radius: 1.15, height: 0.4, segments: 16 })))),
        colorize([0.88, 0.16, 0.12], translate([hx + 1.9, hy - 0.45, 20.4], rotateY(Math.PI / 2, cylinder({ radius: 1.15, height: 0.4, segments: 16 })))),
        // Tiny boom mic curving forward on the left earcup
        colorize([0.15, 0.17, 0.2], translate([hx - 2.6, hy - 1.9, 19.6], cuboid({ size: [0.25, 2.4, 0.25] })))
    ]

    return [
        floor,
        deskTop,
        deskMat,
        ...deskLegs,
        ...Monitor,
        ...peripherals,
        ...speakers,
        ...pcTower,
        ...rocket,
        ...chair,
        ...headsetStand
    ]
}

module.exports = { main }