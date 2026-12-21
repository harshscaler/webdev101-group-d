// console.log("Before the network call...");
console.log("ST1");

function rollDice() {
    let dice = Math.floor(Math.random() * 6) + 1;
    console.log(`You rolled a ${dice}`);

    console.log("ST3");
    return dice <= 3 ? true : false;
}

let networkCall = new Promise((resolve, reject) => {
    // console.log("Starting network call...");
    // console.log("Rolling the dice to determine success or failure...");
    console.log("ST2");
    // Simulate an API call
    setTimeout(() => {
        const success = rollDice(); // Randomly determine success or failure
        if (success) {
            resolve("Data fetched successfully");
        } else {
            reject("Failed to fetch data");
        }
    }, 3000);

    console.log("Network call initiated, waiting for response...");
});

networkCall
    .then((message) => {
        console.log(message);
        console.log("This is inside the .then() block, which runs when the promise is resolved.");
        console.log("ST4");
    })
    .catch((error) => {
        console.error(error);
        console.log("This is inside the .catch() block, which runs when the promise is rejected.");
        console.log("ST5");
    });


// console.log("After the network call...");
console.assert("ST6");