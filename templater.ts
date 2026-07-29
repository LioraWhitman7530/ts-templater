/** Render {{key}} placeholders from a data object. Zero dependencies. */
export function render(template: string, data: Record<string, unknown>): string {
  return template.replace(/{{\s*(\w+)\s*}}/g, (_m, k) => String(data[k] ?? ""));
}
