const fs = require('fs')
const input = fs.readFileSync('./src/input-6.txt', 'utf8').split('\r\n')

let connections = []

function makeAllConnections() {
    input.forEach(line => {
        numbers = line.split(/,|-/)

        let firstNumberSpot = connections.findIndex((item) => item[0] === numbers[0])
        if (firstNumberSpot === -1) {
            connections.push([numbers[0]])
            firstNumberSpot = connections.findIndex((item) => item[0] === numbers[0])
        }
        for (let i = 1; i < numbers.length; i++) {
            connections[firstNumberSpot].push(numbers[i])
        }
        outerLoop: for (let i = 1; i < numbers.length; i++) {
            for (let j = 0; j < connections.length; j++) {
                if (numbers[i] == connections[j][0]) {
                    connections[j].push(numbers[0])
                    continue outerLoop
                }
            }
            connections.push([numbers[i], numbers[0]])
        }
    })
}

function removeEdges() {
    let edgeNumbers = []
    let deletingIndexs = []
    connections.forEach((item, index) => {

        if (item.length === 5) return
        edgeNumbers.push(item[0])
        deletingIndexs.push(index)

    })
    deletingIndexs.reverse()
    for (let i = 0; i < deletingIndexs.length; i++) {
        connections.splice(deletingIndexs[i], 1)
    }
    for (let i = 0; i < connections.length; i++) {
        for (let j = 0; j < connections[i].length; j++) {
            for (let q = 0; q < edgeNumbers.length; q++) {
                if (connections[i][j] !== edgeNumbers[q]) continue
                connections[i].splice(j, 1)
                i = 0
                j = 0
            }
        }
    }
}


makeAllConnections()
console.log(connections)
while (connections.length > 1) {
    removeEdges()
    console.log(connections)
}
