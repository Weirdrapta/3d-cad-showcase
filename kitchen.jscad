const jscad = require('@jscad/modeling')
const { cuboid, roundedCuboid, cylinder, sphere } = jscad.primitives
const { translate, rotateX, rotateY } = jscad.transforms
const { union, subtract } = jscad.booleans
const { colorize } = jscad.colors

// Helper: modern bar stool resting on Z = 0
const makeStool = (x, y) => {
    const frame = [0.14, 0.16, 0.19]
    const brass = [0.85, 0.68, 0.28]
    const leather = [0.58, 0.32, 0.16]
    return [
        colorize(frame, translate([x - 1.8, y - 1.8, 5.2], cuboid({ size: [0.45, 0.45, 10.4] }))),
        colorize(frame, translate([x + 1.8, y + 1.8, 5.2], cuboid({ size: [0.45, 0.45, 10.4] }))),
        colorize(frame, translate([x - 1.8, y + 1.8, 5.2], cuboid({ size: [0.45, 0.45, 10.4] }))),
        colorize(frame, translate([x + 1.8, y + 1.8, 5.2], cuboid({ size: [0.45, 0.45, 10.4] }))),
        // Brass footrest ring bars
        colorize(brass, translate([x, y - 1.8, 3.2], cuboid({ size: [3.8, 0.3, 0.3] }))),
        colorize(brass, translate([x, y + 1.8, 3.2],cuboid({ size: [3.8, 0.3, 0.3] }))),
        // Plush leather seat & low backrest
        colorize(leather, translate([x, y, 10.8], roundedCuboid({ size: [5.4, 5.0, 1.3], roundRadius: 0.45, segments: 10 }))),
        colorize(leather, translate([x,y - 2.1, 13.0], roundedCuboid({ size:[5.2, 0.9, 3.0], roundRadius: 0.35, segments: 8})))
    ]
}

// Helper: hanging pendant lamp over the island 
const makePendant = (x, y) => [
    colorize([0.12, 0.13, 0.16], translate([x, y, 36.5], cuboid({ size: [0.3, 0.3, 8.0] }))),
    colorize([0.14, 0.16, 0.19], translate([x, y, 31.8], cylinder({ radius: 2.3, height: 2.0, segments: 18 }))),
    colorize([0.98, 0.85, 0.45], translate([x, y, 30.6], sphere({ radius: 0.95, segments: 14 })))
]

const main = () => {
    const wallCream = [0.95, 0.93, 0.89]
    const cabinetNavy = [0.16, 0.24, 0.34]
    const quartzWhite = [0.96, 0.96, 0.95]
    const steel = [0.76, 0.79, 0.83]
    const darkMetal = [0.13, 0.14, 0.17]
    const brass = [0.85, 0.68, 0.28]
    const woodWarm = [0.58, 0.38, 0.2]

    // --- Floor & Open-Corner Studio Walls (top of floor at Z = 0) ---
    const room = [
        colorize([0.78, 0.77, 0.74], translate([0, 2, -0.6], cuboid({ size: [92, 62, 1.2] }))),
        colorize(wallCream, translate([0, 32, 20], cuboid({ size: [92, 2.0, 40] }))),
        colorize(wallCream, translate([-45, 2, 20], cuboid({ size: [2.0, 62, 40] }))),
        // Subtle dark sage/slate backsplash band behind countertop
        colorize([0.34, 0.42, 0.44], translate([5, 30.7, 20.4], cuboid({ size: [74, 0.5, 9.6] }))) 
    ]

    // --- Double-Door Stainless Refrigerator (left corner) ---
    const fridge = [
        colorize(steel, translate([-36, 23, 15.5], cuboid({ size: [15.5, 14.5, 31.0] }))),
        colorize(darkMetal, translate([-36, 15.65, 15.5], cuboid({ size: [0.35, 0.25, 30.6] }))),   // Door seam
        colorize(steel, translate([-37.2, 15.1, 18.0], cuboid({ size: [0.55, 0.7, 9.0] }))),        // Left handle
        colorize(steel, translate([-34.8, 15.1, 18.0], cuboid({ size: [0.55, 0.7, 9.0] }))),        // right handle
        // Water dispensar recess on the left door
        colorize(darkMetal, translate([-40.2, 15.6, 18.5], cuboid({ size: [3.2, 0.3, 4.4] })))
    ]

    // --- Back Base Cabinets & White Quartz Countertop ---
    const backCounter = [
        colorize(cabinetNavy, translate([9, 24.5, 7.2], cuboid({ size: [72, 13.0, 14.4] }))),
        colorize(quartzWhite, translate([9, 24.2, 15.1], cuboid({ size: [73.2, 13.8, 1.4] }))),
        // Brass drawer & cabinet handles 
        ...[-18, -8, 16, 26, 36].map((x) =>
        colorize(brass, translate([x, 17.7, 11.4], cuboid({ size: [3.6, 0.45, 0.4] })))
        ),
        ...[-18, -8, 16, 26, 36].map((x) =>
            colorize(brass, translate([x, 17.7, 6.2], cuboid({ size: [3.6, 0.45, 0.4] })))
        )
    ]

    // --- Built-in Gas Stove, Oven & Chimney Range Hood ---
    const stove = [
        colorize(darkMetal, translate([4, 24.2, 15.95], cuboid({ size: [14.0, 11.2, 0.4] }))), // cooktop
        // 4 burner rings
        ...[[-0.5, 21.8], [8.5, 21.8], [-0.5, 26.5], [8.5, 26.5]].map(([x,y]) =>
            colorize(steel, translate([x, y, 16.3], cylinder({ radius: 1.45, height: 0.35, segments: 18})))
        ),
        // Oven front door with glass window & brass handle
        colorize(steel, translate([4, 17.8, 7.0], cuboid({ size: [13.2, 0.6, 12.2] }))),
        colorize(darkMetal, translate([4, 17.4, 6.6], cuboid({ size: [9.6, 0.35, 6.8] }))),
        colorize(brass, translate([4, 17.0, 11.6], cuboid({ size: [9.2, 0.5, 0.5] }))),
        // Stainless chimney range hood above stove
        colorize(steel, translate([4, 25.0, 29.2], cuboid({ size: [14.8, 11.2, 2.2] }))),
        colorize(steel, translate([4, 27.6, 35.0], cuboid({ size: [5.4, 6.0, 9.8] })))
    ]

    // --- Upper Floating Wall Cabinets & Warm Wood Shelf ---
    const upperCabinets = [
        colorize(cabinetNavy, translate([-18, 27.2, 30.8], cuboid({ size: [22, 7.6, 11.2] }))),
        colorize(cabinetNavy, translate([26, 27.2, 30.8], cuboid({ size: [24, 7.6, 11.2] }))),
        // Brass vertical pulls
        colorize(brass, translate([-12, 23.2, 27.8], cuboid({ size: [0.35, 0.45, 3.0] }))),
        colorize(brass, translate([19, 23.2, 27.8], cuboid({ size: [0.35, 0.45, 3.0] }))),
        // Open Wood floating shelf accents below upper cabinets
        colorize(woodWarm, translate([-18, 27.8, 22.8], cuboid({ size: [19, 5.2, 0.7] }))),
        colorize(woodWarm, translate([26, 27.8, 22.8], cuboid({ size: [21, 5.2, 0.7] })))
    ]

    // ---Centre Kitchen Island with Recessed Sink, Faucet & Fruit Bowl ---
    const islandTopSolid = translate([4, -3.5, 15.1], cuboid({ size: [40, 16.5, 1.4] }))
    const sinkHole = translate([0, -2.5, 15.1], cuboid({ size: [11.0, 8.0, 2.0] }))
    const islandTop = colorize(quartzWhite, subtract(islandTopSolid, sinkHole))

    const island = [
        colorize(cabinetNavy, translate([4, -1.5, 7.2], cuboid({ size: [38.2, 12.2, 14.4] }))),
        islandTop,
        // Stainless steel sink basin floor & walls
        colorize(steel, translate([0, -2.5, 13.6], cuboid({ size: [11.2, 8.2, 0.5] }))),
        // Gooseneck faucet
        colorize(brass, translate([0, 2.2, 17.8], cylinder({ radius: 0.42, height: 4.8, segments: 12 }))),
        colorize(brass, translate([0, 0.2, 20.1], rotateX(Math.PI / 2, cylinder({ radius: 0.42, height: 4.2, segments: 12 })))),
        colorize(brass, translate([0, -1.8, 19.3], cylinder({ radius: 0.35, height: 1.8, segments: 12 }))),
        // Ceramic bowl with colorful fruit on the island 
        colorize([0.92, 0.9, 0.86], translate([15.5, -2.5, 16.5], cylinder({ radius: 2.6, height: 1.4, segments: 18 }))),
        colorize([0.88, 0.18, 0.14], translate([14.6, -2.8, 17.4], sphere({ radius: 0.95, segments: 12 }))),
        colorize([0.96, 0.56, 0.1], translate([16.3, -2.1, 17.4], sphere({ radius: 0.95, segments: 12 }))),
        colorize([0.32, 0.72, 0.22], translate([15.3, -1.4, 17.4], sphere({ radius: 0.9, segments: 12 })))
    ]

    // --- 3 Modern Bar Stools & 3 Hanging Pendant Lights ---
    const stools = [
        ...makeStool(-7, -11.8),
        ...makeStool(4, -11.8),
        ...makeStool(15, -11.8)
    ]
    const pendants = [
        ...makePendant(-7, -3.5),
        ...makePendant(4, -3.5),
        ...makePendant(15, -3.5)
    ]

    return [
        ...room,
        ...fridge,
        ...backCounter,
        ...stove,
        ...upperCabinets,
        ...island,
        ...stools,
        ...pendants
    ]
}

module.exports = { main }