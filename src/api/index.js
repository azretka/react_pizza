const BASE_URL = 'https://6a199442489e4715751a285c.mockapi.io/api/v1';

export async function fetchPizzas() {
  const res = await fetch(`${BASE_URL}/allpizzas`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
