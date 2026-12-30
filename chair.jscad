const jscad = require('@jscad/modeling')
const { cuboid, roundedCuboid, cylinder } = jscad.primitives
const { translate, rotateX, rotateY, rotateZ } = jscad.transforms
const { union } = jscad.booleans
const { colorize } = jscad.colors

const main = () => {
    const chrome = [0.76, 0.79, 0.84]
    const darkFrame = [0.12, 0.13, 0.16]
    const seatFabric = [0.18, 0.22, 0.28]
    const meshColor = [0.22, 0.28, 0.36, 0.85]
    const accentBlue = [0.16, 0.56, 0.82]

    // --- 5-Star Base with 5 Caster Wheels Resting on Z = 0 ---
    const wheelRadius = 1.1
    const spokes = []
    const casters = []
    const stems = []

    for (let i = 0; i < 5; i++) {
        const angle = (i * 2 * Math.PI) / 5
        // Tapered spoke angling down from the cantre hub to the caster tip
        spokes.push(
            rotateZ(angle, translate([0, 5.2, 3.0], rotateX(-0.14, roundedCuboid({ size: [1.5, 10.6, 1.0], roundRadius: 0.3, segments: 8 }))))
        )
        // Vertical stem connecting spoke tip to caster wheel axle
        stems.push(
            rotateZ(angle, translate([0, 9.8, 1.8], cylinder({ radius: 0.45, height: 1.5, segments: 12 })))
        )
        // Dual-wheel caster resting cleanly at Z = 0
        casters.push(
            rotateZ(angle, translate([-0.55, 9.8, wheelRadius], rotateY(Math.PI / 2, cylinder({ radius: wheelRadius, height: 0.55, segments: 16 })))),
            rotateZ(angle, translate([0.55, 9.8, wheelRadius], rotateY(Math.PI / 2, cylinder({ radius: wheelRadius, height: 0.55, segments: 16 }))))
        )
    }

    const base = [
        colorize(chrome, translate([0, 0, 3.6], cylinder({ radius: 1.85, height: 1.8, segments: 20 }))),
        colorize(chrome, union(...spokes)),
        colorize(chrome, union(...stems)),
        colorize(darkFrame, union(...casters))
    ]   

    // --- Pneumatic Gas Lift & Under-Seat Tilt Mechanism ---
    const lift = [
        colorize(darkFrame, translate([0, 0, 6.2], cylinder({ radius: 1.2, height: 4.8, segments: 18 }))),
        colorize(chrome, translate([0, 0, 9.8], cylinder({ radius: 0.72, height: 3.6, segments: 18 }))),
        colorize(darkFrame, translate([0, -0.4, 11.4], cuboid({ size: [7.6, 8.2, 1.6] }))),
        // Height adjustment lever sticking out to the right (+X)
        colorize(chrome, translate([5.4, 0.8, 11.3], rotateY(Math.PI / 2, cylinder({ radius: 0.25, height: 5.2, segments: 10 })))),
        colorize(darkFrame, translate([8.0, 0.8, 11.3], roundedCuboid({ size: [2.2, 1.4, 0.45], roundRadius: 0.15, segments: 8 })))
    ]
    
    

    // --- Countered Ergonormic Seat Cushion ---
    const seat = [
        colorize(darkFrame, translate([0, 0, 12.6], roundedCuboid({ size: [17.4, 16.4, 1.2], roundRadius: 0.45, segments: 10 }))),
        colorize(seatFabric, translate([0, 0.2, 13.7], roundedCuboid({ size: [16.8, 15.8, 2.2], roundRadius: 0.85, segments: 12 })))
    ]

    // --- Adjustable T-Shaped Armrests ---
    const armrests = [-1, 1].flatMap((side) => [
        // Horizontal lower bar under seat
        colorize(darkFrame, translate([side * 8.6, -0.6, 12.1], cuboid({ size: [3.8, 1.6, 0.9] }))),
        // Vertical post
        colorize(chrome, translate([side * 10.2, -0.6, 15.9], cuboid({ size: [1.0, 1.4, 7.6] }))),
        // Soft padded arm cap
        colorize(darkFrame, translate([side * 10.2, -0.1, 19.9], roundedCuboid({ size: [2.6, 9.2, 1.0], roundRadius: 0.4, segments: 10 })))
    ])

    // --- Spine & High-Back Breathable Mesh Backrest ---
    const backrest = [
        colorize(chrome, translate([0, -7.2, 12.0], cuboid({ size: [3.0, 4.6, 1.1] }))),
        colorize(chrome, translate([0, -9.2, 18.8], rotateX(0.12, cuboid({ size: [2.4, 1.1, 13.8] })))),
        // Outer frame bars around mesh back 
        colorize(darkFrame, translate([-7.4, -8.3, 23.0], rotateX(0.12, roundedCuboid({ size: [1.4, 1.2, 17.6], roundRadius: 0.4, segments: 8 })))),
        colorize(darkFrame, translate([7.4, -8.3, 23.0], rotateX(0.12, roundedCuboid({ size: [1.4, 1.2, 17.6], roundRadius: 0.4, segments: 8 })))),
        colorize(darkFrame, translate([0, -7.35, 14.8], rotateX(0.12, roundedCuboid({ size: [16.0, 1.3, 1.5], roundRadius: 0.4, segments: 8 })))),
        colorize(darkFrame, translate([0, -9.25, 31.4], rotateX(0.12, roundedCuboid({ size: [16.0, 1.3, 1.5], roundRadius: 0.4, segments: 8 })))),
        // Breathable mesh panel
        colorize(meshColor, translate([0, -8.25, 23.1], rotateX(0.12, cuboid({ size: [13.6, 0.5, 15.6] })))),
        // adjustable blue-accent lumbar support pad
        colorize(accentBlue, translate([0, -7.75, 19.2], rotateX(0.12, roundedCuboid({ size: [12.4, 1.1, 2.8], roundRadius: 0.45, segments: 10 }))))
    ]

    // --- Countered Headrest ---
    const headrest = [
        colorize(chrome, translate([-2.4, -9.6, 33.0], rotateX(0.12, cuboid({ size: [0.65, 0.65, 3.0] })))),
        colorize(chrome, translate([2.4, -9.6, 33.0], rotateX(0.12, cuboid({ size: [0.65, 0.65, 3.0] })))),
        colorize(darkFrame, translate([0, -9.8, 35.6], rotateX(0.22, roundedCuboid({ size: [10.4, 1.2, 4.4], roundRadius: 0.45, segments: 10 })))),
        colorize(seatFabric, translate([0, -9.15, 35.6], rotateX(0.22, roundedCuboid({ size: [9.6, 1.0, 3.6], roundRadius: 0.4, segments: 10 }))))
    ]

    return [
        ...base,
        ...lift,
        ...seat,
        ...armrests,
        ...backrest,
        ...headrest     
    ]
}

module.exports = { main }