let running = false;
let inputVal = '';
let startSeconds = 0;
let startTime = null;
let runInterval = null;

const audioStop = () => {
  audio.pause();
  audio.currentTime = 0;
}

const showInputVal = () => {
  minutesField.innerText = inputVal.padStart(2, '0');
  secondsField.innerText = '00';
}

const stop = () => {
  if (!running) { return; }
  running = false;
  inputVal = '';
  clearInterval(runInterval);
}

const onNumberClick = (e) => {
  stop();
  audioStop();
  inputVal = `${inputVal}${e.target.dataset.number}`.replace(/^0/, '');
  showInputVal();
}

const onInterval = () => {
  const currSeconds = Math.max(0, startSeconds - Math.round((performance.now() - startTime) / 1000));
  const m = Math.floor(currSeconds / 60);
  const s = currSeconds % 60;

  minutesField.innerText = String(m).padStart(2, '0');
  secondsField.innerText = String(s).padStart(2, '0');

  if (currSeconds === 0) {
    clearInterval(runInterval);
    audio.play();
  }
}

const start = () => {
  audio.play();
  audioStop();
  if (running) { return; }
  running = true;
  startSeconds = Number(inputVal) * 60;

  if (!startSeconds) {
    return;
  }

  startTime = performance.now();
  runInterval = setInterval(onInterval, 1000);
  onInterval();
}

const erase = () => {
  stop();
  audioStop();
  inputVal = inputVal.slice(0, inputVal.length - 1);
  showInputVal();
}

const clear = () => {
  stop();
  audioStop();
  inputVal = '';
  showInputVal();
}

const onFullscreenClick = () => {
  if (document.fullscreenElement) {
    audioStop();
    document.exitFullscreen();
    return;
  }
  if (document.webkitFullscreenElement) {
    audioStop();
    document.webkitCancelFullScreen();
    return;
  }
  start();
  if (document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen();
    return;
  }
  document.documentElement.webkitRequestFullscreen();
}

fullscreenButton.addEventListener("click", onFullscreenClick);
unfullscreenButton.addEventListener("click", onFullscreenClick);
muteButton.addEventListener("click", audioStop);

document.querySelectorAll('.Button[data-number]')
  .forEach(b => b.addEventListener('click', onNumberClick));

clearButton.addEventListener('click', clear);
eraseButton.addEventListener('click', erase);
startButton.addEventListener('click', start);
