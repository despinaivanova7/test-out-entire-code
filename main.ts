let Humidity = 0
let LED_Strip = neopixel.create(DigitalPin.P8, 10, NeoPixelMode.RGB)
LED_Strip.setBrightness(30)
pins.setPull(DigitalPin.P2, PinPullMode.PullUp)
pins.setPull(DigitalPin.P12, PinPullMode.PullDown)
let humidity_limit = 300
LED_Strip.clear()
LED_Strip.show()
MFRC522.Init()
let Watering_Can_ID = 0
basic.forever(function () {
    serial.writeValue("humidity", Humidity)
    if (pins.digitalReadPin(DigitalPin.P2) == 0) {
        LED_Strip.setPixelColor(1, neopixel.colors(NeoPixelColors.Green))
    }
    Humidity = pins.analogReadPin(AnalogReadWritePin.P4)
    // we need to add, that when is green stays perMANETLY GREEN
    if (Humidity < 250) {
        LED_Strip.setPixelColor(2, neopixel.colors(NeoPixelColors.Black))
    } else if (Humidity >= humidity_limit) {
        LED_Strip.setPixelColor(2, neopixel.colors(NeoPixelColors.Green))
    } else {
        LED_Strip.setPixelColor(2, neopixel.colors(NeoPixelColors.Red))
    }
    serial.writeValue("P12", pins.digitalReadPin(DigitalPin.P12))
    if (pins.digitalReadPin(DigitalPin.P12) == 0) {
        LED_Strip.setPixelColor(3, neopixel.colors(NeoPixelColors.Green))
    }
    if (Watering_Can_ID != 0) {
        LED_Strip.setPixelColor(6, neopixel.colors(NeoPixelColors.Green))
    }
    LED_Strip.show()
    basic.pause(1000)
})
basic.forever(function () {
	
})
