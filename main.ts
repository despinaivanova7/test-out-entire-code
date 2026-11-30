let LED_Strip = neopixel.create(DigitalPin.P8, 10, NeoPixelMode.RGB)
let LED_Light_Meter = neopixel.create(DigitalPin.P1, 5, NeoPixelMode.RGB)
LED_Strip.setBrightness(100)
LED_Light_Meter.setBrightness(100)
pins.servoWritePin(AnalogPin.P9, 178)
MFRC522.Init()
let Watering_Can_ID = 0
let Event_Count = 0
let humidity_limit = 50
LED_Strip.clear()
LED_Strip.show()
pins.setPull(DigitalPin.P13, PinPullMode.PullUp)
basic.forever(function () {
    LED_Light_Meter.showBarGraph(input.lightLevel(), 255)
    serial.writeLine("" + (input.lightLevel()))
    basic.pause(100)
    if (Watering_Can_ID != 0) {
        Event_Count += 4
    }
    if (input.lightLevel() > 180) {
        Event_Count += 1
        pins.servoWritePin(AnalogPin.P9, 90)
    } else {
        pins.servoWritePin(AnalogPin.P9, 180)
    }
    if (pins.digitalReadPin(DigitalPin.P0) == 0) {
        Event_Count += 4
    }
    LED_Strip.clear()
    for (let index = 0; index <= Event_Count - 1; index++) {
        LED_Strip.setPixelColor(index, neopixel.colors(NeoPixelColors.Green))
    }
    LED_Strip.show()
    Event_Count = 0
})
basic.forever(function () {
    Watering_Can_ID = MFRC522.getID()
    serial.writeLine("" + (Watering_Can_ID))
    basic.pause(1000)
})
