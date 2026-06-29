import e from "express";
import { ZodType } from "zod";

/**
 * validates request body against a zod schema.
 * returns parsed data on success, null on failure (with error response sent).
 */
export default function verifySchema<T>(
  req: e.Request,
  res: e.Response,
  schema: ZodType<T>,
) {
  const parseResult = schema.safeParse(req.body);
  if (!parseResult.success) {
    res.json({
      message: "Invalid request body",
      zodError: parseResult.error,
    });
    return null;
  }
  return parseResult.data;
}
