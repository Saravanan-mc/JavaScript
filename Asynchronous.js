console.log("Start");
setTimeout(function(){
  console.log("Task running");
},2000);
console.log("End");


// call Back
function greet(name, callback){
  console.log("Hello " + name);
  callback();
}

function sayBye(){
  console.log("Goodbye");
}

greet("Murugan", sayBye);

// Promise 
let promise = new Promise(function(resolve, reject){
  let ok = true;
  if(ok){
    resolve("Success");
  }else{
    reject("Error");
  }
});

promise
.then(result => console.log(result))
.catch(err => console.log(err));


