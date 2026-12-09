import { v7 } from "uuid";

export class UniqueId {
  private constructor() {}

  public static generate(): string {
    return v7();
  }
}
