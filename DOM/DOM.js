
const text1 = document.getElementById("text1");

function DOMtext(){
    text1.innerText = "This is DOM text";
}


const text2 =  document.querySelector(".h2text");
function H2text(){
    text2.innerHTML = "<h2>This is H2 text</h2>"
    text2.style.color = "red";
}

const image = document.getElementsByTagName("img");
function Cimage(){
    image[0].src = "js.png"; // [0] TagName may be return lot of image at the same time 
    image[0].style.width = "200px";
}

function addClass(){
    document.getElementById("text").classList.add("red");
}

function removeClass(){
    document.getElementById("text").classList.remove("red");
}

function toggleClass(){
    document.getElementById("text").classList.toggle("red");
}