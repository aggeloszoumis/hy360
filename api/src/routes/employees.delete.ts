import e from "express";
import z from "zod";
import verifySchema from "../utils/verifySchema.js";
import db from "../resources/db.js";
import { isTodayLastDayOfMonth } from "../utils/dateValidation.js";

/** request body schema for deleting an employee */
const bodySchema = z.object({
  EmployeeID: z.string(),
});

/** route handler - deletes an employee and associated records */
export default async (req: e.Request, res: e.Response) => {
  try {
    const body = verifySchema(req, res, bodySchema);
    if (!body) return;

    const { EmployeeID } = body;

    // validate termination is on last day of month
    // if (!isTodayLastDayOfMonth()) {
    //   res.status(400).json({
    //     error:
    //       "Employee termination/retirement is only allowed on the last day of the month.",
    //   });
    //   return;
    // }

    // get iban before deleting
    const [employee] = await db.query(
      "select IBAN from Employee where EmployeeID = ?",
      [EmployeeID],
    );
    if (!employee) {
      res.status(404).json({ error: "Employee not found" });
      return;
    }
    const { IBAN } = employee;

    // delete in order respecting foreign key constraints
    await db.query("delete from Child where EmployeeID = ?", [EmployeeID]);
    await db.query("delete from Payments where EmployeeID = ?", [EmployeeID]);
    await db.query("delete from Permanent where EmployeeID = ?", [EmployeeID]);
    await db.query("delete from Contractor where EmployeeID = ?", [EmployeeID]);
    await db.query("delete from Employee where EmployeeID = ?", [EmployeeID]);

    // delete bank account if no other employees use it
    const [otherEmployees] = await db.query(
      "select count(*) as count from Employee where IBAN = ?",
      [IBAN],
    );
    if (otherEmployees.count === 0) {
      await db.query("delete from BankAccount where IBAN = ?", [IBAN]);
    }

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};
