import CreateNewAnecdoteForm from "./components/CreateNewAnecdoteForm";
import { useAnecdoteActions, useAnecdotes } from "./store";

const App = () => {
  const anecdotes = useAnecdotes();
  const { vote } = useAnecdoteActions();

  return (
    <div>
      <h2>Anecdotes</h2>
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote.id)}>vote</button>
          </div>
        </div>
      ))}
      <h2>create new</h2>
      <CreateNewAnecdoteForm />
    </div>
  );
};

export default App;
