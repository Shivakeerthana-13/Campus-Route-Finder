import { campusMap } from './data/mapData.js';
import { dijkstra } from './script.js';

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function animateMovement(path, distance) {
  const person = document.getElementById('person');
  const resultEl = document.getElementById('result');

  resultEl.textContent = "Finding path...";

  for (let loc of path) {
    const target = document.getElementById(loc);
    const rect = target.getBoundingClientRect();
    const mapRect = document.querySelector(".map-container").getBoundingClientRect();

    const offsetX = target.offsetLeft + target.offsetWidth / 2 - 12;
    const offsetY = target.offsetTop + target.offsetHeight / 2 - 12;

    person.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    await sleep(1000);
  }

  resultEl.textContent = `Path: ${path.join(" → ")} (Distance: ${distance})`;
}

function findRoute() {
  const start = document.getElementById('start').value;
  const end = document.getElementById('end').value;

  const { path, distance } = dijkstra(campusMap, start, end);
  animateMovement(path, distance);
}

document.getElementById('findRouteBtn').addEventListener('click', findRoute);

// DRAW CONNECTIONS
function drawConnections() {
  const svg = document.getElementById('connections');
  svg.innerHTML = ''; // clear previous lines

  for (let from in campusMap) {
    const fromEl = document.getElementById(from);
    const fromX = fromEl.offsetLeft + fromEl.offsetWidth / 2;
    const fromY = fromEl.offsetTop + fromEl.offsetHeight / 2;

    for (let neighbor of campusMap[from]) {
      const toEl = document.getElementById(neighbor.node);
      const toX = toEl.offsetLeft + toEl.offsetWidth / 2;
      const toY = toEl.offsetTop + toEl.offsetHeight / 2;

      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", fromX);
      line.setAttribute("y1", fromY);
      line.setAttribute("x2", toX);
      line.setAttribute("y2", toY);
      line.setAttribute("stroke", "#999");
      line.setAttribute("stroke-width", "2");

      svg.appendChild(line);
    }
  }
}

window.addEventListener('load', drawConnections);
