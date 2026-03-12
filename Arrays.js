let number = new Array(1,2,3,4,5);
console.log(number);

let arr1 = [1,2,3,4,5,];
console.log(arr1);

console.log(arr1.length);

console.log("-----------------------------")

let fruits = ['Apple', 'Banana', 'Mango'];
console.log(fruits);
console.log(fruits[1]);

fruits[1] = 'Orange';
console.log(fruits);

console.log("-----------------------------");


let arr = [1,2,3,4,5,6];

arr.push(7); // add at end
console.log(arr);

arr.unshift(); // add at start
console.log(arr);

arr.pop(); // remove at end
console.log(arr); 

arr.shift(); // remove at first
console.log(arr);

console.log(arr.includes(3));

console.log(arr.indexOf(4));

console.log(arr.lastIndexOf(5));

console.log(arr.join("-"));

console.log(arr.toString());

console.log("----------------------")

let arr2 = [1,2,3];
let arr3 = [4,5,6];

let arr4 =arr2.concat(arr3)
console.log(arr4);

let arr5 = arr4.slice(1,4);
console.log(arr5);

let arr6 = [1,2,3,4];

arr6.splice(0,1);
console.log(arr6);

arr.forEach(num=>{
    console.log(num );
});


console.log("----------------------");

let mapArr = [1,2,3,4,5,6];
let squar = mapArr.map(n => n * 2)
console.log(squar);

let even = mapArr.filter(n => n%2 === 0);
console.log(even);

let sum = mapArr.reduce((a,b) => a+b );
console.log(sum);

console.log("----------------------");

let Findarr = [1,2,3,4,5];

console.log(Findarr.find(n => n > 3));

console.log(Findarr.findIndex(x => x === 3));

console.log("----------------------");

let sortArr = [5,2,8,1,4];
console.log(sortArr.sort());
console.log(sortArr.sort((a,b) => a-b)); // ascending
console.log(sortArr.sort((a,b) => b-a)); // descending
console.log(sortArr.reverse()); // Orginal Array comming 


console.log("----------------------");

let FlatArr = [1,2,3, [2,3,4] , [5,6,7] ];
console.log(FlatArr);
console.log(FlatArr.flat());

let Farr = [1,2,3];
console.log(Farr.flatMap(x => [x, x*2]));