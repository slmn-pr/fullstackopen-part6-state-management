import { useAnecdoteActions } from "../store";

export default function Anecdote({ anecdote }) {
  const { vote, remove } = useAnecdoteActions();

  const { content, votes, id } = anecdote;

  return (
    <div>
      <div>{content}</div>
      <div>
        has {votes}
        <button onClick={() => vote(id)}>vote</button>
      </div>

      {votes === 0 && <button onClick={() => remove(id)}>Delete</button>}
    </div>
  );
}
