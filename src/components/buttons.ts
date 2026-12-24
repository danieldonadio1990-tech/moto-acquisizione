/** Stili dei pulsanti condivisi tra home, modulo e conferma (giallo segnale con testo grafite = azione principale). */
const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-display text-[1.05em] font-bold tracking-tight transition duration-150 hover:bg-plate-deep active:translate-y-0 active:shadow-none motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export const btnPrimary = `${base} h-14 bg-plate px-7 text-ink`;
/** Senza classe di display: chi lo usa decide quando mostrarlo (es. solo da certe larghezze). */
export const btnPrimarySm = `${base.replace("inline-flex ", "")} h-11 bg-plate px-5 text-ink`;
export const btnOutline = `${base} h-14 border-2 border-fg bg-transparent px-6 text-fg hover:bg-fg hover:text-void`;
export const btnOutlineOnDark = `${base} h-14 border-2 border-fg/70 bg-transparent px-6 text-fg hover:bg-fg hover:text-void`;
