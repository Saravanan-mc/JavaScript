let a = 3;
let b = 4;

console.log(a + b); 
console.log(a - b); 
console.log(a * b); 
console.log(a / b); 
console.log(a % b); 
console.log(a ** b); 

console.log("------------------------------------");

let c = 5;
let d = 4; 
let e = "5"

console.log(c==e); // compare values only
console.log(c===e); // compare types and values, strict mode 

console.log(e != c);
console.log(e !== c);

console.log(c > d);
console.log(c < d);

console.log(c >= d);
console.log(c <= d);


console.log("------------------------------------");


let f = 10;
let g = 5;

console.log(f&&b);
console.log(f||b);
console.log(!f);


console.log("------------------------------------");


console.log(a++);
console.log(++a);
console.log(a--);
console.log(--a);

console.log("------------------------------------");


let x = 10;
console.log(x);
console.log(x += 5); 
console.log(x -= 3);
console.log(x *= 2);
console.log(x **= 2);
console.log(x %= 3);
console.log(x /= 4);

console.log("------------------------------------");


let age = 20;

let result = (age >= 18) ? "Adult" : "Minor" ;
console.log(result);

