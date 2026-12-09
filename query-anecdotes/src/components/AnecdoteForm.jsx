import { useRef } from "react";
import { useCreateAnecdote } from "../hooks/useAnecdote";

const AnecdoteForm = () => {
  const inputRef = useRef();

  const { mutate, isPending } = useCreateAnecdote();

  const onCreate = (event) => {
    event.preventDefault();
    const content = event.target.anecdote.value;

    if (!content.trim() || content.trim().length < 5) {
      alert("Anecdote must be at least 5 characters long.");
      return inputRef.current.focus();
    }

    try {
      mutate(content);
      event.target.reset();
    } catch (error) {
      console.error("[AnecdoteForm] onCreate error:", error);
    }
  };

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" ref={inputRef} />
        <button type="submit" disabled={isPending}>
          {isPending ? "Creating ..." : "create"}
        </button>
      </form>
    </div>
  );
};

export default AnecdoteForm;
