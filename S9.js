const prompt = require("prompt-sync")({sigint: true})

let p = parseInt(prompt('Input panjang: '))
let l = parseInt(prompt('Input lebar: '))

let luas = p * l
let keliling = 2 * (p + l)

console.log('Luas: ', luas)
console.log('Keliling =', keliling)