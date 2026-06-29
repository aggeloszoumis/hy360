/**
 * get payroll history endpoint.
 * returns the last 100 payroll history records.
 */

import e from "express";
import db from "../resources/db.js";
import { PayrollHistory } from "../models.js";

/** route handler - returns payroll history */
export default async (_: e.Request, res: e.Response) => {
  try {
    const history: PayrollHistory[] = await db.query(
      "select * from PayrollHistory order by Date desc limit 100",
    );

    res.json({ history });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};
