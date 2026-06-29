let seconds = 0;

let minutes = 0;

let hours = 0;

let timer = null;

/* Stopwatch Function */

function stopwatch(){

  seconds++;

  if(seconds == 60){

    seconds = 0;

    minutes++;
  }

  if(minutes == 60){

    minutes = 0;

    hours++;
  }

  displayTime();
}

/* Display Time */

function displayTime(){

  let h =
    hours < 10 ? "0" + hours : hours;

  let m =
    minutes < 10 ? "0" + minutes : minutes;

  let s =
    seconds < 10 ? "0" + seconds : seconds;

  document.getElementById("display").innerHTML =
    `${h} : ${m} : ${s}`;
}

/* Start */

function startTimer(){

  if(timer !== null){

    clearInterval(timer);
  }

  timer = setInterval(stopwatch,1000);
}

/* Pause */

function pauseTimer(){

  clearInterval(timer);
}

/* Reset */

function resetTimer(){

  clearInterval(timer);

  seconds = 0;

  minutes = 0;

  hours = 0;

  displayTime();
}