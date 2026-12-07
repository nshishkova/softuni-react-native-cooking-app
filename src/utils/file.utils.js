export const isLocalFile = (uri) => {
  return uri && uri.startsWith("file://");
};

// Turns a recipe name into a safe file name for Supabase Storage:
// "Grandma's Chocolate Cake" -> "grandmas-chocolate-cake".
// Spaces and special characters in URLs can stop images from loading on Android.
export const toSafeFileName = (name) => {
  const safeName = String(name ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove accents (é -> e)
    .replace(/['’]/g, "") // "grandma's" -> "grandmas"
    .replace(/[^a-z0-9]+/g, "-") // anything else -> "-"
    .replace(/^-+|-+$/g, ""); // no "-" at the start or end

  return safeName || "recipe";
};

// Older photos were saved with spaces in their names. iOS loads such URLs,
// but Android may not, so the spaces are encoded before showing the image.
export const getImageUri = (url) => {
  return url ? url.replace(/ /g, "%20") : url;
};
