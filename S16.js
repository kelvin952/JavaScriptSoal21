const prompt = require("prompt-sync")({sigint: true})

let angka = prompt('Input juara (1)(2)(3): ')

if (angka == 1) {
    console.log('Selamat Anda Juara Utama')
} else if (angka == 2) {
    console.log('Selamat Anda Runner Up')
} else if (angka == 3) {
    console.log('Selamat Anda Juara Ketiga')
} else {
    console.log('Inputan anda salah!')
}