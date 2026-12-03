// Ignore only observation timestamps and API ordering.
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(k => [k, canonical(value[k])]));
  }
  return value;
}
function content(snapshot) {
  const {checkedAt: _checkedAt, products, ...other} = snapshot || {};
  return canonical({
    ...other,
    products: Object.fromEntries(Object.entries(products || {}).map(([id, product]) => {
      const {checkedAt: _productCheckedAt, releases, ...fields} = product;
      const rows = (releases || []).map(release => ({
        ...release,
        files: [...(release.files || [])].sort((a,b) => JSON.stringify(a).localeCompare(JSON.stringify(b))),
      })).sort((a,b) => a.tag.localeCompare(b.tag));
      return [id, {...fields, releases:rows}];
    })),
  });
}
export function snapshotChanged(previous, next) {
  return JSON.stringify(content(previous)) !== JSON.stringify(content(next));
}
