const prompt = require("prompt-sync")({sigint: true})

let angka = prompt('Input angka: ')

if (angka % 7 == 0) {
    console.log('Bilangan merupakan kelipatan 7')
} else {
    console.log('Anda belum beruntung')
}