import { Request, Response, NextFunction } from "express";
import { body } from "express-validator";

export const validateUpdateOwnerProfileInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("fullName").trim().notEmpty().withMessage("El nombre es obligatorio").bail().isLength({ max: 120 }).withMessage("El nombre no puede pasar de 120 caracteres").run(req)
    next()
}
