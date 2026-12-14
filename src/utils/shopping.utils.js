import { parseLink } from "./list.utils";

const normalize = (name) => name.trim().toLowerCase();

// The ingredients of the planned meals that are not on the shopping list yet.
// A recipe planned twice adds its ingredients once, and items already bought count as missing.
export const getMissingIngredients = (meals, shoppingItems) => {
    const onList = new Set(
        shoppingItems
            .filter((item) => !item.is_checked)
            .map((item) => normalize(item.name))
    );
    const recipeIds = new Set();
    const missing = [];

    meals.forEach(({ recipe }) => {
        if (recipeIds.has(recipe.id)) return;
        recipeIds.add(recipe.id);

        parseLink(recipe.ingredients).forEach((ingredient) => {
            const name = typeof ingredient === "string" ? ingredient.trim() : "";
            const key = normalize(name);

            if (!name || onList.has(key)) return;

            onList.add(key);
            missing.push({ name, recipe_id: recipe.id });
        });
    });

    return missing;
};

// Items added by hand first, then one group per recipe
export const groupShoppingItems = (items) => {
    const groups = [];
    const byKey = {};

    items.forEach((item) => {
        const key = item.recipe_id ?? "mine";

        if (!byKey[key]) {
            byKey[key] = {
                key,
                title: item.recipe_id ? `From ${item.recipe?.name ?? "a recipe"}` : "My items",
                items: [],
            };
            groups.push(byKey[key]);
        }

        byKey[key].items.push(item);
    });

    return groups.sort((a, b) => (a.key === "mine" ? -1 : b.key === "mine" ? 1 : 0));
};
