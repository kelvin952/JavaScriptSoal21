const prompt = require("prompt-sync")({sigint: true})

let r = parseInt(prompt('Input jari-jari bola: '))

let phi

if (r % 7 == 0) {
    phi = 22/7
} else {
    phi = 3.14
}

let V = (4/3) * phi * r ** 3
let LP = 4 * phi * r ** 2

console.log('Volume bola =', V)
console.log('Luas permukaan bola =', LP)