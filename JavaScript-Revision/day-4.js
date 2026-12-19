function greetUser(name) {
  console.log(`Welcome, ${name}!`);
}

greetUser("Umer");
greetUser("abc");
greetUser("xyz");

const addNumbers = (a, b) => a + b;
let result = addNumbers(2, 3);
console.log(result);

const checkEvenOdd = (number) => {
  if (number % 2 == 0) {
    return "even";
  } else {
    return "odd";
  }
};

console.log(checkEvenOdd(10));
console.log(checkEvenOdd(7));
console.log(checkEvenOdd(25));

const calculateSalary = (monthlySalary, bonus) => {
  result = monthlySalary * 12 + bonus;
  return result;
};

console.log(calculateSalary(50000, 20000));

const calculateDiscount = (price, discount) => {
  discount_price = price * discount;
  final_price = price - discount_price;
  return final_price;
};

console.log(calculateDiscount(1000, 0.1));
console.log(calculateDiscount(5000, 0.2));

const calculateArea = (length, width) => length * width;
console.log(calculateArea(10, 5));
