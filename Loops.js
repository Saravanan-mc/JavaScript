
let n = 5;


for(let i=1;i<=n;i++){
    console.log(i);
}

console.log("-----------------------------");

let b = 5;

while(b>0){
    console.log(b);
    b--;
    if(b==2) break;
}

console.log("-----------------------------");


let c = 0;

do{
    console.log(c);
} while(c > 5);


console.log("-----------------------------");

let arr = ['Apple', 'Banana', 'Orange'];

for(let fruit of arr){
    console.log(fruit);
}


console.log("-----------------------------");

let Obj = { name: 'murugan', age: 20, city: 'Trichy'}

for(let val in Obj){
    console.log(val + " -> " + Obj[val]);
}