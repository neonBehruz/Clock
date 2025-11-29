let hour = document.querySelector(".hours");
let minute = document.querySelector(".minutes");
// let second = document.querySelector(".seconds");
// ms = document.querySelector(".ms");
s = document.querySelector(".s");
h = document.querySelector(".h");
m = document.querySelector(".m");

function clock() {
  let time = new Date(),
    hours = new Date().getHours(),
    minutes = new Date().getMinutes(),
    seconds = new Date().getSeconds();
  // milliseconds = new Date().getMilliseconds();

  hour.innerText = hours;
  minute.innerText = minutes;
  // second.innerText = seconds;

  if (hour < 10) {
    hours.innerText = `0${hour}`;
  } else {
    hours.innerText = hour;
  }

  if (minute < 10) {
    minutes.innerText = `0${minute}`;
  } else {
    minutes.innerText = minute;
  }

  // if (second < 10) {
  //   seconds.innerText = `0${second}`;
  // }

  s.style.transform = `rotateZ(${seconds * 6}deg)`;
  m.style.transform = `rotateZ(${minutes * 6}deg)`;
  h.style.transform = `rotateZ(${hours * 30}deg)`;
// ms.style.transform = `rotateZ(${milliseconds * 0.36}deg)`;

  setTimeout(() => {
    clock();
  }, 1000);
}

clock();
