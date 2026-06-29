import { Plus, X } from "lucide-react";
import { EditChild } from "../hooks/useChildrenManager";

interface ChildrenManagerProps {
  children: EditChild[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  onUpdate: (index: number, value: string) => void;
}

/**
 * manages a list of children birthdates in employee forms.
 * allows adding, removing, and editing child entries.
 */
export default function ChildrenManager({
  children,
  onAdd,
  onRemove,
  onUpdate,
}: ChildrenManagerProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-sm text-accent-text">Children</label>
        <button
          type="button"
          onClick={onAdd}
          className="flex items-center gap-1 text-xs text-accent-text hover:text-white"
        >
          <Plus size={14} /> Add Child
        </button>
      </div>
      {children.map((child, index) => (
        <div key={index} className="flex items-center gap-2">
          <input
            type="date"
            value={child.BirthDate}
            onChange={(e) => onUpdate(index, e.target.value)}
            className="flex-1 px-3 py-2 bg-dark-4 border border-dark-10 rounded text-sm focus:outline-none focus:border-accent-text"
            placeholder="child birthdate"
          />
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="p-2 text-red-400 hover:text-red-300"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
