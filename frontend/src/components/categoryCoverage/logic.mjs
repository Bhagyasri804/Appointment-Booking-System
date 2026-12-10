export function coverage(rows,categories) {
  return categories.map(c=>({id:c.id,name:c.name,count:rows.filter(r=>String(r.categoryId)===String(c.id) || (r.categoryId == null && r.categoryName===c.name)).length}))
}
