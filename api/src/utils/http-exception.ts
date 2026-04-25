export class HttpException extends Error {
  public status: number;
  public code?: string;
  public errors?: any;

  constructor(
    status: number,
    message: string,
    options?: {
      code?: string;
      errors?: any;
    },
  ) {
    super(message);

    this.status = status;
    this.code = options?.code;
    this.errors = options?.errors;
  }
}
