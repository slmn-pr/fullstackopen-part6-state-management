import { useState } from "react";
import { useAnecdoteActions } from "../store";

export default function CreateNewAnecdoteForm() {
  const [content, setContent] = useState("");
  const { addAnecdote } = useAnecdoteActions();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) {
      alert("Content is invalid");
      return;
    }
    addAnecdote(content);
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          data-testid="new"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>
      <button>create</button>
    </form>
  );
}
