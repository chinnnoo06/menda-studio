import { Request, Response, NextFunction } from "express";
import { body } from "express-validator";

export const validateRequestEmailChangeInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("email").trim().notEmpty().withMessage("El correo nuevo es obligatorio").bail().isLength({ max: 160 }).withMessage("Máximo 160 caracteres").bail().isEmail().withMessage("El correo electrónico no es válido").toLowerCase().run(req)
    await body("currentPassword").notEmpty().withMessage("La contraseña actual es obligatoria").run(req)
    next()
}

export const validateChangePasswordInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("currentPassword").notEmpty().withMessage("La contraseña actual es obligatoria").run(req)
    await body("password").notEmpty().withMessage("La contraseña nueva es obligatoria").bail().isLength({ min: 8, max: 72 }).withMessage("La contraseña debe tener entre 8 y 72 caracteres").run(req)
    next()
}
