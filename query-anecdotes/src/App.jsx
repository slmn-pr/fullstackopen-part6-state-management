import AnecdoteForm from "./components/AnecdoteForm";
import Notification from "./components/Notification";
import { useQuery } from "@tanstack/react-query";
import { getAllAnecdotes } from "./services/anecdotes";

const App = () => {
  const handleVote = (anecdote) => {
    console.log("vote");
  };

  const { data: anecdotes, isLoading } = useQuery({
    initialData: [],
    queryKey: ["anecdotes"],
    queryFn: getAllAnecdotes,
  });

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
              <button onClick={() => handleVote(anecdote)}>vote</button>
            </div>
          </div>
        ))}
    </div>
  );
};

export default App;
