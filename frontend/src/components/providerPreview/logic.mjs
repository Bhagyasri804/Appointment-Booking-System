export function publicPreview(data) {
 const clean = v => String(v ?? '').trim();
 return {name:clean(data?.fullName)||'Provider name',specialty:clean(data?.specialization)||'General specialist',description:clean(data?.description)||'No professional description provided.'};
}
