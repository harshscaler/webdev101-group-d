function getUserData() {
    return new Promise((resolve, reject) => {
        console.log("Fetching user data...");
        let gotUserData = true; // Simulating whether user data is available or not
        setTimeout(() => {
            if (gotUserData) {
                resolve({ name: "John Doe", age: 30 });
            } else {
                reject("User data not available");
            }
        }, 2000);
    });
}

function getUserDOB() {
    return new Promise((resolve, reject) => {
        console.log("Fetching user date of birth...");
        let gotUserDOB = true; // Simulating whether user DOB is available or not
        setTimeout(() => {
            if (gotUserDOB) {
                resolve({ dob: "1990-01-01" });
            } else {
                reject("User DOB not available");
            }
        }, 5000);
    }
    )
}

async function fetchUserData() {
    try {
        console.log(true, "Starting to fetch user data...");

        const userData = await getUserData(); // 2sec

        const userDOB = await getUserDOB(); // 5sec

        console.log("Code after await");
        console.log("User Data:", userData);
        console.log("User DOB:", userDOB);
    } catch (error) {
        console.error("Error:", error);
    } finally {
        console.log("Finished fetching user data.");
    }
}
let a = fetchUserData();
console.log(a);

// getUserData()
//     .then((userData) => {
//         console.log("User Data:", userData);
//     })
//     .catch((error) => {
//         console.error("Error:", error);
//     })
//     .finally(() => {
//         console.log("Finished fetching user data.");
//     }); 