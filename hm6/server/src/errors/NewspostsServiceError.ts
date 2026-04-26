
export class NewspostsServiceError extends Error {
  public constructor(message: string) {
    super(message);
    this.name = 'NewspostsServiceError';
  }
}