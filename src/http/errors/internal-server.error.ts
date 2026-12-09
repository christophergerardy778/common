import { RESPONSE } from "../response.js";
import { HttpError } from "./http-error.js";

export class InternalServerError extends HttpError {
  constructor(details?: string) {
    super(RESPONSE.INTERNAL_SERVER_ERROR, "INTERNAL_SERVER_ERROR", details);
  }

  public static of(details?: string): InternalServerError {
    return new InternalServerError(details);
  }
}
