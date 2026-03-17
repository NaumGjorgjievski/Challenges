let nrRows = +prompt("Enter number of rows:");
let nrColumns = +prompt("Enter number of columns:");

function generateTable(nrRows, nrColumns) {
  const table = document.createElement("table");

  for (let i = 0; i < nrRows; i++) {
    const tr = document.createElement("tr");

    for (let j = 0; j < nrColumns; j++) {
      let cell;
      if (i === 0) {
        cell = document.createElement("th");
        cell.textContent = `Header ${j + 1}`;
      } else {
        cell = document.createElement("td");
        cell.textContent = `Row ${i} Col ${j + 1}`;
      }
      tr.appendChild(cell);
    }

    table.appendChild(tr);
  }

  document.body.appendChild(table);
}

generateTable(nrRows, nrColumns);
