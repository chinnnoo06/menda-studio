
import morgan from 'morgan'
import colors from 'colors'
import express, { type Express } from 'express'
import path from 'path'
import fs from 'fs'
import cors from 'cors'
import cookieParser from 'cookie-parser'

import db from './config/db';
import { corsOptions } from './config/cors'
import { errorHandler } from './middleware/error'

import { generalLimiter } from './config/limiter'

import authRouter from './routes/Auth.routes'
import adminRouter from './routes/user/Admin.routes'
import companyRouter from './routes/company/Company.routes'
import ownerRouter from './routes/user/Owner.routes'
import legalRouter from './routes/Legal.routes'

import { IS_DEV, IS_PROD, UPLOADS_PATH } from './config/env'

export const connectDB = async () => {
    try {
        await db.authenticate()
        await db.sync({ alter: !IS_PROD })
        console.log(colors.magenta.bold("Conexión exitosa a la BD"))

    } catch (error) {
        console.log(colors.red.bold("Hubo un error al conectar a la BD"))
        console.error(error)
    }
}

const server: Express = express();

// Detrás de Nginx: toma la IP real de X-Forwarded-For (solo si la petición viene de 127.0.0.1).
// Sin esto, los rate limiters verían a todos los usuarios como la IP de Nginx.
server.set('trust proxy', 'loopback')

server.use(cookieParser());

connectDB()

server.use(express.json())
server.use(cors(corsOptions))

if (IS_DEV) {
    server.use(morgan('dev'))
}

const uploadsDir = path.resolve(UPLOADS_PATH);

if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

server.use('/files', express.static(uploadsDir));

server.use('/api', generalLimiter)

server.use('/api/auth', authRouter)
server.use('/api/admin', adminRouter)
server.use('/api/company', companyRouter)
server.use('/api/owner', ownerRouter)
server.use('/api/legal', legalRouter)

server.use(errorHandler);

export default server