/** Joins the truthy class names, like Vue's `:class` with an array or object. */
export function cx(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
