function addRow() {
    const tableBody = document
        .getElementById("dynamicTable")
        .querySelector("tbody");

    const row = document.createElement("tr");

    row.innerHTML = `
        <td><input type="text" name="name[]"></td>
        <td><input type="email" name="email[]"></td>
        <td><button onclick="removeRow(this)">Remove</button></td>
    `;

    tableBody.appendChild(row);
}

function removeRow(btn) {
    btn.closest("tr").remove();
}
