/**
 * process payroll endpoint.
 * creates payment records for all employees and logs to payroll history.
 */

import e from "express";
import db from "../resources/db.js";
import { Payroll } from "../models.js";
import genericTableInsert from "../utils/sql/genericTableInsert.js";
import generateID from "../utils/generateID.js";

/** creates individual payment records for each employee */
async function insertPayments(employees: Payroll[]) {
  const today = new Date();

  for (const emp of employees) {
    const PaymentID = generateID("PAY");

    await genericTableInsert({
      table: "Payments",
      data: {
        PaymentID,
        EmployeeID: emp.EmployeeID,
        Amount: Number(emp.Payroll) || 0,
        CurrentBaseSalary: Number(emp.ComputedBaseSalary) || 0,
        Date: today,
      },
    });
  }
}

/** creates a payroll history record with aggregated totals */
async function insertPayrollHistory(employees: Payroll[]) {
  const PHID = generateID("PH");
  const today = new Date();

  // aggregate totals
  let FamilyAllowances = 0;
  let PermanentAdminPayments = 0;
  let ContractorAdminPayments = 0;
  let PermanentTeacherPayments = 0;
  let ContractorTeacherPayments = 0;
  let ResearchAllowances = 0;
  let LibraryAllowances = 0;

  for (const emp of employees) {
    const payroll = Number(emp.Payroll) || 0;
    const baseSalary = Number(emp.ComputedBaseSalary) || 0;
    const familyBonus = Number(emp.FamilyBonusMultiplier) || 0;
    
    FamilyAllowances += familyBonus * baseSalary;
    ResearchAllowances += Number(emp.ResearchAllowance) || 0;
    LibraryAllowances += Number(emp.LibraryAllowance) || 0;

    if (emp.EmployeeType === "Permanent" && emp.Category === "Administrative") {
      PermanentAdminPayments += payroll;
    } else if (
      emp.EmployeeType === "Contractor" &&
      emp.Category === "Administrative"
    ) {
      ContractorAdminPayments += payroll;
    } else if (
      emp.EmployeeType === "Permanent" &&
      emp.Category === "Academic"
    ) {
      PermanentTeacherPayments += payroll;
    } else if (
      emp.EmployeeType === "Contractor" &&
      emp.Category === "Academic"
    ) {
      ContractorTeacherPayments += payroll;
    }
  }

  await genericTableInsert({
    table: "PayrollHistory",
    data: {
      PHID,
      FamilyAllowances,
      PermanentAdminPayments,
      ContractorAdminPayments,
      PermanentTeacherPayments,
      ContractorTeacherPayments,
      ResearchAllowances,
      LibraryAllowances,
      Date: today,
    },
  });
}

/** route handler - processes payroll for all employees */
export default async (_: e.Request, res: e.Response) => {
  try {
    const employees = (await db.query("select * from Payroll")) as Payroll[];

    if (employees.length === 0) {
      res.status(400).json({ error: "No employees to process" });
      return;
    }

    await insertPayments(employees);
    await insertPayrollHistory(employees);

    res.json({ processed: employees.length });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};
