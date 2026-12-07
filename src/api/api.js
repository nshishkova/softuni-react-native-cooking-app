import axios from 'axios';
import { expireSession, getSession, saveSession } from '../utils/session';

const base = axios.create({
    baseURL: process.env.EXPO_PUBLIC_SUPABASE_URL,
    headers: {
        'apikey': process.env.EXPO_PUBLIC_SUPABASE_KEY,
        'Content-Type': 'application/json'
    }
});

export const api = axios.create({
    ...base.defaults,
    baseURL: `${base.defaults.baseURL}/rest/v1`
});

export const auth = axios.create({
    ...base.defaults,
    baseURL: `${base.defaults.baseURL}/auth/v1`
});

export const storage = axios.create({
    ...base.defaults,
    baseURL: `${base.defaults.baseURL}/storage/v1/object`
});

async function addAccessToken(config) {
    const accessToken = await getAccessToken();

    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
}

function retryWithNewToken(instance) {
    return async (error) => {
        const originalRequest = error.config;
        const hadToken = !!originalRequest?.headers?.Authorization;

        if (error.response?.status !== 401 || !hadToken || originalRequest._retried) {
            throw error;
        }

        const session = await refreshSession();

        if (!session) {
            throw error;
        }

        originalRequest._retried = true;
        originalRequest.headers.Authorization = `Bearer ${session.access_token}`;

        return instance(originalRequest);
    };
}

for (const instance of [api, storage]) {
    instance.interceptors.request.use(addAccessToken);
    instance.interceptors.response.use(undefined, retryWithNewToken(instance));
}

// The Supabase login token is valid for about one hour. With the refresh token from the login,
// we get a new one shortly before it runs out, so the user stays logged in.
const refreshMargin = 60; // seconds before the token expires

export async function getAccessToken() {
    const session = getSession();

    if (!session?.access_token) {
        return null;
    }

    const now = Date.now() / 1000;
    const isAboutToExpire = session.expires_at && now > session.expires_at - refreshMargin;

    if (!isAboutToExpire) {
        return session.access_token;
    }

    const newSession = await refreshSession();

    return newSession?.access_token ?? null;
}

let refreshPromise = null;

export function refreshSession() {
    if (!refreshPromise) {
        refreshPromise = requestNewSession().finally(() => {
            refreshPromise = null;
        });
    }

    return refreshPromise;
}

async function requestNewSession() {
    const session = getSession();

    if (!session?.refresh_token) {
        expireSession();
        return null;
    }

    try {
        const result = await auth.post('/token?grant_type=refresh_token', {
            refresh_token: session.refresh_token,
        });

        const newSession = result.data;
        saveSession(newSession);

        return newSession;
    } catch (error) {
        if (error.response && error.response.status < 500) {
            expireSession();
        }

        // No internet: keep the login, the request will show its usual error
        return null;
    }
}
