class EmployeeManager {
    constructor(employees) {
        this.employees = employees;
    }
    filter(query) {
        return this.employees.filter(emp => emp.name.toLowerCase().includes(query.toLowerCase()));
    }
    getById(id) {
        return this.employees.find(emp => emp.id === id);
    }
}
const employeeData = [
    { id: 1, name: "Haseeb Akhtar", role: "Manager 2", email: "haseeb@example.com" },
    { id: 2, name: "Rohit Taneja", role: "Associate 2", email: "rohit@example.com" },
    { id: 3, name: "Anupriya Bhasin", role: "HR", email: "anupriya@example.com" },
    { id: 4, name: "Tapasya Tiwari", role: "SDE", email: "tapasya@example.com" },
    { id: 5, name: "Harshita Suri", role: "SDE", email: "harshita@example.com" },
    { id: 6, name: "Darshan Begani", role: "SDE", email: "darshan@example.com" },
    { id: 7, name: "Lakshya Deewan", role: "SDE", email: "lakshya@example.com" },
    { id: 8, name: "Harshit Sachdeva", role: "SDE", email: "harshit@example.com" },
    { id: 9, name: "Nikhil Singhal", role: "SDE", email: "nikhil@example.com" },
];
export { EmployeeManager, employeeData };
