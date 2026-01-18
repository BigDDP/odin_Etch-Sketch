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

    cells.forEach( cell => {
        cell.addEventListener("mouseover", () => {
            let opacity = 1;

            function fade() {
                opacity = opacity - 0.1;
                
                if (opacity <= 0 ) return; 

                cell.style.backgroundColor = `rgba(0, 128, 0, ${opacity})`;

                setTimeout(fade, 100);
            }

            fade();
        })
    })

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