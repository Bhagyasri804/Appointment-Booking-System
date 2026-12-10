export function receipt(row) {
  if (!row || row.status !== 'COMPLETED') return ''
  const price = Number(row.price)
  return ['Completed appointment record (not a payment receipt)', `Booking: ${row.id}`, `Service: ${row.serviceName || row.title || 'Unknown'}`, `Provider: ${row.providerName || 'Unknown'}`, `Scheduled: ${row.appointmentTime || 'Unknown'}`, `Listed price: ${row.price != null && Number.isFinite(price) ? '$'+price.toFixed(2) : 'Unknown'}`].join('\n')
}
export function downloadRecord(row) {
  const content = receipt(row)
  if (!content) return
  const url = URL.createObjectURL(new Blob([content], {type:'text/plain;charset=utf-8'}))
  const link = document.createElement('a')
  link.href = url
  link.download = `appointment-${String(row.id).replace(/[^a-z0-9_-]/gi,'')}.txt`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
