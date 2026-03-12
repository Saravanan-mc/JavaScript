"use strict"

// custom logger
function logTheError(msg){
    console.log("Logged Error:", msg);
}

const makeError = () => {
    try{
        const name = "Hello";

        throw new Error("This is also Custom Error");

    }catch(err){
        console.error(err);
        console.error(err.stack);
        console.error(err.name);
        console.warn(err);
        console.table(err);
        logTheError(err.stack);
    }
    finally{
        console.log("This is Final Block");
    }
}

makeError();

function customError(message){
    this.message = message;
    this.name = "CustomError";
    this.stack = `${this.name}: ${this.message}`;
}