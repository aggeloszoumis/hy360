import Dialog from "../../components/Dialog";
import { FormInput, FormSelect } from "../../components/FormField";
import ChildrenManager from "../../components/ChildrenManager";
import EmployeeTypeFields from "../../components/EmployeeTypeFields";
import { EditChild } from "../../hooks/useChildrenManager";
import {
  familyStatusOptions,
  departmentOptions,
  categoryOptions,
  employeeTypeOptions,
} from "./constants";
import { EmployeeWithChildren } from "./types";

interface EditEmployeeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employee: EmployeeWithChildren | null;
  employeeType: string;
  setEmployeeType: (type: string) => void;
  children: EditChild[];
  onAddChild: () => void;
  onRemoveChild: (index: number) => void;
  onUpdateChild: (index: number, value: string) => void;
  onSubmit: (formData: FormData) => void;
}

function getEmployeeTypeDefaults(emp: EmployeeWithChildren["employee"]) {
  if ("HireDate" in emp) {
    return { HireDate: emp.HireDate.toISOString().split("T")[0] };
  }
  if ("StartDate" in emp) {
    return {
      StartDate: emp.StartDate.toISOString().split("T")[0],
      EndDate: emp.EndDate.toISOString().split("T")[0],
      Salary: emp.Salary,
    };
  }
  return {};
}

export default function EditEmployeeDialog({
  open,
  onOpenChange,
  employee,
  employeeType,
  setEmployeeType,
  children,
  onAddChild,
  onRemoveChild,
  onUpdateChild,
  onSubmit,
}: EditEmployeeDialogProps) {
  if (!employee) return null;

  const emp = employee.employee;
  const typeDefaults = getEmployeeTypeDefaults(emp);

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title="Edit Employee">
      <form action={onSubmit} className="space-y-4">
        <input type="hidden" name="EmployeeID" value={emp.EmployeeID} />

        <div className="grid grid-cols-2 gap-4">
          <FormInput label="First Name" name="FirstName" defaultValue={emp.FirstName} required />
          <FormInput label="Last Name" name="LastName" defaultValue={emp.LastName} required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormSelect label="Family Status" name="FamilyStatus" options={familyStatusOptions} defaultValue={emp.FamilyStatus} />
          <FormSelect label="Department" name="Department" options={departmentOptions} defaultValue={emp.Department} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormSelect label="Category" name="Category" options={categoryOptions} defaultValue={emp.Category} />
          <div>
            <label className="block text-sm text-accent-text mb-1">Employee Type</label>
            <select
              name="EmployeeType"
              value={employeeType}
              onChange={(e) => setEmployeeType(e.target.value)}
              className="w-full px-3 py-2 bg-dark-4 border border-dark-10 rounded text-sm focus:outline-none focus:border-accent-text"
            >
              {employeeTypeOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        <FormInput label="Address" name="Address" defaultValue={emp.Address} />

        <div className="grid grid-cols-2 gap-4">
          <FormInput label="Telephone" name="Telephone" type="tel" defaultValue={emp.Telephone} />
          <EmployeeTypeFields employeeType={employeeType} defaultValues={typeDefaults} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormInput label="IBAN" name="IBAN" defaultValue={emp.IBAN} />
          <FormInput label="Bank Name" name="BankName" />
        </div>

        <ChildrenManager
          children={children}
          onAdd={onAddChild}
          onRemove={onRemoveChild}
          onUpdate={onUpdateChild}
        />

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-4 py-2 text-sm bg-white text-dark-0 rounded hover:bg-gray-200"
          >
            Update Employee
          </button>
        </div>
      </form>
    </Dialog>
  );
}
