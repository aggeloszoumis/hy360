import e from "express";
import db from "../resources/db.js";
import genericTableInsert from "../utils/sql/genericTableInsert.js";

/** default salary configurations for all 4 category/type combinations */
const defaultSalaryConfigs = [
  {
    EffectiveDate: new Date().toISOString().split("T")[0],
    Category: "Administrative",
    Salary: 1500,
    Type: "Permanent",
    ResearchAllowance: null,
    LibraryAllowance: null,
  },
  {
    EffectiveDate: new Date().toISOString().split("T")[0],
    Category: "Administrative",
    Salary: 1200,
    Type: "Contractor",
    ResearchAllowance: null,
    LibraryAllowance: null,
  },
  {
    EffectiveDate: new Date().toISOString().split("T")[0],
    Category: "Academic",
    Salary: 2000,
    Type: "Permanent",
    ResearchAllowance: 300,
    LibraryAllowance: 100,
  },
  {
    EffectiveDate: new Date().toISOString().split("T")[0],
    Category: "Academic",
    Salary: 1800,
    Type: "Contractor",
    ResearchAllowance: 250,
    LibraryAllowance: 80,
  },
];

/** route handler - initializes database with default data */
export default async (req: e.Request, res: e.Response) => {
  try {
    // check if salaryconfiguration table is empty
    const existing = await db.query(
      "select count(*) as count from SalaryConfiguration",
    );
    const count = Number(existing[0]?.count ?? 0);

    if (count > 0) {
      return res.status(200).json({
        success: true,
        message: "Database already initialized",
        initialized: false,
      });
    }

    // insert default salary configurations
    for (const config of defaultSalaryConfigs) {
      await genericTableInsert({
        table: "SalaryConfiguration",
        data: config,
      });
    }

    res.json({
      success: true,
      message: "Database initialized with default salary configurations",
      initialized: true,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
