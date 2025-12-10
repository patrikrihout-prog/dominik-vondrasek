let dominik = 0
input.onButtonPressed(Button.A, function () {
    dominik += 1
    for (let index = 0; index < 5; index++) {
        basic.showNumber(dominik)
        dominik += 2
    }
})
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(randint(1, 6))
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(dominik)
    for (let index = 0; index < 5; index++) {
        basic.showNumber(dominik)
        dominik += 2
    }
})
basic.forever(function () {
	
})
