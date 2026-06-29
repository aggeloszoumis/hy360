/**
 * update salary configuration endpoint.
 * updates salary and allowances for a category/type combination.
 * prevents salary or allowance decreases.
 */

import e from "express";
import z from "zod";
import models, { SalaryConfiguration } from "../models.js";
import verifySchema from "../utils/verifySchema.js";
import db from "../resources/db.js";
import genericTableInsert from "../utils/sql/genericTableInsert.js";

const bodySchema = z.object({
  config: models.SalaryConfigurationSchema,
});

/** route handler - updates a salary configuration */
export default async (req: e.Request, res: e.Response) => {
  try {
    const body = verifySchema(req, res, bodySchema);
    if (!body) return;

    const { config } = body;

    // get existing config to check for decreases
    const [existing] = await db.query<SalaryConfiguration[]>(
      "select * from SalaryConfiguration where Category = ? and Type = ?",
      [config.Category, config.Type],
    );

    if (existing) {
      // check for salary decrease
      if (config.Salary < existing.Salary) {
        res.status(400).json({
          error: `Salary decrease not allowed. Current: ${existing.Salary}, Attempted: ${config.Salary}`,
        });
        return;
      }

      // check for research allowance decrease (only if both values exist)
      const newResearch = config.ResearchAllowance ?? 0;
      const oldResearch = existing.ResearchAllowance ?? 0;
      if (newResearch < oldResearch) {
        res.status(400).json({
          error: `Research allowance decrease not allowed. Current: ${oldResearch}, Attempted: ${newResearch}`,
        });
        return;
      }

      // check for library allowance decrease (only if both values exist)
      const newLibrary = config.LibraryAllowance ?? 0;
      const oldLibrary = existing.LibraryAllowance ?? 0;
      if (newLibrary < oldLibrary) {
        res.status(400).json({
          error: `Library allowance decrease not allowed. Current: ${oldLibrary}, Attempted: ${newLibrary}`,
        });
        return;
      }
    }

    // delete old row and insert new one (effectivedate in pk can change)
    await db.query(
      "delete from SalaryConfiguration where Category = ? and Type = ?",
      [config.Category, config.Type],
    );

    await genericTableInsert({
      table: "SalaryConfiguration",
      data: config,
    });

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};
