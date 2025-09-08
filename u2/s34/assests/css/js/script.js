let drinks = ["lemonade", "water", "soda", "juice"];
console.log(drinks);

drinks.push("tea");
console.log(drinks);

drinks.pop();
console.log(drinks);

console.log("unshift");
drinks.unshift("coffee");
console.log(drinks);

console.log("shift");
drinks.shift();
console.log(drinks);

console.log("includes");

console.log(drinks.includes("soda"));
console.log(drinks.includes("milk"));

console.log("indexOf");
console.log(drinks.indexOf("juice"));
console.log(drinks.indexOf("milk"));
console.log(drinks.indexOf("chicha"));

console.log("join");
let drinksString = drinks.join(",");
console.log(drinksString);
console.log(drinks.join("-"));
console.log(drinks.join("*"));

let randomArray = [true, 42, "hello", null, false, 3.14];
console.log(randomArray.join());

let sliceDrinks = drinks.slice(3);
console.log(sliceDrinks);

console.log(drinks.slice(1, 3));

drinks.splice(2, 2, "matcha", "passion fruit juice", "kombucha");
console.log(drinks);

let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(nums);

let numsMap = nums.map((x) => x * 2);
console.log(numsMap);

let numsToString = nums.map((x) => "Número ${x}");
console.log(numsToString);

let filteredNums = nums.filter((x) => x % 2 === 0);
console.log(filteredNums);

let sumOfAllElements = nums.reduce((a, b) => a + b, 0);
console.log(sumOfAllElements);

let prouctOfAllElements = nums.reduce((a, b) => a * b, 1);
console.log(prouctOfAllElements);

console.log(Math.round(13.4));
console.log(Math.round(13, 7));

console.log("Math.celi()");
console.log(Math.ceil(13.4));

console.log("Math.floor()");
console.log(Math.floor(13.7));
