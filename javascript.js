/* Loop examples */

console.log('Here\'s a for loop showing 1...10:\n')
for (let i= 0; i < 10; i++) {
    console.log(`${ i }`)
}



console.log('Here\'s a do-while loop showing 1...10:\n')
let i= 0
do {
    console.log(i)
    i++
} while (i < 10)



console.log('Here\'s a while loop showing 1...10:\n')
let kylee= 0
while (kylee < 10) {
    console.log(`${ kylee }`)
    kylee++
}



console.log('Here\'s a foreach loop iterating over an array showing 1...10:\n')
let nums = [...Array(10).keys()]
nums.forEach(num => {
    console.log(`${ num }`)
})



console.log('Here\'s a multiplication table method rendered in the console with a for loop:\n')
console.log('This demos variables, concatenation, for loops, console.logging and methods, along with method parameters:\n')
let timesTable = (to) => {
    console.log('Here\'s a times table to ' + to + '/n')

    if (Number.isInteger(to)) {
    //rows iterator
    for (let i = 1; i <= to; i++) {
        let rowContents = ""
        //columns iterator
        for (let col = 1; col <= to; col++) {
            rowContents += `${i * col}\t`
        }
        console.log(rowContents)
    }
    } else {
        console.log(`Sorry, ${to} isn't a number!`)
    }
}

timesTable(4)

timesTable(12)

timesTable('x')