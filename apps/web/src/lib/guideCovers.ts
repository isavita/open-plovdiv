// Only the file names are needed at build time. A new phone-size derivative
// automatically becomes a <picture> source without a separate list of IDs.
const covers = new Set(
  Object.keys(import.meta.glob("../../public/images/plovdiv/*-768.avif"))
    .map(path => path.slice("../../public".length))
);

export function mobileCoverUrl(large: string): string | undefined {
  const mobile = large.replace(/-960\.webp$/, "-768.avif");
  return covers.has(mobile) ? mobile : undefined;
}
