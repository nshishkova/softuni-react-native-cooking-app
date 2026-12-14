import { api, storage } from "./api"

// Every recipe comes with its ratings, so the app can show the average stars
export const RECIPE_FIELDS = "*,ratings(stars,user_id)";

// Recipes shared with the community (all users), newest first
export const getShared = async (limit) => {
    const result = await api.get("/recipes", {
        params: {
            select: RECIPE_FIELDS,
            is_shared: "eq.true",
            order: "created_at.desc",
            ...(limit ? { limit } : {}),
        },
    });

    return result.data;
}

// Recipes created by one user (shared and private), newest first
export const getByUser = async (userId) => {
    const result = await api.get("/recipes", {
        params: {
            select: RECIPE_FIELDS,
            user_id: `eq.${userId}`,
            order: "created_at.desc",
        },
    });

    return result.data;
}

export const create = async (recipe) => {
    const result = await api.post("/recipes", recipe)

    return result.data;
}

export const update = async (recipeId, recipe) => {
    // id, created_at and the owner never change when editing,
    // and ratings are saved in their own table
    const { id, created_at, user_id, ratings, ...changes } = recipe;

    const result = await api.patch("/recipes", changes, {
        params: { id: `eq.${recipeId}` },
    });

    return result.data;
}

export const getById = async (recipeId) => {
    const result = await api.get("/recipes", {
        params: { select: RECIPE_FIELDS, id: `eq.${recipeId}` },
    });

    return result.data[0] ?? null;
}

export const remove = async (recipeId) => {
    const result = await api.delete("/recipes", {
        params: { id: `eq.${recipeId}` },
    });

    return result.data;
}

export const saveImage = async (file, fileName) => {
    const bytes = await file.arrayBuffer();

    await storage.post(`/recipes/${fileName}`, bytes, {
        headers: {
            'Content-Type': 'image/jpeg',
        }
    });

    const publicUrl = `${storage.defaults.baseURL}/public/recipes/${fileName}`;

    return publicUrl;
}