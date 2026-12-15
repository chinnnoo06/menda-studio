
import multer from "multer"
import fs from "fs"
import path from "path"

import { UPLOADS_PATH } from "../config/env"

const MB = 1024 * 1024

type TFolder = string | ((file: Express.Multer.File) => string)

const createUploader = (folder: TFolder, maxFileSize?: number) => multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            const dir = path.resolve(UPLOADS_PATH, typeof folder === "function" ? folder(file) : folder);

            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }

            cb(null, dir);
        },

        filename: (req, file, cb) => {
            const timestamp = Date.now();
            const random = Math.round(Math.random() * 1e9);
            const ext = path.extname(file.originalname);

            cb(null, `${timestamp}-${random}${ext}`);
        }
    }),
    limits: maxFileSize ? { fileSize: maxFileSize } : undefined
});

const IMAGE_MAX_SIZE = 10 * MB

export const COMPANY_LOGO_FOLDER = "companies"
export const OWNER_AVATAR_FOLDER = "owners"

export const companyLogoUploads = createUploader(COMPANY_LOGO_FOLDER, IMAGE_MAX_SIZE)

export const ownerAvatarUploads = createUploader(OWNER_AVATAR_FOLDER, IMAGE_MAX_SIZE)
