import { pick } from "./truncateObject.js";

/** base employee fields common to both permanent and contractor types */
const BASE_EMPLOYEE_FIELDS = [
  "FirstName",
  "LastName",
  "FamilyStatus",
  "Department",
  "Category",
  "IBAN",
  "Address",
  "Telephone",
  "EmployeeType",
] as const;

type BaseEmployeeFields = (typeof BASE_EMPLOYEE_FIELDS)[number];

/** picks only the base employee fields from an employee object */
export function pickBaseEmployeeFields<T extends Record<BaseEmployeeFields, unknown>>(
  employee: T
) {
  return pick(employee, [...BASE_EMPLOYEE_FIELDS]);
}
