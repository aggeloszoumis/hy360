/**
 * api client for communicating with the backend.
 * provides typed methods for all employee and payroll operations.
 */

import {
  EmployeeWithChildren,
  ChildResponse,
  CreateEmployeePayload,
  UpdateEmployeePayload,
  SalaryConfigResponse,
  PayrollHistoryResponse,
} from "./api.types";

// Re-export types for consumers
export type {
  EmployeeWithChildren,
  ChildResponse,
  CreateEmployeePayload,
  UpdateEmployeePayload,
  SalaryConfigResponse,
  PayrollHistoryResponse,
};

const API_BASE_URL = process.env.API_URL || "http://localhost:4000";

/** generic api response wrapper with data or error */
interface ApiResponse<T> {
  data?: T;
  error?: string;
}

/**
 * makes a typed http request to the api.
 * handles json serialization and error extraction.
 */
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return { error: data.error || `HTTP ${response.status}` };
    }

    return { data };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Unknown error" };
  }
}

/** api client with methods for all backend endpoints */
export const api = {
  // employees
  getEmployees: (empId?: string) =>
    request<{ employees: EmployeeWithChildren[] }>(
      empId ? `/employees?empid=${empId}` : "/employees"
    ),

  createEmployee: (payload: CreateEmployeePayload) =>
    request<void>("/employees", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  updateEmployee: (payload: UpdateEmployeePayload) =>
    request<void>("/employees", {
      method: "PUT",
      body: JSON.stringify(payload),
    }),

  deleteEmployee: (employeeId: string) =>
    request<void>("/employees", {
      method: "DELETE",
      body: JSON.stringify({ EmployeeID: employeeId }),
    }),

  // salary configuration
  getSalaryConfig: () =>
    request<{ config: SalaryConfigResponse[] }>("/salary-config"),

  updateSalaryConfig: (config: SalaryConfigResponse) =>
    request<void>("/salary-config", {
      method: "PUT",
      body: JSON.stringify({ config }),
    }),

  // payroll
  getPayrollHistory: () =>
    request<{ history: PayrollHistoryResponse[] }>("/payroll"),

  processPayroll: () =>
    request<{ processed: number }>("/payroll", { method: "POST" }),

  // sql
  executeSQL: (query: string) =>
    request<{ success: boolean; data?: unknown; error?: string }>("/sql", {
      method: "POST",
      body: JSON.stringify({ query }),
    }),

  // init
  initDatabase: () =>
    request<{ success: boolean; message: string; initialized: boolean }>("/init", {
      method: "POST",
    }),
};
