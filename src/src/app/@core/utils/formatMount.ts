export function formatMoun(mount: number) {
  return String(mount).replace(/(?!^)(?=(?:\d{3})+$)/g, " ");
}
