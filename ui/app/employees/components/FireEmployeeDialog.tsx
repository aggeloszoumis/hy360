import { Pencil, Trash2 } from "lucide-react";
import Dialog from "../../components/Dialog";
import { AnyEmployee } from "../../types/models";
import { EmployeeWithChildren } from "./types";

interface FireEmployeeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employees: AnyEmployee[];
  allEmployeesWithChildren: EmployeeWithChildren[];
  onFire: (formData: FormData) => void;
  onEdit: (empWithChildren: EmployeeWithChildren) => void;
}

export default function FireEmployeeDialog({
  open,
  onOpenChange,
  employees,
  allEmployeesWithChildren,
  onFire,
  onEdit,
}: FireEmployeeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title="Fire Employee">
      <div className="space-y-2">
        {employees.map((emp) => (
          <form
            key={emp.EmployeeID}
            action={onFire}
            className="flex items-center justify-between py-2 px-3 bg-dark-4 rounded"
          >
            <input type="hidden" name="EmployeeID" value={emp.EmployeeID} />
            <span className="text-sm">
              {emp.FirstName} {emp.LastName}
              <span className="text-accent-text ml-2">
                ({emp.Category} - {emp.EmployeeType})
              </span>
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  const empWithChildren = allEmployeesWithChildren.find(
                    (e) => e.employee.EmployeeID === emp.EmployeeID
                  );
                  if (empWithChildren) {
                    onOpenChange(false);
                    onEdit(empWithChildren);
                  }
                }}
                className="px-2 py-1 text-xs text-accent-text hover:text-white hover:bg-dark-10 rounded"
              >
                <Pencil size={14} />
              </button>
              <button
                type="submit"
                className="px-2 py-1 text-xs text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </form>
        ))}
      </div>
    </Dialog>
  );
}
