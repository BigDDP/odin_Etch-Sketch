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