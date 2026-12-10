import type { HttpErrorStatus } from "../response.js";

export abstract class HttpError extends Error {
  protected constructor(
    public readonly status: HttpErrorStatus,
    public readonly code: string,
    public readonly details?: string,
  ) {
    super(code);
    this.name = new.target.name;
  }
}
