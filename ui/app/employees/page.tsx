import { EmployeeService } from "../services/EmployeeService";
import EmployeesClient from "./EmployeesClient";

export default async function EmployeesPage() {
  const { academic, admin } = await EmployeeService.getAllEmployees();
  const allEmployeesWithChildren = await EmployeeService.getAllEmployeesWithChildren();

  return (
    <EmployeesClient
      academicStaff={academic}
      adminStaff={admin}
      allEmployeesWithChildren={allEmployeesWithChildren}
    />
  );
}
