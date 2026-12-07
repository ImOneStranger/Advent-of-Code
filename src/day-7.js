const fs = require('fs')
const firstInput = fs.readFileSync('./src/input-test.txt', 'utf8').split('\r\n')
let input = []
let x
let y

firstInput.forEach(line => {
    input.push(line.split(/ |,/))
})
console.log(input)


findCoords("SHOVEL")

function findCoords(thing) {
    let xMoves = []
    let yMoves = []
    let instruction = input.find((item) => item[0] === thing)
    if (instruction[2] === "at") {
        return [instruction[3], instruction[4]]
    } else if (instruction[4] === "from") {
        return [[instruction[2], instruction[5]], [instruction[3], instruction[5]]]
    } else if (instruction[2] === "between") {
        return [[instruction[3], instruction[5]]]
        xMoves.push([instruction[3], instruction[5]])
        yMoves.push([instruction[3], instruction[5]])
    }
}