const stack = [];
const queue = [];
let arr = [];

const stackInput = document.getElementById("stackInput");
const queueInput = document.getElementById("queueInput");
const stackView = document.getElementById("stackView");
const queueView = document.getElementById("queueView");
const sortView = document.getElementById("sortView");

document.getElementById("stackPush").addEventListener("click", () => {
  const v = Number(stackInput.value);
  if (Number.isNaN(v)) return;
  stack.push(v);
  stackInput.value = "";
  renderStack();
});

document.getElementById("stackPop").addEventListener("click", () => {
  stack.pop();
  renderStack();
});

document.getElementById("queueEnq").addEventListener("click", () => {
  const v = Number(queueInput.value);
  if (Number.isNaN(v)) return;
  queue.push(v);
  queueInput.value = "";
  renderQueue();
});

document.getElementById("queueDeq").addEventListener("click", () => {
  queue.shift();
  renderQueue();
});

document.getElementById("generate").addEventListener("click", () => {
  arr = Array.from({ length: 20 }, () => Math.floor(Math.random() * 140) + 20);
  renderSort(-1, -1);
});

document.getElementById("sort").addEventListener("click", async () => {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      renderSort(j, j + 1);
      await sleep(70);
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  renderSort(-1, -1);
});

function renderStack() {
  stackView.innerHTML = "";
  stack.slice().reverse().forEach((x) => {
    const d = document.createElement("div");
    d.className = "item";
    d.textContent = x;
    stackView.appendChild(d);
  });
}

function renderQueue() {
  queueView.innerHTML = "";
  queue.forEach((x) => {
    const d = document.createElement("div");
    d.className = "item";
    d.textContent = x;
    queueView.appendChild(d);
  });
}

function renderSort(a, b) {
  sortView.innerHTML = "";
  arr.forEach((x, idx) => {
    const d = document.createElement("div");
    d.className = `sort-bar ${idx === a || idx === b ? "active" : ""}`;
    d.style.height = `${x}px`;
    sortView.appendChild(d);
  });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

arr = Array.from({ length: 20 }, () => Math.floor(Math.random() * 140) + 20);
renderStack();
renderQueue();
renderSort(-1, -1);
