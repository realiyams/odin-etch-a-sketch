const container = document.getElementById("grid");
const resizeBtn = document.getElementById("resizeBtn");

function createGrid(size) {
  container.innerHTML = "";
  const total = size * size;

  for (let i = 0; i < total; i++) {
    const cell = document.createElement("div");
    cell.classList.add("grid-cell");
    cell.style.flex = `0 0 calc(100% / ${size})`;

    cell.dataset.darkness = 0;

    cell.addEventListener("mouseenter", () => {
      let darkness = parseInt(cell.dataset.darkness);

      if (darkness === 0) {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        cell.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      }

      if (darkness < 10) {
        darkness++;
        cell.dataset.darkness = darkness;

        cell.style.opacity = darkness / 10;
      }
    });

    container.appendChild(cell);
  }

  console.log(`Created a ${size}x${size} grid.`);
}

createGrid(16);

resizeBtn.addEventListener("click", () => {
  let newSize = prompt("Enter number of squares per side (max 100):", 16);
  if (newSize !== null) {
    newSize = parseInt(newSize);
    if (newSize > 0 && newSize <= 100) {
      createGrid(newSize);
    } else {
      alert("Please enter a number between 1 and 100!");
    }
  }
});
