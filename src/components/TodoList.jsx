import { useState } from "react";
import { useTrackerStore } from "../store/trackerStore";

export default function TodoList({ title = "Today todos" }) {
  const [text, setText] = useState("");
  const day = useTrackerStore((state) => state.currentDay);
  const addTodo = useTrackerStore((state) => state.addTodo);
  const toggleTodo = useTrackerStore((state) => state.toggleTodo);
  const deleteTodo = useTrackerStore((state) => state.deleteTodo);

  const submit = (event) => {
    event.preventDefault();
    addTodo(text);
    setText("");
  };

  return (
    <section className="card stack">
      <div className="section-head">
        <div>
          <p className="eyebrow">Daily action</p>
          <h2>{title}</h2>
        </div>
      </div>

      <form className="inline-form" onSubmit={submit}>
        <input
          value={text}
          placeholder="Add a task with a visible finish line"
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <div className="todo-list">
        {day.todos.map((todo) => (
          <div key={todo.id} className={todo.done ? "todo done" : "todo"}>
            <button
              type="button"
              className="check-button"
              onClick={() => toggleTodo(todo.id)}
              aria-label={todo.done ? "Mark todo incomplete" : "Mark todo done"}
            >
              {todo.done ? "Done" : "Open"}
            </button>
            <span>{todo.text}</span>
            <button
              type="button"
              className="icon-button"
              onClick={() => deleteTodo(todo.id)}
              aria-label={`Delete ${todo.text}`}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
