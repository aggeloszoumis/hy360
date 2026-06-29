import { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  children?: ReactNode;
}

/**
 * page header with title and action buttons.
 * renders children (typically action buttons) on the right side.
 */
export default function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <div className="flex justify-between items-center mb-4">
      <h1 className="text-2xl font-semibold text-white">{title}</h1>
      {children && <div className="flex space-x-2">{children}</div>}
    </div>
  );
}
