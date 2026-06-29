import db from "../../resources/db.js";

interface TableInsertParams {
  table: string;
  data: Record<string, any>;
}

/**
 * inserts a row into a table using parameterized query.
 * automatically builds the insert statement from the data object keys.
 */
export default async function genericTableInsert({
  table,
  data,
}: TableInsertParams) {
  try {
    const fieldNames = Object.keys(data).join(", ");
    const placeholders = Object.keys(data)
      .map(() => "?")
      .join(", ");
    const values = Object.values(data);

    const query = `INSERT INTO ${table} (${fieldNames}) VALUES (${placeholders})`;

    await db.query(query, values);

    return true;
  } catch (error) {
    console.error(`Error in genericTableInsert:`, error);
    return false;
  }
}
