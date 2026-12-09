export function summarize(rows, activeOnly) {
  return rows.filter(s => !activeOnly || s.active).flatMap(s => {
    const flags = [];
    if (!String(s.description || '').trim()) flags.push('missing description');
    if (!String(s.categoryName || '').trim()) flags.push('missing category');
    if (s.durationMinutes == null || !(Number(s.durationMinutes) > 0)) flags.push('invalid duration');
    if (s.price == null || !Number.isFinite(Number(s.price)) || Number(s.price) < 0) flags.push('invalid price');
    return flags.length ? [`${s.name || 'Unnamed service'} (#${s.id}): ${flags.join(', ')}`] : [];
  });
}
