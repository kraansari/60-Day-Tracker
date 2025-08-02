import { useState } from "react";
import { saveTick } from "../utils/sheets.js";

export default function ChecklistCard({ task, section }) {
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const toggle = async () => {
    const updated = !done;
    setDone(updated);
    setBusy(true);
    try {
      await saveTick({
        date: new Date().toISOString().slice(0, 10),
        section,
        task,
        completed: updated,
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      onClick={toggle}
      className={`w-full text-left p-4 rounded-xl shadow-sm border mb-3 transition 
        ${done ? "bg-green-100 border-green-300 line-through" : "bg-white"}
        ${busy ? "opacity-70" : ""}`}
      disabled={busy}
    >
      <div className="flex items-center justify-between">
        <span>{task}</span>
        <span>{done ? "✅" : "⬜️"}</span>
      </div>
      {busy && <div className="text-xs text-gray-500 mt-1">Saving…</div>}
    </button>
  );
}
