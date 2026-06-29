"use server";

/**
 * server action for executing raw sql queries.
 * provides direct database access for the sql console feature.
 */

import { api } from "../lib/api";

/** result type for sql query execution */
export interface SqlResult {
  success: boolean;
  data?: Record<string, unknown>[];
  message?: string;
  error?: string;
}

/**
 * executes a raw sql query against the database.
 * returns the result set or error message.
 */
export async function executeSQL(sql: string): Promise<SqlResult> {
  if (!sql.trim()) {
    return {
      success: false,
      error: "SQL query cannot be empty",
    };
  }

  const response = await api.executeSQL(sql);

  if (response.error) {
    return {
      success: false,
      error: response.error,
    };
  }

  const result = response.data;

  if (!result?.success) {
    return {
      success: false,
      error: result?.error || "Query execution failed",
    };
  }

  return {
    success: true,
    message: "Query executed successfully",
    data: Array.isArray(result.data) ? result.data as Record<string, unknown>[] : [],
  };
}
