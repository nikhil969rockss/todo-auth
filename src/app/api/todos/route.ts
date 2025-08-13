import { ApiResponse } from "@/lib/ApiResonse";
import { connectToDb } from "@/lib/connectToDb";
import Todo from "@/model/todo.model";

export async function POST(request: Request) {
  await connectToDb();
  const { title } = await request.json();

  if (!title) {
    return ApiResponse("Title is required", null, 400);
  }
  const newTodo = await Todo.create({
    title,
  });

  return ApiResponse("Todo created", newTodo, 201);
}

export async function GET(request: Request) {
  await connectToDb();

  const allTodos = await Todo.find();

  if (!allTodos) {
    return ApiResponse("No Todos to shown", null, 400);
  }

  return ApiResponse("success", allTodos, 200);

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
