import { useState } from "react";
import { useAnecdoteActions } from "../store";

export default function AnecdoteForm() {
  const [content, setContent] = useState("");
  const { addAnecdote } = useAnecdoteActions();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) {
      alert("Content is invalid");
      return;
    }

    try {
      await addAnecdote(content.trim());
      setContent("");
    } catch (error) {
      console.error("[AnecdoteForm] error, ", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>create new</h2>
      <div>
        <input
          name="anecdote"
          data-testid="new"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>
      <button>create</button>
    </form>
  );
}
