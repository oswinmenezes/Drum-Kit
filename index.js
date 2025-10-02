function playSound(letter){
    switch(letter){
        case "w":
            var audio = new Audio("./sounds/crash.mp3");
            audio.play();
            break;
        case "a":
            var audio = new Audio("./sounds/kick-bass.mp3");
            audio.play();
            break;
        case "s":
            var audio = new Audio("./sounds/snare.mp3");
            audio.play();
            break;
        case "d":
            var audio = new Audio("./sounds/tom-1.mp3");
            audio.play();
            break;
        case "j":
            var audio = new Audio("./sounds/tom-2.mp3");
            audio.play();
            break;
        case "k":
            var audio = new Audio("./sounds/tom-3.mp3");
            audio.play();
            break;
        case "l":
            var audio = new Audio("./sounds/tom-4.mp3");
            audio.play();
            break;

            
    }
}
function clicked(){
    var note=this.innerHTML;
    addAnimation(note);
    playSound(note);

}

document.addEventListener("keypress",function(event){
    addAnimation(event.key);
    playSound(event.key);
})
var len=document.querySelectorAll(".drum").length;//returns length of array containing elements havingclass drum
for(var i=0;i<len;i++){
    document.querySelectorAll(".drum")[i].addEventListener("click",clicked);
}
function addAnimation(key){
    var currButton=document.querySelector("."+key);
    currButton.classList.add("pressed");
    setTimeout(function(){currButton.classList.remove("pressed")},100);
}   