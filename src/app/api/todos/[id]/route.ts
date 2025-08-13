import { ApiErrorResponse } from "@/lib/ApiErrorResponse";
import { ApiResponse } from "@/lib/ApiResonse";
import Todo from "@/model/todo.model";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  const { id } = await params;
  if (!id) {
    return ApiResponse("Todo id is required", null, 400);
  }

  try {
    const { title, completed } = await request.json();

    if (!title) {
      return ApiResponse("title is missing", null, 400);
    }

    const editedTodo = await Todo.findByIdAndUpdate(
      { _id: id },
      { $set: { title, isCompleted: completed } },
      { new: true },
    );

    let allTodo;
    if (editedTodo) {
      allTodo = await Todo.find();
    }

    return ApiResponse("Edit succesfull", allTodo, 200);
  } catch (error) {
    console.log("Error in PUT handler for todos", error);
    if (error instanceof Error) {
      return ApiErrorResponse("something went wrong", error, 500);
    }
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  const { id } = await params;
  if (!id) {
    return ApiResponse("Todo id is required", null, 400);
  }

  try {
    const deletedTodo = await Todo.findByIdAndDelete(id);

    let allTodo;
    if (deletedTodo) {
      allTodo = await Todo.find();
    }

    return ApiResponse("Todo deleted", allTodo, 200);
  } catch (error) {
    console.log("Error in DELETE handler for todos", error);
    if (error instanceof Error) {
      return ApiErrorResponse("something went wrong", error, 500);
    }
  }
}
