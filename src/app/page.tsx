import TodoInput from "@/components/TodoInput";
import AllTodos from "@/components/AllTodos";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="h-screen w-full overflow-x-hidden">
      <Navbar />
      <section className="mt 16 mx-auto max-w-[800px] p-5 sm:mt-24">
        {/* Todo Input */}
        <TodoInput />

        {/* Todo List */}

        <ul className="no-scrollbar h-[60vh] overflow-y-scroll">
          <AllTodos />
        </ul>
      </section>
    </main>
  );
}
