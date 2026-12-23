// // console.log("Before the network call...");
// console.log("ST1");

// function rollDice() {
//     let dice = Math.floor(Math.random() * 6) + 1;
//     console.log(`You rolled a ${dice}`);

//     console.log("ST3");
//     return dice <= 3 ? true : false;
// }

// let networkCall = new Promise((resolve, reject) => {
//     // console.log("Starting network call...");
//     // console.log("Rolling the dice to determine success or failure...");
//     console.log("ST2");
//     // Simulate an API call
//     setTimeout(() => {
//         const success = rollDice(); // Randomly determine success or failure
//         if (success) {
//             resolve("Data fetched successfully");
//         } else {
//             reject("Failed to fetch data");
//         }
//     }, 3000);

//     console.log("Network call initiated, waiting for response...");
// });

// networkCall
//     .then((message) => {
//         console.log(message);
//         console.log("This is inside the .then() block, which runs when the promise is resolved.");
//         console.log("ST4");

//         return "This is been returend from 1st then block"
//     })
//     .then((message) => {
//         console.log(message);
//         console.log("This is inside the 2nd .then() block, which runs when the promise is resolved.");
//         console.log("ST5");
//     })
//     .catch((error) => {
//         console.error(error);
//         console.log("This is inside the .catch() block, which runs when the promise is rejected.");
//         console.log("ST5");
//     });


// // console.log("After the network call...");
// console.log("ST6");


// let promise1 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("Promise 1 resolved");
//     }, 2000);
// });

// let promise2 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("Promise 2 resolved");
//     }, 1000);
// });

// Promise.all([promise1, promise2])
//     .then((results) => {
//         console.log("All promises resolved:", results);
//     })
//     .catch((error) => {
//         console.error("One of the promises rejected:", error);
//     });         


let promiseChaining = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise Chaining resolved");
    }, 2000);
});

promiseChaining
    .then((message) => {
        console.log(message);
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve("Promise Chaining 2 resolved");
            }, 2000);
        });
    })
    .then((message) => {
        console.log(message);
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve("Promise Chaining 3 resolved");
            }, 2000);
        });
    })
    .then((message) => {
        console.log(message);
        console.log("All promises in the chain have been resolved.");
    })
    .catch((error) => {
        console.error("One of the promises in the chain rejected:", error);
    }); 