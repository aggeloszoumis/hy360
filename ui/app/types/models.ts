export interface BankAccount {
    BankName: string;
    IBAN: string;
}

// Base employee fields shared by both types
interface BaseEmployee {
    EmployeeID: string;
    FirstName: string;
    LastName: string;
    FamilyStatus: "Single" | "Married";
    Department: string;
    Category: "Administrative" | "Academic";
    IBAN: string;
    Address: string;
    Telephone: string;
}

// Permanent
export interface Permanent extends BaseEmployee {
    EmployeeType: "Permanent";
    HireDate: Date;
}

// Contractor
export interface Contractor extends BaseEmployee {
    EmployeeType: "Contractor";
    StartDate: Date;
    EndDate: Date;
    Salary: number;
}

// Discriminated union for Employee
export type Employee = Permanent | Contractor;

export interface Child {
    CID: string;
    EmployeeID: string;
    BirthDate: Date;
}

export interface Payments {
    PaymentID: string;
    EmployeeID: string;
    Amount: number;
    Date: Date;
}

export interface SalaryConfiguration {
    EffectiveDate: Date;
    Category: "Administrative" | "Academic";
    Salary: number;
    Type: "Permanent" | "Contractor";
    FamilyAllowance: number;
    ResearchAllowance: number | null;
    LibraryAllowance: number | null;
}

export interface PayrollHistory {
    PHID: string;
    FamilyAllowances: number;
    PermanentAdminPayments: number;
    ContractorAdminPayments: number;
    PermanentTeacherPayments: number;
    ContractorTeacherPayments: number;
    ResearchAllowances: number;
    LibraryAllowances: number;
    Date: Date;
}

// Aliases for backwards compatibility
export type PermanentEmployee = Permanent;
export type ContractorEmployee = Contractor;
export type AnyEmployee = Employee;
