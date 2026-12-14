import { api } from "./api"
import { RECIPE_FIELDS } from "./recipe.api"
import { MEAL_TYPES } from "../constants/mealTypes"

const MEAL_FIELDS = `id,planned_date,meal_type,recipe:recipes(${RECIPE_FIELDS})`;

// Sort the meals of a day: breakfast, lunch, dinner, snack
const byMealType = (a, b) => MEAL_TYPES.indexOf(a.meal_type) - MEAL_TYPES.indexOf(b.meal_type);

// Planned meals between two dates ("2026-12-14"), both included
export const getBetween = async (userId, fromDate, toDate) => {
    const result = await api.get("/meal_plans", {
        params: {
            select: MEAL_FIELDS,
            user_id: `eq.${userId}`,
            and: `(planned_date.gte.${fromDate},planned_date.lte.${toDate})`,
            order: "planned_date.asc,created_at.asc",
        },
    });

    // A planned recipe that its owner made private is no longer visible (RLS)
    return result.data
        .filter((meal) => meal.recipe)
        .sort((a, b) => a.planned_date.localeCompare(b.planned_date) || byMealType(a, b));
}

export const getForDay = (userId, date) => getBetween(userId, date, date);

// Number of meals planned from today on
export const getUpcomingCount = async (userId, fromDate) => {
    const result = await api.get("/meal_plans", {
        params: {
            select: "id",
            user_id: `eq.${userId}`,
            planned_date: `gte.${fromDate}`,
        },
    });

    return result.data.length;
}

export const add = async (userId, recipeId, plannedDate, mealType) => {
    await api.post("/meal_plans", {
        user_id: userId,
        recipe_id: recipeId,
        planned_date: plannedDate,
        meal_type: mealType,
    });
}

export const remove = async (mealId) => {
    await api.delete("/meal_plans", {
        params: { id: `eq.${mealId}` },
    });
}
