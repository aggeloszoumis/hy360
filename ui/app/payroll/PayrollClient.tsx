"use client";

import { Banknote, Database } from "lucide-react";
import { useState } from "react";
import Table from "../components/Table";
import ActionButton from "../components/ActionButton";
import Panel from "../components/Panel";
import PageHeader from "../components/PageHeader";
import { PayrollHistory, SalaryConfiguration } from "../types/models";
import { handleActionResult } from "../utils/actions";
import { paySalaries, updateSalaryConfig, initDatabase } from "../actions/payroll";
import {
  SalaryConfigCard,
  InitDatabaseDialog,
  EditSalaryConfigDialog,
} from "./components";

interface PayrollClientProps {
  payrollHistory: PayrollHistory[];
  salaryConfigs: SalaryConfiguration[];
}

export default function PayrollClient({
  payrollHistory,
  salaryConfigs,
}: PayrollClientProps) {
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [initDialogOpen, setInitDialogOpen] = useState(false);
  const [selectedConfig, setSelectedConfig] = useState<SalaryConfiguration | null>(null);

  const handlePaySalaries = async () => {
    const result = await paySalaries();
    handleActionResult(result);
  };

  const openEditDialog = (config: SalaryConfiguration) => {
    setSelectedConfig(config);
    setEditDialogOpen(true);
  };

  const handleUpdateConfig = async (formData: FormData) => {
    const result = await updateSalaryConfig(formData);
    handleActionResult(result, () => {
      setEditDialogOpen(false);
      setSelectedConfig(null);
    });
  };

  const handleInitDatabase = async () => {
    const result = await initDatabase();
    handleActionResult(result, () => setInitDialogOpen(false));
  };

  const formattedHistory = payrollHistory.map((ph) => ({
    ...ph,
    Date: ph.Date.toLocaleDateString(),
  }));

  const isDbEmpty = salaryConfigs.length === 0;

  return (
    <main className="flex-1 flex flex-col p-6 h-screen overflow-hidden">
      <PageHeader title="Payroll">
        <ActionButton icon={Database} label="Init Database" onClick={() => setInitDialogOpen(true)} />
        <ActionButton icon={Banknote} label="Pay Salaries" onClick={handlePaySalaries} />
      </PageHeader>

      <div className="flex-1 flex flex-col gap-4 overflow-hidden">
        <Panel title="Payroll History" className="flex-1">
          <div className="flex-1 overflow-auto">
            <Table data={formattedHistory} />
          </div>
        </Panel>

        <Panel title="Base Salary Configuration">
          {isDbEmpty ? (
            <div className="p-8 text-center text-accent-text">
              <Database size={48} className="mx-auto mb-4 opacity-50" />
              <p className="mb-4">No salary configurations found. Please init the database.</p>
            </div>
          ) : (
            <div className="p-4 grid grid-cols-4 gap-3 text-white">
              {salaryConfigs.map((config) => (
                <SalaryConfigCard
                  key={`${config.Category}-${config.Type}`}
                  config={config}
                  onEdit={openEditDialog}
                />
              ))}
            </div>
          )}
        </Panel>
      </div>

      <InitDatabaseDialog
        open={initDialogOpen}
        onOpenChange={setInitDialogOpen}
        onConfirm={handleInitDatabase}
      />

      <EditSalaryConfigDialog
        open={editDialogOpen}
        onOpenChange={(open) => {
          setEditDialogOpen(open);
          if (!open) setSelectedConfig(null);
        }}
        config={selectedConfig}
        onSubmit={handleUpdateConfig}
      />
    </main>
  );
}
