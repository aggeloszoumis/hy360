import { FormInput } from "./FormField";

interface EmployeeTypeFieldsProps {
  employeeType: string;
  defaultValues?: {
    HireDate?: string;
    StartDate?: string;
    EndDate?: string;
    Salary?: number;
  };
}

/**
 * renders conditional form fields based on employee type.
 * permanent employees have hire date, contractors have start/end dates and salary.
 */
export default function EmployeeTypeFields({
  employeeType,
  defaultValues,
}: EmployeeTypeFieldsProps) {
  if (employeeType === "Permanent") {
    return (
      <FormInput
        label="Hire Date"
        name="HireDate"
        type="date"
        defaultValue={defaultValues?.HireDate}
        required
      />
    );
  }

  return (
    <>
      <FormInput
        label="Start Date"
        name="StartDate"
        type="date"
        defaultValue={defaultValues?.StartDate}
        required
      />
      <div className="grid grid-cols-2 gap-4">
        <FormInput
          label="End Date"
          name="EndDate"
          type="date"
          defaultValue={defaultValues?.EndDate}
          required
        />
        <FormInput
          label="Salary"
          name="Salary"
          type="number"
          defaultValue={defaultValues?.Salary?.toString()}
          required
        />
      </div>
    </>
  );
}
