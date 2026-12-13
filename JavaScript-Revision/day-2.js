let age = 20;
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

let number = 0;
if (number > 0) {
  console.log("Positive");
} else if (number < 0) {
  console.log("Negative");
} else if (number === 0) {
  console.log("Zero");
}

let marks = 189;

if (marks < 0 || marks > 100) {
  console.log("Invalid Marks");
} else if (marks >= 90) {
  console.log("A+");
} else if (marks >= 80) {
  console.log("A");
} else if (marks >= 70) {
  console.log("B");
} else if (marks >= 60) {
  console.log("C");
} else {
  console.log("Fail");
}

let username = "umer";
let password = "12345";

if (username === "umer" && password === "12345") {
  console.log("Login successful");
} else if (username !== "umer") {
  console.log("User not found");
} else {
  console.log("Incorrect password");
}

if (purchaseAmount > 5000 || isPremium) {
  let discount = purchaseAmount * 0.1;
  let finalPrice = purchaseAmount - discount;

  console.log("Original Price:", purchaseAmount);
  console.log("Discount:", discount);
  console.log("Final Price:", finalPrice);
} else {
  console.log("Original Price:", purchaseAmount);
  console.log("No discount available");
}

let age1 = 24;
let education = "Bachelor";
let experience = 2;

if (
  age1 >= 18 &&
  (education === "Bachelor" || education === "Master") &&
  experience >= 1
) {
  console.log("Eligible for interview");
} else {
  console.log("Not eligible");
}
