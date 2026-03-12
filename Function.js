function greet(name = "GOD"){
    return "Hello " + name + ", This is Greet";
}

console.log(greet("Murugan"));

const add = function add(x,y){
    console.log(x+y);
}

add(5,10);


const sub = (x,y) => {
    console.log(x-y);
}
sub(20,7);


const mul = (x,y) => x*y;
console.log(mul(5,10));


function sum(...nums){
    let total = 0;
    for(let n of nums) total+=n;
    return total;
}

console.log(sum(1,2,3,4,5))


function Hello(name,callback){
    console.log("Hello " + name);
    callback();
}

function sayBye(){
    console.log("Good Bye")
}

Hello("Murugan", sayBye);

setTimeout(() => {
    console.log("This is Anonymous Function")
},1000);


(function(){
     console.log("I run immediately");
})();


function multiply(x){
    return function(y){
        return x*y;
    }
}
let Double =  multiply(2);
console.log(Double(5));



function outer(){
    let x = 10;
    function inner(){
        console.log(x);
    }
    inner();
}
outer();