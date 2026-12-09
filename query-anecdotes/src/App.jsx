import AnecdoteForm from "./components/AnecdoteForm";
import Notification from "./components/Notification";
import useAnecdotes from "./hooks/useAnecdotes";
import { useVoteAnecdote } from "./hooks/useAnecdote";
import { useNotification } from "./context/NotificationContext";

const App = () => {
  const { data: anecdotes, isLoading, isError } = useAnecdotes();
  const { mutate: vote, isPending } = useVoteAnecdote();

  const { notify } = useNotification();

  const handleVote = (anecdote) => {
    vote(
      { id: anecdote.id, votes: anecdote.votes + 1 },
      {
        onSuccess: () => {
          notify(`${anecdote.content} voted`);
        },
        onError: (error) => {
          console.error("[App] handleVote, error: ", error);
          notify("Failed to vote. Please try again.");
        },
      },
    );
  };

  if (isError)
    return <div>anecdote service not available due to problems in server</div>;

  return (
    <div>
      <h3>Anecdote app</h3>

      <Notification />
      <AnecdoteForm />

      {isLoading && <div>loading data...</div>}

      {!isLoading &&
        anecdotes.map((anecdote) => (
          <div key={anecdote.id}>
            <div>{anecdote.content}</div>
            <div>
              has {anecdote.votes}
              <button disabled={isPending} onClick={() => handleVote(anecdote)}>
                vote
              </button>
            </div>
          </div>
        ))}
    </div>
  );
};

export default App;
