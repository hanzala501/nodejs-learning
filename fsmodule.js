const fs = require('fs');

// fs.readFile('file.text', 'utf8', (err, data)=>{
//     console.log(err, data)
// })

const a = fs.readFile('file.text')
    console.log(a.toString())

console.log("Finished reading file")

