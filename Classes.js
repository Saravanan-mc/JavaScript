class Code {
    constructor(name, age){
        this._name = name;
        this._age = age;
    }

    get name(){
        return this._name;
    }

    set name(name){
        this._name = name;
    }

    get age(){
        return this._age;
    }

    set age(age){
        this._age = age;
    }

    balance(){
        console.log(`My name is ${this._name}, My age is ${this._age}. This is my balance ${2000} cr`);
    }
}

const obj = new Code("Murugan", 20);

obj.balance();

obj.age = 21;
obj.name = "Sivan";

obj.balance();