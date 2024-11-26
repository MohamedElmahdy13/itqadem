export function getPrerenderParams(route: any) {
  if (route.path === 'products/:id') {
    const ids = ['test']; // Fixed ID
    return ids.map((id) => ({ id }));
  }
  return {};
}
