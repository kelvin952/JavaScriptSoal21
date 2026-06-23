const prompt = require("prompt-sync")({sigint: true})

let jb = prompt('Input judul buku: ')
let p = prompt('Input penerbit: ')
let j = prompt('Input jumlah: ')
let t = prompt('Input tanggal: ')

console.log('Judul buku: ', jb)
console.log('Penerbit: ', p)
console.log('Jumlah buku: ', j)
console.log('Tanggal pembelian: ', t)