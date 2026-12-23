export class QueryHandlerNotRegisteredError extends Error {
  constructor(public readonly queryName: string) {
    super(`No handler registered for query "${queryName}"`);
    this.name = new.target.name;
  }
}
