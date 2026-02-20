// GET ADD EMPLOYEE FORM AND EMPLOYEE TABLE FROM THE DOM
const form = document.getElementById('addForm');
const employeesTable = document.getElementById('employees');
const employeeCountOutput = document.getElementById('empCount');

const idInput = document.getElementById('id');
const nameInput = document.getElementById('name');
const extensionInput = document.getElementById('extension');
const emailInput = document.getElementById('email');
const departmentSelect = document.getElementById('department');

// SET A COUNT VARIABLE TO DISPLAY NEXT TO EMPLOYEES HEADER
let employeeCount = 0;

const updateEmployeeCount = () => {
  employeeCountOutput.textContent = `(${employeeCount})`;
};

updateEmployeeCount();


// ADD EMPLOYEE
form.addEventListener('submit', (e) => {
    // PREVENT FORM SUBMISSION
    e.preventDefault();

    // GET THE VALUES FROM THE TEXT BOXES
    const employeeId = idInput.value.trim();
    const fullName = nameInput.value.trim();
    const extension = extensionInput.value.trim();
    const email = emailInput.value.trim();
    const department = departmentSelect.value;

    // INSERT A NEW ROW AT THE END OF THE EMPLOYEES TABLE
    const row = employeesTable.insertRow();

    // INSERT A CELL FOR EACH ITEM WITHIN THE NEW ROW
    const idCell = row.insertCell();
    const nameCell = row.insertCell();
    const extCell = row.insertCell();
    const emailCell = row.insertCell();
    const deptCell = row.insertCell();
    const deleteCell = row.insertCell();

    // APPEND THE TEXT VALUES AS TEXT NODES WITHIN THE CELLS
    idCell.appendChild(document.createTextNode(employeeId));
    nameCell.appendChild(document.createTextNode(fullName));
    extCell.appendChild(document.createTextNode(extension));
    emailCell.appendChild(document.createTextNode(email));
    deptCell.appendChild(document.createTextNode(department));

    // CREATE THE DELETE BUTTON
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'btn btn-danger btn-sm delete';
    deleteButton.appendChild(document.createTextNode('X'));
    deleteCell.appendChild(deleteButton);

    // RESET THE FORM
    form.reset();

    // SET FOCUS BACK TO THE ID TEXT BOX
    idInput.focus();

    // INCREMENENT THE NUMBER OF EMPLOYEES IN THE TABLE
    employeeCount += 1;
    updateEmployeeCount();

});

// DELETE EMPLOYEE
employeesTable.addEventListener('click', (e) => {
    if (!e.target.classList.contains('delete')) {
        return;
    }

    const selectedRow = e.target.closest('tr');

    if (!selectedRow) {
        return;
    }

    if (selectedRow.rowIndex === 0) return;

    const employeeName = selectedRow.cells[1]?.textContent || 'this employee';
    const confirmDelete = window.confirm('Are you sure you want to delete ' + employeeName + '?');
    if (confirmDelete) {
        employeesTable.deleteRow(selectedRow.rowIndex);
        employeeCount = Math.max(0, employeeCount - 1);
        updateEmployeeCount();
    }
});