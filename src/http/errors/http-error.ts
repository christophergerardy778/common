import type { ResponseCode } from "../response.js";

export abstract class HttpError extends Error {
  protected constructor(
    public readonly status: ResponseCode,
    public readonly code: string,
    public readonly details?: string,
  ) {
    super(code);
    this.name = new.target.name;
  }
}
