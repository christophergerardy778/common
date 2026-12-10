import { pino } from "pino";

export class Logger {
  private static readonly logger = pino();

  private constructor() {}

  public static log(value?: unknown): void {
    Logger.logger.info({ value });
  }

  public static error(error: Error): void {
    Logger.logger.error({ err: error });
  }
}
