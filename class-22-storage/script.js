// // let name = "John Doe";
// // let age = 30;

// // localStorage.setItem("name", name);
// // localStorage.setItem("age", age);

// let storedName = localStorage.getItem("name");
// let storedAge = localStorage.getItem("age");

// console.log("Stored Name:", storedName);
// console.log("Stored Age:", storedAge);

// console.log(typeof storedName); // string
// console.log(typeof storedAge); // string


let user = {
    name: "John Doe",
    age: 30
}

localStorage.setItem("user", JSON.stringify(user));

let storedUser = JSON.parse(localStorage.getItem("user"));
console.log(storedUser); // {name: "John Doe", age: 30}

storedUser.name = "Rahul";
console.log(storedUser);