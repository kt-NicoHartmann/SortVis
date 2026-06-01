# SortVis

A web-based sorting algorithm visualizer built for everyone who has ever found algorithm tutorials too abstract to follow. Watch classic sorting algorithms come to life, pausable, inspectable, and deliberately readable.

[Live Demo](https://nicohartmann.dev/sort_visualizer_en.html)

<img src="project_sort_en.webp" alt="SortVis Sorting Algorithm Visualizer" width="600">

## What is SortVis?

Most algorithm tutorials are written for people who already think like programmers. SortVis is for everyone else.

Each visualization can be slowed down and paused at any moment, so you can inspect the exact state of the algorithm at every step. Recursion in particular becomes far less mysterious when you can watch the call stack grow in real time.

## Features

- **Step-by-Step Visualization:** Slow down or pause any algorithm at any point to inspect what is happening under the hood.
- **Call Stack Insight:** Watch recursion unfold live, perfect for understanding divide-and-conquer algorithms intuitively.
- **Multiple Algorithms:** Compare and explore a selection of classic sorting algorithms side by side.
- **Readable Source Code:** Python source code for each algorithm is embedded directly in the UI, so learners can read the implementation without leaving the page.
- **No Dependencies:** Built with plain HTML and vanilla JavaScript, nothing stands between you and the logic.

## The Philosophy

Complexity should not be a barrier to understanding. SortVis strips away everything that is not essential to the learning experience: no frameworks, no abstraction layers, no noise. Just the algorithm, the visualization, and the code that drives it.

## Tech Stack

- **HTML5:** For the page structure and layout.
- **CSS3:** For clean, distraction-free styling.
- **JavaScript (Vanilla):** For all algorithm logic, animation, and state management, deliberately dependency-free so the source code remains approachable.

## Getting Started

To run this project locally, follow these steps:

1. **Clone the Repository**

```bash
git clone https://github.com/kt-NicoHartmann/SortVis.git
```

2. **Open the Project**

Navigate into the project directory and open the HTML file in your preferred web browser.

```bash
cd SortVis/sort_visualizer_en/
# On macOS/Linux:
open sort_visualizer_en.html
# On Windows:
start sort_visualizer_en.html
```

Alternatively, use an extension like Live Server in VS Code to host it locally.

## Credits & Licenses

This project includes third-party open-source software and assets bundled within the repository:

- [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono/) – SIL Open Font License (OFL)
- [Syne](https://fonts.google.com/specimen/Syne) – SIL Open Font License (OFL)