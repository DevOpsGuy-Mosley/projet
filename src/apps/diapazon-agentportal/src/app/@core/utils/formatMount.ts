export function formatMount(mount: number) {
  return String(mount).replace(/(?!^)(?=(?:\d{3})+$)/g, " ");
}
