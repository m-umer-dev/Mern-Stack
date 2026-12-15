for (let i = 1; i <= 20; i++) {
  console.log(i);
}

for (let j = 0; j <= 50; j++) {
  if (j % 2 == 0) {
    console.log("Even", j);
  } else {
    console.log("Odd", j);
  }
}

let number = 7;

for (let i = 1; i <= 10; i++) {
  console.log(number + " x " + i + " = " + number * i);
}

let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum += i;
}
console.log(sum);

for (let i = 1; i <= 20; i++) {
  if (i === 5) {
    continue;
  } else if (i === 15) {
    break;
  }

  console.log(i);
}

for (let i = 1; i <= 5; i++) {
  let pattern = "";

  for (let j = 1; j <= i; j++) {
    pattern += "*";
  }

  console.log(pattern);
}
