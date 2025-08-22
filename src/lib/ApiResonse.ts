export function ApiResponse<T>(
  message: string,
  data: T | null = null,
  status: number = 200,
) {
  return Response.json(
    {
      message: message,
      data: data,
    },
    {
      status: status,
    },
  );
}
