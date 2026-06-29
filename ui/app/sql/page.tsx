"use client";

import { Play } from "lucide-react";
import Editor from "@monaco-editor/react";
import { useState } from "react";
import toast from "react-hot-toast";
import Table from "../components/Table";
import ActionButton from "../components/ActionButton";
import Panel from "../components/Panel";
import PageHeader from "../components/PageHeader";
import { executeSQL } from "../actions/sql";
import { PREDEFINED_QUERIES } from "./queries";

export default function RawSQL() {
  const [sql, setSql] = useState<string>("");
  const [results, setResults] = useState<Record<string, unknown>[]>([]);

  const handleExecute = async () => {
    const result = await executeSQL(sql);
    if (result.success) {
      toast.success(result.message || "Query executed successfully");
      setResults(result.data || []);
    } else {
      toast.error(result.error || "Query failed");
      setResults([]);
    }
  };

  return (
    <main className="flex-1 flex flex-col p-6 h-screen overflow-hidden">
      <PageHeader title="Raw SQL">
        <ActionButton icon={Play} label="Execute" onClick={handleExecute} />
      </PageHeader>

      <div className="flex gap-2 mb-2 overflow-auto text-white max-w-full min-w-0">
        {PREDEFINED_QUERIES.map((pq) => (
          <button
            key={pq.label}
            onClick={() => setSql(pq.query)}
            className="px-3 py-1 text-sm bg-dark-3 hover:bg-dark-4 whitespace-nowrap border border-dark-10"
          >
            {pq.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden border border-dark-10 h-1/2">
        <Editor
          defaultLanguage="sql"
          value={sql}
          onChange={(value) => setSql(value || "")}
          theme="vs-dark"
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            padding: { top: 16, bottom: 16 },
            lineNumbers: "on",
            renderLineHighlight: "line",
            automaticLayout: true,
          }}
        />
      </div>

      <Panel title="Results" className="flex-1 mt-4">
        <Table formatColumns={false} data={results} />
      </Panel>
    </main>
  );
}
