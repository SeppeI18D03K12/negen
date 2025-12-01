input.onButtonPressed(Button.A, function () {
    getal += -1
})
input.onButtonPressed(Button.B, function () {
    getal += 1
})
let getal = 0
let maak_getal_0 = 0
basic.forever(function () {
    basic.showNumber(getal)
})
