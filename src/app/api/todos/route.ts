import { ApiErrorResponse } from "@/lib/ApiErrorResponse";
import { ApiResponse } from "@/lib/ApiResonse";
import { checkAuth } from "@/lib/checkAuth";
import { connectToDb } from "@/lib/connectToDb";
import Todo from "@/model/todo.model";

export async function POST(request: Request) {
  await connectToDb();
  const user = await checkAuth();
  if (user instanceof Response || user instanceof Error) {
    return user;
  }
  try {
    const { title } = await request.json();

    if (!title) {
      return ApiResponse("Title is required", null, 400);
    }
    const newTodo = await Todo.create({
      title,
      userId: user?._id,
    });

    return ApiResponse("Todo created", newTodo, 201);
  } catch (error) {
    console.log("Error in POST handler for todos", error);
    if (error instanceof Error) {
      return ApiErrorResponse("something went wrong", error, 500);
    }
  }
}

export async function GET(request: Request) {
  await connectToDb();
  const user = await checkAuth();
  if (user instanceof Response || user instanceof Error) {
    return user;
  }

  try {
    const allTodos = await Todo.find({ userId: user?._id });

    if (!allTodos) {
      return ApiResponse("No Todos to shown", null, 400);
    }

    return ApiResponse("success", allTodos, 200);
  } catch (error) {
    console.log("Error in GET handler for todos", error);
    if (error instanceof Error) {
      return ApiErrorResponse("something went wrong", error, 500);
    }
  }

  // if you want to use (.id) only not (_id) in front end
  /* 
  Then you have to map over the response
  return Response.json({
  todos: allTodos.map(({id, completed, titile})=>({
  id,
  completed, 
  title
  }))
  })
  
  */
}
