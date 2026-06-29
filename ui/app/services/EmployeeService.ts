import { AnyEmployee, Child } from "../types/models";
import { api, EmployeeWithChildren } from "../lib/api";

interface AllEmployeesResult {
  academic: AnyEmployee[];
  admin: AnyEmployee[];
}

/**
 * transforms api employee response to ui model.
 * converts date strings to date objects and handles type discrimination.
 */
function transformEmployee(emp: EmployeeWithChildren): AnyEmployee {
  const base = {
    EmployeeID: emp.EmployeeID,
    FirstName: emp.FirstName,
    LastName: emp.LastName,
    FamilyStatus: emp.FamilyStatus,
    Department: emp.Department,
    Category: emp.Category,
    IBAN: emp.IBAN,
    Address: emp.Address,
    Telephone: emp.Telephone,
  };

  if (emp.EmployeeType === "Permanent") {
    return {
      ...base,
      EmployeeType: "Permanent" as const,
      HireDate: new Date(emp.HireDate!),
    };
  } else {
    return {
      ...base,
      EmployeeType: "Contractor" as const,
      StartDate: new Date(emp.StartDate!),
      EndDate: new Date(emp.EndDate!),
      Salary: emp.Salary ?? 0,
    };
  }
}

/**
 * service for fetching and transforming employee data.
 * handles api calls and converts responses to ui-friendly models.
 */
export const EmployeeService = {
  /** fetches all employees split by category */
  async getAllEmployees(): Promise<AllEmployeesResult> {
    const response = await api.getEmployees();

    if (response.error || !response.data) {
      console.error("failed to fetch employees:", response.error);
      return { academic: [], admin: [] };
    }

    const employees = response.data.employees.map(transformEmployee);
    const academic = employees.filter((emp) => emp.Category === "Academic");
    const admin = employees.filter((emp) => emp.Category === "Administrative");

    return { academic, admin };
  },

  /** fetches single employee by id */
  async getEmployeeById(id: string): Promise<AnyEmployee | undefined> {
    const response = await api.getEmployees(id);

    if (response.error || !response.data || response.data.employees.length === 0) {
      console.error("failed to fetch employee:", response.error);
      return undefined;
    }

    return transformEmployee(response.data.employees[0]);
  },

  /** fetches employee with their children records */
  async getEmployeeWithChildren(id: string): Promise<{ employee: AnyEmployee; children: Child[] } | undefined> {
    const response = await api.getEmployees(id);

    if (response.error || !response.data || response.data.employees.length === 0) {
      console.error("failed to fetch employee:", response.error);
      return undefined;
    }

    const empData = response.data.employees[0];
    const employee = transformEmployee(empData);
    const children: Child[] = empData.children.map((c) => ({
      CID: c.CID,
      EmployeeID: c.EmployeeID,
      BirthDate: new Date(c.BirthDate),
    }));

    return { employee, children };
  },

  /** fetches all employees with their children for the employee list */
  async getAllEmployeesWithChildren(): Promise<{ employee: AnyEmployee; children: Child[] }[]> {
    const response = await api.getEmployees();

    if (response.error || !response.data) {
      console.error("failed to fetch employees:", response.error);
      return [];
    }

    return response.data.employees.map((empData) => ({
      employee: transformEmployee(empData),
      children: empData.children.map((c) => ({
        CID: c.CID,
        EmployeeID: c.EmployeeID,
        BirthDate: new Date(c.BirthDate),
      })),
    }));
  },
};
