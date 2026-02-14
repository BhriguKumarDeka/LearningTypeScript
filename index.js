"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//primitives
var username = "dex1";
var age = 22;
var isAdmin = true;
console.log(username, age, isAdmin);
//function 
function login(user, pass) {
    return user.length > 3 && pass.length > 6;
}
var password = "onetimepass";
console.log(login(username, password));
function printUser(user) {
    console.log("".concat(user.name, "(").concat(user.email, ")"));
}
printUser({ id: 1, name: "Dexter", email: "vrigukumar710@gmail.com" });
function render(status) {
    if (status === "loading")
        console.log("Spinner");
    if (status === "success")
        console.log("Data Loaded");
    if (status === "error")
        console.log("Retry");
}
render("loading");
function printID(id) {
    console.log(id);
}
printID(123);
printID("abc");
// optional parameters
function greet(name, title) {
    console.log(title ? "".concat(title, " ").concat(name) : name);
}
greet("Kagura", "Hinogami");
var task = [];
task.push({ id: 1, title: "Learn Ts", completion: true });
console.log(task);
//Generics
function name(arg) {
    return arg;
}
console.log(name("Dexter"));
