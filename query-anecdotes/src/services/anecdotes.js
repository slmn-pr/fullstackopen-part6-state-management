const BASE_URL = "http://localhost:3001/anecdotes";

export async function getAllAnecdotes() {
  const response = await fetch(BASE_URL, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok)
    throw new Error(`Failed to fetch anecdotes: ${response.statusText}`);

  return response.json();
}

export async function createAnecdote(content) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    body: JSON.stringify({
      content,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  const anecdote = await response.json();

  if (!response.ok)
    throw new Error(
      anecdote.error || `Failed to create anecdote: ${response.statusText}`,
    );

  return anecdote;
}

export async function voteAnecdote(id, votes) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ votes }),
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok)
    throw new Error(`Failed to vote for anecdote: ${response.statusText}`);

  return response.json();
}
