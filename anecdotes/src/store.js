import { create } from "zustand";
import {
  createAnecdote,
  deleteAnecdote,
  voteAnecdote,
} from "./services/anecdotes";
import { notify } from "./notificationStore";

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
      notify(`you voted '${anecdote.content}'`);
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
      notify(`You created: ${savedAnecdote.content}`);
    },

    filter: (filterText) => set(() => ({ filterText })),

    remove: async (id) => {
      try {
        const deletedAnecdote = await deleteAnecdote(id);

        set((state) => ({
          anecdotes: state.anecdotes.filter(
            (anecdote) => anecdote.id !== deletedAnecdote.id,
          ),
        }));

        notify(`Anecdote deleted successfully!`);
      } catch (error) {
        console.error("[useAnecdoteStore] remove, error: ", error);

        notify(error?.response.data?.message ?? "Delete anecdote failed!");
      }
    },
  },
}));

export const useAnecdotes = () => useAnecdoteStore((state) => state.anecdotes);
export const useAnecdoteActions = () =>
  useAnecdoteStore((state) => state.actions);
export const useFilter = () =>
  useAnecdoteStore((state) => state.actions.filter);
