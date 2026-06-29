import { ReactNode } from "react";

interface PanelProps {
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * container panel with header.
 * used to group related content like tables and forms.
 */
export default function Panel({ title, children, className = "" }: PanelProps) {
  return (
    <div
      className={`border border-dark-10 bg-dark-2 overflow-hidden flex flex-col ${className}`}
    >
      <div className="px-4 py-2 border-b border-dark-10 bg-dark-3">
        <h2 className="text-sm font-medium text-accent-text">{title}</h2>
      </div>
      {children}
    </div>
  );
}
