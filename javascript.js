function getRowsDesired() {
    return Number(document.getElementById("rows").value)
}

function getColumnsDesired() {
    return Number(document.getElementById("cols").value)
}

function createWithHtmlTable(rows, cols, highlight) {
    let string
    if (rows && cols) {
        string = "<table>\n"

        for (let row = 1; row <= rows; row++) {

            if (highlight && highlight === row) {
                string += "<tr class='highlight'>\n"
            } else {
                string += "<tr>\n"
            }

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

function getHighlightValue() {
    let highlightValue = document.getElementById("highlight").value

    if (highlightValue !== '') {
        return Number(highlightValue)
    }
}