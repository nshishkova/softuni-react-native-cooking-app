import { useCallback, useEffect, useState } from "react";
import { Alert } from "react-native";
import FavoritesContext from "./FavoritesContext";
import useAuth from "../auth-context/useAuth";
import { favoriteApi } from "../../api";
import { getErrorMessage } from "../../utils/error.utils";

export default function FavoritesProvider({ children }) {
    const { user } = useAuth();
    const userId = user?.id;

    // Ids of the user's favorite recipes, shared by all screens
    const [favoriteIds, setFavoriteIds] = useState([]);

    const refreshFavorites = useCallback(async () => {
        if (!userId) {
            setFavoriteIds([]);
            return;
        }

        try {
            const ids = await favoriteApi.getIds(userId);
            setFavoriteIds(ids);
        } catch (error) {
            console.error("Failed to load favorites:", getErrorMessage(error));
        }
    }, [userId]);

    // Load the favorites after login, clear them after logout
    useEffect(() => {
        refreshFavorites();
    }, [refreshFavorites]);

    const isFavorite = (recipeId) => favoriteIds.includes(recipeId);

    const toggleFavorite = async (recipeId) => {
        const wasFavorite = isFavorite(recipeId);

        // Change the heart straight away, undo it if the request fails
        setFavoriteIds((ids) =>
            wasFavorite ? ids.filter((id) => id !== recipeId) : [...ids, recipeId]
        );

        try {
            if (wasFavorite) {
                await favoriteApi.remove(userId, recipeId);
            } else {
                await favoriteApi.add(userId, recipeId);
            }
        } catch (error) {
            setFavoriteIds((ids) =>
                wasFavorite ? [...ids, recipeId] : ids.filter((id) => id !== recipeId)
            );
            Alert.alert("Could not update favorites", getErrorMessage(error));
        }
    };

    const value = {
        favoriteIds,
        favoritesCount: favoriteIds.length,
        isFavorite,
        toggleFavorite,
        refreshFavorites,
    };

    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    );
}
