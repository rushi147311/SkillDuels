const AUTH_TOKEN_KEY = 'skillDuelsToken';
const AUTH_ROLE_KEY = 'skillDuelsRole';

export const getAuthToken = () => globalThis.sessionStorage.getItem(AUTH_TOKEN_KEY);

export const setAuthToken = (token) => globalThis.sessionStorage.setItem(AUTH_TOKEN_KEY, token);

export const clearAuthToken = () => globalThis.sessionStorage.removeItem(AUTH_TOKEN_KEY);

export const getAuthRole = () => globalThis.sessionStorage.getItem(AUTH_ROLE_KEY);

export const setAuthRole = (role) => globalThis.sessionStorage.setItem(AUTH_ROLE_KEY, role);

export const clearAuthRole = () => globalThis.sessionStorage.removeItem(AUTH_ROLE_KEY);
