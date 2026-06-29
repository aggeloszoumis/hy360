import { PayrollService } from "../services/PayrollService";
import PayrollClient from "./PayrollClient";

export default async function PayrollPage() {
  const payrollHistory = await PayrollService.getPayrollHistory();
  const salaryConfigs = await PayrollService.getSalaryConfigurations();

  return (
    <PayrollClient
      payrollHistory={payrollHistory}
      salaryConfigs={salaryConfigs}
    />
  );
}
