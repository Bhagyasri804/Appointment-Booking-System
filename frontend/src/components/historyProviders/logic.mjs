export function groupProviders(rows) {
  const groups = new Map();
  for (const row of rows) {
    const key = row.providerEmail || row.providerName || 'Unknown provider';
    if (!groups.has(key)) groups.set(key, {key, name: row.providerName || key, rows: []});
    groups.get(key).rows.push(row);
  }
  return [...groups.values()].sort((a,b) => a.name.localeCompare(b.name));
}
