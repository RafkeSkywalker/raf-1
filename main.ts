let IR_waarde = 0
let strip = neopixel.create(DigitalPin.P15, 24, NeoPixelMode.RGB)
strip.showColor(neopixel.colors(NeoPixelColors.Red))
IR.IR_init()
let Vooruit = 253
let Links = 31
let Rechts = 6
let Achteruit = 125
let Stop = 221
basic.forever(function () {
    IR_waarde = IR.IR_read()
    if (IR_waarde == Vooruit) {
        basic.showArrow(ArrowNames.North)
        Maqueen_V5.motorRun(Maqueen_V5.Motors.All, Maqueen_V5.Dir.CW, 100)
    }
    if (IR_waarde == Stop) {
        basic.showIcon(IconNames.SmallSquare)
        Maqueen_V5.motorStop(Maqueen_V5.Motors.All)
    }
    if (IR_waarde == Links) {
        basic.showArrow(ArrowNames.East)
        Maqueen_V5.motorRun(Maqueen_V5.Motors.M1, Maqueen_V5.Dir.CCW, 100)
        Maqueen_V5.motorRun(Maqueen_V5.Motors.M2, Maqueen_V5.Dir.CW, 100)
    }
    if (IR_waarde == Rechts) {
        basic.showArrow(ArrowNames.West)
        Maqueen_V5.motorRun(Maqueen_V5.Motors.M1, Maqueen_V5.Dir.CW, 100)
        Maqueen_V5.motorRun(Maqueen_V5.Motors.M2, Maqueen_V5.Dir.CCW, 100)
    }
    if (IR_waarde == Achteruit) {
        basic.showArrow(ArrowNames.South)
        Maqueen_V5.motorRun(Maqueen_V5.Motors.All, Maqueen_V5.Dir.CCW, 100)
    }
})
