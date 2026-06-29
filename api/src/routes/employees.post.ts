/**
 * create employee endpoint.
 * handles hiring new permanent or contractor employees with bank account and children.
 */

import e from "express";
import z from "zod";
import models, { Child, Contractor, Permanent } from "../models.js";
import verifySchema from "../utils/verifySchema.js";
import genericTableInsert from "../utils/sql/genericTableInsert.js";
import generateID from "../utils/generateID.js";
import { pickBaseEmployeeFields } from "../utils/employeeFields.js";
import {
  isFirstOfMonth,
  isRetroactive,
  formatDate,
} from "../utils/dateValidation.js";

const bodySchema = z.object({
  employee: z.discriminatedUnion("EmployeeType", [
    models.PermanentSchema.omit({ EmployeeID: true }),
    models.ContractorSchema.omit({ EmployeeID: true }),
  ]),
  BankName: z.string(),
  children: models.ChildSchema.omit({ EmployeeID: true, CID: true }).array(),
});

/** inserts a permanent employee into employee and permanent tables */
async function insertPermanent(
  employee: Omit<Permanent, "EmployeeID">,
): Promise<string> {
  const EmployeeID = generateID("EMP");
  await genericTableInsert({
    table: "Employee",
    data: { EmployeeID, ...pickBaseEmployeeFields(employee) },
  });
  await genericTableInsert({
    table: "Permanent",
    data: { EmployeeID, HireDate: employee.HireDate },
  });
  return EmployeeID;
}

/** inserts a contractor employee into employee and contractor tables */
async function insertContractor(
  employee: Omit<Contractor, "EmployeeID">,
): Promise<string> {
  const EmployeeID = generateID("EMP");
  await genericTableInsert({
    table: "Employee",
    data: { EmployeeID, ...pickBaseEmployeeFields(employee) },
  });
  await genericTableInsert({
    table: "Contractor",
    data: {
      EmployeeID,
      StartDate: employee.StartDate,
      EndDate: employee.EndDate,
      Salary: employee.Salary,
    },
  });
  return EmployeeID;
}

/** inserts child records for an employee */
async function insertChildren(
  children: Pick<Child, "BirthDate">[],
  EmployeeID: string,
) {
  for (const child of children) {
    await genericTableInsert({
      table: "Child",
      data: { CID: generateID("CID"), EmployeeID, BirthDate: child.BirthDate },
    });
  }
}

/**
 * validates that start/hire date is first of month and not retroactive.
 * sends error response if invalid.
 */
function validateStartDate(
  date: Date,
  errorLabel: string,
  res: e.Response,
): boolean {
  if (!isFirstOfMonth(date)) {
    res.status(400).json({
      error: `${errorLabel} must be the 1st of the month. Got: ${formatDate(date)}`,
    });
    return false;
  }
  if (isRetroactive(date)) {
    res.status(400).json({
      error: `Retroactive ${errorLabel.toLowerCase()} is not allowed. ${formatDate(date)} is in the past.`,
    });
    return false;
  }
  return true;
}

/** route handler - creates a new employee */
export default async (req: e.Request, res: e.Response) => {
  try {
    const body = verifySchema(req, res, bodySchema);
    if (!body) return;

    const { employee, BankName, children } = body;

    // validate dates
    if (employee.EmployeeType === "Permanent") {
      if (!validateStartDate(new Date(employee.HireDate), "Hire date", res))
        return;
    } else {
      if (
        !validateStartDate(
          new Date(employee.StartDate),
          "Contract start date",
          res,
        )
      )
        return;
    }

    // insert bank account
    await genericTableInsert({
      table: "BankAccount",
      data: { IBAN: employee.IBAN, BankName },
    });

    // insert employee
    const EmployeeID =
      employee.EmployeeType === "Permanent"
        ? await insertPermanent(employee)
        : await insertContractor(employee);

    await insertChildren(children, EmployeeID);

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};
