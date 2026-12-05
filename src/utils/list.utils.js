export const parseLink = (value) => {
  if (!value) return [];

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);

      if (Array.isArray(parsed)) {
        return parsed.flat(Infinity);
      }
    } catch {}
    return value.split("\n").filter(Boolean);
  }
  return Array.isArray(value) ? value.flat(Infinity) : [];
};
