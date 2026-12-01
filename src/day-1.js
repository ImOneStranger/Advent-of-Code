const fs = require('fs')
const input = fs.readFileSync('./src/input-1.txt', 'utf8').split('\r\n');
let array2d = []

input.forEach(line => {
    for (let i = 0; i < array2d.length; i++) {
        if (line === array2d[i][1]) {
            array2d[i][0]++
            return
        }
    }
    array2d.push([1, line])
})

array2d.sort((a, b) => b[0] - a[0])
// array2d.sort() use this instead for part 2 

console.log(Number(array2d[0][1]) * Number(array2d[1][1]) * Number(array2d[2][1]))