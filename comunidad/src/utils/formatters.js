export function formatClp(amount) {
  return '$' + Math.round(Number(amount || 0)).toLocaleString('es-CL') + ' CLP';
}

export function formatShortClp(amount) {
  return '$' + Math.round(Number(amount || 0)).toLocaleString('es-CL');
}

export function savingsPct(ecoPrice, supermarketPrice) {
  if (!supermarketPrice || supermarketPrice <= 0) return 0;
  return Math.round(((supermarketPrice - ecoPrice) / supermarketPrice) * 100);
}
