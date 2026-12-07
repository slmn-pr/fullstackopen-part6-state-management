import { useEffect } from "react";
import AnecdoteForm from "./components/AnecdoteForm";
import AnecdoteList from "./components/AnecdoteList";
import Filter from "./components/Filter";
import Notification from "./components/Notification";
import { fetchAnecdotes } from "./services/anecdotes";
import { useNotification } from "./notificationStore";
import { useAnecdoteActions } from "./store";

const App = () => {
  const { setAnecdotes } = useAnecdoteActions();
  const notification = useNotification();

  useEffect(() => {
    async function getAnecdotes() {
      const data = await fetchAnecdotes();
      setAnecdotes(data);
    }

    getAnecdotes();
  }, [setAnecdotes]);

  return (
    <div>
      <Filter />

      {notification && <Notification>{notification}</Notification>}

      <h2>Anecdotes</h2>
      <AnecdoteList />

      <AnecdoteForm />
    </div>
  );
};

export default App;
