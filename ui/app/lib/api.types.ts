/**
 * type definitions for api payloads and responses.
 * shared between server actions and api client.
 */

/** employee record with children, as returned by the api */
export interface EmployeeWithChildren {
  EmployeeID: string;
  FirstName: string;
  LastName: string;
  FamilyStatus: "Single" | "Married";
  Department: string;
  EmployeeType: "Permanent" | "Contractor";
  Category: "Administrative" | "Academic";
  IBAN: string;
  Address: string;
  Telephone: string;
  HireDate?: string;
  StartDate?: string;
  EndDate?: string;
  Salary?: number;
  children: ChildResponse[];
}

/** child record associated with an employee */
export interface ChildResponse {
  CID: string;
  EmployeeID: string;
  BirthDate: string;
}

/** payload for creating a new employee with bank account and children */
export interface CreateEmployeePayload {
  employee: {
    FirstName: string;
    LastName: string;
    FamilyStatus: "Single" | "Married";
    Department: string;
    EmployeeType: "Permanent" | "Contractor";
    Category: "Administrative" | "Academic";
    IBAN: string;
    Address: string;
    Telephone: string;
    HireDate?: string;
    StartDate?: string;
    EndDate?: string;
    Salary?: number;
  };
  BankName: string;
  children: { BirthDate: string }[];
}

/** payload for updating an existing employee */
export interface UpdateEmployeePayload {
  employee: {
    EmployeeID: string;
    FirstName: string;
    LastName: string;
    FamilyStatus: "Single" | "Married";
    Department: string;
    EmployeeType: "Permanent" | "Contractor";
    Category: "Administrative" | "Academic";
    IBAN: string;
    Address: string;
    Telephone: string;
    HireDate?: string;
    StartDate?: string;
    EndDate?: string;
    Salary?: number;
  };
  BankName: string;
  children: { CID?: string; EmployeeID?: string; BirthDate: string }[];
}

/** salary configuration for a category and employment type */
export interface SalaryConfigResponse {
  EffectiveDate: string;
  Category: "Administrative" | "Academic";
  Salary: number;
  Type: "Permanent" | "Contractor";
  FamilyAllowance: number;
  ResearchAllowance: number | null;
  LibraryAllowance: number | null;
}

/** historical record of a payroll run with totals by category */
export interface PayrollHistoryResponse {
  PHID: string;
  FamilyAllowances: number;
  PermanentAdminPayments: number;
  ContractorAdminPayments: number;
  PermanentTeacherPayments: number;
  ContractorTeacherPayments: number;
  ResearchAllowances: number;
  LibraryAllowances: number;
  Date: string;
}
