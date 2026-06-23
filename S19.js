const prompt = require("prompt-sync")({sigint: true})

let x = parseInt(prompt('Input nilai x: '))
let y = parseInt(prompt('Input nilai y: '))
let z = parseInt(prompt('Input nilai z: '))

let terbesar = Math.max(x, y, z)
let terkecil = Math.min(x, y, z)

console.log('Nilai terbesar =', terbesar)
console.log('Nilai terkecil =', terkecil)