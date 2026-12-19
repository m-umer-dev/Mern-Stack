const programming_language = ["py", "js", "c++", "php", "c"];

console.log(programming_language);
console.log(programming_language[0]);
console.log(programming_language[2]);
console.log(programming_language[4]);
console.log(programming_language.length);

const products = ["Laptop", "Mouse", "Keyboard"];

products.push("Monitor");
products.unshift("Mobile");
products.pop();
products.shift();

console.log(products);

const students = ["Ali", "Ahmed", "John", "Umer"];
students[2] = "David";
console.log(students);

const products_2 = ["Laptop", "Mouse", "Keyboard", "Monitor"];
for (let i = 0; i < products_2.length; i++) {
  console.log(products_2[i]);
}

const products_3 = ["Laptop", "Mouse", "Keyboard", "Monitor"];
console.log(products_3.includes("Mouse"));
console.log(products_3.includes("Mobile"));
console.log(products_3.indexOf("Keyboard"));

const numbers = [10, 20, 30, 40, 50, 60];

console.log(numbers.slice(1, 4));
console.log(numbers);
numbers.splice(2, 2);
console.log(numbers);
