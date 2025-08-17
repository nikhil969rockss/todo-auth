import { Todo } from "@/types/types";

export function ApiResponse(
  message: string,
  data: Todo[] | [] | {} | null = null,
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
