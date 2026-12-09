export const FAVORITES_KEY = "shophub:favoritos";
export const FAVORITES_EVENT = "shophub:favoritos-atualizados";

export function readFavorites(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function emit(slugs: string[]) {
  window.dispatchEvent(new CustomEvent(FAVORITES_EVENT, { detail: slugs }));
}

export function toggleFavorite(slug: string): string[] {
  if (typeof window === "undefined") return [];
  const current = readFavorites();
  const next = current.includes(slug)
    ? current.filter((item) => item !== slug)
    : [...current, slug];
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  } catch {
    /* armazenamento indisponível */
  }
  emit(next);
  return next;
}

export function removeFavorite(slug: string): string[] {
  if (typeof window === "undefined") return [];
  const next = readFavorites().filter((item) => item !== slug);
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  } catch {
    /* armazenamento indisponível */
  }
  emit(next);
  return next;
}
