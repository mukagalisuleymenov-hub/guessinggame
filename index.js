const submit=document.getElementById("submit");
const text=document.getElementById("text");
const hint = document.getElementById("hint");
const again = document.getElementById("again");
const exit = document.getElementById("exit");
const easy = document.getElementById("easy");
const medium = document.getElementById("medium");
const hard = document.getElementById("hard");
let max = 100;
let min = 1;
let attempts =0;
let running = true;
let answer = Math.floor(Math.random()*(max-min+1)+min);
submit.onclick=function(){
    if (!running) return;
let guess = Number(text.value);
 attempts++;
if (guess<answer){
    hint.textContent="Too Low! Try Again";
}
else if (guess>answer){
    hint.textContent="TOO HIGH! Try Again";
}
else if (guess==answer){
    hint.textContent="Correct! You did it in "+attempts+" attempts!";
    running =false;
}
};
again.onclick=function(){
 attempts = 0;
 running=true;
 answer = Math.floor(Math.random()*(max-min+1)+min);
 hint.textContent="Game restarted! Guess again.";
 text.value ="";
};
exit.onclick=function(){
   running =false;
   text.value="";
   hint.textContent="You are exiting the game..."; 
};
easy.onclick=function(){
    attempts = 0;
    running = true;
     answer = Math.floor(Math.random()*(max-min+1)+min);
     hint.textContent="You are on Easy level now! The Number between 1 - 100!";
     text.value="";
};
medium.onclick=function(){
 let max = 500;
 let min = 1;
 attempts =0;
 running =true; 
 answer = Math.floor(Math.random()*(max-min+1)+min);
 hint.textContent="You are on Medium level now! The Number between 1 - 500!";
 text.value ="";
};
hard.onclick=function(){
let max = 1000;
let min = 1;
attempts =0;
running =true;
 answer = Math.floor(Math.random()*(max-min+1)+min);
 hint.textContent="You are on Hard level now! The Number between 1 - 1000!";
 text.value ="";
};