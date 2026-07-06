type ClassValue = string | number | null | undefined | false | ClassValue[];

/**
 * Minimal className joiner (clsx-style). Flattens arrays and drops falsy
 * values so conditional NativeWind classes stay readable.
 */
export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];

  const push = (value: ClassValue) => {
    if (!value && value !== 0) return;
    if (Array.isArray(value)) {
      value.forEach(push);
      return;
    }
    out.push(String(value));
  };

  inputs.forEach(push);
  return out.join(' ');
}
