// Only the file names are needed at build time. A new phone-size derivative
// automatically becomes a <picture> source without a separate list of IDs.
const covers = new Set(
  Object.keys(import.meta.glob("../../public/images/plovdiv/*-{360,480,768}.avif"))
    .map(path => path.slice("../../public".length))
);

export function mobileCoverUrl(large: string, width: 360 | 480 | 768 = 768): string | undefined {
  const mobile = large.replace(/-\d+\.webp$/, `-${width}.avif`);
  return covers.has(mobile) ? mobile : undefined;
}
