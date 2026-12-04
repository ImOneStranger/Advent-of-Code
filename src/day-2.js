const fs = require('fs')
const input = fs.readFileSync('./src/input-2.txt', 'utf8').split('\r\n')
const secondInput = input[0]

let array2d = []
let superDuperCoolArray = []
let position = 0

function rearrange() {
    for (let i = 0; i < secondInput.length; i++) {
        let dontPushItem = false
        line = secondInput[i]
        console.log(line)
        for (let i = 0; i < array2d.length; i++) {
            if (line === array2d[i][1]) {
                array2d[i][0]++
                dontPushItem = true
            }
        }
        if (dontPushItem == false) {
            array2d.push([1, line])
        }
    }
}

function sortArray() {
    let sortOrder = ["r", "v", "b", "g", "y", "o"]
    for (let i = 0; i < sortOrder.length; i++) {
        item = array2d.find((item) => item[1] == sortOrder[i])
        if (!item) continue
        superDuperCoolArray.push(item)
    }
}

function rewriteString() {
    myBeautifulString = ""

    for (let i = 0; i < superDuperCoolArray.length; i++) {
        item = superDuperCoolArray[i]
        for (let i = 0; i < item[0]; i++) {
            myBeautifulString = myBeautifulString.concat(item[1])
        }
    }
}

function calc() {
    for (let i = 0; i < myBeautifulString.length; i++) {
        letter = myBeautifulString[i]
        let colorPosition = 0
        let move = 0
        if (letter == "r") { colorPosition = 0 }
        else if (letter == "o") { colorPosition = 1 }
        else if (letter == "y") { colorPosition = 2 }
        else if (letter == "g") { colorPosition = 3 }
        else if (letter == "b") { colorPosition = 4 }
        else if (letter == "v") { colorPosition = 5 }
        for (let i = 0; i < Math.floor(position / 6) + 2; i++) {
            move = i * 6 + colorPosition
            if (move > position) break
        }
        position = move
    }
}
rearrange() // leave out for part 1
sortArray() // leave out for part 1
rewriteString() // leave out for part 1
calc()
console.log(position)