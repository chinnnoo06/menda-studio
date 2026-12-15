import { Request, Response, NextFunction } from "express";
import { body, query, validationResult } from "express-validator";
import { TMulterFiles } from "../types/multer/multer.types";
import { deleteAllUploadedFiles } from "../utils/deleteFiles";

export const handleInputErrors = (req: Request, res: Response, next: NextFunction) => {

    let errors = validationResult(req)

    if (!errors.isEmpty()) {

        const files = req.files as TMulterFiles | undefined;

        if (files) {
            deleteAllUploadedFiles(files)
        }

        return res.status(400).json({ errors: errors.array() })
    }

    next()
}

const IMAGE_MAX_SIZE = 10 * 1024 * 1024;

const checkImagesFormat = (required: boolean) => (req: Request, res: Response, next: NextFunction) => {
    const files = req.files as TMulterFiles | undefined;

   const imagesFiles: Express.Multer.File[] = Object.values(files ?? {})
        .flatMap(field => field ?? []);

    if (imagesFiles.length === 0) {
        if (!required) return next();

        deleteAllUploadedFiles(files);

        return res.status(400).json({
            errors: [
                { msg: "Se requiere al menos una imagen" }
            ]
        });
    }

    const allowedFormats = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp"
    ];

    const invalidFile = imagesFiles.find(file =>
        !allowedFormats.includes(file.mimetype)
    );

    if (invalidFile) {
        deleteAllUploadedFiles(files);

        return res.status(400).json({
            errors: [
                { msg: "Uno o más archivos tienen un formato inválido; debe ser jpeg, jpg, png o webp." }
            ]
        });
    }

    const oversized = imagesFiles.find(file => file.size > IMAGE_MAX_SIZE);

    if (oversized) {
        deleteAllUploadedFiles(files);

        return res.status(400).json({
            errors: [
                { msg: "Una o más imágenes superan el límite de 10 MB." }
            ]
        });
    }

    next();
};

export const validateImagesFormat = checkImagesFormat(true);

export const validateOptionalImagesFormat = checkImagesFormat(false);

// In multipart/form-data every field arrives as a string, so the structured
// ones have to be parsed before they can be validated
export const parseJsonFields = (fields: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            fields.forEach(field => {
                const value = req.body[field]

                if (typeof value === "string") {
                    req.body[field] = JSON.parse(value)
                }
            })

            next()
        } catch (error) {
            deleteAllUploadedFiles(req.files as TMulterFiles | undefined);

            return res.status(400).json({
                errors: [
                    { msg: `Estos campos deben ser JSON válido: ${fields.join(", ")}` }
                ]
            });
        }
    }
}
