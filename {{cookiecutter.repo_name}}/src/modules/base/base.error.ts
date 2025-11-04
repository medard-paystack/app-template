import { ErrorType } from './base.enum';

type ErrorClass = {
  message: string;
  errorType: string;
  errorCode: string;
};

export type ErrorResponse = {
  message: string;
  error: {
    type: string;
    code: string;
    param?: string;
  };
};

export abstract class BaseError {
  public static message: string;
  public static errorType: string;
  public static errorCode: string;
}

export abstract class BaseValidationError extends BaseError {
  static errorType = ErrorType.VALIDATION_ERROR;
}

export abstract class BaseNotFoundError extends BaseError {
  static errorType = ErrorType.NOT_FOUND_ERROR;
}

export class InternalAPIError extends BaseError {
  static message = 'An error occurred';
  static errorType = ErrorType.API_ERROR;
  static errorCode = 'internal_api_error';
}

/**
 * Generate error response from an error class
 */
export function makeErrorResponse(errorClass: ErrorClass): ErrorResponse {
  return {
    message: errorClass.message,
    error: {
      code: errorClass.errorCode,
      type: errorClass.errorType,
    },
  };
}

/**
 * Generate class validator error context with error message and error code
 * from a given error class
 */
export function makeClassValidatorErrorContext(errorClass: ErrorClass) {
  return {
    message: errorClass.message,
    context: { errorCode: errorClass.errorCode },
  };
}