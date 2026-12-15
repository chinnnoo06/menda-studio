import { Request, Response, NextFunction } from "express";
import path from "path";
import sharp from "sharp";
import fs from "fs";
import { TMulterFiles } from "../types/multer/multer.types";
import { deleteAllUploadedFiles } from "../utils/deleteFiles";
import { HttpError } from "../utils/error";

type TConverterOptions = {
    maxWidth: number
}

export const createWebPConverter = ({ maxWidth }: TConverterOptions) =>
    async (req: Request, res: Response, next: NextFunction) => {
        const filesObj = req.files as TMulterFiles | undefined;

        try {
            if (!filesObj) return next();

            const filesToProcess: Express.Multer.File[] = Object.values(filesObj)
                .flatMap(field => field ?? [])
                .filter(file => file.mimetype.startsWith("image/"));

            if (filesToProcess.length === 0) return next();

            for (const file of filesToProcess) {
                // El mimetype lo declara el cliente y se puede falsificar: se revisa que el contenido
                // sí sea una imagen. Si no lo es, 400 sin reintentar (los reintentos son para los
                // bloqueos de archivos de Windows, no para un archivo que nunca va a poder leerse)
                try {
                    await sharp(fs.readFileSync(file.path)).metadata();
                } catch {
                    throw new HttpError(400, "El archivo no es una imagen válida. Sube un JPG, PNG o WebP.");
                }

                const ext = path.extname(file.path).toLowerCase();

                // Si ya es WebP se escribe a un temporal y se sustituye, porque
                // sharp no puede leer y escribir el mismo archivo.
                const outputPath = ext === ".webp"
                    ? file.path.replace(/\.webp$/, ".tmp.webp")
                    : file.path.replace(path.extname(file.path), ".webp");

                let converted = false;
                let attempts = 0;
                const maxAttempts = 3;

                while (!converted && attempts < maxAttempts) {
                    try {
                        attempts++;

                        // Se lee a memoria para que sharp no mantenga el archivo
                        // abierto: en Windows eso bloquea el unlink y el rename.
                        const pipeline = sharp(fs.readFileSync(file.path)).rotate()
                            .resize({ width: maxWidth, withoutEnlargement: true });
                        await pipeline.webp({ quality: 80 }).toFile(outputPath);

                        try {
                            if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
                        } catch (unlinkErr) {
                            console.warn(`⚠ No se pudo eliminar el archivo original:`, unlinkErr);
                        }

                        const finalPath = outputPath.replace(/\.tmp\.webp$/, ".webp");
                        if (finalPath !== outputPath) fs.renameSync(outputPath, finalPath);

                        file.path = finalPath;
                        file.filename = path.basename(finalPath);

                        console.log(`Convertido a WebP: ${file.filename} (Intento ${attempts})`);
                        converted = true;

                    } catch (err) {
                        console.warn(
                            `Error al convertir ${file.filename} a WebP (Intento ${attempts}):`,
                            err
                        );

                        if (attempts >= maxAttempts) {
                            throw new HttpError(500, "No se pudo procesar la imagen. Intenta de nuevo.");
                        }
                    }
                }
            }

            next();
        } catch (err) {
            deleteAllUploadedFiles(filesObj);

            if (err instanceof HttpError) return next(err);

            console.error("Error inesperado durante la conversión a WebP:", err);
            next(new HttpError(500, "Error inesperado al procesar las imágenes. Intenta de nuevo."));
        }
    };

export const converToWebP = createWebPConverter({ maxWidth: 1600 });
