const fs = require('fs')
const buttons = fs.readFileSync('./src/input-5.txt', 'utf8').split(' ')

let outputs = new Set()

function loopThroughButtonCombinations() {
    for (let k = 0; k < buttons.length; k++) {
        let firstOutput = 0
        outputs.add(firstOutput)
        firstOutput = modifyOutput(firstOutput, buttons[k])
        outputs.add(firstOutput)
        for (let l = 0; l < buttons.length; l++) {
            let secondOutput = modifyOutput(firstOutput, buttons[l])
            outputs.add(secondOutput)
            for (let m = 0; m < buttons.length; m++) {
                let thirdOutput = modifyOutput(secondOutput, buttons[m])
                outputs.add(thirdOutput)
            }
        }
    }
}

function modifyOutput(input, modifier) {
    let firstChar = modifier[0]
    if (modifier === "bksp") {
        let stringInput = input.toString()
        if (stringInput.length === 1) return 0
        return parseInt(stringInput.slice(0, -1))
    }
    if (modifier === "oct") {
        return parseInt(parseInt(input, 10).toString(8))
    }
    if (firstChar === "*") {
        return input * parseInt(modifier[1])
    }
    if (firstChar === "/") {
        return Math.floor(input / parseInt(modifier[1]))
    }
    if (modifier[1] === "-") {
        return parseInt(input.toString().replaceAll(modifier[0], modifier[3]))
    }
    if (modifier.length === 1) {
        return parseInt(input.toString().concat(modifier))
    }
}

loopThroughButtonCombinations()
let outputArray = Array.from(outputs)

let count = 0
outputArray.forEach(number => {
    count += number
})
//outputArray.sort((a, b) => a - b)
console.log(count)