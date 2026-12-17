// // read , write , append , delete , rename , copy , move , list files and directories

// const fs = require('node:fs');

// let currentTime = new Date().toLocaleString();

// console.log("Starting file operations...");
// // read file
// console.log("Reading file 1");
// let file1Content = fs.readFileSync('file1.txt');

// console.log("Reading file 2");
// let file2Content = fs.readFileSync('file2.txt');

// console.log("Reading file 3");
// let file3Content = fs.readFileSync('file3.txt');

// console.log("File 1 Content: " + file1Content);
// console.log("File 2 Content: " + file2Content);
// console.log("File 3 Content: " + file3Content);

// console.log("File reading completed");
// console.log("Current Time: " + (Date.now() - new Date(currentTime).getTime()) + " ms");
// // console.log("Current Time: " + (Date.now() - new Date(currentTime).getTime()));        
// // console.log("File 1 Content: " + file1Content);
// // console.log("File 2 Content: " + file2Content);
// // console.log("File 3 Content: " + file3Content);


const fs = require('node:fs');

console.log("Reading file started");

fs.readFile("file1.txt", (err, data) => {
    if (err) {
        console.error("Error reading file 1:", err);
        return;
    }
    console.log("File 1 Content:");

    fs.readFile('file2.txt', (err, data) => {
        if (err) {
            console.error("Error reading file 2:", err);
            return;
        }
        console.log("File 2 Content: ");
        fs.readFile('file3.txt', (err, data) => {
            if (err) {
                console.error("Error reading file 3:", err);
                return;
            }
            console.log("File 3 Content: ");
        });
    });
});





console.log("Reading file completed");