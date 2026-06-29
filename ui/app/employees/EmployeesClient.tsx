"use client";

import { UserMinus, UserPlus } from "lucide-react";
import { useState } from "react";
import Table from "../components/Table";
import ActionButton from "../components/ActionButton";
import Panel from "../components/Panel";
import PageHeader from "../components/PageHeader";
import { AnyEmployee } from "../types/models";
import { handleActionResult } from "../utils/actions";
import {
  hireEmployee,
  fireEmployee,
  updateEmployee,
} from "../actions/employees";
import { useChildrenManager } from "../hooks/useChildrenManager";
import {
  HireEmployeeDialog,
  FireEmployeeDialog,
  EditEmployeeDialog,
  EmployeeWithChildren,
} from "./components";

interface EmployeesClientProps {
  academicStaff: AnyEmployee[];
  adminStaff: AnyEmployee[];
  allEmployeesWithChildren: EmployeeWithChildren[];
}

function formatEmployees(employees: AnyEmployee[]) {
  return employees.map((emp) => {
    if ("HireDate" in emp) {
      return { ...emp, HireDate: emp.HireDate.toLocaleDateString() };
    }
    if ("StartDate" in emp && "EndDate" in emp) {
      return {
        ...emp,
        StartDate: emp.StartDate.toLocaleDateString(),
        EndDate: emp.EndDate.toLocaleDateString(),
      };
    }
    return emp;
  });
}

export default function EmployeesClient({
  academicStaff,
  adminStaff,
  allEmployeesWithChildren,
}: EmployeesClientProps) {
  const [hireDialogOpen, setHireDialogOpen] = useState(false);
  const [fireDialogOpen, setFireDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] =
    useState<EmployeeWithChildren | null>(null);
  const [employeeType, setEmployeeType] = useState("Permanent");

  const hireChildren = useChildrenManager();
  const editChildren = useChildrenManager();

  const handleHireEmployee = async (formData: FormData) => {
    hireChildren.appendToFormData(formData);
    const result = await hireEmployee(formData);
    handleActionResult(result, () => {
      setHireDialogOpen(false);
      hireChildren.reset();
      setEmployeeType("Permanent");
    });
  };

  const handleFireEmployee = async (formData: FormData) => {
    const result = await fireEmployee(formData);
    handleActionResult(result);
  };

  const handleUpdateEmployee = async (formData: FormData) => {
    editChildren.appendToFormData(formData);
    const result = await updateEmployee(formData);
    handleActionResult(result, () => {
      setEditDialogOpen(false);
      setSelectedEmployee(null);
      editChildren.reset();
    });
  };

  const openEditDialog = (emp: EmployeeWithChildren) => {
    setSelectedEmployee(emp);
    setEmployeeType(emp.employee.EmployeeType);
    editChildren.reset(
      emp.children.map((c) => ({
        CID: c.CID,
        BirthDate: c.BirthDate.toISOString().split("T")[0],
      })),
    );
    setEditDialogOpen(true);
  };

  const closeHireDialog = (open: boolean) => {
    setHireDialogOpen(open);
    if (!open) {
      hireChildren.reset();
      setEmployeeType("Permanent");
    }
  };

  const closeEditDialog = (open: boolean) => {
    setEditDialogOpen(open);
    if (!open) {
      setSelectedEmployee(null);
      editChildren.reset();
    }
  };

  return (
    <main className="flex-1 flex flex-col p-6 h-screen overflow-hidden">
      <PageHeader title="Employees">
        <ActionButton
          icon={UserPlus}
          label="Hire Employee"
          onClick={() => setHireDialogOpen(true)}
        />
        <ActionButton
          icon={UserMinus}
          label="Fire Employee"
          onClick={() => setFireDialogOpen(true)}
          variant="danger"
        />
      </PageHeader>

      <div className="flex-1 flex flex-col gap-4 overflow-hidden">
        <Panel title="Academic Staff" className="flex-1">
          <div className="flex-1 overflow-auto">
            <Table data={formatEmployees(academicStaff)} />
          </div>
        </Panel>
        <Panel title="Administrative Staff" className="flex-1">
          <div className="flex-1 overflow-auto">
            <Table data={formatEmployees(adminStaff)} />
          </div>
        </Panel>
      </div>

      <HireEmployeeDialog
        open={hireDialogOpen}
        onOpenChange={closeHireDialog}
        employeeType={employeeType}
        setEmployeeType={setEmployeeType}
        children={hireChildren.children}
        onAddChild={hireChildren.addChild}
        onRemoveChild={hireChildren.removeChild}
        onUpdateChild={hireChildren.updateChild}
        onSubmit={handleHireEmployee}
      />

      <FireEmployeeDialog
        open={fireDialogOpen}
        onOpenChange={setFireDialogOpen}
        employees={allEmployeesWithChildren.map((e) => e.employee)}
        allEmployeesWithChildren={allEmployeesWithChildren}
        onFire={handleFireEmployee}
        onEdit={openEditDialog}
      />

      <EditEmployeeDialog
        open={editDialogOpen}
        onOpenChange={closeEditDialog}
        employee={selectedEmployee}
        employeeType={employeeType}
        setEmployeeType={setEmployeeType}
        children={editChildren.children}
        onAddChild={editChildren.addChild}
        onRemoveChild={editChildren.removeChild}
        onUpdateChild={editChildren.updateChild}
        onSubmit={handleUpdateEmployee}
      />
    </main>
  );
}
