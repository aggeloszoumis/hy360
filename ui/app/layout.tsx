import { CircleDollarSign, Terminal, User } from "lucide-react";
import "./globals.css";
import ToastProvider from "./components/ToastProvider";

interface SidebarRoute {
  label: string;
  href: string;
  Icon: typeof User;
}

const sidebarRoutes: SidebarRoute[] = [
  {
    label: "Employees",
    href: "/employees",
    Icon: User,
  },
  {
    label: "Payroll",
    href: "/payroll",
    Icon: CircleDollarSign,
  },
  {
    label: "Raw SQL",
    href: "/sql",
    Icon: Terminal,
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col md:flex-row bg-dark-5">
        <nav className="text-white flex md:flex-col gap-2 p-3 md:min-h-full md:w-1/6 bg-dark-1">
          <h1 className="font-semibold text-xl md:mb-10 mr-4 md:mr-0">HY360</h1>
          {sidebarRoutes.map((r) => (
            <NavLink key={`nav_link_${r.href}`} {...r} />
          ))}
        </nav>
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}

function NavLink({ href, label, Icon }: SidebarRoute) {
  return (
    <a
      href={href}
      className="flex px-4 hover:bg-dark-4 gap-2 py-2 rounded-md items-center"
    >
      <Icon size={16} />
      {/* hide label on mobile to save space, show on larger screens */}
      <span className="text-sm hidden md:inline">{label}</span>
    </a>
  );
}
