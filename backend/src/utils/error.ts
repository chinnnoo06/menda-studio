import { ErrorCode } from "../types/enums/error.enums";

export class HttpError extends Error {
  statusCode: number;
  code?: ErrorCode;

  constructor(statusCode: number, message: string, code?: ErrorCode) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}
