const jscad = require('@jscad/modeling')
const { cuboid } = jscad.primitives
const { translate } = jscad.transforms
const { subtract } = jscad.booleans
const { colorize } = jscad.colors

const main = () => {
    const outerBox = translate([0, 0, 6], cuboid({ size: [20, 20, 12] }))
    const innerBox = translate([0, 0, 8], cuboid({ size: [16, 16, 12] }))
    const door = translate([10, 0, 5], cuboid({ size: [10, 6, 8] }))
    
    return colorize([0.2, 0.55, 0.55], subtract(outerBox, innerBox, door))
}

module.exports = { main }