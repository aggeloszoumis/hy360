import { type LucideIcon } from "lucide-react";

interface ActionButtonProps {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
  variant?: "default" | "danger";
  type?: "button" | "submit";
}

/**
 * button with icon used in page headers.
 * supports default and danger variants for different action types.
 */
export default function ActionButton({
  icon: Icon,
  label,
  onClick,
  variant = "default",
  type = "button",
}: ActionButtonProps) {
  const baseClass =
    "flex items-center space-x-1.5 px-3 py-1.5 text-sm rounded hover:bg-dark-4";

  const variantClass =
    variant === "danger"
      ? "bg-dark-3 border border-red-900 text-red-400"
      : "bg-dark-3 border border-dark-10 text-white";

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClass} ${variantClass}`}
    >
      <Icon size={14} />
      <span>{label}</span>
    </button>
  );
}
