const prompt = require("prompt-sync")({sigint: true})

let rpl1 = parseInt(prompt('Input jumlah siswa X RPL 1: '))
let rpl2 = parseInt(prompt('Input jumlah siswa X RPL 2: '))
let tkj1 = parseInt(prompt('Input jumlah siswa X TKJ 1: '))
let tkj2 = parseInt(prompt('Input jumlah siswa X TKJ 2: '))

let total = rpl1 + rpl2 + tkj1 + tkj2

console.log('Total seluruh siswa =', total)