import Dialog from "../../components/Dialog";
import { FormInput } from "../../components/FormField";
import { SalaryConfiguration } from "../../types/models";

interface EditSalaryConfigDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  config: SalaryConfiguration | null;
  onSubmit: (formData: FormData) => void;
}

export default function EditSalaryConfigDialog({
  open,
  onOpenChange,
  config,
  onSubmit,
}: EditSalaryConfigDialogProps) {
  if (!config) return null;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={`Edit ${config.Category} ${config.Type} Salary`}
    >
      <form action={onSubmit} className="space-y-4">
        <input type="hidden" name="Category" value={config.Category} />
        <input type="hidden" name="Type" value={config.Type} />

        <FormInput
          label="Effective Date"
          name="EffectiveDate"
          type="date"
          defaultValue={config.EffectiveDate.toISOString().split("T")[0]}
          required
        />

        <FormInput
          label="Base Salary"
          name="Salary"
          type="number"
          defaultValue={String(config.Salary)}
          required
        />

        <FormInput
          label="Family Allowance"
          name="FamilyAllowance"
          type="number"
          defaultValue={String(config.FamilyAllowance)}
          required
        />

        {config.Category === "Academic" && (
          <>
            <FormInput
              label="Research Allowance"
              name="ResearchAllowance"
              type="number"
              defaultValue={String(config.ResearchAllowance ?? 0)}
            />
            <FormInput
              label="Library Allowance"
              name="LibraryAllowance"
              type="number"
              defaultValue={String(config.LibraryAllowance ?? 0)}
            />
          </>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-4 py-2 text-sm bg-white text-dark-0 rounded hover:bg-gray-200"
          >
            Update Configuration
          </button>
        </div>
      </form>
    </Dialog>
  );
}
