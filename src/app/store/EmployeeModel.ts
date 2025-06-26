import { types, flow } from "mobx-state-tree"
const Employee = types.model("Employee", {
  id: types.maybe(types.number),
  name: types.maybe(types.string),
  position: types.maybe(types.string),
  salary: types.maybe(types.number),
})


export const EmployeeModel = types
  .model("EmployeeModel", {
    employees: types.optional(types.array(Employee), []),
    searchQuery: types.optional(types.string, ""),
    salaryRange: types.optional(types.array(types.number), [0, Infinity]),
  })
  .views((self) => ({
    get filteredEmployees() {
      return self.employees
        .filter((emp) =>
          emp.name?.toLowerCase().includes(self.searchQuery.toLowerCase())
        )
        .filter((emp) =>
          emp.salary >= self.salaryRange[0] && emp.salary <= self.salaryRange[1]
        );
    },
    get monthlySalary() {
      return this.filteredEmployees; 
    },
    getTotalSalaryCollection() {
      return this.filteredEmployees.reduce((total, emp) => total + emp.salary, 0);
    },
  }))
  .actions((self) => ({
    fetchEmployeesSalary: flow(function* () {
      try {
        const res = yield fetch("/slaray.JSON");
        const data = yield res.json();
        self.employees = data;
      } catch (err) {
        console.error("Employee fetch error:", err);
      }
    }),
    setUploadedEmployees(data) {
      self.employees = data;
    },
    updateEmployee(id, updatedData) {
    const index = self.employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
      self.employees[index] = { ...self.employees[index], ...updatedData };
    }
  },
    removeEmployee(id) {
      self.employees = self.employees.filter((emp) => emp.id !== id);
    },
    setSearchQuery(query) {
      self.searchQuery = query;
    },
    setSalaryRange(min, max) {
      self.salaryRange = [min, max];
    },
  }));

