import { ErrorResponse } from './base.error';

export type ValidationResponse<T = null> = {
  isValid: boolean;
  error?: ErrorResponse;
  data?: T;
};