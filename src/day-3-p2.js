const fs = require('fs')
const input = fs.readFileSync('./src/input-3.txt', 'utf8').split('\r\n')
let count = 0

function findFirstCorner() {
    input.forEach((line, z) => {
        for (let i = 0; i < line.length - 1; i++) {
            if (line[i] !== "#") continue
            findSecondCorner(line, z, i)
        }
    })
}

function findSecondCorner(line, z, i) {
    for (let q = z; q < input.length; q++) {
        for (let p = i + 1; p < line.length; p++) {
            if (input?.[q]?.[p] !== "#") continue
            if (input?.[-p + q + i]?.[p + q - z] !== "#") continue
            if (input?.[i + z - p]?.[i - z + q] !== "#") continue
            count++
        }
    }
}

findFirstCorner()
console.log(count)

