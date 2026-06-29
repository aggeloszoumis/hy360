/**
 * root api router.
 * registers all route handlers for the application.
 */

import express from "express";
import employeesPost from "./employees.post.js";
import employeesGet from "./employees.get.js";
import employeesPut from "./employees.put.js";
import employeesDelete from "./employees.delete.js";
import salaryConfigGet from "./salaryConfig.get.js";
import salaryConfigPut from "./salaryConfig.put.js";
import payrollGet from "./payroll.get.js";
import payrollPost from "./payroll.post.js";
import sqlPost from "./sql.post.js";
import initPost from "./init.post.js";

const rootRouter = express.Router();

// employees
rootRouter.post("/employees", employeesPost);
rootRouter.get("/employees", employeesGet);
rootRouter.put("/employees", employeesPut);
rootRouter.delete("/employees", employeesDelete);

// salary configuration
rootRouter.get("/salary-config", salaryConfigGet);
rootRouter.put("/salary-config", salaryConfigPut);

// payroll
rootRouter.get("/payroll", payrollGet);
rootRouter.post("/payroll", payrollPost);

// sql
rootRouter.post("/sql", sqlPost);

// init
rootRouter.post("/init", initPost);

export default rootRouter;
