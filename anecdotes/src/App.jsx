import { useEffect } from "react";
import AnecdoteForm from "./components/AnecdoteForm";
import AnecdoteList from "./components/AnecdoteList";
import Filter from "./components/Filter";
import { fetchAnecdotes } from "./services/anecdotes";
import { useAnecdoteActions } from "./store";

const App = () => {
  const { setAnecdotes } = useAnecdoteActions();

  useEffect(() => {
    async function getAnecdotes() {
      const data = await fetchAnecdotes();
      setAnecdotes(data);
    }

    getAnecdotes();
  }, []);

  return (
    <div>
      <Filter />

      <h2>Anecdotes</h2>
      <AnecdoteList />

      <AnecdoteForm />
    </div>
  );
};

export default App;
