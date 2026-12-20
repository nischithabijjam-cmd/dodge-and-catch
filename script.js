const button = document.getElementById("playButton"); //finds button id="playbutton" in d html n stores a ref to it in button. is const to keep it from being reassigned
button.addEventListener("click", function() {//adds listener, browser waits for mouse click b4 running callback func
    alert("Game starting soon!");//opens browser dialog box; pauses exec till user clicks OK. BLOCKS D UI!
});