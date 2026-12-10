export function changedFields(saved, draft) {
  return [['fullName','Full name'],['phoneNumber','Phone number'],['description','Description']].filter(([key]) => String(saved[key] ?? '').trim() !== String(draft[key] ?? '').trim()).map(([,label]) => label)
}
