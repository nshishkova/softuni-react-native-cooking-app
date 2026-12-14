import { api } from "./api"

// All items, with the name of the recipe they came from (null for items added by hand)
export const getAll = async (userId) => {
    const result = await api.get("/shopping_items", {
        params: {
            select: "id,name,is_checked,recipe_id,created_at,recipe:recipes(name)",
            user_id: `eq.${userId}`,
            order: "created_at.asc",
        },
    });

    return result.data;
}

export const add = async (userId, name) => {
    const result = await api.post("/shopping_items", { user_id: userId, name }, {
        headers: { Prefer: "return=representation" },
    });

    return result.data[0];
}

// Many items at once, for example all ingredients of the week: [{ name, recipe_id }]
export const addMany = async (userId, items) => {
    if (!items.length) return;

    await api.post(
        "/shopping_items",
        items.map((item) => ({ ...item, user_id: userId }))
    );
}

export const setChecked = async (itemId, isChecked) => {
    await api.patch("/shopping_items", { is_checked: isChecked }, {
        params: { id: `eq.${itemId}` },
    });
}

export const remove = async (itemId) => {
    await api.delete("/shopping_items", {
        params: { id: `eq.${itemId}` },
    });
}

// Delete everything the user already bought
export const removeChecked = async (userId) => {
    await api.delete("/shopping_items", {
        params: {
            user_id: `eq.${userId}`,
            is_checked: "eq.true",
        },
    });
}
