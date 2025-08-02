// Replace with your deployed Apps Script Web App URL
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/PASTE_YOUR_URL/exec";

export async function saveTick({ date, section, task, completed }) {
  if (!APPS_SCRIPT_URL.includes("script.google.com")) {
    console.warn("Apps Script URL not configured; skipping save.");
    return;
  }
  const res = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ date, section, task, completed }),
  });
  if (!res.ok) console.error("Sheets save failed", res.status, await res.text());
}
