// Tabs
const tabs = document.querySelectorAll('.tabsItem');
const contents = document.querySelectorAll('.tabsContentItem');

tabs.forEach((tab,index)=>{
    tab.addEventListener('click',(e)=>{
        e.preventDefault();
        tabs.forEach(t=>t.classList.remove('active'));
        contents.forEach(c=>c.classList.remove('active'));
        tab.classList.add('active');
        contents[index].classList.add('active');
    });
});

// Clock
const hourEl = document.querySelector(".hours");
const minuteEl = document.querySelector(".minutes");
const secondEl = document.querySelector(".seconds");

const sHand = document.querySelector(".s");
const mHand = document.querySelector(".m");
const hHand = document.querySelector(".h");

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Digital
    hourEl.innerText = hours.toString().padStart(2,'0');
    minuteEl.innerText = minutes.toString().padStart(2,'0');
    secondEl.innerText = seconds.toString().padStart(2,'0');

    // Analog
    sHand.style.transform = `rotateZ(${seconds*6}deg)`;
    mHand.style.transform = `rotateZ(${minutes*6}deg)`;
    hHand.style.transform = `rotateZ(${hours*30 + minutes*0.5}deg)`;

    setTimeout(updateClock,1000);
}

updateClock();

// Stopwatch
const swMinutes = document.getElementById('swMinutes');
const swSeconds = document.getElementById('swSeconds');

const startBtn = document.getElementById('startBtn');
const stopBtn  = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

let minutes = 0, seconds = 0;
let interval = null;

// Bu yerda tezlikni sozlash (ms)
const speed = 500; // 500ms = 1 sekund → 2x tezroq

function updateStopwatchDisplay(){
    swMinutes.textContent = minutes.toString().padStart(2,'0');
    swSeconds.textContent = seconds.toString().padStart(2,'0');
}

function tick(){
    seconds++;
    if(seconds===60){ 
        seconds=0; 
        minutes++; 
    }
    updateStopwatchDisplay();
}

startBtn.addEventListener('click', ()=>{
    if(interval) return;
    interval = setInterval(tick, speed); // tezlikni shu yerda boshqaramiz
});
stopBtn.addEventListener('click', ()=>{
    clearInterval(interval);
    interval = null;
});
resetBtn.addEventListener('click', ()=>{
    clearInterval(interval);
    interval = null;
    minutes = 0; seconds = 0;
    updateStopwatchDisplay();
});

updateStopwatchDisplay();

