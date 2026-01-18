// Generate Grid.
const container = document.querySelector("#gridContainer")

function generateGrid(size) {
    for ( i = 0; i < size; i++ ) {
        const row = document.createElement("div");
        row.id = `row ${i}`;
        row.className = "row";
        container.appendChild(row);

        for ( j = 0; j < size; j++ ) {
            const cell = document.createElement("div");
            cell.id =  `cell ${i} ${j}`;
            cell.className =  "cell";
            cell.textContent = `${i},${j}`;
            row.appendChild(cell);
        }
    }

    // Pixelated Hover
    const cells = document.querySelectorAll(".cell")

    cells.forEach(cell => {
        cell.dataset.opacity = "0";
        cell.dataset.fading = "0";

        cell.addEventListener("mouseover", () => {
            let o = Number(cell.dataset.opacity);

            if (o >= 1 || cell.dataset.fading === "1") return;

            cell.dataset.fading = "1";

            function fade() {
            o += 0.1;

            if (o >= 1) {
                o = 1;
                cell.dataset.opacity = "1";
                cell.dataset.fading = "0";
                cell.style.backgroundColor = "rgba(0, 0, 0, 1)";
                return;
            }

            cell.dataset.opacity = String(o);

            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);

            cell.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${o})`;

            setTimeout(fade, 100);
            }

            fade();
        });
        });
    }

generateGrid(16);

const modBtn = document.querySelector("#modBtn")
modBtn.addEventListener("click", () => {
    let size = prompt("How many squares would you liek per side?", 16);
    const validSize = Number(size);

    if (!Number.isInteger(validSize) || validSize < 1) {
        alert(`"${size}" is Invalid. Please enter a valid positive number`)
        return;
    }

    container.innerHTML = "";

    generateGrid(validSize); 
});