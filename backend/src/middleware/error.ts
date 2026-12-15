import { Request, Response, NextFunction } from "express";
import multer from "multer";
import { HttpError } from "../utils/error";
import { deleteAllUploadedFiles } from "../utils/deleteFiles";
import { TMulterFiles } from "../types/multer/multer.types";

const MULTER_ERROR_MESSAGES: Record<string, string> = {
  LIMIT_FILE_SIZE: "El archivo supera el tamaño máximo permitido",
  LIMIT_FILE_COUNT: "Se subieron demasiados archivos",
  LIMIT_UNEXPECTED_FILE: "Campo de archivo inesperado",
  LIMIT_PART_COUNT: "La petición tiene demasiadas partes",
  LIMIT_FIELD_KEY: "El nombre de un campo es demasiado largo",
  LIMIT_FIELD_VALUE: "El valor de un campo es demasiado largo",
  LIMIT_FIELD_COUNT: "Se enviaron demasiados campos",
  MISSING_FIELD_NAME: "Falta el nombre de un campo",
};

export const errorHandler = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  deleteAllUploadedFiles(req.files as TMulterFiles)

  if (error instanceof multer.MulterError) {
    return res.status(400).json({
      status: "error",
      message: MULTER_ERROR_MESSAGES[error.code] ?? "Error al subir el archivo"
    });
  }

  if (error instanceof HttpError) {
    return res.status(error.statusCode).json({
      status: "error",
      message: error.message,
      ...(error.code ? { code: error.code } : {})
    });
  }

  console.error(`${req.method} ${req.originalUrl} → 500`, error);

  return res.status(500).json({
    status: "error",
    message: "Error interno del servidor"
  });
};
