import { RESPONSE } from "../response.js";
import { HttpError } from "./http-error.js";

export class BadRequestError extends HttpError {
  constructor(details?: string) {
    super(RESPONSE.BAD_REQUEST, "BAD_REQUEST", details);
  }

  public static of(details?: string): BadRequestError {
    return new BadRequestError(details);
  }
}
