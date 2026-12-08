# Data Structure & Algorithm Visualizer

Interactive browser-based visualizer for core data structures, sorting, searching, and graph pathfinding — built with vanilla HTML, CSS, and JavaScript (no build step or dependencies required).

## Features

- **Dark / Light Theme**: Persistent theme toggle (`localStorage`) with automatic system preference detection.
- **Stack (LIFO)**: Vertical visualization with `TOP` badge, Push, Pop, Peek, Random, Clear, size counter, and `O(1)` complexity info.
- **Queue (FIFO)**: Horizontal visualization with `FRONT` / `REAR` pointers, Enqueue, Dequeue, Peek, Random, Clear, and size counter.
- **Singly Linked List**: Visual `HEAD -> [val | next] -> NULL` chain with Insert Head, Insert Tail, animated Search, Delete, Reverse, Sample, and Clear.
- **Binary Search Tree (BST)**: Dynamic SVG tree layout with Insert, animated Search path, Delete, node count & height metrics, and animated **In-order**, **Pre-order**, **Post-order**, and **Level-order (BFS)** traversals.
- **Min / Max Heap (Priority Queue)**: Synchronized SVG Binary Tree and underlying Array representation (`parent`, `left`, `right` indices) with Min/Max mode switching, animated Insert (bubble-up), Extract Root (bubble-down), Peek, Random, and Sample.
- **Hash Table & Hash Map**: Switch between **Hash Map (`key → value` with polynomial string hashing)** and **Hash Table (keys)**, configurable bucket count (`M`), **Separate Chaining** vs. **Linear Probing** (with `DEL` tombstones), live load factor, Put/Insert, animated Get/Search, and Remove/Delete.
- **Sorting Algorithms**: **Bubble**, **Selection**, **Insertion**, **Merge**, and **Quick Sort** with:
  - Presets (**Random**, **Nearly Sorted**, **Reversed**, **Few Unique**) & **Custom Array** input
  - **Pause / Resume / Step / Stop** playback controls + size & speed sliders
  - **Live Pseudocode Highlighter** + comparisons & swaps/writes counters
- **Searching Algorithms**: **Binary Search** (`L`/`M`/`H` pointers + eliminated range dimming) and **Linear Search**, with clickable array boxes and step counter.
- **Graph Traversal & Shortest Path (Node-Edge SVG)**: Interactive weighted graph (`A–G`) with presets, custom edge weight editing, **BFS Traversal** (live Queue), **DFS Traversal** (live Stack), and **Dijkstra's Shortest Path** (live `dist[] / prev[]` table, edge relaxation, and shortest-path highlight).
- **Graph Pathfinding**: Interactive `12 x 24` grid with **BFS**, **DFS**, and **Dijkstra's Algorithm**, supporting click-and-drag walls, weighted cells (cost 5), movable Start/End nodes, random maze/obstacles, and visited/path-cost metrics.

## Run Locally

Open `index.html` directly in any modern web browser.

## Deploy on GitHub Pages

In your GitHub repository go to **Settings → Pages → Build and deployment**, set Source to **Deploy from a branch**, select `main` / `/ (root)`, and save.
