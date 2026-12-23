export class CommandHandlerNotRegisteredError extends Error {
  constructor(public readonly commandName: string) {
    super(`No handler registered for command "${commandName}"`);
    this.name = new.target.name;
  }
}
