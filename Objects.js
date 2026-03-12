let person = {
  name: "Murugan",
  age: 20,
  city: "Trichy"
};

console.log(person);
console.log(person.name);
console.log(person["city"]);

person.country = "India";
person.age = 21;
delete person.city;
console.log(person);


for(let key in person){
  console.log(key + " : " + person[key]);
}

console.log(Object.keys(person));
console.log(Object.values(person));
console.log(Object.entries(person));



let {name, age} = person;
console.log(name);
console.log(age);

let newPerson = {...person};
console.log(newPerson);


let users = [
  {name:"Murugan", age:22},
  {name:"Arun", age:25},
  {name:"Ravi", age:24}
];

console.log(users[0].name);