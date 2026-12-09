import { useQuery } from "@tanstack/react-query";
import { getAllAnecdotes } from "../services/anecdotes";

export default function useAnecdotes() {
  return useQuery({
    queryKey: ["anecdotes"],
    queryFn: getAllAnecdotes,
    retry: 1,
  });
}
