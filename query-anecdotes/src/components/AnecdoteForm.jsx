import { useCreateAnecdote } from "../hooks/useAnecdote";
import { useNotification } from "../context/NotificationContext";

const AnecdoteForm = () => {
  const { mutate, isPending } = useCreateAnecdote();
  const { notify } = useNotification();

  const onCreate = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const content = form.anecdote.value;

    mutate(content, {
      onSuccess: () => {
        notify("Anecdote created successfully!");
        form.reset();
      },
      onError: (error) => {
        console.error("[AnecdoteForm] onCreate error:", error.message);
        notify(error.message || "Failed to create anecdote. Please try again.");
      },
    });
  };

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" />
        <button type="submit" disabled={isPending}>
          {isPending ? "Creating ..." : "create"}
        </button>
      </form>
    </div>
  );
};

export default AnecdoteForm;
