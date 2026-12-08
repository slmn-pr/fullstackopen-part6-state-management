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

export async function voteAnecdote(id, votes) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ votes }),
  });

  if (!response.ok) {
    throw new Error("Failed to vote anecdote");
  }

  return response.json();
}

export async function deleteAnecdote(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) throw new Error("Failed to delete anecdote");

  return response.json();
}
