import { PayrollHistory, SalaryConfiguration } from "../types/models";
import { api, PayrollHistoryResponse, SalaryConfigResponse } from "../lib/api";

/**
 * transforms api payroll history to ui model.
 * converts date string to date object.
 */
function transformPayrollHistory(ph: PayrollHistoryResponse): PayrollHistory {
  return {
    PHID: ph.PHID,
    FamilyAllowances: ph.FamilyAllowances,
    PermanentAdminPayments: ph.PermanentAdminPayments,
    ContractorAdminPayments: ph.ContractorAdminPayments,
    PermanentTeacherPayments: ph.PermanentTeacherPayments,
    ContractorTeacherPayments: ph.ContractorTeacherPayments,
    ResearchAllowances: ph.ResearchAllowances,
    LibraryAllowances: ph.LibraryAllowances,
    Date: new Date(ph.Date),
  };
}

/**
 * transforms api salary config to ui model.
 * converts effective date string to date object.
 */
function transformSalaryConfig(config: SalaryConfigResponse): SalaryConfiguration {
  return {
    EffectiveDate: new Date(config.EffectiveDate),
    Category: config.Category,
    Salary: config.Salary,
    Type: config.Type,
    FamilyAllowance: config.FamilyAllowance,
    ResearchAllowance: config.ResearchAllowance,
    LibraryAllowance: config.LibraryAllowance,
  };
}

/**
 * service for fetching payroll-related data.
 * handles api calls and transforms responses.
 */
export const PayrollService = {
  /** fetches payroll history records */
  async getPayrollHistory(): Promise<PayrollHistory[]> {
    const response = await api.getPayrollHistory();

    if (response.error || !response.data) {
      console.error("failed to fetch payroll history:", response.error);
      return [];
    }

    return response.data.history.map(transformPayrollHistory);
  },

  /** fetches salary configuration for all employee types */
  async getSalaryConfigurations(): Promise<SalaryConfiguration[]> {
    const response = await api.getSalaryConfig();

    if (response.error || !response.data) {
      console.error("failed to fetch salary configurations:", response.error);
      return [];
    }

    return response.data.config.map(transformSalaryConfig);
  },
};
