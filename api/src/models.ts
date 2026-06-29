import { z } from "zod";

// BankAccount
export const BankAccountSchema = z.object({
  BankName: z.string(),
  IBAN: z.string(),
});

// Employee
const BaseEmployeeSchema = z.object({
  EmployeeID: z.string(),
  FirstName: z.string(),
  LastName: z.string(),
  FamilyStatus: z.enum(["Single", "Married"]),
  Department: z.string(),
  Category: z.enum(["Administrative", "Academic"]),
  IBAN: z.string(),
  Address: z.string(),
  Telephone: z.string(),
});

// Permanent
export const PermanentSchema = BaseEmployeeSchema.extend({
  EmployeeType: z.literal("Permanent"),
  HireDate: z.coerce.date(),
});

// Contractor
export const ContractorSchema = BaseEmployeeSchema.extend({
  EmployeeType: z.literal("Contractor"),
  StartDate: z.coerce.date(),
  EndDate: z.coerce.date(),
  Salary: z.number(),
});

export const EmployeeSchema = z.discriminatedUnion("EmployeeType", [
  PermanentSchema,
  ContractorSchema,
]);

// Child
export const ChildSchema = z.object({
  CID: z.string(),
  EmployeeID: z.string(),
  BirthDate: z.coerce.date(),
});

// Payments
export const PaymentsSchema = z.object({
  PaymentID: z.string(),
  EmployeeID: z.string(),
  Amount: z.number(),
  CurrentBaseSalary: z.number(),
  Date: z.coerce.date(),
});

// SalaryConfiguration
export const SalaryConfigurationSchema = z.object({
  EffectiveDate: z.coerce.date(),
  Category: z.enum(["Administrative", "Academic"]),
  Salary: z.number(),
  Type: z.enum(["Permanent", "Contractor"]),
  ResearchAllowance: z.number().nullable().default(0),
  LibraryAllowance: z.number().nullable().default(0),
});

// PayrollHistory
export const PayrollHistorySchema = z.object({
  PHID: z.string(),
  FamilyAllowances: z.number(),
  PermanentAdminPayments: z.number(),
  ContractorAdminPayments: z.number(),
  PermanentTeacherPayments: z.number(),
  ContractorTeacherPayments: z.number(),
  ResearchAllowances: z.number(),
  LibraryAllowances: z.number(),
  Date: z.coerce.date(),
});

// Payroll (view)
export const PayrollSchema = z.object({
  EmployeeID: z.string(),
  FirstName: z.string(),
  LastName: z.string(),
  FamilyStatus: z.string(),
  Department: z.string(),
  EmployeeType: z.string(),
  Category: z.string(),
  BankName: z.string(),
  IBAN: z.string(),
  Address: z.string(),
  Telephone: z.string(),
  ComputedBaseSalary: z.number().nullable(),
  LibraryAllowance: z.number().nullable(),
  ResearchAllowance: z.number().nullable(),
  FamilyBonusMultiplier: z.number(),
  Payroll: z.number().nullable(),
});

// Type Inferences
export type BankAccount = z.infer<typeof BankAccountSchema>;
export type Employee = z.infer<typeof EmployeeSchema>;
export type Permanent = z.infer<typeof PermanentSchema>;
export type Contractor = z.infer<typeof ContractorSchema>;
export type Child = z.infer<typeof ChildSchema>;
export type Payments = z.infer<typeof PaymentsSchema>;
export type SalaryConfiguration = z.infer<typeof SalaryConfigurationSchema>;
export type PayrollHistory = z.infer<typeof PayrollHistorySchema>;
export type Payroll = z.infer<typeof PayrollSchema>;

export default {
  BankAccountSchema,
  EmployeeSchema,
  PermanentSchema,
  ContractorSchema,
  ChildSchema,
  PaymentsSchema,
  SalaryConfigurationSchema,
  PayrollHistorySchema,
  PayrollSchema,
  BaseEmployeeSchema,
};
