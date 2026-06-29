import { Pencil } from "lucide-react";
import { SalaryConfiguration } from "../../types/models";

interface SalaryConfigCardProps {
  config: SalaryConfiguration;
  onEdit: (config: SalaryConfiguration) => void;
}

export default function SalaryConfigCard({ config, onEdit }: SalaryConfigCardProps) {
  return (
    <div className="bg-dark-4 rounded-lg p-4 border border-dark-10 relative group">
      <button
        type="button"
        onClick={() => onEdit(config)}
        className="absolute top-2 right-2 p-1 text-accent-text hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <Pencil size={14} />
      </button>
      <div className="text-xs text-accent-text mb-1">{config.Type}</div>
      <div className="font-medium mb-2">{config.Category}</div>
      <div className="text-xl font-semibold mb-3">
        {config.Salary.toLocaleString()}
      </div>
      <div className="text-xs text-accent-text space-y-1">
        <div>Family: {config.FamilyAllowance?.toLocaleString()}</div>
        {config.Category === "Academic" && (
          <>
            <div>Research: {config.ResearchAllowance?.toLocaleString()}</div>
            <div>Library: {config.LibraryAllowance?.toLocaleString()}</div>
          </>
        )}
      </div>
    </div>
  );
}
