export function summarize(rows, mode) {
  return rows.filter(u => mode === 'disabled' ? !u.enabled : !String(u.phoneNumber || '').trim() || !String(u.fullName || '').trim()).map(u => `${u.fullName || 'Unnamed account'} (#${u.id}) — ${u.role || 'Unknown role'}`);
}
