"use server";

/**
 * server actions for payroll operations.
 * handles salary payments, config updates, and database initialization.
 */

import { revalidatePath } from "next/cache";
import { ActionResult } from "../utils/actions";
import { api, SalaryConfigResponse } from "../lib/api";

/**
 * processes salary payments for all employees.
 * creates payment records and updates payroll history.
 */
export async function paySalaries(): Promise<ActionResult> {
  const response = await api.processPayroll();

  if (response.error) {
    return { success: false, message: `Failed to process payroll: ${response.error}` };
  }

  revalidatePath("/payroll");
  return {
    success: true,
    message: `Successfully processed ${response.data?.processed ?? 0} salary payments`,
  };
}

/**
 * updates salary configuration for a specific category and type.
 * applies new base salary and allowance values effective from a given date.
 */
export async function updateSalaryConfig(formData: FormData): Promise<ActionResult> {
  const category = formData.get("Category") as "Administrative" | "Academic";
  const type = formData.get("Type") as "Permanent" | "Contractor";
  const salary = parseFloat(formData.get("Salary") as string);
  const familyAllowance = parseFloat(formData.get("FamilyAllowance") as string);
  const effectiveDate = formData.get("EffectiveDate") as string;
  const researchAllowance = formData.get("ResearchAllowance") as string | null;
  const libraryAllowance = formData.get("LibraryAllowance") as string | null;

  const config: SalaryConfigResponse = {
    EffectiveDate: effectiveDate,
    Category: category,
    Salary: salary,
    Type: type,
    FamilyAllowance: familyAllowance,
    ResearchAllowance: researchAllowance ? parseFloat(researchAllowance) : null,
    LibraryAllowance: libraryAllowance ? parseFloat(libraryAllowance) : null,
  };

  const response = await api.updateSalaryConfig(config);

  if (response.error) {
    return { success: false, message: `Failed to update salary config: ${response.error}` };
  }

  revalidatePath("/payroll");
  return {
    success: true,
    message: `Successfully updated ${category} ${type} salary configuration`,
  };
}

/**
 * initializes the database with schema and seed data.
 * creates tables and populates with initial salary configurations.
 */
export async function initDatabase(): Promise<ActionResult> {
  const response = await api.initDatabase();

  if (response.error) {
    return { success: false, message: `Failed to initialize database: ${response.error}` };
  }

  revalidatePath("/payroll");

  if (response.data?.initialized) {
    return { success: true, message: response.data.message };
  }

  return {
    success: true,
    message: response.data?.message || "Database already initialized",
  };
}
