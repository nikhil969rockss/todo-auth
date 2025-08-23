import { ApiErrorResponse } from "@/lib/ApiErrorResponse";
import { ApiResponse } from "@/lib/ApiResonse";
import { checkAuth, checkGoogleAuth } from "@/lib/checkAuth";
import { connectToDb } from "@/lib/connectToDb";
import Todo, { ITodoModel } from "@/model/todo.model";

export async function POST(request: Request): Promise<Response | undefined> {
  await connectToDb();
  // Try custom auth first, then Google auth if that fails
  let user = await checkAuth();
  
  if (user instanceof Response) {
    // If custom auth failed, try Google auth
    user = await checkGoogleAuth();
    
    if (user instanceof Response) {
      return user as Response;
    }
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

    return ApiResponse<ITodoModel>("Todo created", newTodo, 201);
  } catch (error) {
    console.log("Error in POST handler for todos", error);
    if (error instanceof Error) {
      return ApiErrorResponse("something went wrong", error, 500);
    }
  }
}

export async function GET(): Promise<Response | undefined> {
  await connectToDb();
  // Try custom auth first, then Google auth if that fails
  let user = await checkAuth();
  
  if (user instanceof Response) {
    // If custom auth failed, try Google auth
    user = await checkGoogleAuth();
    
    if (user instanceof Response) {
      return user as Response;
    }
  }

  try {
    const allTodos = await Todo.find({ userId: user?._id });

    if (!allTodos) {
      return ApiResponse("No Todos to shown", null, 400);
    }

    return ApiResponse<ITodoModel[]>("success", allTodos, 200);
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
