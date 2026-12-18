export const WA_NUMBER =
  process.env.NEXT_PUBLIC_WA_NUMBER || "6285745186832";

export function buildWaLink(message: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}
