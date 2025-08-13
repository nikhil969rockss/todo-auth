export function ApiErrorResponse(
  message: string,
  error: Error,
  statusCode: number = 500,
) {
  return Response.json(
    {
      error: message,
      errorMessage: error.message,
    },
    {
      status: statusCode,
    },
  );
}
