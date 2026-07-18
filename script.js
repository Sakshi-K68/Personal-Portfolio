// =======================
// Typing Effect
// =======================

const words = [

"Python Developer",

"Data Analyst",

"Web Developer"

];

let i = 0;

let j = 0;

let currentWord = "";

let isDeleting = false;

function type(){

currentWord = words[i];

if(isDeleting){

document.getElementById("typing").textContent =
currentWord.substring(0,j--);

}else{

document.getElementById("typing").textContent =
currentWord.substring(0,j++);

}

if(!isDeleting && j===currentWord.length){

isDeleting=true;

setTimeout(type,1000);

return;

}

if(isDeleting && j===0){

isDeleting=false;

i++;

if(i===words.length){

i=0;

}

}

setTimeout(type,isDeleting?60:120);

}

type();


// =======================
// Dark Mode
// =======================

const theme=document.getElementById("theme-btn");

theme.onclick=()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

theme.classList.remove("fa-moon");

theme.classList.add("fa-sun");

}else{

theme.classList.remove("fa-sun");

theme.classList.add("fa-moon");

}

};


// =======================
// Back To Top
// =======================

const topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

};

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

};


// =======================
// Active Navigation
// =======================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});