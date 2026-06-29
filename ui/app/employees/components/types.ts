import { AnyEmployee, Child } from "../../types/models";

export interface EmployeeWithChildren {
  employee: AnyEmployee;
  children: Child[];
}

// Re-export EditChild from hook for convenience
export type { EditChild } from "../../hooks/useChildrenManager";
