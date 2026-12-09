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
