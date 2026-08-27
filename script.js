let running = false;
let inputVal = '';
let startSeconds = 0;
let startTime = null;
let runInterval = null;

const parseInputVal = () => ({
  hVal: inputVal.length < 3 ? '' : inputVal.slice(0, inputVal.length - 2),
  mVal: inputVal.slice(-2),
})

const showInputVal = () => {
  const { hVal, mVal } = parseInputVal();
  minutesField.innerText = `${hVal.padStart(1, '0')}:${mVal.padStart(2, '0')}`;
  secondsField.innerText = ':00';
}

const stop = () => {
  if (!running) { return; }
  running = false;
  inputVal = '';
  clearInterval(runInterval);
}

const onNumberClick = (e) => {
  stop();
  inputVal = `${inputVal}${e.target.dataset.number}`.replace(/^0/, '');
  showInputVal();
}

const onInterval = () => {
  const currSeconds = Math.max(0, startSeconds - Math.round((performance.now() - startTime) / 1000));
  const h = Math.floor(currSeconds / 3600);
  const m = Math.floor((currSeconds % 3600) / 60);
  const s = currSeconds % 60;

  minutesField.innerText = `${String(h).padStart(1, '0')}:${String(m).padStart(2, '0')}`;
  secondsField.innerText = `:${String(s).padStart(2, 0)}`;

  if (currSeconds === 0) {
    clearInterval(runInterval);
  }
}

const start = () => {
  if (running) { return; }
  running = true;
  const { hVal, mVal } = parseInputVal();
  startSeconds = Number(hVal) * 3600 + Number(mVal) * 60;
  startTime = performance.now();
  runInterval = setInterval(onInterval, 1000);
  onInterval();
}

const erase = () => {
  stop();
  inputVal = inputVal.slice(0, inputVal.length - 1);
  showInputVal();
}

const clear = () => {
  stop();
  inputVal = '';
  showInputVal();
}

const onFullscreenClick = () => {
  if (document.fullscreenElement) {
    document.exitFullscreen();
    return;
  }
  if (document.webkitFullscreenElement) {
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

document.querySelectorAll('.Button[data-number]')
  .forEach(b => b.addEventListener('click', onNumberClick));

clearButton.addEventListener('click', clear);
eraseButton.addEventListener('click', erase);
startButton.addEventListener('click', start);
