// Generate Grid.
const container = document.querySelector("#gridContainer")

function generateGrid() {
    for ( i = 0; i <= 16; i++ ) {
        const row = document.createElement("div");
        row.setAttribute("id", "row" + i)
        row.setAttribute("class", "row")
        gridContainer.appendChild(row);

        for ( j = 0; j <= 16; j++ ) {
            const cell = document.createElement("div");
            row.appendChild(cell);
            cell.setAttribute("id", "cell" + i + j)
            cell.setAttribute("class", "cell")
            cell.textContent = `${i},${j}`
        }
    }
}

generateGrid();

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


