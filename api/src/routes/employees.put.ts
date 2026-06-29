/**
 * update employee endpoint.
 * updates employee details, bank account, and manages children records.
 */

import e from "express";
import z from "zod";
import models, { Child, Employee } from "../models.js";
import verifySchema from "../utils/verifySchema.js";
import genericTableUpdate from "../utils/sql/genericTableUpdate.js";
import genericTableInsert from "../utils/sql/genericTableInsert.js";
import { pick } from "../utils/truncateObject.js";
import db from "../resources/db.js";
import generateID from "../utils/generateID.js";

const bodySchema = z.object({
  employee: models.EmployeeSchema,
  BankName: z.string(),
  children: models.ChildSchema.array(),
});

/** base employee fields that can be updated */
const BASE_FIELDS = [
  "FirstName",
  "LastName",
  "FamilyStatus",
  "Department",
  "Category",
  "IBAN",
  "Address",
  "Telephone",
] as const;

/** updates employee and type-specific table (permanent or contractor) */
async function updateEmployee(employee: Employee) {
  const where = { EmployeeID: employee.EmployeeID };
  await genericTableUpdate({
    table: "Employee",
    data: pick(employee, [...BASE_FIELDS]),
    where,
  });

  if (employee.EmployeeType === "Permanent") {
    await genericTableUpdate({
      table: "Permanent",
      data: { HireDate: employee.HireDate },
      where,
    });
  } else {
    await genericTableUpdate({
      table: "Contractor",
      data: {
        StartDate: employee.StartDate,
        EndDate: employee.EndDate,
        Salary: employee.Salary,
      },
      where,
    });
  }
}

/**
 * syncs children records with the provided list.
 * deletes removed children, updates existing, and inserts new ones.
 */
async function updateChildren(children: Child[], EmployeeID: string) {
  const existing = await db.query(
    "select CID from Child where EmployeeID = ?",
    [EmployeeID],
  );
  const existingCIDs = new Set(existing.map((c: { CID: string }) => c.CID));
  const inputCIDs = new Set(children.map((c) => c.CID));

  // delete removed children
  for (const { CID } of existing) {
    if (!inputCIDs.has(CID)) {
      await db.query("delete from Child where CID = ?", [CID]);
    }
  }

  // update existing or insert new
  for (const child of children) {
    if (existingCIDs.has(child.CID)) {
      await genericTableUpdate({
        table: "Child",
        data: { BirthDate: child.BirthDate },
        where: { CID: child.CID },
      });
    } else {
      await genericTableInsert({
        table: "Child",
        data: {
          CID: generateID("CID"),
          EmployeeID,
          BirthDate: child.BirthDate,
        },
      });
    }
  }
}

/** route handler - updates an employee */
export default async (req: e.Request, res: e.Response) => {
  try {
    const body = verifySchema(req, res, bodySchema);
    if (!body) return;

    const { employee, BankName, children } = body;

    await updateEmployee(employee);
    // update BA
    await genericTableUpdate({
      table: "BankAccount",
      data: { BankName },
      where: { IBAN: employee.IBAN },
    });
    await updateChildren(children, employee.EmployeeID);

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};
