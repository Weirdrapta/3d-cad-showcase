const jscad = require('@jscad/modeling')
const { cuboid, cylinder, sphere, polygon } = jscad.primitives
const { translate, rotateX, rotateY, rotateZ } = jscad.transforms
const { union, subtract } = jscad.booleans
const { colorize } = jscad.colors
const { extrudeLinear } = jscad.extrusions

// Helper: modern dark-framed window with vertical mullion
const makeWindow = (pos, w, h, onXWall) => {
    const frame = onXWall ? [0.8, w + 1.2, h + 1.2] : [w + 1.2, 0.8, h + 1.2]
    const glass = onXWall ? [1.1, w, h] : [w, 1.1, h]
    const bar = onXWall ? [1.3, 0.55, h] : [0.55, 1.3, h]

    return [
        colorize([0.14, 0.16, 0.19], translate(pos, cuboid({ size: frame }))),
        colorize([0.24, 0.56, 0.78], translate(pos, cuboid({ size: glass }))),
        colorize([0.14, 0.16, 0.19], translate(pos, cuboid({ size: bar })))
    ]
}

// Helper: modern garage door with horizontal panels
const makeGarageDoor = (x, y, z) => {
    const door = colorize([0.22, 0.24, 0.27], translate([x, y, z], cuboid({ size: [9.5, 0.7, 9.2] })))
    const lines = [-2.6, 0, 2.6].map((dz) =>
    colorize([0.12, 0.13, 0.15], translate([x, y - 0.35, z + dz], cuboid({ size: [9.4, 0.25, 0.3] })))
)
return [door, ...lines]
}

// Helper: luxury reclining poolside sun lounger + pillow
const makeLounger = (x, y) => {
    const frame = colorize([0.42, 0.26, 0.14], translate([x, y, 2.05], cuboid({ size: [4.2, 6.2, 0.5] })))
    const seat = colorize([0.97, 0.96, 0.94], translate([x, y - 0.9, 2.48], cuboid({ size: [3.8, 4.2, 0.42] })))
    const backFrame = colorize(
        [0.42, 0.26, 0.14],
        translate([x, y + 2.0, 3.0], rotateX(0.55, cuboid({ size: [4.2, 2.8, 0.35] })))
    )
    const backCushion = colorize(
        [0.97, 0.96, 0.94],
        translate([x, y + 1.85, 3.25], rotateX(0.55, cuboid({ size: [3.8, 2.6, 0.4] })))
    )
    const pillow = colorize(
        [0.14, 0.58, 0.78],
        translate([x, y + 2.55, 3.85], rotateX(0.55, cuboid({ size: [3.0, 0.85, 0.45] })))
    )
    return[frame, seat, backFrame, backCushion, pillow]
}

//helper: small poolside side table
const makeSideTable = (x,y) => [
    colorize([0.16, 0.18, 0.21], translate([x, y, 2.55], cylinder({ radius: 0.45, height: 1.5, segments: 12} ))),
    colorize([0.88, 0.87, 0.84], translate([x, y, 3.55], cylinder({ radius: 1.45, height: 0.25, segments: 18} ))),
    colorize([0.18, 0.78, 0.88], translate([x + 0.35, y - 0.2, 3.72], cylinder({ radius: 0.22, height: 0.55, segments: 10 })))
]

// Helper: landscape tree
const makeTree = (x, y, s) => {
    const trunk = colorize(
        [0.36, 0.23, 0.13],
        translate([x, y, 1 + 4.5 * s], cylinder({ radius: 0.9 * s, height: 9 * s, segments: 12 }))
    )
    const leaves = colorize(
        [0.17, 0.46, 0.2],
        union(
            translate([x, y, 1 + 10.5 * s], sphere({ radius: 4.5 * s, segments: 14 })),
            translate([x - 2.2 * s, y + 1.6 * s, 1 + 9.2 * s], sphere({ radius: 3.3 * s, segments: 12 })),
            translate([x + 2.2 * s, y - 1.4 * s, 1 + 9.2 * s], sphere({ radius: 3.3 * s, segments: 12 }))
        )
    )
    return [trunk, leaves]
} 

const main = () => {
    // --- Estate Lawn & Driveway ---
    const lawn = colorize([0.25, 0.54, 0.26], translate([0, 0, .5], cuboid({ size: [150, 120, 1.0] })))
    const driveway = colorize([0.62, 0.63, 0.65], translate([23, -39, 1.18], cuboid({ size: [24, 42, 0.36] })))
    const frontWalk = colorize([0.74, 0.74, 0.72], translate([-8, -39, 1.18], cuboid({ size: [12, 42, 0.36] })))
    
    // --- Ground Floor Living Wing ---
    const groundMain = colorize([0.95, 0.93, 0.89], translate([-20, 0, 8.0], cuboid({ size: [60, 36, 14] })))

    // Warm cedar wood feature wall around the front entrance 
    const woodWall = colorize([0.52, 0.32, 0.17], translate([-8, -18.2, 8.0], cuboid({ size: [15, 0.6, 13.6] })))

    // Front double door, handles, steps & canopy
    const FrontDoor = colorize([0.32, 0.18, 0.1], translate([-8, -18.5, 6.2], cuboid({ size: [8.4, 0.6, 10.2] })))
    const handleL = colorize([0.92, 0.78, 0.28], translate([-8.6, -18.9, 6.0], cuboid({ size: [0.3, 0.3, 2.6] })))
    const handleR = colorize([0.92, 0.78, 0.28], translate([-7.4, -18.9, 6.0], cuboid({ size: [0.3, 0.3, 2.6] })))
    const entryStep1 = colorize([0.7, 0.7, 0.68], translate([-8, -21, 1.4], cuboid({ size: [14, 6, 0.8] })))
    const entryStep2 = colorize([0.74, 0.74, 0.72], translate([-8, -24.5, 1.2], cuboid({ size:  [14, 3, 0.4] })))
    const entryCanopy = colorize([0.16, 0.18, 0.21], translate([-8, -21.5, 12.2], cuboid({ size: [16, 7.5, 0.9] })))
    const entryColl = colorize([0.18, 0.2, 0.23], translate([-15.2, -24.5, 6.7], cuboid({ size: [0.9, 0.9, 11.2] })))
    const entryColR = colorize([0.18, 0.2, 0.23], translate([-0.8, -24.5, 6.7], cuboid({ size: [0.9, 0.9, 11.2] })))

    // --- Right-Wing Double Garage ---
    const garage = colorize([0.91, 0.9, 0.87], translate([23, -5, 7.75], cuboid({ size: [26, 26, 13.5] })))
    const garageDoors = [ 
        ...makeGarageDoor(17.2, -18.1, 5.7), 
        ...makeGarageDoor(28.8, -18.1, 5.7)
    ]

    // --- Mid-Level Charcoal Architectural Slabs ---
    const midSlabMain = colorize([0.17, 0.19, 0.22], translate([-20, 0, 15.25], cuboid({ size: [64, 40, 1.5] })))
    const midSlabGarage = colorize([0.17, 0.19, 0.22], translate([23, -5, 15.25], cuboid({ size: [28, 28, 1.5] })))

    // --- Upper floor (4-Bedroom Wing) ---
    const upperMain = colorize([0.97, 0.96, 0.93], translate([-22, 1, 22.25], cuboid({ size: [56, 32, 12.5] })))
    const masterBay = colorize([0.9, 0.88, 0.84], translate([-34, -18, 22.5], cuboid({ size: [24, 8, 12.0] })))
    const mainRoof = colorize([0.15, 0.17, 0.2], translate([-22, 0, 29.4], cuboid({ size: [64, 42, 1.8] })))

    // Front glass balcony railing 
    const frontRail = colorize([0.42, 0.74, 0.92, 0.55], translate([-9, -19.2, 17.8], cuboid({ size: [24, 0.4, 3.6] })))

    // --- Rooftop Garage Terrace & Modern pergola ---
    const terraceWood = colorize([0.55, 0.36, 0.2], translate([23, -5, 16.1], cuboid({ size: [24, 24, 0.2] })))
    const terraceEastRail = translate([36.2, -5, 17.8], cuboid({ size: [0,4, 26.8, 3.6] }))
    const terraceEastGap = translate([36.2, -5, 17.8], cuboid({ size: [1.5, 6.4, 4.5] }))
    
    const terraceRails = [
        colorize([0.42, 0.74, 0.92, 0.55], subtract(terraceEastRail, terraceEastGap)),
        colorize([0.42, 0.74, 0.92, 0.55], translate([23, -18.2, 17.8], cuboid({ size: [26.8, 0.4, 3.6] }))),
        colorize([0.42, 0.74, 0.92, 0.55], translate([23, 8.2, 17.8], cuboid({ size: [26.8, 0.4, 3.6] })))
    ]
    const pergolaPosts = [
        [13, -14], [32, -14], [13, 4], [32, 4]
    ].map(([x, y]) => colorize([0.16, 0.18, 0.21], translate([x, y, 20.5], cuboid({ size: [0.9, 0.9, 8.8] }))))
    const pergolaBeams = [
        colorize([0.16, 0.18, 0.21], translate([22.5, -14, 25.0], cuboid({ size: [21, 0.9, 0.9] }))),
        colorize([0.16, 0.18, 0.21], translate([22.5, 4, 25.0], cuboid({ size: [21, 0.9, 0.9] })))
    ]
    const pergolaSlats = [-11, -8, -5, -2, 1].map((y) => 
     colorize([0.52, 0.34, 0.18], translate([22.5, y, 25.2], cuboid({ size: [20, 0.8, 0.5] })))
    )

    //--- Windows (Ground Floor + All 4 Bedrooms Upstairs) ---
    const windows = [
        // Ground floor front & side
        ...makeWindow([-34, -18.1, 8.0], 18, 8.6, false),
        ...makeWindow([-50.1, 0, 8.0], 18, 8.6, true),
        // Ground floor rear overlooking pool
        ...makeWindow([-34, 18.1, 8.0], 16, 8.6, false),
        ...makeWindow([-10, 18.1, 8.0], 16, 8.6, false),
        // Upper floor: 4 Bedrooms
        ...makeWindow([-34, -22.1, 22.5], 16, 7.6, false),  // Master suite front
        ...makeWindow([-46.1, -18, 22.5], 5.5, 7.6, true),  // Master suite corner glass
        ...makeWindow([-10, 15.1, 22.5], 16, 7.6, false),   // Bedroom 2 front balcony
        ...makeWindow([6.1, 1, 22.5], 16, 7.6, true),       // Bedroom 3 terrace door
        ...makeWindow([-34, 17.1, 22.5], 16, 7.2, false),   // Bedroom 4 rear
        ...makeWindow([-10, 17.1, 22.5], 16, 7.2, false)    // Rear hallway/landing
    ]

    // --- Backyard Pool Deck, Water & Sun Louners ---
    const deckSolid = translate([-20, 32, 1.4], cuboid({ size: [54, 26, 0.8] }))
    const poolCutout = translate([-20, 32, 1.4], cuboid({ size: [44, 16, 1.2] }))
    const poolDeck = colorize([0.82, 0.81, 0.78], subtract(deckSolid, poolCutout))
    const poolWater = colorize([0.12, 0.72, 0.88, 0.85], translate([-20, 32, 1.3], cuboid({ size: [44, 16, 0.55] })))
    const loungers = [
        ...makeLounger(-35, 42.3),
        ...makeSideTable(-27.5, 42.5),
        ...makeLounger(-20, 42.3),
        ...makeSideTable(-12.5, 42.5),
        ...makeLounger(-5, 42.5),
        // Resort shade umbrella over the middle lounger
        colorize([0.18, 0.2, 0.23], translate([-20, 44.5, 6.2], cylinder({ radius: 0.3, height: 8.8, segments: 12 }))),
        colorize([0.96, 0.94, 0.88], translate([-20, 42.3, 10.6], cylinder({ radius: 6.8, height: 0.35, segments: 24 }))),
        colorize([0.85, 0.82, 0.74], translate([-20, 42.3, 10.95], cylinder({ radius: 1.2, height: 0.45, segments: 16 })))   
    ]

    // --- Trimmed Hedges & Trees ---
    const Hedges = [
        colorize([0.16, 0.42, 0.18], translate([-34, -24, 2.2], cuboid({ size: [22, 3.0, 2.4] }))),
        colorize([0.16, 0.42, 0.18], translate([-16, -34, 2.2], cuboid({ size: [2.4, 16, 2.4] }))),
        colorize([0.16, 0.42, 0.18], translate([0, -34, 2.2], cuboid({ size: [2.4, 16, 2.4] })))
    ]
    const trees = [
        ...makeTree(-62, -26, 1.15),
        ...makeTree(-62, 30, 1.3),
        ...makeTree(48, 22, 1.25),
        ...makeTree(52, -28, 1.0)
    ]
       
    // --- Rooftop Lounge Sofa & Table ---
        const sofaBase = colorize([0.48, 0.3, 0.16], translate([22.5, -1.5, 16.8], cuboid({ size: [10, 4.5, 1.2] })))
        const sofaCushion = colorize([0.94, 0.94, 0.92], translate([22.5, -1.5, 17.8], cuboid({ size: [9.4, 4.0, 0.8] })))
        const sofaBack = colorize([0.9, 0.9, 0.88], translate([22.5, 0.2, 18.6], cuboid({ size: [10, 1.2, 2.4] })))
        const  tableBase = colorize([0.16, 0.18, 0.21], translate([22.5, -6.5, 16.8], cuboid({ size: [4.0, 2.0, 1.2] })))
        const tableTop = colorize([0.52, 0.34, 0.18], translate([22.5, -6.5, 17.6], cuboid({ size: [6.0, 3.2, 0.5] })))
        const pergolaRoof = colorize([0.42, 0.74, 0.92, 0.45], translate([22.5, -5, 25.7], cuboid({ size: [23, 21, 0.45] })))
        //---Full transparent glass walls around the lounge (with doorway to balcony) ---
        const glassWallColor = [0.55, 0.82, 0.96, 0.28] 
        const rightGlassSolid = translate([32, -5, 20.4], cuboid({ size: [0.35, 18, 8.4] }))
        const balconyDoorHole = translate([32, -5, 19.4], cuboid({ size: [1.5, 6.4, 6.4] }))
        const frameColor = [0.16, 0.18, 0.21]

        const loungeGlass = [
            colorize(glassWallColor, translate([22.5, -14, 20.4], cuboid({ size: [19, 0.35, 8.4] }))),  // front
            colorize(glassWallColor, subtract(rightGlassSolid, balconyDoorHole)), // right wall with doorway
            colorize(glassWallColor, translate([22.5, 4, 20.4], cuboid({ size: [19, 0.35, 8.4] }))),    // back
            // Slim dark door frame 
            colorize(frameColor, translate([32, -8.35, 19.4], cuboid({ size: [0.55, 0.4, 6.6] }))),
            colorize(frameColor, translate([32, -1.65, 19.4], cuboid({ size: [0.55, 0.4, 6.6] }))),
            colorize(frameColor, translate([32, -5, 22.7], cuboid({ size: [0.55, 7.1, 0.4] })))
        ]

        // --- Open-air cantilevered balcony on the right side ---
        const railColor = [0.42, 0.74, 0.92, 0.5]
        const sideBalcony = [
            colorize([0.17, 0.19, 0.22], translate([41, -5, 15.25], cuboid({ size: [8, 20, 1.5] }))),
            colorize([0.55, 0.36, 0.2], translate([41, -5, 16.1], cuboid({ size: [7.4, 19.2, 0.2] }))),
            colorize(railColor, translate([44.8, -5, 17.8], cuboid({ size: [0.35, 19.6, 3.6] }))),
            colorize(railColor, translate([41, -14.8, 17.8], cuboid({ size: [8, 0.35, 3.6] }))),
            colorize(railColor, translate([41, 4.8, 17.8], cuboid({ size: [8, 0.35, 3.6] })))
        ]

        // --- Rainwater gutters, Pipes & Collection Tank ---
        const gutterColor = [0.22, 0.25, 0.29]
        const pipeColor = [0.32, 0.36, 0.4]
        const tankColor = [0.1, 0.38, 0.32] // classic green water tank
        
        const gutters = [
            // Main roof rear & right gutters (flush with roof bottom Z = 28.5)
            colorize(gutterColor, translate([-22, 21.4, 28.6], cuboid({ size: [65, 1.2, 0.9] }))),
            colorize(gutterColor, translate([10.4, 0, 28.6], cuboid({ size: [1.2, 43, 0.9] }))),
            // Glass lounge roof rear & right gutters (Z = 25.3)
            colorize(gutterColor, translate([22.5, 5.9, 25.3], cuboid({ size: [24, 1.1, 0.8] }))),
            colorize(gutterColor, translate([34.4, -5, 25.3], cuboid({ size: [1.1, 22, 0.8] })))
        ]

        // Concrete pad + tank positioned nearly behind the garage (X = 29, Y = 14)
        const tankSystem = [
            colorize([0.65, 0.66, 0.68], translate([29, 14, 1.4], cuboid({ size: [11, 11, 0.8] }))),
            colorize(tankColor, translate([29, 14, 7.3], cylinder({ radius: 4.6, height: 11, segments: 24} ))),
            colorize([0.07, 0.26, 0.22], translate([29, 14, 5.0], cylinder({ radius: 4.75, height: 0.5, segments: 24 }))),
            colorize([0.07, 0.26, 0.22], translate([29, 14, 9.5], cylinder({ radius: 4.75, height: 0.5, segments: 24 }))),
            colorize([0.16, 0.18, 0.21], translate([29, 14, 13.0], cylinder({ radius: 1.5, height: 0.6, segments: 16 })))
        ]

        // Downpipes connecting both roof gutters directly into the top of the tank (Z = 11.8)
        const pipes = [
            // From glass lounge gutter corner [34.4, 5.9, 25.3] -> into tank 
            colorize(pipeColor, translate([34.4, 5.9, 18.55], cuboid({ size: [1.0, 1.0, 13.5] }))),
            colorize(pipeColor, translate([34.4, 10.0, 11.8], cuboid({ size: [1.0, 9.2, 1.0] }))),
            colorize(pipeColor, translate([31.7, 14.0, 11.8], cuboid({ size: [6.4, 1.0, 1.0] }))),
            // From main roof gutter corner [10.4, 21.4, 28.6] -> into tank 
            colorize(pipeColor, translate([10.4, 21.4, 20.2], cuboid({ size: [1.0, 1.0, 16.8] }))),
            colorize(pipeColor, translate([19.7, 21.4, 11.8], cuboid({ size: [19.6, 1.0, 1.0] }))),
            colorize(pipeColor, translate([29.0, 17.7, 11.8], cuboid({ size: [1.0, 8.4, 1.0] })))
        ]
        //--- perimeter Fence, Main Gate, Guard Booth & Security Guard ---
        const wallColor = [0.91, 0.9, 0.87]
        const fenceIron = [0.15, 0.17, 0.2]
        const pillarCap = [0.22, 0.24, 0.17]

        // Helper: straight wall section (solid low wall + dark top fence rail)
        const makeWall = (x, y, len, alongX) => {
            const baseSize = alongX ? [len, 1.6, 4.0] : [1.6, len, 4.0]
            const midRail = alongX ? [len, 0.8, 0.7] : [0.8, len, 0.7]
            const topRail = alongX ? [len, 0.9, 0.8] : [0.9, len, 0.8]
            return [
                colorize(wallColor, translate([x, y, 3.0], cuboid({ size: baseSize }))),
                colorize(wallColor, translate([x, y, 6.4], cuboid({ size: midRail }))),
                colorize(wallColor, translate([x, y, 8.6], cuboid({ size: topRail })))
            ]
        }

        // Helper: concrete pillar with dark cap
        const makePillar = (x,y) => [
            colorize(wallColor, translate([x, y, 5.2], cuboid({ size: [2.8, 2.8, 8.4] }))),
            colorize(wallColor, translate([x, y, 9.6], cuboid({ size: [3.4, 3.4, 0.7] })))
        ] 

        const perimeterFence = [
            // Back, left, right walls
            ...makeWall(0, 59.2, 150, true),
            ...makeWall(-74.2, 0, 120, false),
            ...makeWall(74.2, 0, 120, false),
            // Front walls around the gates (leaving X: -14..-2 and X: 11..35 open)
            ...makeWall(-44.5, -59.2, 60, true),  // front left 
            ...makeWall(4.5, -59.2, 13, true),   // centre divider between gates
            ...makeWall(55.5, -59.2, 39, true),   // front right
            // corner & gate pillars
            ...makePillar(-74.2, 59.2),
            ...makePillar(74.2, 59.2),
            ...makePillar(-74.2, -59.2),
            ...makePillar(74.2, -59.2),
            ...makePillar(-14.5, -59.2),
            ...makePillar(-1.5, -59.2),
            ...makePillar(10.5, -59.2),
            ...makePillar(35.5, -59.2)
        ]

        // --- Main Driveway Gate (x: 11..35) + Pedestrian Gate (X: -14..-2) ---
        const gateSlats = [13, 15.5, 18, 20.5, 23, 225.5, 28, 30.5, 33].map((x) =>
        colorize (fenceIron, translate([x, -59.2, 5.2], cuboid({ size: [0.55, 0.55, 7.2] })))
        )
        const mainGate = [
            // Vehicle gate frame 
            colorize(fenceIron, translate([23, -59.2, 8.6], cuboid({ size: [23.6, 0.8, 0.8] }))),
            colorize(fenceIron, translate([23, -59.2, 1.8], cuboid({ size: [23.6, 0.8, 0.8] }))),
            ...gateSlats,
            // Pedestrian gate (dark wood + steel frame)
            colorize([0.36, 0.22, 0.12], translate([-8, -59.2, 5.0], cuboid({ size: [11.2, 0.6, 7.2] }))),
            colorize([0.92, 0.78, 0.28], translate([-3.6, -59.6, 4.8], cuboid({ size: [0.4, 0.4, 1.4] })))
        ]

        // --- Security Guard Booth (right next to the main gate) ---
        const guardBooth = [
            colorize([0.65, 0.66, 0.68], translate([43, -52, 1.3], cuboid ({ size: [9.5, 9.5, 0.6] }))),
            colorize([0.93, 0.92, 0.88], translate([43, -52, 6.1], cuboid({ size: [8.0, 8.0, 9.0] }))),
            colorize([0.24, 0.56, 0.78], translate([43, -52, 7.6], cuboid({ size: [8.3, 8.3, 3.0] }))),
            colorize([0.16, 0.18, 0.21], translate([43, -52, 11.1], cuboid({ size: [10.6, 10.6, 1.0] }))),
            colorize([0.36, 0.22, 0.12], translate([38.9, 52, 4.2], cuboid({size: [0.5, 3.0, 5.2] })))
        ]

        // ---Security Gurad standing watch at the gate ---
        const guardNavy = [0.08, 0.14, 0.28]
        const guardSkin = [0.42, 0.28, 0.18]
        const securityGuard = [
            colorize([0.1, 0.1, 0.12], translate([36.8, -55.5, 1.4], cuboid({ size: [0.7, 1.0, 0.8] }))),  // left boot
            colorize([0.1, 0.1, 0.12], translate([38.0, -55.5, 1.4], cuboid({ size: [0.7, 1.0, 0.8] }))),  // right boot
            colorize(guardNavy, translate([36.8, -55.5, 3.0], cuboid({ size: [0.75, 0.75, 2.6] }))),       // left leg
            colorize(guardNavy, translate([38.0, -55.5, 3.0], cuboid({ size: [0.75, 0.75, 2.6] }))),       // right leg
            colorize(guardNavy, translate([37.4, -55.5, 5.7], cuboid({ size: [2.1, 1.1, 2.8] }))),         // torso
            colorize([0.85, 0.92, 0.15], translate([37.4, -55.5, 5.8], cuboid({ size: [2.18, 2.18, 0.9] }))), // hi-vis vest band
            colorize(guardNavy, translate([36.0, -55.5, 5.6], cuboid({ size: [0.65, 0.75, 2.5] }))),       // left arm
            colorize(guardNavy, translate([38.8, -55.5, 5.6], cuboid({ size: [0.65, 0.75, 2.5] }))),       // right arm
            colorize(guardSkin, translate([37.4, -55.5, 8.0], sphere({ radius: 0.95, segments: 14 }))),    // head
            colorize(guardNavy, translate([37.4, -55.5, 8.85], cylinder({ radius: 1.0, height: 0.65, segments: 14 }))), // cap
            colorize([0.08, 0.1, 0.14], translate([37.4, -56.45, 8.6], cuboid({ size: [1.5, 0.9, 0.2] }))) // cap visor
        ]

        // --- Lamborghini wedge Supercar on the Drivewat (X = 23, Y = -38, facing +Y garage) ---
        const LamboYellow = [0,98, 0.78, 0.04]
        const carbon = [0.1, 0.11, 0.13]
        const glassDark = [0.06, 0.09, 0.14]
        const tireBlack = [0.08, 0.08, 0.1]
        const rimGunmetal = [0.24, 0.26, 0.3]

        // Helper: extrude a 2D side profile and aim nose toward +Y (garage)
        const makeCarProfile = (points, width)=>
            translate(
                [23, -38, 1.36],
                rotateZ(
                    Math.PI / 2,
                    translate([0, width / 2, 0], rotateX(Math.PI / 2, extrudeLinear({ height: width}, polygon({ points} ))))
                )
            )

            // Low, razor-sharp Lamborghini wede silhouette
            const lamboBodyRaw = makeCarProfile(
                [
                    [-11.0, 0.9],
                    [10.8, 0.7],
                    [11.2, 1.5],
                    [8.6, 2.7],
                    [3.6, 3.6],
                    [-0.6, 5.2],
                    [-5.2, 4.9],
                    [-10.4, 3.8],
                    [-11.0, 2.6] 
                ],
                10.4
            )

            //cut out sculpted wheel arches so the wide tires nest cleanly inside the fenders
            const archFront = translate([23, -31.2, 3.56], rotateY(Math.PI / 2, cylinder({ radius: 2.5, height: 14, segments: 24 })))
            const archRear= translate([23, -44.6, 3.71], rotateY(Math.PI / 2, cylinder({ radius: 2.65, height: 14, segments: 24 })))
            const lamboBody = colorize(LamboYellow, subtract(lamboBodyRaw, archFront, archRear))

            // Narrower fighter-jet tinted glass canopy (shows off the wide rear haunches)
            const lamboCanopy = colorize(
                glassDark,
                makeCarProfile(
                    [
                        [-5.8, 3.8],
                        [4.1, 3.3],
                        [-0.4, 5.38],
                        [-4.5, 5.1]
                    ],
                    7.4
                )
            ) 

            // Helper: wide low-profile supercar wheel + dark alloy rim + red brake caliper
            const makeLamboWheel = (x, y, radius, width) => [
                colorize(tireBlack, translate([x, y, 1.36 + radius], rotateY(Math.PI / 2, cylinder({ radius, height: width, segments: 24 })))),
                colorize(rimGunmetal, translate([x, y, 1.36 + radius], rotateY(Math.PI / 2, cylinder({ radius: radius * 0.65, height: width + 0.16, segments: 18 })))),
                colorize([0.9, 0.08, 0.08], translate([x, y, 1.36 + radius], rotateY(Math.PI / 2, cylinder({ radius: radius * 0.2, height: width + 0.28, segments: 12 }))))
            ]

            const parkedCar = [
                lamboBody,
                lamboCanopy,
                //Carbon front splitter & side aero skirts
                colorize(carbon, translate([23, -27.2, 2.05], cuboid({ size: [10.6, 1.8, 0.4]}))),
                colorize(carbon, translate([17.7, -37.9, 2.1], cuboid({ size: [0.6, 8.6, 0.65]}))),
                colorize(carbon, translate([28.3, -37.9, 2.1], cuboid({ size: [0.6, 8.6, 0.65]}))),
                //Aggressive side V12 air intakes
                colorize(carbon, translate([17.7, -40.8, 3.7], cuboid({ size: [0.55, 3.8, 1.4]}))),
                colorize(carbon, translate([28.3, -40.8, 3.7], cuboid({ size: [0.55, 3.8, 1.4]}))),
                //Stepped black engine-deck louvers
                colorize(carbon, translate([23, -42.8, 6.22], cuboid({ size: [5.4, 0.9, 0.25]}))),
                colorize(carbon, translate([23, -44.2, 5.95], cuboid({ size: [5.4, 0.9, 0.25]}))),
                colorize(carbon, translate([23, -45.6, 5.68], cuboid({ size: [5.4, 0.9, 0.25]}))),
                // Raised carbon GT rear wing & dual pylons 
                colorize(carbon, translate([23, -48.1, 7.15], rotateX(0.16, cuboid({ size: [10.8, 2.0, 0.35]})))),
                colorize(carbon, translate([20.6, -47.9, 6.0], cuboid({ size: [0.45, 1.2, 2.1]}))),
                colorize(carbon, translate([25.4, -47.9, 6.0], cuboid({ size: [0.45, 1.2, 2.1]}))),
                // Sharp LED headlights (+Y) & full-width red taillight bar (-Y)
                colorize([0.92, 0.97, 1.0], translate([19.4, -22.7, 3.1], rotateX(-0.22, cuboid({ size: [2.4, 1.1, 0.3]})))),
                colorize([0.92, 0.97, 1.0], translate([26.6, -27.7, 3.1], rotateX(-0.22, cuboid({ size: [2.4, 1.1, 0.3]})))),
                colorize([1.0, 0.1, 0.08], translate([23, -49.05, 4.15], cuboid({ size: [9.0, 0.35, 0.45]}))),
                // Rear diffuser + quad chrome exhaust tips
                colorize(carbon, translate([23, -48.7, 2.55], cuboid({ size: [8.4, 0.9, 1.0]}))),
                ...[31.1, 22.1, 23.9, 24.9].map((x) =>
                    colorize([0.78, 0.8, 0.84], translate([x, -49.2, 2.75], rotateX(Math.PI / 2, cylinder({ radius: 0.32, height: 0.9, segments: 12}))))
             ),
            // Wide staggered supercar wheels (wider in the rear)
            ...makeLamboWheel(18.0, -31.2, 2.2, 1.7),
            ...makeLamboWheel(28.0, -31.2, 2.2, 1.7),
            ...makeLamboWheel(17.9, -44.6, 2.35, 2.0),
            ...makeLamboWheel(28.1, -44.6, 2.35, 2.0)
            ]

    return [
        lawn,
        driveway,
        frontWalk,
        groundMain,
        woodWall,
        FrontDoor,
        handleL,
        handleR,
        entryStep1,
        entryStep2,
        entryCanopy,
        entryColl,
        entryColR,
        garage,
        ...garageDoors,
        midSlabMain,
        midSlabGarage,
        upperMain,
        masterBay,
        mainRoof,
        frontRail,
        terraceWood,
        ...terraceRails,
        ...pergolaPosts,
        ...pergolaBeams,
        ...pergolaSlats,
        ...windows,
        poolDeck,
        poolWater,
        ...loungers,
        ...Hedges,
        ...trees,
        sofaBase,
        sofaCushion,
        sofaBack,
        tableBase,
        tableTop,
        pergolaRoof,
        ...loungeGlass,
        ...sideBalcony,
        ...gutters,
        ...tankSystem,
        ...pipes,
        ...perimeterFence,
        ...mainGate,
        ...guardBooth,
        ...securityGuard,
        ...parkedCar
    ]
}

module.exports = { main }