import TodoInput from "@/components/TodoInput";
import AllTodos from "@/components/AllTodos";

export default function Home() {
  return (
    <main className="w-full h-screen overflow-x-hidden ">
      <section className=" max-w-[800px] p-5 sm:mt-24 mt 16 mx-auto">
        <h1 className="text-[max(2vw,24px)] font-bold bg-gradient-to-r  from-blue-500 via-white to-neutral-800 bg-clip-text">
          Toddy
        </h1>
        {/* Todo Input */}
        <TodoInput />

        {/* Todo List */}

        <ul className="h-[60vh] no-scrollbar overflow-y-scroll">
          <AllTodos />
        </ul>
      </section>
    </main>
  );
}
