import { api, storage } from "./api"

export const getAll = async () => {
    const result = await api.get("/recipes");

    return result.data;
}

// Recipes shared with the community (all users), newest first
export const getShared = async (limit) => {
    const result = await api.get("/recipes", {
        params: {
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
            user_id: `eq.${userId}`,
            order: "created_at.desc",
        },
    });

    return result.data;
}

export const getOne = async (recipeId) => {
    const result = await api.get("/recipes", {
        params: { id: `eq.${recipeId}` },
    });

    return result.data[0] ?? null;
}

export const create = async (recipe) => {
    const result = await api.post("/recipes", recipe)

    return result.data;
}

export const update = async (recipeId, recipe) => {
    const result = await api.put("/recipes", recipe, {
        params: { id: `eq.${recipeId}` },
    });

    return result.data;
}

export const getById = async (recipeId) => {
    const result = await api.get("/recipes", {
        params: { id: `eq.${recipeId}` },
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

    const result = await storage.post(`/recipes/${fileName}`, bytes, {
        headers: {
            'Content-Type': 'image/jpeg',
        }
    });

    console.log(result);

    const publicUrl = `${storage.defaults.baseURL}/public/recipes/${fileName}`;

    return publicUrl;
}