let time=5;
let timer;

function updatetimer(){
    document.getElementById("timer").innerHTML=time;

    if(time === 0){
        clearInterval(timer);
            alert("TIMES UP!");
            return;
    }
    time--
}

function countdown(){
    time=5;
    timer=setInterval(updatetimer, 1000)
}