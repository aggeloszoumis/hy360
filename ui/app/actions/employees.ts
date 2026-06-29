"use server";

/**
 * server actions for employee management operations.
 * handles hiring, firing, and updating employees through the api.
 */

import { revalidatePath } from "next/cache";
import { ActionResult } from "../utils/actions";
import { extractFormFields, extractFormArray } from "../utils/form";
import { api, CreateEmployeePayload, UpdateEmployeePayload } from "../lib/api";

/** field definitions for extracting employee data from form submissions */
const employeeFields = {
  FirstName: "string",
  LastName: "string",
  FamilyStatus: "string",
  Department: "string",
  Category: "string",
  EmployeeType: "string",
  Address: "string",
  Telephone: "string",
  IBAN: "string",
  BankName: "string",
  HireDate: "string",
  StartDate: "string",
  EndDate: "string",
  Salary: "number",
} as const;

type EmployeeFields = ReturnType<
  typeof extractFormFields<typeof employeeFields>
>;

/**
 * builds the employee payload for api requests.
 * handles the different structures for permanent vs contractor employees.
 */
function buildEmployeePayload(fields: EmployeeFields) {
  const base = {
    FirstName: fields.FirstName,
    LastName: fields.LastName,
    FamilyStatus: fields.FamilyStatus as "Single" | "Married",
    Department: fields.Department,
    Category: fields.Category as "Administrative" | "Academic",
    EmployeeType: fields.EmployeeType as "Permanent" | "Contractor",
    IBAN: fields.IBAN,
    Address: fields.Address,
    Telephone: fields.Telephone,
  };

  if (fields.EmployeeType === "Permanent") {
    return { ...base, HireDate: fields.HireDate || undefined };
  }
  return {
    ...base,
    StartDate: fields.StartDate || undefined,
    EndDate: fields.EndDate || undefined,
    Salary: fields.Salary || 0,
  };
}

/**
 * server action to hire a new employee.
 * creates employee record with bank account and children.
 */
export async function hireEmployee(formData: FormData): Promise<ActionResult> {
  const fields = extractFormFields(formData, employeeFields);
  const childBirthdates = extractFormArray(formData, "ChildBirthDate");

  const payload: CreateEmployeePayload = {
    employee: buildEmployeePayload(fields),
    BankName: fields.BankName,
    children: childBirthdates
      .filter((date) => date.trim() !== "")
      .map((date) => ({ BirthDate: date })),
  };

  const response = await api.createEmployee(payload);

  if (response.error) {
    return {
      success: false,
      message: `Failed to hire employee: ${response.error}`,
    };
  }

  revalidatePath("/employees");
  return {
    success: true,
    message: `Successfully hired ${fields.FirstName} ${fields.LastName} as ${fields.EmployeeType}`,
  };
}

/**
 * server action to fire/terminate an employee.
 * removes employee and associated records from the system.
 */
export async function fireEmployee(formData: FormData): Promise<ActionResult> {
  const employeeId = formData.get("EmployeeID") as string;
  const response = await api.deleteEmployee(employeeId);

  if (response.error) {
    return {
      success: false,
      message: `Failed to fire employee: ${response.error}`,
    };
  }

  revalidatePath("/employees");
  return {
    success: true,
    message: `Successfully terminated employee #${employeeId}`,
  };
}

/**
 * server action to update an existing employee's information.
 * updates employee details, bank account, and children records.
 */
export async function updateEmployee(
  formData: FormData,
): Promise<ActionResult> {
  const EmployeeID = formData.get("EmployeeID") as string;
  const fields = extractFormFields(formData, employeeFields);
  const childIds = extractFormArray(formData, "ChildID");
  const childBirthdates = extractFormArray(formData, "ChildBirthDate");

  const children = childBirthdates
    .map((date, i) => ({
      CID: childIds[i] || undefined,
      EmployeeID,
      BirthDate: date,
    }))
    .filter((c) => c.BirthDate.trim() !== "");

  const payload: UpdateEmployeePayload = {
    employee: { EmployeeID, ...buildEmployeePayload(fields) },
    BankName: fields.BankName,
    children,
  };

  const response = await api.updateEmployee(payload);

  if (response.error) {
    return {
      success: false,
      message: `Failed to update employee: ${response.error}`,
    };
  }

  revalidatePath("/employees");
  return {
    success: true,
    message: `Successfully updated ${fields.FirstName} ${fields.LastName}`,
  };
}
