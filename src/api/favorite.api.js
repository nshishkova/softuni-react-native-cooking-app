import { api } from "./api"
import { RECIPE_FIELDS } from "./recipe.api"

// Recipes the user saved as favorites, last saved first
export const getAll = async (userId) => {
    const result = await api.get("/favorites", {
        params: {
            select: `created_at,recipe:recipes(${RECIPE_FIELDS})`,
            user_id: `eq.${userId}`,
            order: "created_at.desc",
        },
    });

    // A favorite recipe that its owner made private is no longer visible (RLS)
    return result.data
        .map((favorite) => favorite.recipe)
        .filter(Boolean);
}

// Only the ids, to know which hearts to fill
export const getIds = async (userId) => {
    const result = await api.get("/favorites", {
        params: {
            select: "recipe_id",
            user_id: `eq.${userId}`,
        },
    });

    return result.data.map((favorite) => favorite.recipe_id);
}

export const add = async (userId, recipeId) => {
    await api.post("/favorites", { user_id: userId, recipe_id: recipeId });
}

export const remove = async (userId, recipeId) => {
    await api.delete("/favorites", {
        params: {
            user_id: `eq.${userId}`,
            recipe_id: `eq.${recipeId}`,
        },
    });
}
