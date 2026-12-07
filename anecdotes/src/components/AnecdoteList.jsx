import { useAnecdoteActions, useAnecdotes, useAnecdoteStore } from "../store";

export default function AnecdoteList() {
  const anecdotes = useAnecdotes();
  const filterText = useAnecdoteStore((state) => state.filterText);
  const { vote } = useAnecdoteActions();

  const sortedAnecdotes = anecdotes.toSorted((a, b) => b.votes - a.votes);

  const filteredAnecdotes = filterText
    ? sortedAnecdotes.filter((anecdote) =>
        anecdote.content.includes(filterText),
      )
    : sortedAnecdotes;

  return (
    <div>
      {filteredAnecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote.id)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  );
}
