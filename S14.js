const prompt = require("prompt-sync")({sigint: true})

let angka = parseInt(prompt('Input nilai: '))

if (angka > 100) {
    console.log('Nilai kamu sempurna')
}