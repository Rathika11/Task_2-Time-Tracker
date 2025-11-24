export const tasksToCsv = (tasks) => {
  const header = ["Title","Description","TotalSeconds","TotalMinutes","EntriesCount"].join(",") + "\n";
  const rows = tasks.map(t => {
    const title = `"${(t.title||"").replace(/"/g,'""')}"`;
    const desc = `"${(t.description||"").replace(/"/g,'""')}"`;
    const totalSeconds = t.totalSeconds || 0;
    const totalMinutes = ((t.totalSeconds || 0) / 60).toFixed(2);
    const entries = (t.timeEntries || []).length;
    return [title, desc, totalSeconds, totalMinutes, entries].join(",");
  }).join("\n");
  return header + rows;
};
