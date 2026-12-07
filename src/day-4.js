const fs = require('fs')
const input = fs.readFileSync('./src/input-4.txt', 'utf8').split('\r\n')


input.forEach(code => {
    tryAllCodes(code)
})

function tryAllCodes(code) {
    restoredCode = ""
    for (let i = 0; i < code.length; i++) {
        if (code[i] !== "?") {
            restoredCode.append(code[i])
            continue
        }

    }
}

function calculateInstruction() {

}

let myCode = "????????"
let newCode = ""
let stringy = "roybgv"
for (let i = 0; i < myCode.length; i++) {
    for (let i = 0; i < stringy.length; i++) {
        newCode.append(stringy[i])
    }

}