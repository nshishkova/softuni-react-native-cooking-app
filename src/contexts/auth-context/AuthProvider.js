import { Alert } from "react-native";
import { getErrorMessage } from "../../utils/error.utils";

import { authApi } from "../../api";
import AuthContext from "./AuthContext";
import useSecureState from "../../hooks/useSecureState";
import { useEffect } from "react";
import { onSessionChange, setSession } from "../../utils/session";

export default function AuthProvider({
    children,
}) {
    const [auth, setAuth, isAuthLoaded] = useSecureState("auth",  null);

    setSession(auth);

    useEffect(() => {
        return onSessionChange((session, reason) => {
            setAuth(session);

            if (reason === "expired") {
                Alert.alert("Session expired", "Your login has expired. Please log in again.");
            }
        });
    }, [setAuth]);

    const register = async (email, password, fullName) => {
        try {
            const result = await authApi.register(email, password, fullName);

            setAuth(result);
        } catch (error) {
            console.error("Registration failed:", getErrorMessage(error));
            Alert.alert("Registration failed:", getErrorMessage(error));
        }
    };

    const login = async (email, password) => {
        try {
            const result = await authApi.login(email, password);
            setAuth(result);
        } catch (error) {
            console.error("Login failed:", getErrorMessage(error));
            Alert.alert("Login failed:", getErrorMessage(error));
        }
    };

    const logout = async () => {
        try {
            await authApi.logout();
        } catch (error) {
            console.error("Logout failed:", getErrorMessage(error));
        }

        // Clear the local session even if the server request failed
        setAuth(null);
    };

    const authUser = auth?.user ?? (auth?.email ? auth : null);

    const user = authUser
        ? {
            id: authUser.id,
            email: authUser.email,
            name: authUser.user_metadata?.name
        }
        : null;

    const value = {
        auth,
        user,
        register,
        login,
        logout,
        isAuthenticated: !!auth?.access_token,
        isAuthLoaded,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}