export{}; 
//primitives
let username: string ="dex1";
let age: number = 22;
let isAdmin: boolean = true;

console.log(username, age, isAdmin);


//function 
function login(user: string, pass: string): boolean {
  return user.length > 3 && pass.length >6;
}

let password:string = "onetimepass"

console.log(login(username, password));


//interface describe the shape of data/object
// interface User {
//   id: number;
//   name: string;
//   email: string;
// }

//API User Renderer
interface User {
  id: number;
  name: string;
  email: string;
}

function printUser(user: User): void{
  console.log(`${user.name}(${user.email})`);
}

printUser({id:1, name:"Dexter", email:"vrigukumar710@gmail.com"})

//Request State Manager(Union Types)
type Status = "loading" | "success" | "error"; 

function render(status: Status): void {
  if(status === "loading") console.log("Spinner")
  if(status === "success") console.log("Data Loaded")
  if(status === "error") console.log("Retry")
}

render("loading");

//Flexible ID System
type ID = number | string;

function printID(id: ID) {
  console.log(id);
}

printID(123);
printID("abc");

// optional parameters
function greet(name: string, title?: string): void{
  console.log( title ? `${title} ${name}` : name);
}
greet ("Kagura", "Hinogami");

//array+ obj

interface Task{
  id: number;
  title: string;
  completion: boolean;
}

let task: Task[] = []
task.push({id:1, title: "Learn Ts", completion: true})
console.log(task)

//Generics
function name<T>(arg: T): T{
  return arg
}

console.log(name<string>("Dexter"))

//Typed API Wrapper
async function fetchData<T>(url: string): Promise<T>{
  const res = await fetch(url);
  return res.json()
}

interface Post {id: number; title: string}
fetchData<Post[]>("api/posts")

//Seat Booking Logic

type Gender = "male" | "female"

interface Seat{
  number: number;
  booked: boolean;
  reservedFor?: Gender;
}

function canBook(seat: Seat, user: Gender){
  if(seat.booked) return false;
  if(seat.reservedFor && seat.reservedFor!== user) return false;
  return true;
}

// const seatColors = {
//   booked: "red",
//   reservedForFemale: "pink",
//   default: "green"
// } as const;

// function colorSeat(seat: Seat): string {
//   if(seat.booked) return seatColors.booked;
//   if(seat.reservedFor === "female") return seatColors.reservedForFemale;
//   return seatColors.default;
// }

type SeatStatus = "booked" | "female-only" | "availabe" | "vip" | "blocked";

const colorMap: Record<SeatStatus, string> = {
  booked: "green",
  "female-only": "pink",
  availabe: "green",
  vip: "gold",
  blocked: "gray"
}

function colorSeat(seat: SeatStatus){
  return colorMap[seat];
}