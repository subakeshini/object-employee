// 1. Store employees in an object
const employees = {
  emp1: {
    id: 1,
    name: "Alice",
    department: "Engineering",
    salary: 75000,
    address: { city: "New York", state: "NY" }
  },
  emp2: {
    id: 2,
    name: "Bob",
    department: "HR",
    salary: 50000,
    // No address
  }
};

// 2. Function using object destructuring to show employee card
function createEmployeeCard({ name, department, salary, address }) {
  const city = address?.city ?? "N/A"; // 6. Optional chaining
  return `
    <div class="employee-card">
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Department:</strong> ${department}</p>
      <p><strong>Salary:</strong> $${salary}</p>
      <p><strong>City:</strong> ${city}</p>
    </div>
  `;
}

// 3. Add a new employee using spread operator
const newEmployee = {
  id: 3,
  name: "Charlie",
  department: "Marketing",
  salary: 60000,
  address: { city: "Los Angeles", state: "CA" }
};

const updatedEmployees = {
  ...employees,
  emp3: newEmployee
};

// 4. Function using rest parameter to calculate total salary
function calculateTotalSalary(...salaries) {
  return salaries.reduce((total, s) => total + s, 0);
}

// 5. Render employee details
const employeeListDiv = document.getElementById("employeeList");
let totalSalary = 0;

for (const key in updatedEmployees) {
  const emp = updatedEmployees[key];
  const cardHTML = createEmployeeCard(emp);
  employeeListDiv.innerHTML += cardHTML;
  totalSalary += emp.salary;
}

// Show total salary
document.getElementById("totalSalary").textContent = `💰 Total Salary: $${calculateTotalSalary(
  ...Object.values(updatedEmployees).map(emp => emp.salary)
)}`;
