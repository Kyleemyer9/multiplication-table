function getRowsDesired() {
    return Number(document.getElementById("rows").value);
}

function getColumnsDesired() {
    return Number(document.getElementById("cols").value);
}


function createWithFlexbox() {
    const rows = getRowsDesired();
    const cols = getColumnsDesired();
    const output = document.getElementById("output");

    output.innerHTML = "";

    if (!rows || !cols) {
        output.textContent = "Provide some inputs!";
        return;
    }

    for (let r = 1; r <= rows; r++) {
        const rowDiv = document.createElement("div");
        rowDiv.classList.add("row");

        for (let c = 1; c <= cols; c++) {
            const cellDiv = document.createElement("div");
            cellDiv.classList.add("cell");
            cellDiv.textContent = r * c;
            rowDiv.appendChild(cellDiv);
        }

        output.appendChild(rowDiv);
    }
}