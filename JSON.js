const Obj =  {
    name:"Murugan",
    age: 20,
    city: "Trichy"
}

const sendjson = JSON.stringify(Obj);
console.log(sendjson);

const recivejson = JSON.parse(sendjson);
console.log(recivejson)