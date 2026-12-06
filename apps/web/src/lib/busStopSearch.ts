/**
 * Stop-number parsing for the report tool's search box. No imports: the
 * browser bundle loads it.
 */

// "№156", "№ 156", "Спирка № 156", "Stop no. 156", "Nr. 156", "#156".
// The marker must be followed by a digit, so a name such as "Novo selo" is
// never mistaken for a number.
const NUMBER_PREFIX = /^\s*(?:(?:спирка|stop)\s*)?(?:№|no\.?|nr\.?|n°|#)\s*(?=\d)/iu;

/** The stop number a query asks for, or "" when it is not a number. */
export function stopNumberQuery(query: string): string {
  const stripped = query.replace(NUMBER_PREFIX, "").trim();
  return /^\d{1,4}$/.test(stripped) ? stripped : "";
}
