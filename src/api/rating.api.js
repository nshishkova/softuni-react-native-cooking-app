import { api } from "./api"

// Give a recipe 1-5 stars. Rating the same recipe again changes the old rating.
export const rate = async (userId, recipeId, stars) => {
    await api.post("/ratings", { user_id: userId, recipe_id: recipeId, stars }, {
        params: { on_conflict: "user_id,recipe_id" },
        headers: { Prefer: "resolution=merge-duplicates" },
    });
}

export const remove = async (userId, recipeId) => {
    await api.delete("/ratings", {
        params: {
            user_id: `eq.${userId}`,
            recipe_id: `eq.${recipeId}`,
        },
    });
}
