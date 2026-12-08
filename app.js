/* ================= Utilities ================= */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseNumberInput(input) {
  const raw = input.value.trim();
  if (raw === "") return null;
  const num = Number(raw);
  return Number.isFinite(num) ? num : null;
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function setStatus(el, message, tone = "") {
  el.textContent = message;
  el.className = tone ? `status ${tone}` : "status";
}

/* ================= Theme Toggle ================= */
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}

const savedTheme = localStorage.getItem("dsa-theme") ||
  (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  localStorage.setItem("dsa-theme", next);
  applyTheme(next);
});

/* ================= Tabs ================= */
const tabs = document.querySelectorAll(".tab");
const tabPanels = document.querySelectorAll(".tab-panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    tabs.forEach((t) => {
      const isActive = t === tab;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });
    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${target}`);
    });
  });
});

/* ================= Stack ================= */
const stack = [12, 27, 45];
let stackHighlightTop = false;

const stackForm = document.getElementById("stackForm");
const stackInput = document.getElementById("stackInput");
const stackView = document.getElementById("stackView");
const stackSize = document.getElementById("stackSize");
const stackStatus = document.getElementById("stackStatus");
const stackPopBtn = document.getElementById("stackPop");
const stackPeekBtn = document.getElementById("stackPeek");
const stackClearBtn = document.getElementById("stackClear");

function renderStack() {
  stackSize.textContent = String(stack.length);
  const empty = stack.length === 0;
  stackPopBtn.disabled = empty;
  stackPeekBtn.disabled = empty;
  stackClearBtn.disabled = empty;

  stackView.innerHTML = "";
  if (empty) {
    stackView.innerHTML = '<div class="empty-hint">Stack is empty</div>';
    return;
  }

  for (let i = stack.length - 1; i >= 0; i--) {
    const isTop = i === stack.length - 1;
    const item = document.createElement("div");
    item.className = `stack-item${isTop && stackHighlightTop ? " highlight" : ""}`;
    const valSpan = document.createElement("span");
    valSpan.textContent = String(stack[i]);
    item.appendChild(valSpan);

    if (isTop) {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = "TOP";
      item.appendChild(tag);
    }
    stackView.appendChild(item);
  }
}

stackForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = parseNumberInput(stackInput);
  if (v === null) {
    setStatus(stackStatus, "Enter a valid number before pushing.", "warn");
    stackInput.focus();
    return;
  }
  stack.push(v);
  stackHighlightTop = false;
  stackInput.value = "";
  stackInput.focus();
  setStatus(stackStatus, `Pushed ${v} onto the stack.`, "ok");
  renderStack();
});

stackPopBtn.addEventListener("click", () => {
  if (stack.length === 0) {
    setStatus(stackStatus, "Stack underflow: nothing to pop.", "warn");
    return;
  }
  const popped = stack.pop();
  stackHighlightTop = false;
  setStatus(stackStatus, `Popped ${popped} from the top.`);
  renderStack();
});

stackPeekBtn.addEventListener("click", () => {
  if (stack.length === 0) return;
  stackHighlightTop = true;
  setStatus(stackStatus, `Top element is ${stack[stack.length - 1]}.`, "ok");
  renderStack();
  setTimeout(() => {
    stackHighlightTop = false;
    renderStack();
  }, 700);
});

document.getElementById("stackRandom").addEventListener("click", () => {
  const v = randInt(1, 99);
  stack.push(v);
  stackHighlightTop = false;
  setStatus(stackStatus, `Pushed random value ${v}.`, "ok");
  renderStack();
});

stackClearBtn.addEventListener("click", () => {
  stack.length = 0;
  stackHighlightTop = false;
  setStatus(stackStatus, "Cleared the stack.");
  renderStack();
});

/* ================= Queue ================= */
const queue = [10, 24, 38];
let queueHighlightFront = false;

const queueForm = document.getElementById("queueForm");
const queueInput = document.getElementById("queueInput");
const queueView = document.getElementById("queueView");
const queueSize = document.getElementById("queueSize");
const queueStatus = document.getElementById("queueStatus");
const queueDeqBtn = document.getElementById("queueDeq");
const queuePeekBtn = document.getElementById("queuePeek");
const queueClearBtn = document.getElementById("queueClear");

function renderQueue() {
  queueSize.textContent = String(queue.length);
  const empty = queue.length === 0;
  queueDeqBtn.disabled = empty;
  queuePeekBtn.disabled = empty;
  queueClearBtn.disabled = empty;

  queueView.innerHTML = "";
  if (empty) {
    queueView.innerHTML = '<div class="empty-hint">Queue is empty</div>';
    return;
  }

  queue.forEach((x, idx) => {
    const node = document.createElement("div");
    node.className = "queue-node";

    const ptr = document.createElement("span");
    ptr.className = "pointer-label";
    if (idx === 0 && idx === queue.length - 1) ptr.textContent = "Front / Rear";
    else if (idx === 0) ptr.textContent = "Front";
    else if (idx === queue.length - 1) ptr.textContent = "Rear";
    else ptr.textContent = "\u00A0";

    const box = document.createElement("div");
    box.className = `queue-box${idx === 0 && queueHighlightFront ? " highlight" : ""}`;
    box.textContent = String(x);

    node.appendChild(ptr);
    node.appendChild(box);
    queueView.appendChild(node);

    if (idx < queue.length - 1) {
      const arrow = document.createElement("span");
      arrow.className = "arrow";
      arrow.textContent = "→";
      queueView.appendChild(arrow);
    }
  });
}

queueForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = parseNumberInput(queueInput);
  if (v === null) {
    setStatus(queueStatus, "Enter a valid number before enqueueing.", "warn");
    queueInput.focus();
    return;
  }
  queue.push(v);
  queueHighlightFront = false;
  queueInput.value = "";
  queueInput.focus();
  setStatus(queueStatus, `Enqueued ${v} at the rear.`, "ok");
  renderQueue();
});

queueDeqBtn.addEventListener("click", () => {
  if (queue.length === 0) {
    setStatus(queueStatus, "Queue underflow: nothing to dequeue.", "warn");
    return;
  }
  const removed = queue.shift();
  queueHighlightFront = false;
  setStatus(queueStatus, `Dequeued ${removed} from the front.`);
  renderQueue();
});

queuePeekBtn.addEventListener("click", () => {
  if (queue.length === 0) return;
  queueHighlightFront = true;
  setStatus(queueStatus, `Front element is ${queue[0]}.`, "ok");
  renderQueue();
  setTimeout(() => {
    queueHighlightFront = false;
    renderQueue();
  }, 700);
});

document.getElementById("queueRandom").addEventListener("click", () => {
  const v = randInt(1, 99);
  queue.push(v);
  queueHighlightFront = false;
  setStatus(queueStatus, `Enqueued random value ${v}.`, "ok");
  renderQueue();
});

queueClearBtn.addEventListener("click", () => {
  queue.length = 0;
  queueHighlightFront = false;
  setStatus(queueStatus, "Cleared the queue.");
  renderQueue();
});

/* ================= Singly Linked List ================= */
class ListNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.length = 0;
  }

  insertHead(value) {
    const node = new ListNode(value);
    node.next = this.head;
    this.head = node;
    this.length++;
  }

  insertTail(value) {
    const node = new ListNode(value);
    if (!this.head) {
      this.head = node;
    } else {
      let curr = this.head;
      while (curr.next) curr = curr.next;
      curr.next = node;
    }
    this.length++;
  }

  deleteValue(value) {
    if (!this.head) return false;
    if (this.head.value === value) {
      this.head = this.head.next;
      this.length--;
      return true;
    }
    let curr = this.head;
    while (curr.next && curr.next.value !== value) {
      curr = curr.next;
    }
    if (!curr.next) return false;
    curr.next = curr.next.next;
    this.length--;
    return true;
  }

  reverse() {
    let prev = null;
    let curr = this.head;
    while (curr) {
      const next = curr.next;
      curr.next = prev;
      prev = curr;
      curr = next;
    }
    this.head = prev;
  }

  clear() {
    this.head = null;
    this.length = 0;
  }

  toArray() {
    const out = [];
    let curr = this.head;
    while (curr) {
      out.push(curr.value);
      curr = curr.next;
    }
    return out;
  }
}

const linkedList = new LinkedList();
[14, 29, 42, 65].forEach((v) => linkedList.insertTail(v));
let llAnimId = 0;

const llForm = document.getElementById("llForm");
const llInput = document.getElementById("llInput");
const llView = document.getElementById("llView");
const llSize = document.getElementById("llSize");
const llStatus = document.getElementById("llStatus");

function renderLinkedList(activeIdx = -1, foundIdx = -1) {
  const values = linkedList.toArray();
  llSize.textContent = String(values.length);
  llView.innerHTML = "";

  if (values.length === 0) {
    llView.innerHTML = '<div class="empty-hint">Linked list is empty (HEAD → NULL)</div>';
    return;
  }

  values.forEach((val, idx) => {
    const wrapper = document.createElement("div");
    wrapper.className = "ll-node";

    const ptr = document.createElement("span");
    ptr.className = "pointer-label";
    ptr.textContent = idx === 0 ? "HEAD" : "\u00A0";

    const card = document.createElement("div");
    card.className = "ll-card";
    if (idx === foundIdx) card.classList.add("found");
    else if (idx === activeIdx) card.classList.add("active");

    const valBox = document.createElement("div");
    valBox.className = "ll-val";
    valBox.textContent = String(val);

    const nextBox = document.createElement("div");
    nextBox.className = "ll-next";
    nextBox.textContent = "next";

    card.appendChild(valBox);
    card.appendChild(nextBox);
    wrapper.appendChild(ptr);
    wrapper.appendChild(card);
    llView.appendChild(wrapper);

    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.textContent = "→";
    llView.appendChild(arrow);
  });

  const nullEl = document.createElement("span");
  nullEl.className = "ll-null";
  nullEl.textContent = "NULL";
  llView.appendChild(nullEl);
}

llForm.addEventListener("submit", (e) => {
  e.preventDefault();
  llAnimId++;
  const v = parseNumberInput(llInput);
  if (v === null) {
    setStatus(llStatus, "Enter a valid number to insert.", "warn");
    llInput.focus();
    return;
  }
  linkedList.insertTail(v);
  llInput.value = "";
  llInput.focus();
  setStatus(llStatus, `Inserted ${v} at tail.`, "ok");
  renderLinkedList();
});

document.getElementById("llAddHead").addEventListener("click", () => {
  llAnimId++;
  const v = parseNumberInput(llInput);
  if (v === null) {
    setStatus(llStatus, "Enter a valid number to insert at head.", "warn");
    llInput.focus();
    return;
  }
  linkedList.insertHead(v);
  llInput.value = "";
  llInput.focus();
  setStatus(llStatus, `Inserted ${v} at head.`, "ok");
  renderLinkedList(0);
});

document.getElementById("llSearch").addEventListener("click", async () => {
  const v = parseNumberInput(llInput);
  if (v === null) {
    setStatus(llStatus, "Enter a value to search.", "warn");
    llInput.focus();
    return;
  }
  const runId = ++llAnimId;
  const values = linkedList.toArray();
  if (values.length === 0) {
    setStatus(llStatus, "List is empty.", "warn");
    return;
  }
  setStatus(llStatus, `Searching for ${v}...`);
  for (let i = 0; i < values.length; i++) {
    if (runId !== llAnimId) return;
    renderLinkedList(i, -1);
    await sleep(320);
    if (runId !== llAnimId) return;
    if (values[i] === v) {
      renderLinkedList(-1, i);
      setStatus(llStatus, `Found ${v} at index ${i} (${i + 1} steps).`, "ok");
      return;
    }
  }
  renderLinkedList();
  setStatus(llStatus, `${v} not found in the linked list.`, "warn");
});

document.getElementById("llDelete").addEventListener("click", () => {
  llAnimId++;
  const v = parseNumberInput(llInput);
  if (v === null) {
    setStatus(llStatus, "Enter a value to delete.", "warn");
    llInput.focus();
    return;
  }
  const removed = linkedList.deleteValue(v);
  if (removed) {
    llInput.value = "";
    setStatus(llStatus, `Deleted first occurrence of ${v}.`, "ok");
  } else {
    setStatus(llStatus, `${v} was not found in the list.`, "warn");
  }
  renderLinkedList();
});

document.getElementById("llReverse").addEventListener("click", () => {
  llAnimId++;
  if (linkedList.length < 2) {
    setStatus(llStatus, "Add at least 2 nodes to reverse.", "warn");
    return;
  }
  linkedList.reverse();
  setStatus(llStatus, "Reversed the linked list in O(n) time.", "ok");
  renderLinkedList();
});

document.getElementById("llSample").addEventListener("click", () => {
  llAnimId++;
  linkedList.clear();
  [10, 25, 37, 52, 74].forEach((v) => linkedList.insertTail(v));
  setStatus(llStatus, "Loaded sample linked list.");
  renderLinkedList();
});

document.getElementById("llClear").addEventListener("click", () => {
  llAnimId++;
  linkedList.clear();
  setStatus(llStatus, "Cleared linked list.");
  renderLinkedList();
});

/* ================= Binary Search Tree ================= */
class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    if (!this.root) {
      this.root = new BSTNode(value);
      return true;
    }
    let curr = this.root;
    while (curr) {
      if (value === curr.value) return false;
      if (value < curr.value) {
        if (!curr.left) {
          curr.left = new BSTNode(value);
          return true;
        }
        curr = curr.left;
      } else {
        if (!curr.right) {
          curr.right = new BSTNode(value);
          return true;
        }
        curr = curr.right;
      }
    }
    return false;
  }

  delete(value) {
    let deleted = false;
    const removeNode = (node, val) => {
      if (!node) return null;
      if (val < node.value) {
        node.left = removeNode(node.left, val);
        return node;
      }
      if (val > node.value) {
        node.right = removeNode(node.right, val);
        return node;
      }
      deleted = true;
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      let succ = node.right;
      while (succ.left) succ = succ.left;
      node.value = succ.value;
      node.right = removeNode(node.right, succ.value);
      return node;
    };
    this.root = removeNode(this.root, value);
    return deleted;
  }

  searchPath(value) {
    const path = [];
    let curr = this.root;
    let found = false;
    while (curr) {
      path.push(curr.value);
      if (value === curr.value) {
        found = true;
        break;
      }
      curr = value < curr.value ? curr.left : curr.right;
    }
    return { path, found };
  }

  traverse(order) {
    const res = [];
    if (!this.root) return res;
    if (order === "levelorder") {
      const q = [this.root];
      while (q.length) {
        const node = q.shift();
        res.push(node.value);
        if (node.left) q.push(node.left);
        if (node.right) q.push(node.right);
      }
      return res;
    }
    const dfs = (node) => {
      if (!node) return;
      if (order === "preorder") res.push(node.value);
      dfs(node.left);
      if (order === "inorder") res.push(node.value);
      dfs(node.right);
      if (order === "postorder") res.push(node.value);
    };
    dfs(this.root);
    return res;
  }

  count(node = this.root) {
    if (!node) return 0;
    return 1 + this.count(node.left) + this.count(node.right);
  }

  height(node = this.root) {
    if (!node) return 0;
    return 1 + Math.max(this.height(node.left), this.height(node.right));
  }

  clear() {
    this.root = null;
  }
}

const bst = new BinarySearchTree();
[50, 30, 70, 20, 40, 60, 80].forEach((v) => bst.insert(v));
let bstAnimId = 0;

const bstForm = document.getElementById("bstForm");
const bstInput = document.getElementById("bstInput");
const bstView = document.getElementById("bstView");
const bstCount = document.getElementById("bstCount");
const bstHeight = document.getElementById("bstHeight");
const bstStatus = document.getElementById("bstStatus");
const bstTraversalOut = document.getElementById("bstTraversalOut");

function renderBST(activeVal = null, foundVal = null) {
  const count = bst.count();
  const height = bst.height();
  bstCount.textContent = String(count);
  bstHeight.textContent = String(height);
  bstView.innerHTML = "";

  if (!bst.root) {
    bstView.innerHTML = '<div class="empty-hint">BST is empty. Insert numbers or load the sample tree.</div>';
    return;
  }

  const svgNS = "http://www.w3.org/2000/svg";
  const width = Math.max(640, Math.pow(2, Math.min(height, 5)) * 34);
  const levelGap = 64;
  const svgHeight = Math.max(280, height * levelGap + 36);

  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "bst-svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${svgHeight}`);
  svg.style.height = `${svgHeight}px`;

  const edgesGroup = document.createElementNS(svgNS, "g");
  const nodesGroup = document.createElementNS(svgNS, "g");
  svg.appendChild(edgesGroup);
  svg.appendChild(nodesGroup);

  const draw = (node, x, y, offset) => {
    if (!node) return;
    const nextOffset = Math.max(24, offset / 2);

    if (node.left) {
      const lx = x - offset;
      const ly = y + levelGap;
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", String(x));
      line.setAttribute("y1", String(y));
      line.setAttribute("x2", String(lx));
      line.setAttribute("y2", String(ly));
      line.setAttribute("class", "bst-edge");
      edgesGroup.appendChild(line);
      draw(node.left, lx, ly, nextOffset);
    }

    if (node.right) {
      const rx = x + offset;
      const ry = y + levelGap;
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", String(x));
      line.setAttribute("y1", String(y));
      line.setAttribute("x2", String(rx));
      line.setAttribute("y2", String(ry));
      line.setAttribute("class", "bst-edge");
      edgesGroup.appendChild(line);
      draw(node.right, rx, ry, nextOffset);
    }

    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("cx", String(x));
    circle.setAttribute("cy", String(y));
    circle.setAttribute("r", "19");
    let cls = "bst-circle";
    if (node.value === foundVal) cls += " found";
    else if (node.value === activeVal) cls += " active";
    circle.setAttribute("class", cls);
    nodesGroup.appendChild(circle);

    const text = document.createElementNS(svgNS, "text");
    text.setAttribute("x", String(x));
    text.setAttribute("y", String(y));
    text.setAttribute("class", "bst-text");
    text.textContent = String(node.value);
    nodesGroup.appendChild(text);
  };

  draw(bst.root, width / 2, 34, width / 4);
  bstView.appendChild(svg);
}

bstForm.addEventListener("submit", (e) => {
  e.preventDefault();
  bstAnimId++;
  bstTraversalOut.hidden = true;
  const v = parseNumberInput(bstInput);
  if (v === null) {
    setStatus(bstStatus, "Enter a valid number to insert.", "warn");
    bstInput.focus();
    return;
  }
  const inserted = bst.insert(v);
  bstInput.value = "";
  bstInput.focus();
  if (inserted) {
    setStatus(bstStatus, `Inserted ${v} into the BST.`, "ok");
    renderBST(null, v);
  } else {
    setStatus(bstStatus, `${v} already exists in the BST (duplicates ignored).`, "warn");
    renderBST(v, null);
  }
});

document.getElementById("bstSearch").addEventListener("click", async () => {
  const v = parseNumberInput(bstInput);
  if (v === null) {
    setStatus(bstStatus, "Enter a value to search.", "warn");
    bstInput.focus();
    return;
  }
  const runId = ++bstAnimId;
  bstTraversalOut.hidden = true;
  const { path, found } = bst.searchPath(v);
  if (path.length === 0) {
    setStatus(bstStatus, "BST is empty.", "warn");
    return;
  }
  setStatus(bstStatus, `Searching for ${v}...`);
  for (let i = 0; i < path.length; i++) {
    if (runId !== bstAnimId) return;
    const isLast = i === path.length - 1;
    renderBST(isLast && found ? null : path[i], isLast && found ? path[i] : null);
    await sleep(360);
  }
  if (runId !== bstAnimId) return;
  if (found) {
    setStatus(bstStatus, `Found ${v} in ${path.length} step(s): ${path.join(" → ")}.`, "ok");
  } else {
    renderBST();
    setStatus(bstStatus, `${v} not found. Checked path: ${path.join(" → ")}.`, "warn");
  }
});

document.getElementById("bstDelete").addEventListener("click", () => {
  bstAnimId++;
  bstTraversalOut.hidden = true;
  const v = parseNumberInput(bstInput);
  if (v === null) {
    setStatus(bstStatus, "Enter a value to delete.", "warn");
    bstInput.focus();
    return;
  }
  const ok = bst.delete(v);
  if (ok) {
    bstInput.value = "";
    setStatus(bstStatus, `Deleted ${v} from the BST.`, "ok");
  } else {
    setStatus(bstStatus, `${v} not found in the BST.`, "warn");
  }
  renderBST();
});

document.getElementById("bstSample").addEventListener("click", () => {
  bstAnimId++;
  bstTraversalOut.hidden = true;
  bst.clear();
  [50, 30, 70, 20, 40, 60, 80, 35, 65].forEach((v) => bst.insert(v));
  setStatus(bstStatus, "Loaded sample BST.");
  renderBST();
});

document.getElementById("bstClear").addEventListener("click", () => {
  bstAnimId++;
  bstTraversalOut.hidden = true;
  bst.clear();
  setStatus(bstStatus, "Cleared BST.");
  renderBST();
});

document.querySelectorAll(".bst-traverse").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const order = btn.dataset.order;
    const seq = bst.traverse(order);
    if (seq.length === 0) {
      setStatus(bstStatus, "BST is empty.", "warn");
      return;
    }
    const runId = ++bstAnimId;
    bstTraversalOut.hidden = false;
    bstTraversalOut.innerHTML = `<strong>${btn.textContent}:</strong>`;
    setStatus(bstStatus, `Running ${btn.textContent} traversal...`);

    for (const val of seq) {
      if (runId !== bstAnimId) return;
      renderBST(val, null);
      const chip = document.createElement("span");
      chip.className = "traversal-chip";
      chip.textContent = String(val);
      bstTraversalOut.appendChild(chip);
      await sleep(360);
    }
    if (runId !== bstAnimId) return;
    renderBST();
    setStatus(bstStatus, `${btn.textContent} traversal complete (${seq.length} nodes).`, "ok");
  });
});

/* ================= Min/Max Heap ================= */
let heapArr = [10, 20, 15, 30, 40, 25, 18];
let heapIsMin = true;
let heapAnimId = 0;

const heapForm = document.getElementById("heapForm");
const heapMode = document.getElementById("heapMode");
const heapTypeBadge = document.getElementById("heapTypeBadge");
const heapInput = document.getElementById("heapInput");
const heapSize = document.getElementById("heapSize");
const heapStatus = document.getElementById("heapStatus");
const heapTreeView = document.getElementById("heapTreeView");
const heapArrayView = document.getElementById("heapArrayView");
const heapExtractBtn = document.getElementById("heapExtract");
const heapPeekBtn = document.getElementById("heapPeek");
const heapClearBtn = document.getElementById("heapClear");

function heapCompare(a, b) {
  return heapIsMin ? a < b : a > b;
}

function heapifyAll() {
  const n = heapArr.length;
  for (let start = Math.floor(n / 2) - 1; start >= 0; start--) {
    let i = start;
    while (true) {
      let best = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < n && heapCompare(heapArr[l], heapArr[best])) best = l;
      if (r < n && heapCompare(heapArr[r], heapArr[best])) best = r;
      if (best === i) break;
      [heapArr[i], heapArr[best]] = [heapArr[best], heapArr[i]];
      i = best;
    }
  }
}

function renderHeap(state = {}) {
  const { active = [], swap = [], found = -1 } = state;
  const activeSet = new Set(active);
  const swapSet = new Set(swap);
  const empty = heapArr.length === 0;

  heapSize.textContent = String(heapArr.length);
  heapTypeBadge.textContent = heapIsMin ? "Min-Heap" : "Max-Heap";
  heapExtractBtn.disabled = empty;
  heapPeekBtn.disabled = empty;
  heapClearBtn.disabled = empty;

  heapTreeView.innerHTML = "";
  heapArrayView.innerHTML = "";

  if (empty) {
    heapTreeView.innerHTML = '<div class="empty-hint">Heap is empty. Insert numbers or load a sample.</div>';
    heapArrayView.innerHTML = '<div class="empty-hint">[]</div>';
    return;
  }

  // Render Tree SVG
  const height = Math.floor(Math.log2(heapArr.length)) + 1;
  const svgNS = "http://www.w3.org/2000/svg";
  const width = Math.max(620, Math.pow(2, Math.min(height, 5)) * 34);
  const levelGap = 64;
  const svgHeight = Math.max(240, height * levelGap + 34);

  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "bst-svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${svgHeight}`);
  svg.style.height = `${svgHeight}px`;

  const edgesG = document.createElementNS(svgNS, "g");
  const nodesG = document.createElementNS(svgNS, "g");
  svg.appendChild(edgesG);
  svg.appendChild(nodesG);

  const drawNode = (idx, x, y, offset) => {
    if (idx >= heapArr.length) return;
    const nextOffset = Math.max(22, offset / 2);
    const left = 2 * idx + 1;
    const right = 2 * idx + 2;

    if (left < heapArr.length) {
      const lx = x - offset;
      const ly = y + levelGap;
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", String(x));
      line.setAttribute("y1", String(y));
      line.setAttribute("x2", String(lx));
      line.setAttribute("y2", String(ly));
      line.setAttribute("class", "bst-edge");
      edgesG.appendChild(line);
      drawNode(left, lx, ly, nextOffset);
    }

    if (right < heapArr.length) {
      const rx = x + offset;
      const ry = y + levelGap;
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", String(x));
      line.setAttribute("y1", String(y));
      line.setAttribute("x2", String(rx));
      line.setAttribute("y2", String(ry));
      line.setAttribute("class", "bst-edge");
      edgesG.appendChild(line);
      drawNode(right, rx, ry, nextOffset);
    }

    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("cx", String(x));
    circle.setAttribute("cy", String(y));
    circle.setAttribute("r", "19");
    let cls = "bst-circle";
    if (idx === found) cls += " found";
    else if (swapSet.has(idx)) cls += " swap";
    else if (activeSet.has(idx)) cls += " active";
    circle.setAttribute("class", cls);
    nodesG.appendChild(circle);

    const text = document.createElementNS(svgNS, "text");
    text.setAttribute("x", String(x));
    text.setAttribute("y", String(y));
    text.setAttribute("class", "bst-text");
    text.textContent = String(heapArr[idx]);
    nodesG.appendChild(text);
  };

  drawNode(0, width / 2, 34, width / 4);
  heapTreeView.appendChild(svg);

  // Render Array
  heapArr.forEach((val, idx) => {
    const cell = document.createElement("div");
    cell.className = "heap-cell";

    const box = document.createElement("div");
    box.className = "heap-box";
    if (idx === found) box.classList.add("found");
    else if (swapSet.has(idx)) box.classList.add("swap");
    else if (activeSet.has(idx)) box.classList.add("active");
    box.textContent = String(val);

    const idxEl = document.createElement("span");
    idxEl.className = "search-idx";
    idxEl.textContent = `[${idx}]`;

    cell.appendChild(box);
    cell.appendChild(idxEl);
    heapArrayView.appendChild(cell);
  });
}

async function heapInsertAnimated(val) {
  const runId = ++heapAnimId;
  heapArr.push(val);
  let i = heapArr.length - 1;
  setStatus(heapStatus, `Inserted ${val} at index ${i}, bubbling up...`);
  renderHeap({ active: [i] });
  await sleep(340);

  while (i > 0) {
    if (runId !== heapAnimId) return;
    const p = Math.floor((i - 1) / 2);
    renderHeap({ active: [i, p] });
    await sleep(320);
    if (runId !== heapAnimId) return;
    if (heapCompare(heapArr[i], heapArr[p])) {
      [heapArr[i], heapArr[p]] = [heapArr[p], heapArr[i]];
      renderHeap({ swap: [i, p] });
      await sleep(340);
      i = p;
    } else {
      break;
    }
  }
  if (runId !== heapAnimId) return;
  renderHeap({ found: i });
  setStatus(heapStatus, `Inserted ${val}. Final index: ${i}.`, "ok");
}

heapForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const v = parseNumberInput(heapInput);
  if (v === null) {
    setStatus(heapStatus, "Enter a valid number to insert.", "warn");
    heapInput.focus();
    return;
  }
  heapInput.value = "";
  heapInput.focus();
  await heapInsertAnimated(v);
});

heapMode.addEventListener("change", () => {
  heapAnimId++;
  heapIsMin = heapMode.value === "min";
  heapifyAll();
  setStatus(heapStatus, `Switched to ${heapIsMin ? "Min-Heap" : "Max-Heap"} and re-heapified in O(n).`, "ok");
  renderHeap();
});

heapExtractBtn.addEventListener("click", async () => {
  if (heapArr.length === 0) return;
  const runId = ++heapAnimId;
  const rootVal = heapArr[0];

  if (heapArr.length === 1) {
    heapArr.pop();
    setStatus(heapStatus, `Extracted root ${rootVal}. Heap is now empty.`);
    renderHeap();
    return;
  }

  const last = heapArr.pop();
  heapArr[0] = last;
  setStatus(heapStatus, `Extracted ${rootVal}. Moved ${last} to root, bubbling down...`);
  renderHeap({ active: [0] });
  await sleep(360);

  let i = 0;
  const n = heapArr.length;
  while (true) {
    if (runId !== heapAnimId) return;
    let best = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;
    if (l < n && heapCompare(heapArr[l], heapArr[best])) best = l;
    if (r < n && heapCompare(heapArr[r], heapArr[best])) best = r;
    if (best === i) break;

    renderHeap({ active: [i, best] });
    await sleep(300);
    if (runId !== heapAnimId) return;
    [heapArr[i], heapArr[best]] = [heapArr[best], heapArr[i]];
    renderHeap({ swap: [i, best] });
    await sleep(340);
    i = best;
  }

  if (runId !== heapAnimId) return;
  renderHeap({ found: i });
  setStatus(heapStatus, `Extracted root ${rootVal}. Heap property restored.`, "ok");
});

heapPeekBtn.addEventListener("click", () => {
  if (heapArr.length === 0) return;
  heapAnimId++;
  renderHeap({ found: 0 });
  setStatus(heapStatus, `Root (${heapIsMin ? "min" : "max"}) is ${heapArr[0]}.`, "ok");
});

document.getElementById("heapRandom").addEventListener("click", async () => {
  const v = randInt(1, 99);
  await heapInsertAnimated(v);
});

document.getElementById("heapSample").addEventListener("click", () => {
  heapAnimId++;
  heapArr = [10, 20, 15, 30, 40, 25, 18];
  heapifyAll();
  setStatus(heapStatus, `Loaded sample ${heapIsMin ? "Min-Heap" : "Max-Heap"}.`);
  renderHeap();
});

heapClearBtn.addEventListener("click", () => {
  heapAnimId++;
  heapArr = [];
  setStatus(heapStatus, "Cleared heap.");
  renderHeap();
});

/* ================= Hash Table & Hash Map ================= */
const HT_TOMBSTONE = Symbol("DEL");
let htKindVal = "map";
let htModeVal = "chaining";
let htCap = 11;
let htBuckets = Array.from({ length: htCap }, () => []);
let htSlots = Array(htCap).fill(null);
let htAnimId = 0;

const htForm = document.getElementById("htForm");
const htKind = document.getElementById("htKind");
const htKindBadge = document.getElementById("htKindBadge");
const htFormula = document.getElementById("htFormula");
const htMode = document.getElementById("htMode");
const htCapacity = document.getElementById("htCapacity");
const htInput = document.getElementById("htInput");
const htValue = document.getElementById("htValue");
const htInsertBtn = document.getElementById("htInsert");
const htSearchBtn = document.getElementById("htSearch");
const htDeleteBtn = document.getElementById("htDelete");
const htCountEl = document.getElementById("htCount");
const htLoadEl = document.getElementById("htLoad");
const htStatus = document.getElementById("htStatus");
const htView = document.getElementById("htView");

function htHashInfo(key) {
  const str = String(key);
  if (/^-?\d+$/.test(str)) {
    const n = Number(str);
    const idx = ((n % htCap) + htCap) % htCap;
    return { rawHash: n, idx };
  }
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return { rawHash: hash, idx: hash % htCap };
}

function htItemCount() {
  if (htModeVal === "chaining") {
    return htBuckets.reduce((sum, b) => sum + b.length, 0);
  }
  return htSlots.filter((s) => s !== null && s !== HT_TOMBSTONE).length;
}

function resetHashTable() {
  htAnimId++;
  htBuckets = Array.from({ length: htCap }, () => []);
  htSlots = Array(htCap).fill(null);
}

function syncHashKindUI() {
  const isMap = htKindVal === "map";
  htKindBadge.textContent = isMap ? "Hash Map" : "Hash Table";
  htFormula.textContent = isMap ? "polyHash(key) mod M" : "key mod M";
  htValue.hidden = !isMap;
  htInput.placeholder = isMap ? "Key (e.g. apple)" : "Key (int or text)";
  htInsertBtn.textContent = isMap ? "Put" : "Insert";
  htSearchBtn.textContent = isMap ? "Get" : "Search";
  htDeleteBtn.textContent = isMap ? "Remove" : "Delete";
}

function htPutSync(key, value = null) {
  const { rawHash, idx } = htHashInfo(key);
  if (htModeVal === "chaining") {
    const existing = htBuckets[idx].find((entry) => entry.key === key);
    if (existing) {
      if (htKindVal === "map") {
        existing.value = value;
        return { ok: true, updated: true, idx, rawHash, probes: 1 };
      }
      return { ok: false, idx, rawHash, reason: "duplicate" };
    }
    htBuckets[idx].push({ key, value });
    return { ok: true, updated: false, idx, rawHash, probes: 1 };
  }

  let firstTombstone = -1;
  for (let step = 0; step < htCap; step++) {
    const pos = (idx + step) % htCap;
    const slot = htSlots[pos];
    if (slot && slot !== HT_TOMBSTONE && slot.key === key) {
      if (htKindVal === "map") {
        slot.value = value;
        return { ok: true, updated: true, idx: pos, rawHash, probes: step + 1 };
      }
      return { ok: false, idx: pos, rawHash, reason: "duplicate" };
    }
    if (slot === HT_TOMBSTONE && firstTombstone === -1) firstTombstone = pos;
    if (slot === null) {
      const target = firstTombstone !== -1 ? firstTombstone : pos;
      htSlots[target] = { key, value };
      return { ok: true, updated: false, idx: target, rawHash, probes: step + 1 };
    }
  }
  if (firstTombstone !== -1) {
    htSlots[firstTombstone] = { key, value };
    return { ok: true, updated: false, idx: firstTombstone, rawHash, probes: htCap };
  }
  return { ok: false, idx, rawHash, reason: "full" };
}

function formatHtEntry(entry) {
  if (htKindVal === "map") {
    return `${entry.key}: ${entry.value}`;
  }
  return entry.key;
}

function renderHashTable(state = {}) {
  const { activeBucket = -1, foundBucket = -1, activeKey = null, foundKey = null } = state;
  const count = htItemCount();
  htCountEl.textContent = String(count);
  htLoadEl.textContent = (count / htCap).toFixed(2);
  htView.innerHTML = "";

  for (let i = 0; i < htCap; i++) {
    const row = document.createElement("div");
    row.className = "ht-row";
    if (i === foundBucket) row.classList.add("found");
    else if (i === activeBucket) row.classList.add("active");

    const idxBadge = document.createElement("span");
    idxBadge.className = "ht-bucket-idx";
    idxBadge.textContent = `[${i}]`;
    row.appendChild(idxBadge);

    const entries = document.createElement("div");
    entries.className = "ht-entries";

    if (htModeVal === "chaining") {
      const bucket = htBuckets[i];
      if (bucket.length === 0) {
        entries.innerHTML = '<span class="ht-empty">empty</span>';
      } else {
        bucket.forEach((entry, j) => {
          const item = document.createElement("span");
          item.className = "ht-item";
          if (i === foundBucket && entry.key === foundKey) item.classList.add("found");
          else if (i === activeBucket && entry.key === activeKey) item.classList.add("active");
          item.textContent = formatHtEntry(entry);
          entries.appendChild(item);
          if (j < bucket.length - 1) {
            const arrow = document.createElement("span");
            arrow.className = "arrow";
            arrow.textContent = "→";
            entries.appendChild(arrow);
          }
        });
      }
    } else {
      const slot = htSlots[i];
      if (slot === null) {
        entries.innerHTML = '<span class="ht-empty">empty</span>';
      } else if (slot === HT_TOMBSTONE) {
        entries.innerHTML = '<span class="ht-tombstone">DEL (tombstone)</span>';
      } else {
        const item = document.createElement("span");
        item.className = "ht-item";
        if (i === foundBucket) item.classList.add("found");
        else if (i === activeBucket) item.classList.add("active");
        item.textContent = formatHtEntry(slot);
        entries.appendChild(item);
      }
    }

    row.appendChild(entries);
    htView.appendChild(row);
  }
}

function loadHashSample() {
  resetHashTable();
  syncHashKindUI();
  if (htKindVal === "map") {
    [
      ["apple", "12"],
      ["banana", "7"],
      ["cherry", "19"],
      ["date", "4"],
      ["grape", "25"],
      ["mango", "31"]
    ].forEach(([k, v]) => htPutSync(k, v));
    setStatus(htStatus, `Loaded sample Hash Map entries (${htModeVal === "chaining" ? "Separate Chaining" : "Linear Probing"}, M=${htCap}).`);
  } else {
    ["12", "23", "34", "7", "18", "41", "52"].forEach((k) => htPutSync(k, null));
    setStatus(htStatus, `Loaded sample Hash Table keys (${htModeVal === "chaining" ? "Separate Chaining" : "Linear Probing"}, M=${htCap}).`);
  }
  renderHashTable();
}

htForm.addEventListener("submit", (e) => {
  e.preventDefault();
  htAnimId++;
  const key = htInput.value.trim();
  if (!key) {
    setStatus(htStatus, "Enter a key first.", "warn");
    htInput.focus();
    return;
  }
  const val = htKindVal === "map" ? (htValue.value.trim() || "null") : null;
  const hInfo = htHashInfo(key);
  const res = htPutSync(key, val);
  htInput.value = "";
  htValue.value = "";
  htInput.focus();

  if (res.ok) {
    const action = res.updated ? "Updated" : (htKindVal === "map" ? "Put" : "Inserted");
    const entryLabel = htKindVal === "map" ? `"${key}" → ${val}` : `"${key}"`;
    const detail = htModeVal === "chaining"
      ? `bucket [${res.idx}] (hash=${hInfo.rawHash} mod ${htCap} = ${hInfo.idx})`
      : `slot [${res.idx}] (hash=${hInfo.idx}, probes=${res.probes})`;
    setStatus(htStatus, `${action} ${entryLabel} at ${detail}.`, "ok");
    renderHashTable({ foundBucket: res.idx, foundKey: key });
  } else if (res.reason === "duplicate") {
    setStatus(htStatus, `Key "${key}" already exists at [${res.idx}].`, "warn");
    renderHashTable({ activeBucket: res.idx, activeKey: key });
  } else {
    setStatus(htStatus, "Table is full! Increase bucket count or remove entries.", "warn");
    renderHashTable();
  }
});

htSearchBtn.addEventListener("click", async () => {
  const key = htInput.value.trim();
  if (!key) {
    setStatus(htStatus, "Enter a key to look up.", "warn");
    htInput.focus();
    return;
  }
  const runId = ++htAnimId;
  const { rawHash, idx: h } = htHashInfo(key);
  setStatus(htStatus, `Looking up "${key}" starting at bucket [${h}] (hash=${rawHash})...`);

  if (htModeVal === "chaining") {
    const bucket = htBuckets[h];
    renderHashTable({ activeBucket: h });
    await sleep(320);
    for (let j = 0; j < bucket.length; j++) {
      if (runId !== htAnimId) return;
      renderHashTable({ activeBucket: h, activeKey: bucket[j].key });
      await sleep(300);
      if (bucket[j].key === key) {
        renderHashTable({ foundBucket: h, foundKey: key });
        const msg = htKindVal === "map"
          ? `Found "${key}" → ${bucket[j].value} in bucket [${h}] (${j + 1} step(s)).`
          : `Found "${key}" in bucket [${h}] (${j + 1} step(s)).`;
        setStatus(htStatus, msg, "ok");
        return;
      }
    }
    renderHashTable();
    setStatus(htStatus, `Key "${key}" not found in bucket [${h}].`, "warn");
    return;
  }

  for (let step = 0; step < htCap; step++) {
    if (runId !== htAnimId) return;
    const pos = (h + step) % htCap;
    renderHashTable({ activeBucket: pos });
    await sleep(300);
    const slot = htSlots[pos];
    if (slot && slot !== HT_TOMBSTONE && slot.key === key) {
      renderHashTable({ foundBucket: pos });
      const msg = htKindVal === "map"
        ? `Found "${key}" → ${slot.value} at slot [${pos}] (${step + 1} probe(s)).`
        : `Found "${key}" at slot [${pos}] (${step + 1} probe(s)).`;
      setStatus(htStatus, msg, "ok");
      return;
    }
    if (slot === null) break;
  }
  if (runId !== htAnimId) return;
  renderHashTable();
  setStatus(htStatus, `Key "${key}" not found.`, "warn");
});

htDeleteBtn.addEventListener("click", () => {
  htAnimId++;
  const key = htInput.value.trim();
  if (!key) {
    setStatus(htStatus, "Enter a key to remove.", "warn");
    htInput.focus();
    return;
  }
  const { idx: h } = htHashInfo(key);
  if (htModeVal === "chaining") {
    const idx = htBuckets[h].findIndex((e) => e.key === key);
    if (idx !== -1) {
      htBuckets[h].splice(idx, 1);
      htInput.value = "";
      setStatus(htStatus, `Removed "${key}" from bucket [${h}].`, "ok");
    } else {
      setStatus(htStatus, `Key "${key}" not found in bucket [${h}].`, "warn");
    }
    renderHashTable();
    return;
  }

  for (let step = 0; step < htCap; step++) {
    const pos = (h + step) % htCap;
    const slot = htSlots[pos];
    if (slot === null) break;
    if (slot !== HT_TOMBSTONE && slot.key === key) {
      htSlots[pos] = HT_TOMBSTONE;
      htInput.value = "";
      setStatus(htStatus, `Removed "${key}" from slot [${pos}] (marked DEL tombstone).`, "ok");
      renderHashTable({ activeBucket: pos });
      return;
    }
  }
  setStatus(htStatus, `Key "${key}" not found.`, "warn");
  renderHashTable();
});

htKind.addEventListener("change", () => {
  htKindVal = htKind.value;
  loadHashSample();
});

htMode.addEventListener("change", () => {
  htModeVal = htMode.value;
  loadHashSample();
});

htCapacity.addEventListener("change", () => {
  htCap = Number(htCapacity.value);
  loadHashSample();
});

document.getElementById("htSample").addEventListener("click", loadHashSample);

document.getElementById("htClear").addEventListener("click", () => {
  resetHashTable();
  setStatus(htStatus, `Cleared ${htKindVal === "map" ? "Hash Map" : "Hash Table"}.`);
  renderHashTable();
});

/* ================= Sorting Algorithms ================= */
const SORT_META = {
  bubble: "Bubble Sort \u00B7 Time: <code>O(n\u00B2)</code> (Best <code>O(n)</code>) \u00B7 Space: <code>O(1)</code>",
  selection: "Selection Sort \u00B7 Time: <code>O(n\u00B2)</code> \u00B7 Space: <code>O(1)</code>",
  insertion: "Insertion Sort \u00B7 Time: <code>O(n\u00B2)</code> (Best <code>O(n)</code>) \u00B7 Space: <code>O(1)</code>",
  merge: "Merge Sort \u00B7 Time: <code>O(n log n)</code> \u00B7 Space: <code>O(n)</code>",
  quick: "Quick Sort \u00B7 Avg Time: <code>O(n log n)</code>, Worst <code>O(n\u00B2)</code> \u00B7 Space: <code>O(log n)</code>"
};

const SORT_PSEUDOCODE = {
  bubble: [
    "for i = 0 to n - 1:",
    "  swapped = false",
    "  for j = 0 to n - i - 2:",
    "    if arr[j] > arr[j + 1]:",
    "      swap(arr[j], arr[j + 1])",
    "  if not swapped: break"
  ],
  selection: [
    "for i = 0 to n - 1:",
    "  minIdx = i",
    "  for j = i + 1 to n - 1:",
    "    if arr[j] < arr[minIdx]: minIdx = j",
    "  if minIdx != i: swap(arr[i], arr[minIdx])"
  ],
  insertion: [
    "for i = 1 to n - 1:",
    "  key = arr[i]; j = i - 1",
    "  while j >= 0 and arr[j] > key:",
    "    arr[j + 1] = arr[j]; j--",
    "  arr[j + 1] = key"
  ],
  merge: [
    "mergeSort(l, r):",
    "  mid = floor((l + r) / 2)",
    "  mergeSort(l, mid); mergeSort(mid + 1, r)",
    "  compare left[i] and right[j]",
    "  write smaller element to arr[k]",
    "  copy remaining elements"
  ],
  quick: [
    "partition(low, high):",
    "  pivot = arr[high]; i = low - 1",
    "  for j = low to high - 1:",
    "    if arr[j] < pivot: i++; swap(arr[i], arr[j])",
    "  swap(arr[i + 1], arr[high])",
    "  recurse(low, p - 1); recurse(p + 1, high)"
  ]
};

let sortArr = [];
let sortRunId = 0;
let isSorting = false;
let isSortPaused = false;
let sortStepResolver = null;
let comparisons = 0;
let swaps = 0;

const sortAlgo = document.getElementById("sortAlgo");
const sortPreset = document.getElementById("sortPreset");
const sortSize = document.getElementById("sortSize");
const sortSizeVal = document.getElementById("sortSizeVal");
const sortSpeed = document.getElementById("sortSpeed");
const sortComplexity = document.getElementById("sortComplexity");
const sortComparisonsEl = document.getElementById("sortComparisons");
const sortSwapsEl = document.getElementById("sortSwaps");
const sortStatus = document.getElementById("sortStatus");
const sortView = document.getElementById("sortView");
const sortPseudocode = document.getElementById("sortPseudocode");
const sortCustomForm = document.getElementById("sortCustomForm");
const sortCustomInput = document.getElementById("sortCustomInput");
const generateBtn = document.getElementById("generate");
const sortBtn = document.getElementById("sort");
const sortPauseBtn = document.getElementById("sortPause");
const sortStepBtn = document.getElementById("sortStep");
const sortStopBtn = document.getElementById("sortStop");

function renderPseudocode(algo, activeLine = -1) {
  const lines = SORT_PSEUDOCODE[algo] || [];
  sortPseudocode.innerHTML = "";
  lines.forEach((line, idx) => {
    const li = document.createElement("li");
    li.textContent = line;
    if (idx === activeLine) li.classList.add("active-line");
    sortPseudocode.appendChild(li);
  });
}

function getSortDelay() {
  const speed = Number(sortSpeed.value);
  return Math.max(8, Math.round(260 - speed * 2.5));
}

function releaseSortWait() {
  if (sortStepResolver) {
    const resolve = sortStepResolver;
    sortStepResolver = null;
    resolve();
  }
}

async function waitSortStep(runId) {
  if (runId !== sortRunId) return false;
  if (isSortPaused) {
    await new Promise((resolve) => {
      sortStepResolver = resolve;
    });
    return runId === sortRunId;
  }
  await sleep(getSortDelay());
  if (runId !== sortRunId) return false;
  if (isSortPaused) {
    await new Promise((resolve) => {
      sortStepResolver = resolve;
    });
    return runId === sortRunId;
  }
  return true;
}

function updateSortMetrics() {
  sortComparisonsEl.textContent = String(comparisons);
  sortSwapsEl.textContent = String(swaps);
}

function setSortingUI(active) {
  isSorting = active;
  if (!active) {
    isSortPaused = false;
    releaseSortWait();
  }
  sortBtn.disabled = active;
  sortAlgo.disabled = active;
  sortPreset.disabled = active;
  sortSize.disabled = active;
  sortCustomInput.disabled = active;
  document.getElementById("sortCustomApply").disabled = active;
  sortPauseBtn.disabled = !active;
  sortPauseBtn.textContent = isSortPaused ? "Resume" : "Pause";
  sortStepBtn.disabled = !(active && isSortPaused);
  sortStopBtn.disabled = !active;
}

function renderSort(state = {}) {
  const { compare = [], swap = [], pivot = -1, sorted = new Set(), line = -1 } = state;
  const compareSet = new Set(compare);
  const swapSet = new Set(swap);
  const maxVal = Math.max(...sortArr, 100);
  const showLabels = sortArr.length <= 24;

  renderPseudocode(sortAlgo.value, line);

  sortView.innerHTML = "";
  sortArr.forEach((val, idx) => {
    const bar = document.createElement("div");
    bar.className = "sort-bar";
    if (swapSet.has(idx)) bar.classList.add("swap");
    else if (idx === pivot) bar.classList.add("pivot");
    else if (compareSet.has(idx)) bar.classList.add("compare");
    else if (sorted.has(idx)) bar.classList.add("sorted");

    bar.style.height = `${Math.max(12, Math.round((val / maxVal) * 220))}px`;
    bar.title = `Index ${idx}: ${val}`;
    if (showLabels) bar.textContent = String(val);
    sortView.appendChild(bar);
  });
}

function generateSortArray() {
  sortRunId++;
  setSortingUI(false);
  const n = Number(sortSize.value);
  const preset = sortPreset.value;

  if (preset === "reversed") {
    sortArr = Array.from({ length: n }, (_, i) => Math.round(190 - (i * 170) / Math.max(1, n - 1)));
  } else if (preset === "nearly") {
    sortArr = Array.from({ length: n }, (_, i) => Math.round(20 + (i * 170) / Math.max(1, n - 1)));
    const swapsCount = Math.max(1, Math.floor(n / 6));
    for (let k = 0; k < swapsCount; k++) {
      const a = randInt(0, n - 1);
      const b = Math.min(n - 1, Math.max(0, a + randInt(-2, 2)));
      [sortArr[a], sortArr[b]] = [sortArr[b], sortArr[a]];
    }
  } else if (preset === "few") {
    const palette = [25, 65, 110, 155, 190];
    sortArr = Array.from({ length: n }, () => palette[randInt(0, palette.length - 1)]);
  } else {
    sortArr = Array.from({ length: n }, () => randInt(12, 190));
  }

  comparisons = 0;
  swaps = 0;
  updateSortMetrics();
  const presetLabel = sortPreset.options[sortPreset.selectedIndex].text;
  setStatus(sortStatus, `Generated ${n} values (${presetLabel}). Click Sort to begin.`);
  renderSort();
}

async function bubbleSort(runId) {
  const sorted = new Set();
  const n = sortArr.length;
  for (let i = 0; i < n; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      updateSortMetrics();
      renderSort({ compare: [j, j + 1], sorted, line: 3 });
      if (!(await waitSortStep(runId))) return false;

      if (sortArr[j] > sortArr[j + 1]) {
        [sortArr[j], sortArr[j + 1]] = [sortArr[j + 1], sortArr[j]];
        swaps++;
        swapped = true;
        updateSortMetrics();
        renderSort({ swap: [j, j + 1], sorted, line: 4 });
        if (!(await waitSortStep(runId))) return false;
      }
    }
    sorted.add(n - 1 - i);
    if (!swapped) {
      renderSort({ sorted, line: 5 });
      for (let k = 0; k < n - i - 1; k++) sorted.add(k);
      break;
    }
  }
  return true;
}

async function selectionSort(runId) {
  const sorted = new Set();
  const n = sortArr.length;
  for (let i = 0; i < n; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      comparisons++;
      updateSortMetrics();
      renderSort({ compare: [minIdx, j], pivot: minIdx, sorted, line: 3 });
      if (!(await waitSortStep(runId))) return false;
      if (sortArr[j] < sortArr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [sortArr[i], sortArr[minIdx]] = [sortArr[minIdx], sortArr[i]];
      swaps++;
      updateSortMetrics();
      renderSort({ swap: [i, minIdx], sorted, line: 4 });
      if (!(await waitSortStep(runId))) return false;
    }
    sorted.add(i);
  }
  return true;
}

async function insertionSort(runId) {
  const sorted = new Set([0]);
  const n = sortArr.length;
  for (let i = 1; i < n; i++) {
    const key = sortArr[i];
    let j = i - 1;
    while (j >= 0) {
      comparisons++;
      updateSortMetrics();
      renderSort({ compare: [j, j + 1], sorted, line: 2 });
      if (!(await waitSortStep(runId))) return false;
      if (sortArr[j] > key) {
        sortArr[j + 1] = sortArr[j];
        swaps++;
        updateSortMetrics();
        renderSort({ swap: [j, j + 1], sorted, line: 3 });
        if (!(await waitSortStep(runId))) return false;
        j--;
      } else {
        break;
      }
    }
    sortArr[j + 1] = key;
    sorted.add(i);
    renderSort({ sorted, line: 4 });
  }
  return true;
}

async function mergeSort(runId) {
  const merge = async (l, m, r) => {
    const left = sortArr.slice(l, m + 1);
    const right = sortArr.slice(m + 1, r + 1);
    let i = 0;
    let j = 0;
    let k = l;

    while (i < left.length && j < right.length) {
      comparisons++;
      updateSortMetrics();
      renderSort({ compare: [l + i, m + 1 + j], line: 3 });
      if (!(await waitSortStep(runId))) return false;
      if (left[i] <= right[j]) {
        sortArr[k] = left[i++];
      } else {
        sortArr[k] = right[j++];
      }
      swaps++;
      updateSortMetrics();
      renderSort({ swap: [k], line: 4 });
      if (!(await waitSortStep(runId))) return false;
      k++;
    }

    while (i < left.length) {
      sortArr[k] = left[i++];
      swaps++;
      updateSortMetrics();
      renderSort({ swap: [k], line: 5 });
      if (!(await waitSortStep(runId))) return false;
      k++;
    }

    while (j < right.length) {
      sortArr[k] = right[j++];
      swaps++;
      updateSortMetrics();
      renderSort({ swap: [k], line: 5 });
      if (!(await waitSortStep(runId))) return false;
      k++;
    }
    return true;
  };

  const split = async (l, r) => {
    if (l >= r) return true;
    if (runId !== sortRunId) return false;
    const m = Math.floor((l + r) / 2);
    if (!(await split(l, m))) return false;
    if (!(await split(m + 1, r))) return false;
    return merge(l, m, r);
  };

  return split(0, sortArr.length - 1);
}

async function quickSort(runId) {
  const sorted = new Set();

  const partition = async (low, high) => {
    const pivotVal = sortArr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      comparisons++;
      updateSortMetrics();
      renderSort({ compare: [j], pivot: high, sorted, line: 3 });
      if (!(await waitSortStep(runId))) return -1;
      if (sortArr[j] < pivotVal) {
        i++;
        if (i !== j) {
          [sortArr[i], sortArr[j]] = [sortArr[j], sortArr[i]];
          swaps++;
          updateSortMetrics();
          renderSort({ swap: [i, j], pivot: high, sorted, line: 3 });
          if (!(await waitSortStep(runId))) return -1;
        }
      }
    }
    if (i + 1 !== high) {
      [sortArr[i + 1], sortArr[high]] = [sortArr[high], sortArr[i + 1]];
      swaps++;
      updateSortMetrics();
      renderSort({ swap: [i + 1, high], sorted, line: 4 });
      if (!(await waitSortStep(runId))) return -1;
    }
    sorted.add(i + 1);
    return i + 1;
  };

  const recurse = async (low, high) => {
    if (low > high) return true;
    if (low === high) {
      sorted.add(low);
      return true;
    }
    const p = await partition(low, high);
    if (p === -1) return false;
    if (!(await recurse(low, p - 1))) return false;
    return recurse(p + 1, high);
  };

  return recurse(0, sortArr.length - 1);
}

sortAlgo.addEventListener("change", () => {
  sortComplexity.innerHTML = SORT_META[sortAlgo.value];
  renderPseudocode(sortAlgo.value);
});

sortPreset.addEventListener("change", generateSortArray);

sortSize.addEventListener("input", () => {
  sortSizeVal.textContent = sortSize.value;
  generateSortArray();
});

sortCustomForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (isSorting) return;
  const nums = sortCustomInput.value
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number)
    .filter((n) => Number.isFinite(n) && n > 0);

  if (nums.length < 2 || nums.length > 45) {
    setStatus(sortStatus, "Enter between 2 and 45 positive numbers (comma or space separated).", "warn");
    return;
  }
  sortRunId++;
  sortArr = nums;
  sortSize.value = String(Math.max(8, Math.min(45, nums.length)));
  sortSizeVal.textContent = String(nums.length);
  comparisons = 0;
  swaps = 0;
  updateSortMetrics();
  setStatus(sortStatus, `Loaded custom array of ${nums.length} values.`, "ok");
  renderSort();
});

generateBtn.addEventListener("click", generateSortArray);

sortPauseBtn.addEventListener("click", () => {
  if (!isSorting) return;
  isSortPaused = !isSortPaused;
  sortPauseBtn.textContent = isSortPaused ? "Resume" : "Pause";
  sortStepBtn.disabled = !isSortPaused;
  if (isSortPaused) {
    setStatus(sortStatus, "Paused. Click Step to advance one frame or Resume to continue.");
  } else {
    setStatus(sortStatus, "Resumed sorting...");
    releaseSortWait();
  }
});

sortStepBtn.addEventListener("click", () => {
  if (!isSorting || !isSortPaused) return;
  releaseSortWait();
});

sortStopBtn.addEventListener("click", () => {
  sortRunId++;
  setSortingUI(false);
  renderSort();
  setStatus(sortStatus, "Sorting stopped.", "warn");
});

sortBtn.addEventListener("click", async () => {
  if (isSorting) return;
  const runId = ++sortRunId;
  comparisons = 0;
  swaps = 0;
  updateSortMetrics();
  setSortingUI(true);

  const algo = sortAlgo.value;
  const label = sortAlgo.options[sortAlgo.selectedIndex].text;
  setStatus(sortStatus, `Running ${label}...`);

  let completed = false;
  if (algo === "bubble") completed = await bubbleSort(runId);
  else if (algo === "selection") completed = await selectionSort(runId);
  else if (algo === "insertion") completed = await insertionSort(runId);
  else if (algo === "merge") completed = await mergeSort(runId);
  else if (algo === "quick") completed = await quickSort(runId);

  if (runId !== sortRunId) return;
  setSortingUI(false);
  if (completed) {
    const allSorted = new Set(sortArr.map((_, i) => i));
    renderSort({ sorted: allSorted });
    setStatus(
      sortStatus,
      `${label} finished in ${comparisons} comparisons and ${swaps} swaps/writes.`,
      "ok"
    );
  }
});

/* ================= Searching Algorithms ================= */
let searchArr = [];
let searchRunId = 0;

const searchForm = document.getElementById("searchForm");
const searchAlgo = document.getElementById("searchAlgo");
const searchInput = document.getElementById("searchInput");
const searchView = document.getElementById("searchView");
const searchSteps = document.getElementById("searchSteps");
const searchComplexity = document.getElementById("searchComplexity");
const searchStatus = document.getElementById("searchStatus");
const searchRunBtn = document.getElementById("searchRun");
const searchStopBtn = document.getElementById("searchStop");

function generateSearchArray() {
  searchRunId++;
  setSearchingUI(false);
  const set = new Set();
  while (set.size < 14) set.add(randInt(4, 98));
  searchArr = Array.from(set);
  if (searchAlgo.value === "binary") {
    searchArr.sort((a, b) => a - b);
  }
  searchSteps.textContent = "0";
  setStatus(searchStatus, "Enter a target value (or click any box) to search.");
  renderSearch();
}

function setSearchingUI(active) {
  searchRunBtn.disabled = active;
  searchAlgo.disabled = active;
  searchStopBtn.disabled = !active;
}

function renderSearch(state = {}) {
  const { low = 0, high = searchArr.length - 1, checking = -1, found = -1, eliminated = new Set() } = state;
  const isBinary = searchAlgo.value === "binary";
  searchView.innerHTML = "";

  searchArr.forEach((val, idx) => {
    const cell = document.createElement("div");
    cell.className = "search-cell";

    const ptr = document.createElement("span");
    ptr.className = "search-ptr";
    const labels = [];
    if (isBinary && state.showPointers) {
      if (idx === low) labels.push("L");
      if (idx === checking) labels.push("M");
      if (idx === high) labels.push("H");
    } else if (!isBinary && idx === checking) {
      labels.push("i");
    }
    ptr.textContent = labels.join("/");

    const box = document.createElement("div");
    box.className = "search-box";
    if (idx === found) box.classList.add("found");
    else if (idx === checking) box.classList.add("checking");
    else if (eliminated.has(idx)) box.classList.add("dim");
    box.textContent = String(val);
    box.title = "Click to use as target";
    box.addEventListener("click", () => {
      searchInput.value = String(val);
      searchInput.focus();
    });

    const idxEl = document.createElement("span");
    idxEl.className = "search-idx";
    idxEl.textContent = `[${idx}]`;

    cell.appendChild(ptr);
    cell.appendChild(box);
    cell.appendChild(idxEl);
    searchView.appendChild(cell);
  });
}

searchAlgo.addEventListener("change", () => {
  if (searchAlgo.value === "binary") {
    searchComplexity.innerHTML = "Binary Search &middot; Time: <code>O(log n)</code> &middot; Requires sorted array";
  } else {
    searchComplexity.innerHTML = "Linear Search &middot; Time: <code>O(n)</code> &middot; Works on any array";
  }
  generateSearchArray();
});

document.getElementById("searchGenerate").addEventListener("click", generateSearchArray);

searchStopBtn.addEventListener("click", () => {
  searchRunId++;
  setSearchingUI(false);
  renderSearch();
  setStatus(searchStatus, "Search stopped.", "warn");
});

searchForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const target = parseNumberInput(searchInput);
  if (target === null) {
    setStatus(searchStatus, "Enter a valid target number to search.", "warn");
    searchInput.focus();
    return;
  }

  const runId = ++searchRunId;
  setSearchingUI(true);
  let steps = 0;
  searchSteps.textContent = "0";
  const eliminated = new Set();

  if (searchAlgo.value === "linear") {
    setStatus(searchStatus, `Linear searching for ${target}...`);
    for (let i = 0; i < searchArr.length; i++) {
      if (runId !== searchRunId) return;
      steps++;
      searchSteps.textContent = String(steps);
      renderSearch({ checking: i, eliminated });
      await sleep(340);
      if (runId !== searchRunId) return;
      if (searchArr[i] === target) {
        renderSearch({ found: i, eliminated });
        setStatus(searchStatus, `Found ${target} at index ${i} in ${steps} step(s).`, "ok");
        setSearchingUI(false);
        return;
      }
      eliminated.add(i);
    }
    renderSearch({ eliminated });
    setStatus(searchStatus, `${target} not found after ${steps} step(s).`, "warn");
    setSearchingUI(false);
    return;
  }

  // Binary Search
  let low = 0;
  let high = searchArr.length - 1;
  setStatus(searchStatus, `Binary searching for ${target}...`);

  while (low <= high) {
    if (runId !== searchRunId) return;
    const mid = Math.floor((low + high) / 2);
    steps++;
    searchSteps.textContent = String(steps);
    renderSearch({ low, high, checking: mid, eliminated, showPointers: true });
    await sleep(520);
    if (runId !== searchRunId) return;

    if (searchArr[mid] === target) {
      renderSearch({ low, high, found: mid, eliminated, showPointers: true });
      setStatus(searchStatus, `Found ${target} at index ${mid} in ${steps} step(s).`, "ok");
      setSearchingUI(false);
      return;
    }

    if (searchArr[mid] < target) {
      for (let i = low; i <= mid; i++) eliminated.add(i);
      low = mid + 1;
    } else {
      for (let i = mid; i <= high; i++) eliminated.add(i);
      high = mid - 1;
    }
  }

  renderSearch({ eliminated });
  setStatus(searchStatus, `${target} not found after ${steps} step(s).`, "warn");
  setSearchingUI(false);
});

/* ================= Node-Edge Graph Traversal & Dijkstra ================= */
const GT_NODES = [
  { id: "A", x: 90, y: 160 },
  { id: "B", x: 220, y: 65 },
  { id: "C", x: 220, y: 255 },
  { id: "D", x: 370, y: 160 },
  { id: "E", x: 510, y: 65 },
  { id: "F", x: 510, y: 255 },
  { id: "G", x: 630, y: 160 }
];

const GT_PRESETS = {
  weighted: [
    ["A", "B", 4], ["A", "C", 2], ["B", "C", 1], ["B", "D", 5],
    ["C", "D", 8], ["C", "F", 10], ["D", "E", 2], ["D", "F", 3],
    ["E", "G", 3], ["F", "G", 5]
  ],
  cyclic: [
    ["A", "B", 2], ["A", "C", 3], ["B", "E", 4], ["C", "F", 2],
    ["B", "D", 1], ["D", "C", 2], ["D", "E", 3], ["D", "F", 4],
    ["E", "G", 2], ["F", "G", 1]
  ],
  tree: [
    ["A", "B", 3], ["A", "C", 4], ["B", "D", 2], ["B", "E", 5],
    ["C", "F", 6], ["E", "G", 1]
  ]
};

const GT_META = {
  bfs: "BFS Traversal \u00B7 Time: <code>O(V + E)</code> \u00B7 Explores level-by-level using a Queue",
  dfs: "DFS Traversal \u00B7 Time: <code>O(V + E)</code> \u00B7 Explores deep branches using a Stack",
  dijkstra: "Dijkstra's Shortest Path \u00B7 Time: <code>O((V + E) log V)</code> \u00B7 Relax weighted edges greedily"
};

let gtEdges = [];
let gtRunId = 0;

const gtAlgo = document.getElementById("gtAlgo");
const gtPreset = document.getElementById("gtPreset");
const gtStart = document.getElementById("gtStart");
const gtTarget = document.getElementById("gtTarget");
const gtTargetWrap = document.getElementById("gtTargetWrap");
const gtFrom = document.getElementById("gtFrom");
const gtTo = document.getElementById("gtTo");
const gtWeight = document.getElementById("gtWeight");
const gtEdgeForm = document.getElementById("gtEdgeForm");
const gtComplexity = document.getElementById("gtComplexity");
const gtStatus = document.getElementById("gtStatus");
const gtView = document.getElementById("gtView");
const gtFrontierTitle = document.getElementById("gtFrontierTitle");
const gtFrontier = document.getElementById("gtFrontier");
const gtOrder = document.getElementById("gtOrder");
const gtDistBox = document.getElementById("gtDistBox");
const gtDistBody = document.getElementById("gtDistBody");
const gtRunBtn = document.getElementById("gtRun");
const gtStopBtn = document.getElementById("gtStop");

function populateGraphSelects() {
  [gtStart, gtFrom, gtTo].forEach((sel) => {
    sel.innerHTML = "";
    GT_NODES.forEach((n) => {
      const opt = document.createElement("option");
      opt.value = n.id;
      opt.textContent = n.id;
      sel.appendChild(opt);
    });
  });
  gtStart.value = "A";
  gtFrom.value = "A";
  gtTo.value = "D";

  gtTarget.innerHTML = '<option value="ALL">All Nodes</option>';
  GT_NODES.forEach((n) => {
    const opt = document.createElement("option");
    opt.value = n.id;
    opt.textContent = n.id;
    gtTarget.appendChild(opt);
  });
  gtTarget.value = "G";
}

function gtEdgeKey(u, v) {
  return u < v ? `${u}-${v}` : `${v}-${u}`;
}

function gtAdjList() {
  const adj = new Map(GT_NODES.map((n) => [n.id, []]));
  gtEdges.forEach(([u, v, w]) => {
    adj.get(u).push({ to: v, w });
    adj.get(v).push({ to: u, w });
  });
  adj.forEach((list) => list.sort((a, b) => a.to.localeCompare(b.to)));
  return adj;
}

function setGraphUI(running) {
  gtRunBtn.disabled = running;
  gtAlgo.disabled = running;
  gtPreset.disabled = running;
  gtStart.disabled = running;
  gtTarget.disabled = running;
  gtStopBtn.disabled = !running;
}

function renderGraphSide(frontier = [], order = [], distMap = null, prevMap = null, activeNode = null, pathNodes = new Set()) {
  gtFrontierTitle.textContent = gtAlgo.value === "dfs"
    ? "Stack (top on right)"
    : gtAlgo.value === "dijkstra"
      ? "Priority Queue (node:dist)"
      : "Queue (front on left)";

  gtFrontier.innerHTML = frontier.length
    ? frontier.map((x) => `<span class="traversal-chip">${x}</span>`).join("")
    : '<span class="ht-empty">empty</span>';

  gtOrder.innerHTML = order.length
    ? order.map((x) => `<span class="traversal-chip">${x}</span>`).join("")
    : '<span class="ht-empty">none yet</span>';

  if (distMap) {
    gtDistBox.hidden = false;
    gtDistBody.innerHTML = "";
    GT_NODES.forEach((n) => {
      const tr = document.createElement("tr");
      if (n.id === activeNode) tr.className = "active-row";
      else if (pathNodes.has(n.id)) tr.className = "path-row";
      const d = distMap.get(n.id);
      const p = prevMap.get(n.id);
      tr.innerHTML = `<td><strong>${n.id}</strong></td><td>${d === Infinity ? "∞" : d}</td><td>${p ?? "—"}</td>`;
      gtDistBody.appendChild(tr);
    });
  } else {
    gtDistBox.hidden = true;
  }
}

function renderGraphSVG(state = {}) {
  const { activeNode = null, visited = new Set(), pathNodes = new Set(), activeEdge = null, pathEdges = new Set() } = state;
  const nodeMap = new Map(GT_NODES.map((n) => [n.id, n]));
  const svgNS = "http://www.w3.org/2000/svg";

  gtView.innerHTML = "";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "graph-svg");
  svg.setAttribute("viewBox", "0 0 720 320");

  const edgesG = document.createElementNS(svgNS, "g");
  const weightsG = document.createElementNS(svgNS, "g");
  const nodesG = document.createElementNS(svgNS, "g");
  svg.appendChild(edgesG);
  svg.appendChild(weightsG);
  svg.appendChild(nodesG);

  gtEdges.forEach(([u, v, w]) => {
    const a = nodeMap.get(u);
    const b = nodeMap.get(v);
    const ek = gtEdgeKey(u, v);

    const line = document.createElementNS(svgNS, "line");
    line.setAttribute("x1", String(a.x));
    line.setAttribute("y1", String(a.y));
    line.setAttribute("x2", String(b.x));
    line.setAttribute("y2", String(b.y));
    let cls = "graph-edge";
    if (pathEdges.has(ek)) cls += " path";
    else if (activeEdge === ek) cls += " active";
    line.setAttribute("class", cls);
    edgesG.appendChild(line);

    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("x", String(mx - 12));
    rect.setAttribute("y", String(my - 10));
    rect.setAttribute("width", "24");
    rect.setAttribute("height", "20");
    rect.setAttribute("rx", "5");
    rect.setAttribute("class", "graph-weight-bg");
    weightsG.appendChild(rect);

    const wt = document.createElementNS(svgNS, "text");
    wt.setAttribute("x", String(mx));
    wt.setAttribute("y", String(my));
    wt.setAttribute("class", "graph-weight-text");
    wt.textContent = String(w);
    weightsG.appendChild(wt);
  });

  GT_NODES.forEach((n) => {
    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("cx", String(n.x));
    circle.setAttribute("cy", String(n.y));
    circle.setAttribute("r", "22");
    let cls = "graph-node-circle";
    if (n.id === activeNode) cls += " active";
    else if (pathNodes.has(n.id)) cls += " path";
    else if (visited.has(n.id)) cls += " visited";
    circle.setAttribute("class", cls);
    nodesG.appendChild(circle);

    const label = document.createElementNS(svgNS, "text");
    label.setAttribute("x", String(n.x));
    label.setAttribute("y", String(n.y));
    label.setAttribute("class", "bst-text");
    label.textContent = n.id;
    nodesG.appendChild(label);
  });

  gtView.appendChild(svg);
}

function loadGraphPreset() {
  gtRunId++;
  setGraphUI(false);
  gtEdges = GT_PRESETS[gtPreset.value].map((e) => [...e]);
  gtTargetWrap.hidden = gtAlgo.value !== "dijkstra";
  gtComplexity.innerHTML = GT_META[gtAlgo.value];
  renderGraphSVG();
  renderGraphSide([], [], gtAlgo.value === "dijkstra" ? new Map(GT_NODES.map((n) => [n.id, Infinity])) : null, new Map());
  setStatus(gtStatus, `Loaded ${gtPreset.options[gtPreset.selectedIndex].text}. Click Run to visualize.`);
}

async function runGraphAlgo() {
  const runId = ++gtRunId;
  setGraphUI(true);
  const algo = gtAlgo.value;
  const start = gtStart.value;
  const target = gtTarget.value;
  const adj = gtAdjList();

  if (algo === "bfs" || algo === "dfs") {
    const frontier = [start];
    const seen = new Set([start]);
    const visited = new Set();
    const order = [];
    setStatus(gtStatus, `Running ${algo.toUpperCase()} starting from ${start}...`);

    while (frontier.length > 0) {
      if (runId !== gtRunId) return;
      const curr = algo === "bfs" ? frontier.shift() : frontier.pop();
      visited.add(curr);
      order.push(curr);
      renderGraphSVG({ activeNode: curr, visited });
      renderGraphSide(frontier, order);
      await sleep(520);

      for (const { to } of adj.get(curr)) {
        if (runId !== gtRunId) return;
        renderGraphSVG({ activeNode: curr, visited, activeEdge: gtEdgeKey(curr, to) });
        await sleep(260);
        if (!seen.has(to)) {
          seen.add(to);
          frontier.push(to);
          renderGraphSide(frontier, order);
        }
      }
    }

    if (runId !== gtRunId) return;
    renderGraphSVG({ visited });
    renderGraphSide([], order);
    setGraphUI(false);
    setStatus(gtStatus, `${algo.toUpperCase()} complete: ${order.join(" → ")}.`, "ok");
    return;
  }

  // Dijkstra's Shortest Path
  const dist = new Map(GT_NODES.map((n) => [n.id, Infinity]));
  const prev = new Map();
  const settled = new Set();
  const order = [];
  dist.set(start, 0);
  const pq = [{ id: start, d: 0 }];

  setStatus(gtStatus, `Running Dijkstra's Algorithm from ${start}...`);
  renderGraphSVG({ activeNode: start });
  renderGraphSide([`${start}:0`], order, dist, prev, start);
  await sleep(480);

  while (pq.length > 0) {
    if (runId !== gtRunId) return;
    pq.sort((a, b) => a.d - b.d);
    const { id: u, d } = pq.shift();
    if (settled.has(u)) continue;
    settled.add(u);
    order.push(u);

    const pqLabels = pq.filter((x) => !settled.has(x.id)).map((x) => `${x.id}:${x.d}`);
    renderGraphSVG({ activeNode: u, visited: settled });
    renderGraphSide(pqLabels, order, dist, prev, u);
    setStatus(gtStatus, `Settled node ${u} with shortest distance ${d}.`);
    await sleep(520);

    for (const { to: v, w } of adj.get(u)) {
      if (runId !== gtRunId) return;
      if (settled.has(v)) continue;
      const candidate = d + w;
      renderGraphSVG({ activeNode: u, visited: settled, activeEdge: gtEdgeKey(u, v) });
      await sleep(320);
      if (candidate < dist.get(v)) {
        dist.set(v, candidate);
        prev.set(v, u);
        pq.push({ id: v, d: candidate });
        const nextPqLabels = pq.filter((x) => !settled.has(x.id)).map((x) => `${x.id}:${x.d}`);
        renderGraphSide(nextPqLabels, order, dist, prev, v);
        setStatus(gtStatus, `Relaxed edge ${u}–${v} (weight ${w}): dist[${v}] = ${candidate}.`);
        await sleep(340);
      }
    }
  }

  if (runId !== gtRunId) return;
  const pathNodes = new Set();
  const pathEdges = new Set();

  if (target !== "ALL" && dist.get(target) < Infinity) {
    let cur = target;
    const seq = [];
    while (cur) {
      pathNodes.add(cur);
      seq.push(cur);
      const p = prev.get(cur);
      if (p) pathEdges.add(gtEdgeKey(p, cur));
      cur = p;
    }
    seq.reverse();
    renderGraphSVG({ visited: settled, pathNodes, pathEdges });
    renderGraphSide([], order, dist, prev, null, pathNodes);
    setStatus(gtStatus, `Shortest path ${start} → ${target}: ${seq.join(" → ")} (total cost ${dist.get(target)}).`, "ok");
  } else {
    prev.forEach((p, child) => {
      pathNodes.add(child);
      pathNodes.add(p);
      pathEdges.add(gtEdgeKey(p, child));
    });
    renderGraphSVG({ visited: settled, pathNodes, pathEdges });
    renderGraphSide([], order, dist, prev, null, pathNodes);
    setStatus(gtStatus, `Dijkstra complete from ${start}! Highlighted full shortest-path tree.`, "ok");
  }
  setGraphUI(false);
}

gtAlgo.addEventListener("change", () => {
  gtRunId++;
  setGraphUI(false);
  gtTargetWrap.hidden = gtAlgo.value !== "dijkstra";
  gtComplexity.innerHTML = GT_META[gtAlgo.value];
  renderGraphSVG();
  renderGraphSide([], [], gtAlgo.value === "dijkstra" ? new Map(GT_NODES.map((n) => [n.id, Infinity])) : null, new Map());
});

gtPreset.addEventListener("change", loadGraphPreset);
gtRunBtn.addEventListener("click", runGraphAlgo);

gtStopBtn.addEventListener("click", () => {
  gtRunId++;
  setGraphUI(false);
  setStatus(gtStatus, "Graph traversal stopped.", "warn");
});

document.getElementById("gtReset").addEventListener("click", loadGraphPreset);

gtEdgeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const u = gtFrom.value;
  const v = gtTo.value;
  const w = parseNumberInput(gtWeight);
  if (u === v) {
    setStatus(gtStatus, "Choose two different nodes for an edge.", "warn");
    return;
  }
  if (w === null || w < 1) {
    setStatus(gtStatus, "Enter a positive weight (>= 1).", "warn");
    return;
  }
  const ek = gtEdgeKey(u, v);
  const existing = gtEdges.find(([a, b]) => gtEdgeKey(a, b) === ek);
  if (existing) {
    existing[2] = w;
    setStatus(gtStatus, `Updated edge ${u}–${v} weight to ${w}.`, "ok");
  } else {
    gtEdges.push([u, v, w]);
    setStatus(gtStatus, `Added edge ${u}–${v} with weight ${w}.`, "ok");
  }
  renderGraphSVG({ activeEdge: ek });
});

/* ================= Graph & Pathfinding ================= */
const PF_ROWS = 12;
const PF_COLS = 24;
const PF_META = {
  bfs: "BFS \u00B7 Time: <code>O(V + E)</code> \u00B7 Shortest path on unweighted grids",
  dfs: "DFS \u00B7 Time: <code>O(V + E)</code> \u00B7 Explores deep first (not guaranteed shortest)",
  dijkstra: "Dijkstra's Algorithm \u00B7 Time: <code>O((V + E) log V)</code> \u00B7 Shortest path with weights"
};

let pfStart = { r: 5, c: 3 };
let pfEnd = { r: 5, c: 20 };
let pfWalls = new Set();
let pfWeights = new Set();
let pfVisitedSet = new Set();
let pfPathSet = new Set();
let pfRunId = 0;
let pfIsDrawing = false;

const pfAlgo = document.getElementById("pfAlgo");
const pfBrush = document.getElementById("pfBrush");
const pfComplexity = document.getElementById("pfComplexity");
const pfVisitedEl = document.getElementById("pfVisited");
const pfCostEl = document.getElementById("pfCost");
const pfStatus = document.getElementById("pfStatus");
const pfGridHost = document.getElementById("pfGrid");
const pfRunBtn = document.getElementById("pfRun");
const pfStopBtn = document.getElementById("pfStop");

const pfKey = (r, c) => `${r},${c}`;

function setPathfindingUI(active) {
  pfRunBtn.disabled = active;
  pfAlgo.disabled = active;
  pfStopBtn.disabled = !active;
}

function applyBrush(r, c, isClick = false) {
  const k = pfKey(r, c);
  const startK = pfKey(pfStart.r, pfStart.c);
  const endK = pfKey(pfEnd.r, pfEnd.c);
  const brush = pfBrush.value;

  if (brush === "start") {
    if (k === endK) return;
    pfWalls.delete(k);
    pfWeights.delete(k);
    pfStart = { r, c };
    clearPathOnly();
    return;
  }
  if (brush === "end") {
    if (k === startK) return;
    pfWalls.delete(k);
    pfWeights.delete(k);
    pfEnd = { r, c };
    clearPathOnly();
    return;
  }
  if (k === startK || k === endK) return;

  if (brush === "wall") {
    pfWeights.delete(k);
    if (isClick && pfWalls.has(k)) pfWalls.delete(k);
    else pfWalls.add(k);
  } else if (brush === "weight") {
    pfWalls.delete(k);
    if (isClick && pfWeights.has(k)) pfWeights.delete(k);
    else pfWeights.add(k);
  }
  renderPathfindingGrid();
}

function renderPathfindingGrid() {
  pfGridHost.innerHTML = "";
  const grid = document.createElement("div");
  grid.className = "pf-grid";

  const startK = pfKey(pfStart.r, pfStart.c);
  const endK = pfKey(pfEnd.r, pfEnd.c);

  for (let r = 0; r < PF_ROWS; r++) {
    for (let c = 0; c < PF_COLS; c++) {
      const k = pfKey(r, c);
      const cell = document.createElement("div");
      cell.className = "pf-cell";

      if (k === startK) {
        cell.classList.add("start");
        cell.textContent = "S";
      } else if (k === endK) {
        cell.classList.add("end");
        cell.textContent = "E";
      } else {
        if (pfWalls.has(k)) cell.classList.add("wall");
        else if (pfWeights.has(k)) {
          cell.classList.add("weight");
          cell.textContent = "5";
        }
        if (pfVisitedSet.has(k)) cell.classList.add("visited");
        if (pfPathSet.has(k)) cell.classList.add("path");
      }

      cell.addEventListener("mousedown", (e) => {
        e.preventDefault();
        pfIsDrawing = true;
        applyBrush(r, c, true);
      });
      cell.addEventListener("mouseenter", () => {
        if (pfIsDrawing) applyBrush(r, c, false);
      });

      grid.appendChild(cell);
    }
  }
  pfGridHost.appendChild(grid);
}

window.addEventListener("mouseup", () => {
  pfIsDrawing = false;
});

function clearPathOnly() {
  pfRunId++;
  setPathfindingUI(false);
  pfVisitedSet.clear();
  pfPathSet.clear();
  pfVisitedEl.textContent = "0";
  pfCostEl.textContent = "0";
  renderPathfindingGrid();
}

function pfNeighbors(r, c) {
  const dirs = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  const out = [];
  for (const [dr, dc] of dirs) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr >= 0 && nr < PF_ROWS && nc >= 0 && nc < PF_COLS && !pfWalls.has(pfKey(nr, nc))) {
      out.push({ r: nr, c: nc });
    }
  }
  return out;
}

async function runPathfinding() {
  clearPathOnly();
  const runId = ++pfRunId;
  setPathfindingUI(true);

  const algo = pfAlgo.value;
  const startK = pfKey(pfStart.r, pfStart.c);
  const endK = pfKey(pfEnd.r, pfEnd.c);
  const parent = new Map();
  let found = false;

  setStatus(pfStatus, `Running ${pfAlgo.options[pfAlgo.selectedIndex].text}...`);

  if (algo === "bfs" || algo === "dfs") {
    const frontier = [pfStart];
    const seen = new Set([startK]);

    while (frontier.length > 0) {
      if (runId !== pfRunId) return;
      const curr = algo === "bfs" ? frontier.shift() : frontier.pop();
      const ck = pfKey(curr.r, curr.c);
      pfVisitedSet.add(ck);
      pfVisitedEl.textContent = String(pfVisitedSet.size);
      renderPathfindingGrid();
      await sleep(16);

      if (ck === endK) {
        found = true;
        break;
      }

      for (const nb of pfNeighbors(curr.r, curr.c)) {
        const nk = pfKey(nb.r, nb.c);
        if (!seen.has(nk)) {
          seen.add(nk);
          parent.set(nk, ck);
          frontier.push(nb);
        }
      }
    }
  } else {
    // Dijkstra's Algorithm
    const dist = new Map([[startK, 0]]);
    const pq = [{ r: pfStart.r, c: pfStart.c, d: 0 }];
    const settled = new Set();

    while (pq.length > 0) {
      if (runId !== pfRunId) return;
      pq.sort((a, b) => a.d - b.d);
      const curr = pq.shift();
      const ck = pfKey(curr.r, curr.c);
      if (settled.has(ck)) continue;
      settled.add(ck);
      pfVisitedSet.add(ck);
      pfVisitedEl.textContent = String(pfVisitedSet.size);
      renderPathfindingGrid();
      await sleep(16);

      if (ck === endK) {
        found = true;
        break;
      }

      for (const nb of pfNeighbors(curr.r, curr.c)) {
        const nk = pfKey(nb.r, nb.c);
        if (settled.has(nk)) continue;
        const stepCost = pfWeights.has(nk) ? 5 : 1;
        const nd = curr.d + stepCost;
        if (nd < (dist.get(nk) ?? Infinity)) {
          dist.set(nk, nd);
          parent.set(nk, ck);
          pq.push({ r: nb.r, c: nb.c, d: nd });
        }
      }
    }
  }

  if (runId !== pfRunId) return;
  if (!found) {
    setPathfindingUI(false);
    setStatus(pfStatus, "No path found! The destination is blocked by walls.", "warn");
    return;
  }

  // Reconstruct and animate shortest path
  const path = [];
  let cur = endK;
  let totalCost = 0;
  while (cur && cur !== startK) {
    path.push(cur);
    totalCost += pfWeights.has(cur) ? 5 : 1;
    cur = parent.get(cur);
  }
  path.reverse();

  for (const k of path) {
    if (runId !== pfRunId) return;
    pfPathSet.add(k);
    renderPathfindingGrid();
    await sleep(24);
  }

  pfCostEl.textContent = String(totalCost);
  setPathfindingUI(false);
  setStatus(
    pfStatus,
    `Path found! Visited ${pfVisitedSet.size} cells, path length ${path.length} (total cost ${totalCost}).`,
    "ok"
  );
}

pfAlgo.addEventListener("change", () => {
  pfComplexity.innerHTML = PF_META[pfAlgo.value];
  clearPathOnly();
});

pfRunBtn.addEventListener("click", runPathfinding);

pfStopBtn.addEventListener("click", () => {
  pfRunId++;
  setPathfindingUI(false);
  setStatus(pfStatus, "Pathfinding stopped.", "warn");
});

document.getElementById("pfRandomWalls").addEventListener("click", () => {
  clearPathOnly();
  pfWalls.clear();
  pfWeights.clear();
  const startK = pfKey(pfStart.r, pfStart.c);
  const endK = pfKey(pfEnd.r, pfEnd.c);
  for (let r = 0; r < PF_ROWS; r++) {
    for (let c = 0; c < PF_COLS; c++) {
      const k = pfKey(r, c);
      if (k === startK || k === endK) continue;
      const roll = Math.random();
      if (roll < 0.24) pfWalls.add(k);
      else if (roll < 0.34) pfWeights.add(k);
    }
  }
  setStatus(pfStatus, "Generated random walls and weighted cells. Click Visualize!");
  renderPathfindingGrid();
});

document.getElementById("pfClearPath").addEventListener("click", () => {
  clearPathOnly();
  setStatus(pfStatus, "Cleared visited cells and path.");
});

document.getElementById("pfClearBoard").addEventListener("click", () => {
  pfWalls.clear();
  pfWeights.clear();
  clearPathOnly();
  setStatus(pfStatus, "Cleared entire board.");
});

/* ================= Initial Render ================= */
renderStack();
renderQueue();
renderLinkedList();
renderBST();
renderHeap();
loadHashSample();
generateSortArray();
generateSearchArray();
populateGraphSelects();
loadGraphPreset();
renderPathfindingGrid();
