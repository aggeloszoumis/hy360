/**
 * get salary configuration endpoint.
 * returns all salary configurations for category/type combinations.
 */

import e from "express";
import db from "../resources/db.js";
import { SalaryConfiguration } from "../models.js";

/** route handler - returns salary configurations as json */
export default async (_: e.Request, res: e.Response) => {
  try {
    const config: SalaryConfiguration[] = await db.query(
      "select * from SalaryConfiguration",
    );

    res.json({ config });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};
