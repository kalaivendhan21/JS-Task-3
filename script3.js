console.log("===== TASK 1 =====");

let basicSalary = 25000;
let hra = basicSalary * 20 / 100;
let bonus = basicSalary * 10 / 100;
let totalSalary = basicSalary + hra + bonus;
let tax = totalSalary * 5 / 100;
let finalSalary = totalSalary - tax;

console.log("Basic Salary :", basicSalary);
console.log("HRA :", hra);
console.log("Bonus :", bonus);
console.log("Tax :", tax);
console.log("Final Salary :", finalSalary);


console.log("\n===== TASK 2 =====");

let marks = 85;

if (marks >= 90) {
    console.log("Grade A+");
}
else if (marks >= 80) {
    console.log("Grade A");
}
else if (marks >= 70) {
    console.log("Grade B");
}
else if (marks >= 60) {
    console.log("Grade C");
}
else {
    console.log("Fail");
}


console.log("\n===== TASK 3 =====");

let username = "admin";
let password = "12345";

if (username === "admin") {
    if (password === "12345") {
        console.log("Login Success");
    } else {
        console.log("Invalid Password");
    }
} else {
    console.log("Invalid Username");
}


console.log("\n===== TASK 4 =====");

let balance = 5000;
let withdrawAmount = 3000;

if (withdrawAmount > balance) {
    console.log("Insufficient Balance");
} else {
    balance -= withdrawAmount;
    console.log("Withdrawal Success");
    console.log("Remaining Balance :", balance);
}


console.log("\n===== TASK 5 =====");

let purchaseAmount = 7000;
let discount = 0;

if (purchaseAmount >= 10000) {
    discount = purchaseAmount * 20 / 100;
}
else if (purchaseAmount >= 5000) {
    discount = purchaseAmount * 10 / 100;
}
else if (purchaseAmount >= 2000) {
    discount = purchaseAmount * 5 / 100;
}

let finalAmount = purchaseAmount - discount;

console.log("Original Amount :", purchaseAmount);
console.log("Discount :", discount);
console.log("Final Amount :", finalAmount);


console.log("\n===== TASK 6 =====");

let helmet = false;
let license = false;

if (!helmet && !license) {
    console.log("Fine : ₹3000");
}
else if (!helmet) {
    console.log("Fine : ₹1000");
}
else if (!license) {
    console.log("Fine : ₹2000");
}
else {
    console.log("No Fine");
}


console.log("\n===== TASK 7 =====");

let attendance = ["P","P","A","P","A","P","P"];

let present = 0;
let absent = 0;

for (let i = 0; i < attendance.length; i++) {
    if (attendance[i] === "P") {
        present++;
    } else {
        absent++;
    }
}

console.log("Present Days :", present);
console.log("Absent Days :", absent);


console.log("\n===== TASK 8 =====");

let product = {
    productName: "Laptop",
    price: 50000,
    stock: 10
};

for (let key in product) {
    console.log(key + " : " + product[key]);
}


console.log("\n===== TASK 9 =====");

let distance = 12;
let fare = 0;

if (distance <= 5) {
    fare = distance * 20;
}
else if (distance <= 10) {
    fare = (5 * 20) + ((distance - 5) * 15);
}
else {
    fare = (5 * 20) + (5 * 15) + ((distance - 10) * 10);
}

console.log("Total Fare : ₹" + fare);


console.log("\n===== TASK 10 =====");

let employees = [
    {id:1, name:"Rahul", salary:25000},
    {id:2, name:"Kiran", salary:30000},
    {id:3, name:"Navi", salary:40000}
];

let highest = employees[0];
let lowest = employees[0];
let totalExpense = 0;

for (let i = 0; i < employees.length; i++) {

    console.log(employees[i]);

    totalExpense += employees[i].salary;

    if (employees[i].salary > highest.salary) {
        highest = employees[i];
    }

    if (employees[i].salary < lowest.salary) {
        lowest = employees[i];
    }
}

console.log("Highest Salary Employee :", highest.name);
console.log("Lowest Salary Employee :", lowest.name);
console.log("Total Employees :", employees.length);
console.log("Total Salary Expenditure :", totalExpense);