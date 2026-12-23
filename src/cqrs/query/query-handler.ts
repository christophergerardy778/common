import type { QueryResult } from "./query-result.js";
import type { Query } from "./query.js";

export interface QueryHandler<T extends Query> {
  subscribedTo(): string;
  handle(query: T): Promise<QueryResult>;
}
