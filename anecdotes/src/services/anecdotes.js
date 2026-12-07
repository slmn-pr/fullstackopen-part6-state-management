const BASE_URL = "http://localhost:3001/anecdotes";

export async function fetchAnecdotes() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch anecdotes");
  }

  return response.json();
}

export async function createAnecdote(anecdote) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(anecdote),
  });

  if (!response.ok) {
    throw new Error("Failed to create anecdote");
  }

  return response.json();
}
