import dotenv from 'dotenv';

dotenv.config();

export const port = process.env.PORT || 8000;

// Prefer MONGODB_URI; fall back to legacy DB_URL for backward compatibility.
export const dbURL = process.env.MONGODB_URI || process.env.DB_URL;

// Prefer JWT_SECRET; fall back to legacy JWT_SECRET_KEY.
export const JWT_Secret = process.env.JWT_SECRET || process.env.JWT_SECRET_KEY;

export const nodeEnv = process.env.NODE_ENV || 'development';
export const isProduction = nodeEnv === 'production';

// Allowed frontend origin(s) for CORS (comma-separated in a single env var).
const rawOrigins = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
export const clientOrigins = rawOrigins
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

// Keep backward-compatible export for any single-origin consumers.
export const clientOrigin = clientOrigins[0] || 'http://localhost:5173';