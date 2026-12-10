export function bookingSteps({service,provider,date,slot,today}) {
 return [{label:'Choose a service',done:Boolean(service?.id)},{label:'Choose a provider',done:Boolean(provider?.id)},{label:'Choose a valid date',done:Boolean(date && date>=today)},{label:'Choose an available time',done:Boolean(slot?.startTime && slot.status==='AVAILABLE')}];
}
