const btn = document.getElementById("cutCake");
const loader = document.getElementById("loader");

btn.addEventListener("click", () => {

loader.classList.add("cut");

/* confetti explosion */

for(let i=0;i<80;i++){

const conf=document.createElement("div");

conf.classList.add("confetti");

conf.style.left=Math.random()*100+"%";

const colors=["#3b82f6","#ff7eb3","#fbbf24","#34d399","#60a5fa"];

conf.style.background=colors[Math.floor(Math.random()*colors.length)];

loader.appendChild(conf);

}

startFireworks();

setTimeout(()=>{
loader.style.display="none";
},4000);

});


/* FIREWORKS */

const canvas=document.getElementById("fireworks");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

function startFireworks(){

setInterval(()=>{

let x=Math.random()*canvas.width;
let y=Math.random()*canvas.height/2;

for(let i=0;i<25;i++){

ctx.beginPath();

ctx.arc(x,y,3,0,Math.PI*2);

ctx.fillStyle=`hsl(${Math.random()*360},100%,60%)`;

ctx.fill();

}

},300);

}