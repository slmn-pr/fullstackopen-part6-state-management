import { create } from "zustand";
import { createAnecdote, voteAnecdote } from "./services/anecdotes";

export const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filterText: "",
  actions: {
    vote: async (id) => {
      let anecdote = get().anecdotes.find((item) => item.id === id);

      const updatedAnecdote = await voteAnecdote(id, anecdote.votes + 1);

      set((state) => {
        return {
          ...state,
          anecdotes: state.anecdotes.map((anecdote) =>
            anecdote.id === updatedAnecdote.id ? updatedAnecdote : anecdote,
          ),
        };
      });
    },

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
