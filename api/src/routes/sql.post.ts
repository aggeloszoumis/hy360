/**
 * execute sql endpoint.
 * allows running arbitrary sql queries for the sql console feature.
 */

import e from "express";
import z from "zod";
import verifySchema from "../utils/verifySchema.js";
import db from "../resources/db.js";

const bodySchema = z.object({
  query: z.string(),
});

/** converts bigint values to numbers for JSON serialization */
function sanitize(data: unknown): unknown {
  if (data === null || data === undefined) return data;
  if (typeof data === "bigint") return Number(data);
  if (Array.isArray(data)) return data.map(sanitize);
  if (typeof data === "object") {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data)) {
      result[key] = sanitize(value);
    }
    return result;
  }
  return data;
}

/** route handler - executes a sql query and returns results */
export default async (req: e.Request, res: e.Response) => {
  try {
    const body = verifySchema(req, res, bodySchema);
    if (!body) return;

    const { query } = body;

    const data = await db.query(query);

    res.json({ success: true, data: sanitize(data) });
  } catch (error) {
    console.error(error);
    res.json({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
