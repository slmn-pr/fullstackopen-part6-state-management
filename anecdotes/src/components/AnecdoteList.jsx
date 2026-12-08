import { useAnecdotes, useAnecdoteStore } from "../store";
import Anecdote from "./Anecdote";

export default function AnecdoteList() {
  const anecdotes = useAnecdotes();
  const filterText = useAnecdoteStore((state) => state.filterText);

  const sortedAnecdotes = anecdotes.toSorted((a, b) => b.votes - a.votes);

  const filteredAnecdotes = filterText
    ? sortedAnecdotes.filter((anecdote) =>
        anecdote.content.includes(filterText),
      )
    : sortedAnecdotes;

  return (
    <div className="anecdotes-list">
      {filteredAnecdotes.map((anecdote) => (
        <Anecdote key={anecdote.id} anecdote={anecdote} />
      ))}
    </div>
  );
}
