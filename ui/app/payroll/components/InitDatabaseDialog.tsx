import Dialog from "../../components/Dialog";

interface InitDatabaseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export default function InitDatabaseDialog({
  open,
  onOpenChange,
  onConfirm,
}: InitDatabaseDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title="Initialize Database">
      <div className="space-y-4">
        <p className="text-sm text-accent-text">
          This will create default salary configurations for all employee types:
        </p>
        <ul className="text-sm space-y-2 text-white">
          <li className="flex justify-between">
            <span>Administrative Permanent:</span>
            <span>1,500 + 200 family</span>
          </li>
          <li className="flex justify-between">
            <span>Administrative Contractor:</span>
            <span>1,200 + 150 family</span>
          </li>
          <li className="flex justify-between">
            <span>Academic Permanent:</span>
            <span>2,000 + 250 family + 300 research + 100 library</span>
          </li>
          <li className="flex justify-between">
            <span>Academic Contractor:</span>
            <span>1,800 + 200 family + 250 research + 80 library</span>
          </li>
        </ul>
        <p className="text-xs text-accent-text">
          If configurations already exist, this action will have no effect
        </p>
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="px-4 py-2 text-sm text-accent-text hover:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 text-sm bg-white text-dark-0 rounded hover:bg-gray-200"
          >
            Initialize
          </button>
        </div>
      </div>
    </Dialog>
  );
}
