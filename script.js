'use strict';

let count = 0;

const countDisplay = document.querySelector('#count');
const increaseButton = document.querySelector('#increase');
const decreaseButton = document.querySelector('#decrease');
const resetButton = document.querySelector('#reset');

function renderCount() {
  countDisplay.textContent = String(count);
}

increaseButton.addEventListener('click', () => {
  count += 1;
  renderCount();
});

decreaseButton.addEventListener('click', () => {
  count -= 1;
  renderCount();
});

resetButton.addEventListener('click', () => {
  count = 0;
  renderCount();
});
