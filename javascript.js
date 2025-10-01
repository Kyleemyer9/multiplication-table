function getRowsDesired() {
    return Number(document.getElementById("rows").value)
}

function getColumnsDesired() {
    return Number(document.getElementById("cols").value)
}

function createWithHtmlTable(rows, cols) {
    let string
    if (rows && cols) {
        string = "<table>\n"

        for (let row = 1; row <= rows; row++) {
            string += "<tr>\n"

            for (let col = 1; col <= cols; col++) {
                string += "<td>"
                string += row * col
                string += "</td>\n"
            }
            string += "</tr>\n"
        }

        string += "</table>\n"
    } else {
        string = 'Provide some inputs'
    }

    document.querySelector("section.container > section#output").innerHTML = string
    //document.getElementById("output").innerHTML = string;
}