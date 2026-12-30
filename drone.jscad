const jscad = require('@jscad/modeling')
const { cuboid, roundedCuboid, cylinder, sphere } = jscad.primitives
const { translate, rotateX, rotateY, rotateZ } = jscad.transforms
const { union, subtract } = jscad.booleans
const { colorize } = jscad.colors

const main = () => {
    const carbon = [0.11, 0.12, 0.15]
    const bodyGrey = [0.22, 0.25, 0.3]
    const silver = [0.76, 0.79, 0.84]
    const accentOrange = [0.95, 0.36, 0.08]
    const cyanLed = [0.18, 0.88, 1.0]
    const greenLed = [0.18, 0.92, 0.32]
    const redLed = [0.96, 0.16, 0.14]
    const bladeColor = [0.16, 0.18, 0.22, 0.88]

    // --- Twin Landing Skids Resting Cleanly on Z = 0 ---
    const skids =[-1, 1].flatMap((side) => [
        //Bottom rail lyimg along Y (front-back)
        colorize(carbon, translate([side * 7.2, 0, 0.6], rotateX(Math.PI / 2, cylinder({ radius: 0.6, height: 18.0, segments: 14 })))),
        // Orange rubber feet caps
        colorize(accentOrange, translate([side * 7.2, 9.0, 0.6], sphere({ radius: 0.72, segments: 12 }))),
        colorize(accentOrange, translate([side * 7.2, -9.0, 0.6], sphere({ radius: 0.72, segments: 12 }))),
        // Front & rear vertical struts up to the body
        colorize(carbon, translate([side * 6.0, 5.2, 4.4], rotateY(-side * 0.28, cuboid({ size: [0.9, 1.1, 7.8] })))),
        colorize(carbon, translate([side * 6.0, -5.2, 4.4], rotateY(-side * 0.28, cuboid({ size: [0.9, 1.1, 7.8] }))))
    ])

    // --- Central Drone Body / Fuselage (nose points toward +Y) ---
    const body = [
        colorize(bodyGrey, translate([0, 0, 8.2], roundedCuboid({ size: [11.6, 17.5, 2.0], roundRadius: 0.6, segments: 10 }))),
        colorize(bodyGrey, translate([0, -0.4, 9.8], roundedCuboid({ size: [9.8, 14.8, 2.2], roundRadius: 0.8, segments: 12 }))),
        // Removable top battery pack + cyan charge indicator LEDs
        colorize(cyanLed, translate([0, -1.6, 11.4], roundedCuboid({ size: [6.4, 9.4, 1.6], roundRadius: 0.45, segments: 10 }))),
        ...[-1.6, 0, 1.6].map((x) => 
            colorize(cyanLed, translate([x, -4.4, 12.25], cuboid({ size: [0.9, 0.5, 0.2] })))
        ),
        // racing orange nose stripe
        colorize(accentOrange, translate([0, 5.8, 10.95], cuboid({ size: [3.2, 4.4, 0.35] })))
    ]

    // --- Front Underslung 3-Axis Camera Gimbal ( facing +Y ) ---
    const camera = [
        colorize(silver, translate([0, 6.2, 6.6], cuboid({ size: [3.6, 2.6, 1.2] }))),
        colorize(carbon, translate([0, 6.8, 4.8], roundedCuboid({ size: [4.2, 3.8, 3.2], roundRadius: 0.7, segments: 10 }))),
        // Lens barrel & glossy blue glass element
        colorize(silver, translate([0, 8.9, 4.8], rotateX(Math.PI / 2, cylinder({ radius: 1.25, height: 1.2, segments: 20 })))),
        colorize([0.14, 0.45, 0.78], translate([0, 9.55, 4.8], rotateX(Math.PI / 2, cylinder({ radius: 0.95, height: 0.25, segments: 18 }))))
    ]

    // --- 4 Diagonol Arms, Motors, Twin Propellers & Guard Rings ---
    const rotorParts = []
    const angles = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4]
    
    angles.forEach((angle, i) => {
        const isFront = i === 0 || i === 1 // +Y side
        const ledColor = isFront ? greenLed : redLed
        const dist = 16.5

        // Diagonal arm connecting body out to motor pod
        rotorParts.push(
            colorize(carbon, rotateZ(angle, translate([0, dist / 2, 9.2], roundedCuboid({ size: [1.8, dist, 1.1], roundRadius: 0.3, segments: 8 }))))
        )

        // Motor pod housing + silver bell + spinner nut
        rotorParts.push(
            colorize(carbon, rotateZ(angle, translate([0, dist, 9.6], cylinder({ radius: 1.9, height: 2.0, segments: 20 })))),
            colorize(silver, rotateZ(angle, translate([0, dist, 11.1], cylinder({ radius: 1.55, height: 1.4, segments: 20 })))),
            colorize(accentOrange, rotateZ(angle, translate([0, dist, 12.5], cylinder({ radius: 0.55, height: 0.7, segments: 12 })))),
            // Navigation LED under each arm tip
            colorize(ledColor, rotateZ(angle, translate([0, dist, 8.4], sphere({ radius: 0.65, segments: 12 }))))
        )

        // Twin-blade propeller angled cleanly for a dynamic look
        const bladeSpin = i * 0.65 + 0.3
        rotorParts.push(
            colorize(bladeColor, rotateZ(angle, translate([0, dist, 11.9], rotateZ(bladeSpin, roundedCuboid({ size: [13.2, 1.35, 0.25], roundRadius: 0.1, segments: 6 })))))
        )

        // Protective hollow circular propeller guard ring
        const guardOuter = cylinder({ radius: 7.4, height: 0.9, segments: 32 })
        const guardInner = cylinder({ radius: 6.8, height: 1.2, segments: 32 })
        const guardRing = subtract(guardOuter, guardInner)
        rotorParts.push(
            colorize(bodyGrey, rotateZ(angle, translate([0, dist, 11.6], guardRing))),
            // Thin guard support spoke
            colorize(bodyGrey, rotateZ(angle, translate([0, dist + 4.3, 10.6], cuboid({ size: [0.55, 5.4, 0.5] }))))
        )
    })

    return [
        ...skids,
        ...body,
        ...camera,
        ...rotorParts
    ]
}

module.exports = { main }

