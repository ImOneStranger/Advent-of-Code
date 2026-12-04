const fs = require('fs')
const input = fs.readFileSync('./src/input-3.txt', 'utf8').split('\r\n')
let count = 0

input.forEach((line, z) => {
    for (let i = 0; i < line.length - 1; i++) {
        if (line[i] !== "#") continue
        for (let j = i + 1; j < input.length; j++) {
            if (line[j] !== "#") continue
            if (input?.[z + j - i]?.[i] !== "#") continue
            if (input?.[z + j - i]?.[j] !== "#") continue
            count++
        }
    }
})
console.log(count)