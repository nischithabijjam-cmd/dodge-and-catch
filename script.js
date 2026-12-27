let score = 0;
function increaseScore(){
    score = score + 10;
    console.log("Score: "+ score);
}
const button = document.getElementById("playButton"); //finds button id="playbutton" in d html n stores a ref to it in button. is const to keep it from being reassigned
const message = document.getElementById("message");
const title = document.getElementById("title");
button.addEventListener("click", function() {//adds listener, browser waits for mouse click b4 running callback func
    title.textContent = "My First Game";
    message.textContent = "3 lives remaining";
    button.textContent = "Restart";
    increaseScore(); //prints in browser's console tab
});
/* if we wish to print in the webpage:
let score = 0;
const scoreDisp = document.getElementById("scoreDisp");
function increaseScore(){
    score += 10;
    scoreDisp.textContent = "Score: " + score;
}
*/
const input = document.getElementById("playerName");
const submit = document.getElementById("submitButton");
submit.addEventListener("click",function(){
    message.textContent = input.value;
});