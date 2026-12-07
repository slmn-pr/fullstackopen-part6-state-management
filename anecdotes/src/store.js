import { create } from "zustand";
import { createAnecdote } from "./services/anecdotes";

export const useAnecdoteStore = create((set) => ({
  anecdotes: [],
  filterText: "",
  actions: {
    vote: (id) =>
      set((state) => ({
        anecdotes: state.anecdotes.map((anecdote) =>
          anecdote.id === id
            ? { ...anecdote, votes: anecdote.votes + 1 }
            : anecdote,
        ),
      })),

    setAnecdotes: (anecdotes = []) => set(() => ({ anecdotes })),

    addAnecdote: async (content) => {
      const newAnecdote = {
        content,
        votes: 0,
      };

      const savedAnecdote = await createAnecdote(newAnecdote);

      set((state) => ({
        anecdotes: [...state.anecdotes, savedAnecdote],
      }));
    },

    filter: (filterText) => set(() => ({ filterText })),
  },
}));

export const useAnecdotes = () => useAnecdoteStore((state) => state.anecdotes);
export const useAnecdoteActions = () =>
  useAnecdoteStore((state) => state.actions);
export const useFilter = () =>
  useAnecdoteStore((state) => state.actions.filter);
