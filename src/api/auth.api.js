import { auth } from "./api"

export const register = async (email, password, name) => {
    const result = await auth.post('/signup', {
        email,
        password,
        // Supabase stores extra user fields in user_metadata via "data"
        data: { name },
    });

    return result.data;
}

export const login = async (email, password) => {
    const result = await auth.post('/token?grant_type=password', {
        email,
        password,
    });

    return result.data;
}