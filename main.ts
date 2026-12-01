let sunvalue = 0
let Servo_Count = 0
let Humidity = 0
let LED_Strip = neopixel.create(DigitalPin.P8, 10, NeoPixelMode.RGB)
pins.setPull(DigitalPin.P2, PinPullMode.PullUp)
let humidity_limit = 350
let wetlimit = 440
LED_Strip.setBrightness(50)
LED_Strip.setPixelColor(1, neopixel.colors(NeoPixelColors.Black))
LED_Strip.setPixelColor(2, neopixel.colors(NeoPixelColors.Black))
LED_Strip.setPixelColor(3, neopixel.colors(NeoPixelColors.Black))
LED_Strip.setPixelColor(6, neopixel.colors(NeoPixelColors.Black))
LED_Strip.setPixelColor(7, neopixel.colors(NeoPixelColors.Black))
LED_Strip.setPixelColor(8, neopixel.colors(NeoPixelColors.Black))
let LED_Light_Meter = neopixel.create(DigitalPin.P1, 5, NeoPixelMode.RGB)
LED_Light_Meter.setBrightness(50)
pins.servoWritePin(AnalogPin.P9, 178)
let lightlimit = 375
pins.setPull(DigitalPin.P3, PinPullMode.PullUp)
pins.setPull(DigitalPin.P1, PinPullMode.PullUp)
pins.setPull(DigitalPin.P9, PinPullMode.PullDown)
led.enable(false)
LED_Strip.clear()
LED_Strip.show()
basic.forever(function () {
	
})
basic.forever(function () {
    serial.writeValue("humidity", Humidity)
    // PERLITE (SWITCH)
    if (pins.digitalReadPin(DigitalPin.P2) == 0) {
        LED_Strip.setPixelColor(1, neopixel.colors(NeoPixelColors.Green))
    }
    Humidity = pins.analogReadPin(AnalogPin.P4)
    // Humidifier (humdity sensor)
    if (Humidity >= humidity_limit && Humidity <= wetlimit) {
        LED_Strip.setPixelColor(2, neopixel.colors(NeoPixelColors.Green))
    }
    // we need to add, that when is green stays perMANETLY GREEN
    if (Humidity < 250) {
        LED_Strip.setPixelColor(2, neopixel.colors(NeoPixelColors.Black))
    }
    serial.writeValue("P3", pins.digitalReadPin(DigitalPin.P3))
    // Seeds (magnetic sensor)
    if (pins.digitalReadPin(DigitalPin.P3) == 0) {
        LED_Strip.setPixelColor(3, neopixel.colors(NeoPixelColors.Green))
    }
    Servo_Count = 0
    // Watering (magnetic sensor)
    if (pins.digitalReadPin(DigitalPin.P1) == 0) {
        LED_Strip.setPixelColor(6, neopixel.colors(NeoPixelColors.Green))
        Servo_Count += 1
    }
    sunvalue = pins.analogReadPin(AnalogPin.P0)
    serial.writeValue("Sunlight", sunvalue)
    if (sunvalue <= lightlimit) {
        LED_Strip.setPixelColor(7, neopixel.colors(NeoPixelColors.Green))
        Servo_Count += 1
    }
    serial.writeValue("P9", pins.digitalReadPin(DigitalPin.P9))
    // Slugs (magnetic sensor)
    if (pins.digitalReadPin(DigitalPin.P9) == 1) {
        LED_Strip.setPixelColor(8, neopixel.colors(NeoPixelColors.Green))
        Servo_Count += 1
    }
    if (Servo_Count == 0) {
        pins.servoWritePin(AnalogPin.P9, 178)
    } else if (Servo_Count == 1) {
        pins.servoWritePin(AnalogPin.P9, 120)
    } else if (Servo_Count == 2) {
        pins.servoWritePin(AnalogPin.P9, 60)
    } else {
        pins.servoWritePin(AnalogPin.P9, 0)
    }
    LED_Strip.show()
    basic.pause(1000)
})
basic.forever(function () {
	
})
basic.forever(function () {
	
})
