import { ApiErrorResponse } from "@/lib/ApiErrorResponse";
import { ApiResponse } from "@/lib/ApiResonse";
import { checkAuth } from "@/lib/checkAuth";
import { connectToDb } from "@/lib/connectToDb";
import Todo, { ITodoModel } from "@/model/todo.model";

/* eslint-disable @typescript-eslint/no-explicit-any */
export async function PUT(
  request: Request,
  { params }: any,
): Promise<Response | undefined> {
  await connectToDb();

  const user = await checkAuth();
  if (user instanceof Response) {
    return user as Response;
  }

  const { id } = params;

  if (!id) {
    return ApiResponse("Todo id is required", null, 400);
  }

  try {
    const { title, completed } = await request.json();

    if (!title) {
      return ApiResponse("title is missing", null, 400);
    }

    const editedTodo = await Todo.findOneAndUpdate(
      { _id: id, userId: user?._id },
      { $set: { title, isCompleted: completed } },
      { new: true },
    );

    let allTodo;
    if (editedTodo) {
      allTodo = await Todo.find({ userId: user?.id });
    }

    return ApiResponse<ITodoModel[]>("Edit succesfull", allTodo, 200);
  } catch (error) {
    console.log("Error in PUT handler for todos", error);
    if (error instanceof Error) {
      return ApiErrorResponse("something went wrong", error, 500);
    }
  }
}

export async function DELETE(
  request: Request,
  { params }: any,
): Promise<Response | undefined> {
  await connectToDb();

  const user = await checkAuth();
  if (user instanceof Response) {
    return user as Response;
  }
  const { id } = params;
  if (!id) {
    return ApiResponse("Todo id is required", null, 400);
  }

  try {
    const deletedTodo = await Todo.deleteOne({ _id: id, userId: user?.id });

    let allTodo;
    if (deletedTodo) {
      allTodo = await Todo.find({ userId: user?._id });
    }

    return ApiResponse<ITodoModel[]>("Todo deleted", allTodo, 200);
  } catch (error) {
    console.log("Error in DELETE handler for todos", error);
    if (error instanceof Error) {
      return ApiErrorResponse("something went wrong", error, 500);
    }
  }
}
