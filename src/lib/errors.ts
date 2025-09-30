export function getErrorMessage(error: unknown, defaultV: string = ''): string {
  if (error instanceof Error) {
    return error.message;
  } else if (typeof error === 'string') {
    return error;
  } else if (typeof error === 'object' && error !== null) {
    if ('message' in error) {
      return String((error as { message: unknown }).message);
    } else if ('error' in error) {
      return String((error as { error: unknown }).error);
    }
  }

  return defaultV || 'An unknown error occurred';
}
