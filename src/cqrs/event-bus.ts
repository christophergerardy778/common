import type { Event } from "./event.js";

export interface EventBus {
  publish(event: Event[]): Promise<void>;
}
