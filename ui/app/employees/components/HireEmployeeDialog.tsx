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

interface HireEmployeeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employeeType: string;
  setEmployeeType: (type: string) => void;
  children: EditChild[];
  onAddChild: () => void;
  onRemoveChild: (index: number) => void;
  onUpdateChild: (index: number, value: string) => void;
  onSubmit: (formData: FormData) => void;
}

export default function HireEmployeeDialog({
  open,
  onOpenChange,
  employeeType,
  setEmployeeType,
  children,
  onAddChild,
  onRemoveChild,
  onUpdateChild,
  onSubmit,
}: HireEmployeeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title="Hire Employee">
      <form action={onSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FormInput label="First Name" name="FirstName" required />
          <FormInput label="Last Name" name="LastName" required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormSelect label="Family Status" name="FamilyStatus" options={familyStatusOptions} />
          <FormSelect label="Department" name="Department" options={departmentOptions} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormSelect label="Category" name="Category" options={categoryOptions} />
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

        <FormInput label="Address" name="Address" />

        <div className="grid grid-cols-2 gap-4">
          <FormInput label="Telephone" name="Telephone" type="tel" />
          <EmployeeTypeFields employeeType={employeeType} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormInput label="IBAN" name="IBAN" />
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
            Hire Employee
          </button>
        </div>
      </form>
    </Dialog>
  );
}
