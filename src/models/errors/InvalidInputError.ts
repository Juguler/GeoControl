import { AppError } from "@errors/AppError";

export class InvalidInputError extends AppError {
  constructor(message: string) {
    super(message, 400);
    this.name = "BadRequest";
  }
}