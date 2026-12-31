const jscad = require('@jscad/modeling')
const { cuboid, roundedCuboid, cylinder, sphere } = jscad.primitives
const { translate, rotateX, rotateY, rotateZ } = jscad.transforms
const { subtract } = jscad.booleans
const { colorize } = jscad.colors

// --- Color Palette ---
const floorOak  =[0.64, 0.47, 0.30]
const wallCream =[0.93, 0.90, 0.85]
const trimWhite =[0.96, 0.95, 0.93]
const walnut    =[0.34, 0.21, 0.12]
const darkMetal =[0.14, 0.15, 0.17]
const brass     =[0.80, 0.64, 0.28]
const sageSofa  =[0.36, 0.46, 0.38]
const rugCream  =[0.82, 0.77, 0.69]
const mustard   =[0.86, 0.64, 0.18]
const terracotta=[0.76, 0.36, 0.24]
const leafGreen =[0.22, 0.48, 0.24]
const ceramic   =[0.94, 0.92, 0.88]
const glassTint =[0.62, 0.82, 0.96, 0.38]
const lampGlow  =[1.00, 0.88, 0.58]

const makePlant=(x, y, scale = 1) => [
    //Ceramic pot & soil
    colorize(ceramic, translate([x, y, 2.8 * scale], cylinder({ radius: 2.6 * scale, height: 5.6 * scale, segments: 20 }))),
    colorize([0.24, 0.16, 0.10], translate([x, y, 5.4 * scale], cylinder({ radius: 2.2 * scale, height: 0.5 * scale, segments: 18 }))),
    // Stems & layered leaves
    colorize(leafGreen, translate([x, y, 7.6 * scale], cylinder({ radius: 0.22 * scale, height: 4.5 * scale, segments: 8}))),
    colorize(leafGreen, translate([x - 1.5 * scale, y + 0.6 * scale, 9.2 * scale], rotateY(-0.55, sphere({ radius: 2.0 * scale, segments: 12 })))),
    colorize([0.28, 0.56, 0.28], translate([x + 1.4 * scale, y - 0.5 * scale, 9.6 * scale], rotateY(0.55, sphere({ radius: 1.9 * scale, segments: 12 })))),
    colorize(leafGreen, translate([x + 0.3 * scale, y + 1.5 * scale, 10.6 * scale], rotateX(-0.4, sphere({ radius: 1.75 * scale, segments: 12 })))),
    colorize([0.32, 0.60, 0.30], translate([x - 0.4 * scale, y - 1.2 * scale, 11.2 * scale], sphere({ radius: 1.55 * scale, segments: 12 }))) 
]

const main = () => {
    //--- Open-Corner Room (floor top at Z = 0)---
    const leftWallSolid = translate([-45, 0, 19], cuboid({ size: [2.0, 72, 38] }))
    const windowHole = translate([-45, 2, 20], cuboid({ size: [4.0, 26, 18] }))
    const leftWall = subtract(leftWallSolid, windowHole)

const room = [
    colorize(floorOak, translate([0, 0, -0.6], cuboid({ size: [92, 72, 1.2] }))),
    colorize(wallCream, translate([0, 35, 19], cuboid({ size: [92, 2.0, 38] }))),
    colorize(wallCream, leftWall),
    // Baseboards
    colorize(trimWhite, translate([0, 33.85, 0.9], cuboid({ size: [90, 0.4, 1.8] }))),
    colorize(trimWhite, translate([-43.85, 0, 0.9], cuboid({ size: [0.4, 70, 1.8] }))),
    // Window frame, glass & linen curtains
    colorize(darkMetal, translate([-44.2, 2, 28.8], cuboid({ size: [1.0, 26.8, 0.7] }))),
    colorize(darkMetal, translate([-44.2, 2, 11.2], cuboid({ size: [1.0, 26.8, 0.7] }))),
    colorize(darkMetal, translate([-44.2, 2, 20], cuboid({ size: [0.6, 0.5, 17.6] }))),
    colorize(glassTint, translate([-44.6, 2, 20], cuboid({ size: [0.25, 25.6, 17.2] }))),
    colorize([0.88, 0.84, 0.78], translate([-42.8, -11.6, 17.5], cuboid({ size: [1.6, 4.2, 33] }))),
    colorize([0.88, 0.84, 0.78], translate([-42.8, 15.6, 17.5], cuboid({ size: [1.6, 4.2, 33] }))),
    colorize(brass, translate([-42.8, 2, 34.4], rotateX(Math.PI / 2, cylinder({ radius: 0.3, height: 34, segments: 10 } )))),
    // Woven area rug
    colorize(rugCream, translate([3, 0, 0.12], cuboid({ size: [50, 34, 0.24] }))),
    colorize([0.74, 0.68, 0.59], translate([3, 0, 0.25], cuboid({ size: [45, 29, 0.04] })))
]

// --- Feature TV Wall: Walnut Slats, Floating Console & 65"TV ---
const slats = []
    for(let x = -18; x <= 28; x +=2.4) {
        slats.push(colorize(walnut, translate([x, 33.7, 21.5], cuboid({ size: [1.1, 0.65, 23] }))))
    }

    const tvWall = [
        ...slats,
        // Floating media console
        colorize(walnut, translate([4, 30.2, 8.2], cuboid({ size: [48, 7.6, 5.2] }))),
        colorize(darkMetal, translate([4, 26.35, 8.2], cuboid({ size: [0.25, 0.2, 4.6] }))),
        colorize(darkMetal, translate([-12, 26.35, 8.2], cuboid({ size: [0.25, 0.2, 4.6] }))),
        colorize(darkMetal, translate([20, 26.5, 8.2], cuboid({ size: [0.25, 0.2, 4.6] }))),
        // Brass handles 
        ...[-14, -10, 2, 6, 18, 22].map((x) =>
        colorize(brass, translate([x, 26.15, 8.6], cuboid({ size: [2.0, 0.3, 0.35] })))
        ),
        // Soundbar
        colorize(darkMetal, translate([4, 29.2, 11.4], cuboid({ size: [22, 2.2, 1.3] }))),
        // 65" TV bezel & subtle glowing screen 
        colorize(darkMetal, translate([4, 32.8, 22.0], cuboid({ size: [30, 0.9, 17.2] }))),
        colorize([0.16, 0.28, 0.42], translate([4, 32.28, 22.0], cuboid({ size: [28.6, 0.15, 15.8] }))),
        // Warm LED glow strip behind TV
        colorize(lampGlow, translate([4, 33.3, 22.0], cuboid({ size: [27, 0.18, 14.5] })))
    ]

    // --- L-Shaped Sectional Sofa & Throw Pillows ---
    const sofa = [
        // Wooden legs
        ...[[-21, -18], [-21, -6], [-21, 6], [-10, 6], [6, -18], [22, -18], [22, -6]].map(([x, y]) =>
            colorize(walnut, translate([x, y, 0.85], cylinder({ radius: 0.55, height: 1.7, segments: 10 })))
        ),
        //Main base + chair base
        colorize(sageSofa, translate([2, -12, 2.6], cuboid({ size: [44, 14, 1.9] }))),
        colorize(sageSofa, translate([-15.5, 0, 2.6], cuboid({ size: [13, 14, 1.9] }))),
        // Backrest & side arms
        colorize(sageSofa, translate([2, -17.6, 8.0], roundedCuboid({ size: [44, 3.6, 9.2], roundRadius: 0.9, seaments: 10 }))),
        colorize(sageSofa, translate([22.5, -12, 6.2], roundedCuboid({ size: [3.2, 14, 6.0], roundRadius: 0.9, segments: 10 }))),
        colorize(sageSofa, translate([-20.5, -5.5, 6.2], roundedCuboid({ size: [3.2, 26.5, 6.0], roundRadius: 0.9, segments: 10 }))),
        // Seat cushions 
        colorize([0.40, 0.51, 0.42], translate([-14.5, -5.5, 4.9], roundedCuboid({ size: [11.5, 22.0, 2.8], roundRadius: 0.8, segments: 10 }))),
        colorize([0.40, 0.51, 0.42], translate([-2.0, -10.8, 4.9], roundedCuboid({ size: [12.5, 11.4, 2.8], roundRadius: 0.8, segments: 10 }))),
        colorize([0.40, 0.51, 0.42], translate([10.5, -10.8, 4.9], roundedCuboid({ size: [12.0, 11.4, 2.8], roundRadius: 0.8, segments: 10 }))),
        colorize([0.40, 0.51, 0.42], translate([18.5, -10.8, 4.9], roundedCuboid({ size: [6.0, 11.4, 2.8], roundRadius: 0.8, segments: 10 }))),
        // Back cushions 
        ...[-13.5, -2.0, 9.5, 17.5].map((x) =>
        colorize([0.42, 0.53, 0.44], translate([x, -14.8, 9.2], rotateX(-0.18, roundedCuboid({ size: [10.6, 2.6, 6.2], roundRadius: 0.8, segments: 10 }))))
        ),
        // Mustard & terracotta throw pillows
        colorize(mustard, translate([-16.8, -12.8, 8.2], rotateZ(0.42, rotateX(-0.22, roundedCuboid({ size: [4.6, 1.5, 4.6], roundRadius: 0.55, segments: 10 }))))),
        colorize(terracotta, translate([-13.2, -13.2, 8.0], rotateZ(0.18, rotateX(-0.22, roundedCuboid({ size: [4.2, 1.4, 4.2], roundRadius: 0.55, segments: 10 }))))),
        colorize(terracotta, translate([19.2, -12.6, 8.2], rotateZ(-0.45, rotateX(-0.22, roundedCuboid({ size: [4.6, 1.5, 4.6], roundRadius: 0.55, segments: 10 }))))),
        colorize(mustard, translate([16.0, -13.0, 8.0], rotateZ(-0.20, rotateX(-0.22, roundedCuboid({ size: [4.0, 1.4, 4.0], roundRadius: 0.55, segments: 10 }))))
        )
    ]

    // --- Glass & Walnut Coffee Table ---
    const coffeeTable = [
        ...[[-2.5, -0.5], [14.5, -0.5], [-2.5, 9.5], [14.5, 9.5]].map(([x, y]) =>
        colorize(walnut, translate([x, y, 2.6], cylinder({ radius: 0.45, height: 5.2, segments: 12 })))
        ),
        colorize(walnut, translate([6, 4.5, 5.1], cuboid({ size: [18.5, 11.4, 0.55] }))),
        colorize(glassTint, translate([6, 4.5, 5.55], cuboid({ size: [17.4, 10.2, 0.32] }))),
        // Tray, art book & candle
        colorize(walnut, translate([3.2, 4.5, 5.9], cuboid({ size: [6.5, 4.6, 0.4] }))),
        colorize(ceramic, translate([1.8, 4.5, 6.7], cylinder({ radius: 0.75, height: 1.4, segments: 14 }))),
        colorize(lampGlow, translate([1.8, 4.5, 7.42], cylinder({ radius: 0.42, height: 0.12, segments: 12 }))),
        colorize([0.22, 0.34, 0.46], translate([9.8, 4.8, 6.0], cuboid({ size: [5.2, 3.8, 0.6] })))
    ]

    // --- Arch Floor Lamp (right side of sofa) ---
    const lamp =[
        colorize(darkMetal, translate([29, -14, 0.45], cylinder({ radius: 2.8, height: 0.9, segments: 20 }))),
        colorize(brass, translate([29, -14, 14.5], cylinder({ radius: 0.28, height: 28, segments: 10 }))),
        colorize(brass, translate([25.2, -11.5, 28.2], rotateZ(-0.58, rotateY(Math.PI / 2, cylinder({ radius: 0.25, height: 9.2, segments: 10 }))))),
        colorize(brass, translate([21.4, -9.0, 25.4], cylinder({ radius: 2.8, height: 3.4, segments: 20 }))),
        colorize(lampGlow, translate([21.4, -9.0, 23.8], sphere({ radius: 1.35, segments: 14 })))
    ]

    // --- Potted Indoor Plants ---
    const plants = [
        ...makePlant(-33, 27, 1.15),
        ...makePlant(36, 27, 1.0)
    ]

    return [
        ...room,
        ...tvWall,
        ...sofa,
        ...coffeeTable,
        ...lamp,
        ...plants
    ]
}

module.exports = { main }