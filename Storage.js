
document.addEventListener("readystatechange", (event) => {
    if(event.target.readyState === "complete"){
        initApp();
    }
});

const initApp = () => {

    const arr = ["1","2","3"];

    const Obj = {
        name: "Murugan",
        age: 20,
        city: "Trichy"
    };

    sessionStorage.setItem("user", JSON.stringify(Obj));

    const myObj = JSON.stringify(sessionStorage.getItem("mySessionStore"));
    console.log("App Started");
};