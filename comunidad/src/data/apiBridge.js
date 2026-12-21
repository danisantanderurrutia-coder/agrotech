// Puente opcional con el almacén compartido de :7777 (/api/canonical/accounts y /api/projects)
// Si :7777 no está levantado, responde null silenciosamente para no bloquear el modo offline/rural.

export async function fetchSharedTerritoryContext() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);
    const [accRes, projRes] = await Promise.all([
      fetch('/api/canonical/accounts', { signal: controller.signal, cache: 'no-store' }).catch(() => null),
      fetch('/api/projects', { signal: controller.signal, cache: 'no-store' }).catch(() => null),
    ]);
    clearTimeout(timer);

    let activeFarm = null;
    if (accRes && accRes.ok) {
      const d = await accRes.json();
      const gid = d?.active?.gemelo;
      if (gid && d?.gemelos?.[gid]) {
        activeFarm = d.gemelos[gid];
      }
    }

    let sharedProjectsCount = 0;
    if (projRes && projRes.ok) {
      const p = await projRes.json();
      const list = Array.isArray(p) ? p : (p?.projects || []);
      sharedProjectsCount = list.length;
    }

    return {
      connected: Boolean(activeFarm || sharedProjectsCount),
      activeFarm,
      sharedProjectsCount,
    };
  } catch {
    return { connected: false, activeFarm: null, sharedProjectsCount: 0 };
  }
}

export async function fetchNeighborNotes() {
  try {
    const res = await fetch('/api/notes', { cache: 'no-store' });
    if (res.ok) return await res.json();
  } catch {
    // Fallback local
  }
  try {
    return JSON.parse(localStorage.getItem('biomercado_vecinos_notes') || '{}');
  } catch {
    return {};
  }
}

export async function saveNeighborNote(parcelId, payload) {
  try {
    const existing = JSON.parse(localStorage.getItem('biomercado_vecinos_notes') || '{}');
    existing[parcelId] = payload;
    localStorage.setItem('biomercado_vecinos_notes', JSON.stringify(existing));
  } catch {
    // ignore storage errors
  }
  try {
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: parcelId, ...payload }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchCooperativeProjects() {
  try {
    const res = await fetch('/api/projects', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      const list = Array.isArray(data) ? data : (data?.projects || []);
      if (list.length > 0) return list;
    }
  } catch {
    // Fallback local
  }
  return [
    { id: 'PROJ-01', name: 'Faja Cortafuegos Comunitaria (45 m)', status: '100% Ejecutada', votes: 18 },
    { id: 'PROJ-02', name: 'Acopio Refrigerado Compartido', status: 'En votación', votes: 14 },
    { id: 'PROJ-03', name: 'Telemetría Pozos APR LoRaWAN', status: 'En ejecución', votes: 11 },
  ];
}

