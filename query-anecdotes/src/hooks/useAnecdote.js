import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createAnecdote, voteAnecdote } from "../services/anecdotes";

export function useVoteAnecdote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => voteAnecdote(payload.id, payload.votes),
    mutationKey: ["anecdote", "vote"],
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["anecdotes"],
      });
    },
  });
}

export function useCreateAnecdote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["anecdote", "create"],
    mutationFn: createAnecdote,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["anecdotes"],
      });
    },
  });
}
