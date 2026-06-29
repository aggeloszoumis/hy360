/**
 * get employees endpoint.
 * returns all employees or a specific employee by id, with children attached.
 */

import e from "express";
import db from "../resources/db.js";
import { Child, Employee } from "../models.js";

type EmployeeWithChildren = Employee & { children: Child[] };

/** attaches children to each employee in the array */
async function attachChildren(
  employees: Employee[],
): Promise<EmployeeWithChildren[]> {
  return await Promise.all(
    employees.map(async (emp) => ({
      ...emp,
      children: await db.query(
        "select CID, EmployeeID, BirthDate from Child where EmployeeID = ?",
        [emp.EmployeeID],
      ),
    })),
  );
}

/** fetches all employees (permanent and contractor) with children */
async function getAllEmployees(): Promise<EmployeeWithChildren[]> {
  const permanentRows = await db.query(`
    select e.*, p.HireDate
    from Employee as e
    inner join Permanent as p on e.EmployeeID = p.EmployeeID
    where e.EmployeeType = 'Permanent'
  `);

  const contractorRows = await db.query(`
    select e.*, c.StartDate, c.EndDate, c.Salary
    from Employee as e
    inner join Contractor as c on e.EmployeeID = c.EmployeeID
    where e.EmployeeType = 'Contractor'
  `);

  return await attachChildren([...permanentRows, ...contractorRows]);
}

/** fetches a single employee by id with children */
async function getEmployeeByID(empid: string): Promise<EmployeeWithChildren[]> {
  const permanentRows = await db.query(
    `
    select e.*, p.HireDate
    from Employee as e
    inner join Permanent as p on e.EmployeeID = p.EmployeeID
    where e.EmployeeID = ? and e.EmployeeType = 'Permanent'
    `,
    [empid],
  );

  if (permanentRows.length > 0) {
    return await attachChildren(permanentRows);
  }

  const contractorRows = await db.query(
    `
    select e.*, c.StartDate, c.EndDate, c.Salary
    from Employee as e
    inner join Contractor as c on e.EmployeeID = c.EmployeeID
    where e.EmployeeID = ? and e.EmployeeType = 'Contractor'
    `,
    [empid],
  );

  return await attachChildren(contractorRows);
}

/** route handler - returns employees as json */
export default async (req: e.Request, res: e.Response) => {
  try {
    const { empid } = req.query;

    let employees: EmployeeWithChildren[];

    if (empid && typeof empid === "string") {
      employees = await getEmployeeByID(empid);
    } else {
      employees = await getAllEmployees();
    }

    res.json({ employees });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};
