import dotenv from "dotenv";
dotenv.config();

export const DATABASE_URL = process.env.DATABASE_URL!
export const UPLOADS_PATH = process.env.UPLOADS_PATH || 'src/uploads'
export const SECRET_KEY = process.env.SECRET_KEY!
export const ADMIN_SECRET_KEY = process.env.ADMIN_SECRET_KEY!
export const FRONTEND_URL = process.env.FRONTEND_URL!
export const PORT = process.env.PORT!
export const IS_DEV = process.env.NODE_ENV === "development"
export const IS_PROD = process.env.NODE_ENV === "production"
export const SMTP_HOST = process.env.SMTP_HOST!
export const SMTP_PORT = process.env.SMTP_PORT!
export const SMTP_USER = process.env.SMTP_USER!
export const SMTP_PASS = process.env.SMTP_PASS!
export const ADMIN_SEED_PASSWORD = process.env.ADMIN_SEED_PASSWORD

// --- Analítica ---
export const GOOGLE_CLIENT_EMAIL = process.env.GOOGLE_CLIENT_EMAIL || ''
export const GOOGLE_PRIVATE_KEY = (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n')
export const ANALYTICS_TIMEZONE = process.env.ANALYTICS_TIMEZONE || 'America/Mexico_City'
