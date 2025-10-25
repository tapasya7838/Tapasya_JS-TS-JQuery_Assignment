import { EmployeeManager, employeeData } from './app.js'

$(document).ready(function () {
  console.log("DOM Check");

  const manager = new EmployeeManager(employeeData);

  function displayEmployees(list) {
    $("#employeeList").html("");
    list.forEach(emp => {
      $("#employeeList").append(`
        <div class="employee-card" data-id="${emp.id}">
          <strong>${emp.name}</strong> - ${emp.role}
        </div>
      `);
    });
  }

  function showEmployeeDetails(id) {
    const emp = manager.getById(Number(id));
    if (emp) {
      $("#employeeDetails").html(`
        <h2>${emp.name}</h2>
        <p><strong>Role:</strong> ${emp.role}</p>
        <p><strong>Email:</strong> ${emp.email}</p>
      `);
      $("#employeeDetailModal").fadeIn();
    }
  }

  displayEmployees(employeeData);

  $("#searchBox").on("input", function () {
    const query = $(this).val();
    const filtered = manager.filter(query);
    displayEmployees(filtered);
  });

  $("#employeeList").on("click", ".employee-card", function () {
    const id = $(this).data("id");
    showEmployeeDetails(id);
  });

  $(".close").on("click", function () {
    $("#employeeDetailModal").fadeOut();
  });
});