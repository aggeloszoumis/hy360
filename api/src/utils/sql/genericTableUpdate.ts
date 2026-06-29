import db from "../../resources/db.js";

interface TableUpdateParams {
  table: string;
  data: Record<string, any>;
  where: Record<string, any>;
}

/**
 * updates rows in a table using parameterized query.
 * automatically builds the update statement from data and where objects.
 */
export default async function genericTableUpdate({
  table,
  data,
  where,
}: TableUpdateParams) {
  try {
    const setClause = Object.keys(data)
      .map((key) => `${key} = ?`)
      .join(", ");
    const whereClause = Object.keys(where)
      .map((key) => `${key} = ?`)
      .join(" AND ");

    const values = [...Object.values(data), ...Object.values(where)];

    const query = `UPDATE ${table} SET ${setClause} WHERE ${whereClause}`;

    await db.query(query, values);

    return true;
  } catch (error) {
    console.error(`Error in genericTableUpdate:`, error);
    return false;
  }
}
