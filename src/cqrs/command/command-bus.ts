import type { Command } from "./command.js";

export interface CommandBus {
  dispatch(command: Command): Promise<void>;
}
