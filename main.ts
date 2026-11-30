let Humidity = 0
let LED_Strip = neopixel.create(DigitalPin.P8, 10, NeoPixelMode.RGB)
let LED_Light_Meter = neopixel.create(DigitalPin.P1, 5, NeoPixelMode.RGB)
LED_Strip.setBrightness(100)
LED_Light_Meter.setBrightness(100)
pins.servoWritePin(AnalogPin.P9, 178)
MFRC522.Init()
let Watering_Can_ID = 0
let humidity_limit = 50
LED_Strip.clear()
LED_Strip.show()
pins.setPull(DigitalPin.P13, PinPullMode.PullUp)
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P13) == 0) {
        LED_Strip.setPixelColor(1, neopixel.colors(NeoPixelColors.Green))
    }
    Humidity = pins.analogReadPin(AnalogReadWritePin.P4)
    if (Humidity >= humidity_limit) {
        LED_Strip.setPixelColor(2, neopixel.colors(NeoPixelColors.Green))
    } else {
        LED_Strip.setPixelColor(2, neopixel.colors(NeoPixelColors.Red))
    }
    if (pins.digitalReadPin(DigitalPin.P6) == 1) {
        LED_Strip.setPixelColor(3, neopixel.colors(NeoPixelColors.Green))
    }
    LED_Light_Meter.showBarGraph(input.lightLevel(), 255)
    serial.writeLine("" + (input.lightLevel()))
    basic.pause(100)
    if (Watering_Can_ID != 0) {
        LED_Strip.setPixelColor(6, neopixel.colors(NeoPixelColors.Green))
    }
    if (input.lightLevel() > 180) {
        LED_Strip.setPixelColor(7, neopixel.colors(NeoPixelColors.Green))
        pins.servoWritePin(AnalogPin.P9, 90)
    } else {
        pins.servoWritePin(AnalogPin.P9, 180)
    }
    if (pins.digitalReadPin(DigitalPin.P0) == 0) {
        LED_Strip.setPixelColor(8, neopixel.colors(NeoPixelColors.Green))
    }
    LED_Strip.show()
})
basic.forever(function () {
    Watering_Can_ID = MFRC522.getID()
    serial.writeLine("" + (Watering_Can_ID))
    basic.pause(1000)
})
