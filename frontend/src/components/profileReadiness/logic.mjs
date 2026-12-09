export function profileChecks(profile) {
  return [['fullName', 'Full name'], ['phoneNumber', 'Phone number'], ['specialization', 'Specialization'], ['description', 'Professional description']].map(([key, label]) => ({ key, label, complete: Boolean(String(profile?.[key] ?? '').trim()) }))
}
