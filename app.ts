interface Employee {
    id: number;
    name: string;
    role: string;
    email: string;
}

class EmployeeManager {
    constructor(private employees: Employee[]) { }

    filter(query: string): Employee[] {
        return this.employees.filter(emp =>
            emp.name.toLowerCase().includes(query.toLowerCase())
        );
    }

    getById(id: number): Employee | undefined {
        return this.employees.find(emp => emp.id === id);
    }
}

const employeeData: Employee[] = [
    { id: 1, name: "Alice", role: "Developer", email: "alice@example.com" },
    { id: 2, name: "Bob", role: "Designer", email: "bob@example.com" },
    { id: 3, name: "Charlie", role: "Manager", email: "charlie@example.com" }
];

export { EmployeeManager, employeeData };