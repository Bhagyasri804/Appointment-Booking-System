export function summarizeRoles(rows) {
  const counts=new Map()
  for(const row of rows) {
    const role=row.role || 'UNKNOWN'
    const item=counts.get(role)||{role,active:0,disabled:0,unknown:0}
    if(row.enabled===true) item.active++
    else if(row.enabled===false) item.disabled++
    else item.unknown++
    counts.set(role,item)
  }
  return [...counts.values()].sort((a,b)=>a.role.localeCompare(b.role))
}
