import type { Query } from "./query.js";
import type { QueryResult } from "./query-result.js";

export interface QueryBus {
  ask<R extends QueryResult>(query: Query): Promise<R>;
}
